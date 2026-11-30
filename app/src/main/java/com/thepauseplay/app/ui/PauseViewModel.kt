package com.thepauseplay.app.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.thepauseplay.app.audio.PauseAudioEngine
import com.thepauseplay.app.data.CatalogRepository
import com.thepauseplay.app.data.ChapterData
import com.thepauseplay.app.data.EndAction
import com.thepauseplay.app.data.PauseFormat
import com.thepauseplay.app.data.PausePreferencesStore
import com.thepauseplay.app.data.ResumePoint
import com.thepauseplay.app.data.SeriesData
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

data class PlayerUiState(
    val isReady: Boolean = false,
    val seriesId: String = "sun",
    val chapterNumber: Int = 1,
    val playing: Boolean = false,
    val muted: Boolean = false,
    val bedOn: Boolean = true,
    val endAction: EndAction = EndAction.NEXT,
    val rate: Float = 1.0f,
    val sleepMinutes: Int? = null,
    val sleepLeftSeconds: Int? = null,
    val failed: Boolean = false,
    val listenedKeys: Set<String> = emptySet(),
    val resumePoint: ResumePoint? = null,
    val miniPlayerDismissed: Boolean = false
)

data class PlayerTimeState(
    val elapsed: Double = 0.0,
    val duration: Double = 0.0,
    val activeCue: Int = -1
)

class PauseViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = CatalogRepository(application)
    private val prefsStore = PausePreferencesStore(application)

    private val _catalog = MutableStateFlow<List<SeriesData>>(emptyList())
    val catalog: StateFlow<List<SeriesData>> = _catalog.asStateFlow()

    private val _uiState = MutableStateFlow(PlayerUiState())
    val uiState: StateFlow<PlayerUiState> = _uiState.asStateFlow()

    private val _timeState = MutableStateFlow(PlayerTimeState())
    val timeState: StateFlow<PlayerTimeState> = _timeState.asStateFlow()

    private var sleepEndMillis: Long? = null
    private var sleepJob: Job? = null
    private var tickerJob: Job? = null
    private var lastSavedAtMillis: Long = 0L
    private var pendingResumeConsumed = false
    private var initialSavedSeriesId: String? = null
    private var initialSavedChapter: Int? = null
    private var initialSavedSeconds: Double = 0.0

    private val audioEngine = PauseAudioEngine(
        context = application,
        scope = viewModelScope,
        onCompletion = { viewModelScope.launch { handleTrackEnded() } },
        onError = {
            _uiState.update { it.copy(failed = true, playing = false) }
        },
        onMediaPlay = { play() },
        onMediaPause = { pause() },
        onMediaSkip = { delta -> skip(delta) },
        onMediaNext = { skipToAdjacentChapter(1, autoplay = true) },
        onMediaPrev = { skipToAdjacentChapter(-1, autoplay = true) },
        onMediaSeekTo = { secs -> seek(secs) }
    )

    init {
        viewModelScope.launch {
            val loadedSeries = repository.loadCatalog()
            _catalog.value = loadedSeries

            val saved = prefsStore.prefsFlow.first()
            initialSavedSeriesId = saved.resumeSeriesId
            initialSavedChapter = saved.resumeChapterNumber
            initialSavedSeconds = saved.resumeSeconds

            val startSeriesId = saved.resumeSeriesId?.takeIf { id ->
                loadedSeries.any { it.id == id }
            } ?: loadedSeries.firstOrNull()?.id ?: "sun"

            val startSeries = loadedSeries.firstOrNull { it.id == startSeriesId } ?: loadedSeries.first()
            val startChapterNum = saved.resumeChapterNumber?.takeIf { n ->
                startSeries.chapters.any { it.number == n }
            } ?: 1

            audioEngine.setBedOn(saved.bedOn)
            audioEngine.setPlaybackRate(saved.playbackRate)

            val resumePoint = buildResumePoint(
                seriesList = loadedSeries,
                seriesId = saved.resumeSeriesId,
                chapterNumber = saved.resumeChapterNumber,
                seconds = saved.resumeSeconds
            )

            _uiState.update {
                it.copy(
                    isReady = true,
                    seriesId = startSeriesId,
                    chapterNumber = startChapterNum,
                    bedOn = saved.bedOn,
                    endAction = saved.endAction,
                    rate = saved.playbackRate,
                    listenedKeys = saved.listenedKeys,
                    resumePoint = resumePoint
                )
            }

            loadChapterInternal(
                seriesId = startSeriesId,
                chapterNumber = startChapterNum,
                autoplay = false
            )

            // Keep listened marks synced if prefs update
            launch {
                prefsStore.prefsFlow.collect { latest ->
                    _uiState.update { cur ->
                        cur.copy(listenedKeys = latest.listenedKeys)
                    }
                }
            }

            startTickerLoop()
        }
    }

    fun seriesById(seriesId: String): SeriesData? =
        _catalog.value.firstOrNull { it.id == seriesId } ?: _catalog.value.firstOrNull()

    fun currentSeries(): SeriesData? = seriesById(_uiState.value.seriesId)

    fun currentChapter(): ChapterData? =
        currentSeries()?.chapterByNumber(_uiState.value.chapterNumber)

    fun heardCount(seriesId: String): Int {
        val prefix = "$seriesId:"
        return _uiState.value.listenedKeys.count { it.startsWith(prefix) }
    }

    fun isListened(seriesId: String, chapterNumber: Int): Boolean =
        PauseFormat.listenedKey(seriesId, chapterNumber) in _uiState.value.listenedKeys

    fun openChapter(seriesId: String, chapterNumber: Int, autoplay: Boolean = false) {
        val cur = _uiState.value
        val sameTrack = cur.seriesId == seriesId && cur.chapterNumber == chapterNumber
        _uiState.update { it.copy(miniPlayerDismissed = false) }
        if (sameTrack) {
            if (autoplay && !cur.playing) play()
            return
        }
        loadChapterInternal(seriesId, chapterNumber, autoplay)
    }

    fun retryLoadCurrent() {
        val cur = _uiState.value
        loadChapterInternal(cur.seriesId, cur.chapterNumber, autoplay = true)
    }

    private fun loadChapterInternal(seriesId: String, chapterNumber: Int, autoplay: Boolean) {
        val series = seriesById(seriesId) ?: return
        val chapter = series.chapterByNumber(chapterNumber)

        val shouldConsumeSaved = !pendingResumeConsumed &&
            initialSavedSeriesId == series.id &&
            initialSavedChapter == chapter.number &&
            initialSavedSeconds > 1.0 &&
            initialSavedSeconds < (chapter.duration - 1.5)

        val startSecs = if (shouldConsumeSaved) {
            pendingResumeConsumed = true
            initialSavedSeconds
        } else {
            pendingResumeConsumed = true
            0.0
        }

        _uiState.update {
            it.copy(
                seriesId = series.id,
                chapterNumber = chapter.number,
                playing = autoplay,
                failed = false,
                miniPlayerDismissed = false
            )
        }

        val ok = audioEngine.loadChapter(
            assetPath = chapter.track,
            initialPositionSeconds = startSecs,
            autoplay = autoplay
        )
        val duration = audioEngine.durationSeconds().takeIf { it > 0.0 } ?: chapter.duration
        val activeCue = findActiveCue(chapter, startSecs)

        _timeState.value = PlayerTimeState(
            elapsed = startSecs,
            duration = duration,
            activeCue = activeCue
        )

        if (!ok) {
            _uiState.update { it.copy(playing = false, failed = true) }
        } else {
            val isActuallyPlaying = audioEngine.isPlaying()
            _uiState.update { it.copy(playing = isActuallyPlaying, failed = false) }
            audioEngine.updateMediaMetadata(chapter.title, series.title, duration)
            audioEngine.updateMediaPlaybackState(isActuallyPlaying, startSecs, _uiState.value.rate)
        }
    }

    fun play() {
        if (_uiState.value.failed) {
            retryLoadCurrent()
            return
        }
        val started = audioEngine.startPlayback()
        if (started) {
            _uiState.update { it.copy(playing = true, failed = false) }
            audioEngine.updateMediaPlaybackState(true, _timeState.value.elapsed, _uiState.value.rate)
        }
    }

    fun pause() {
        audioEngine.pausePlayback()
        _uiState.update { it.copy(playing = false) }
        val elapsed = audioEngine.currentPositionSeconds()
        audioEngine.updateMediaPlaybackState(false, elapsed, _uiState.value.rate)
        persistPositionNow(elapsed)
    }

    fun toggle() {
        if (_uiState.value.playing) pause() else play()
    }

    fun seek(seconds: Double) {
        val duration = _timeState.value.duration
        val clamped = seconds.coerceIn(0.0, duration.coerceAtLeast(0.0))
        audioEngine.seekTo(clamped)
        val chapter = currentChapter()
        val cue = chapter?.let { findActiveCue(it, clamped) } ?: -1
        _timeState.update { it.copy(elapsed = clamped, activeCue = cue) }
        audioEngine.updateMediaPlaybackState(_uiState.value.playing, clamped, _uiState.value.rate)
        persistPositionNow(clamped)
    }

    fun skip(deltaSeconds: Double) {
        seek(_timeState.value.elapsed + deltaSeconds)
    }

    fun skipToAdjacentChapter(delta: Int, autoplay: Boolean? = null) {
        val series = currentSeries() ?: return
        val targetNumber = _uiState.value.chapterNumber + delta
        val target = series.chapters.firstOrNull { it.number == targetNumber } ?: return
        val shouldPlay = autoplay ?: _uiState.value.playing
        loadChapterInternal(series.id, target.number, autoplay = shouldPlay)
    }

    fun setMuted(muted: Boolean) {
        _uiState.update { it.copy(muted = muted) }
        audioEngine.setMuted(muted)
    }

    fun setBedOn(on: Boolean) {
        _uiState.update { it.copy(bedOn = on) }
        audioEngine.setBedOn(on)
        viewModelScope.launch { prefsStore.setBedOn(on) }
    }

    fun setEndAction(action: EndAction) {
        _uiState.update { it.copy(endAction = action) }
        viewModelScope.launch { prefsStore.setEndAction(action) }
    }

    fun cycleEndAction() {
        setEndAction(_uiState.value.endAction.nextCycle())
    }

    fun setRate(rate: Float) {
        val clamped = rate.coerceIn(0.6f, 1.5f)
        _uiState.update { it.copy(rate = clamped) }
        audioEngine.setPlaybackRate(clamped)
        audioEngine.updateMediaPlaybackState(_uiState.value.playing, _timeState.value.elapsed, clamped)
        viewModelScope.launch { prefsStore.setPlaybackRate(clamped) }
    }

    fun setSleepMinutes(minutes: Int?) {
        sleepJob?.cancel()
        if (minutes == null) {
            sleepEndMillis = null
            audioEngine.setSleepFadeMultiplier(1.0f)
            _uiState.update { it.copy(sleepMinutes = null, sleepLeftSeconds = null) }
            return
        }

        val endAt = System.currentTimeMillis() + minutes * 60_000L
        sleepEndMillis = endAt
        _uiState.update {
            it.copy(
                sleepMinutes = minutes,
                sleepLeftSeconds = minutes * 60
            )
        }

        sleepJob = viewModelScope.launch {
            val fadeWindowMs = 30_000.0
            while (isActive) {
                val leftMs = endAt - System.currentTimeMillis()
                if (leftMs <= 0L) {
                    sleepEndMillis = null
                    audioEngine.setSleepFadeMultiplier(1.0f)
                    _uiState.update { it.copy(sleepMinutes = null, sleepLeftSeconds = null) }
                    pause()
                    break
                }
                val leftSecs = ((leftMs + 500L) / 1000L).toInt().coerceAtLeast(1)
                if (_uiState.value.sleepLeftSeconds != leftSecs) {
                    _uiState.update { it.copy(sleepLeftSeconds = leftSecs) }
                }
                if (leftMs < fadeWindowMs) {
                    val mult = (leftMs / fadeWindowMs).toFloat().coerceIn(0f, 1f)
                    audioEngine.setSleepFadeMultiplier(mult)
                    delay(150L)
                } else {
                    audioEngine.setSleepFadeMultiplier(1.0f)
                    delay(500L)
                }
            }
        }
    }

    fun clearHistory() {
        viewModelScope.launch {
            prefsStore.clearHistory()
            _uiState.update {
                it.copy(
                    listenedKeys = emptySet(),
                    resumePoint = null
                )
            }
        }
    }

    fun dismissMiniPlayer() {
        _uiState.update { it.copy(miniPlayerDismissed = true) }
    }

    fun showMiniPlayer() {
        _uiState.update { it.copy(miniPlayerDismissed = false) }
    }

    private fun handleTrackEnded() {
        val state = _uiState.value
        val series = currentSeries() ?: return

        viewModelScope.launch {
            prefsStore.markListened(series.id, state.chapterNumber)
        }

        when (state.endAction) {
            EndAction.REPEAT -> {
                seek(0.0)
                play()
            }
            EndAction.NEXT -> {
                val next = series.chapters.firstOrNull { it.number == state.chapterNumber + 1 }
                if (next != null) {
                    loadChapterInternal(series.id, next.number, autoplay = true)
                } else {
                    audioEngine.pausePlayback()
                    _uiState.update { it.copy(playing = false) }
                    _timeState.update { it.copy(activeCue = -1) }
                }
            }
            EndAction.STOP -> {
                audioEngine.pausePlayback()
                _uiState.update { it.copy(playing = false) }
                _timeState.update { it.copy(activeCue = -1) }
            }
        }
    }

    private fun startTickerLoop() {
        tickerJob?.cancel()
        tickerJob = viewModelScope.launch {
            while (isActive) {
                if (_uiState.value.playing) {
                    val elapsed = audioEngine.currentPositionSeconds()
                    val chapter = currentChapter()
                    val duration = audioEngine.durationSeconds().takeIf { it > 0.0 }
                        ?: chapter?.duration
                        ?: _timeState.value.duration
                    val cue = chapter?.let { findActiveCue(it, elapsed) } ?: -1

                    _timeState.value = PlayerTimeState(
                        elapsed = elapsed,
                        duration = duration,
                        activeCue = cue
                    )

                    val sid = _uiState.value.seriesId
                    val chNum = _uiState.value.chapterNumber
                    if (PauseFormat.isHeard(elapsed, duration)) {
                        if (!isListened(sid, chNum)) {
                            prefsStore.markListened(sid, chNum)
                        }
                    }

                    val now = System.currentTimeMillis()
                    if (now - lastSavedAtMillis >= 2000L) {
                        lastSavedAtMillis = now
                        persistPositionNow(elapsed)
                    }
                }
                delay(125L)
            }
        }
    }

    private fun persistPositionNow(seconds: Double) {
        val state = _uiState.value
        val seriesList = _catalog.value
        if (seriesList.isEmpty()) return
        val resume = buildResumePoint(seriesList, state.seriesId, state.chapterNumber, seconds)
        _uiState.update { it.copy(resumePoint = resume) }
        viewModelScope.launch {
            prefsStore.savePosition(state.seriesId, state.chapterNumber, seconds)
        }
    }

    private fun buildResumePoint(
        seriesList: List<SeriesData>,
        seriesId: String?,
        chapterNumber: Int?,
        seconds: Double
    ): ResumePoint? {
        if (seriesId == null || chapterNumber == null) return null
        if (seconds < 3.0) return null
        val series = seriesList.firstOrNull { it.id == seriesId } ?: return null
        val chapter = series.chapters.firstOrNull { it.number == chapterNumber } ?: return null
        if (chapter.duration > 0.0 && seconds > chapter.duration - 12.0) return null
        return ResumePoint(
            seriesId = series.id,
            chapterNumber = chapter.number,
            seconds = seconds,
            duration = chapter.duration
        )
    }

    private fun findActiveCue(chapter: ChapterData, elapsed: Double): Int {
        val cues = chapter.cues
        for (i in cues.indices) {
            if (elapsed >= cues[i].start && elapsed < cues[i].end) {
                return i
            }
        }
        return if (cues.isNotEmpty() && elapsed >= cues.last().start) cues.lastIndex else -1
    }

    override fun onCleared() {
        super.onCleared()
        tickerJob?.cancel()
        sleepJob?.cancel()
        audioEngine.release()
    }
}
