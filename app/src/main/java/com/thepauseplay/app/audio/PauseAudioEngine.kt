package com.thepauseplay.app.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.MediaMetadata
import android.media.MediaPlayer
import android.media.session.MediaSession
import android.media.session.PlaybackState
import android.os.Build
import android.os.PowerManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlin.math.pow

/**
 * Native audio engine for The Pause.
 * Plays bundled chapter MP3 narration alongside the looping ambient space bed,
 * with smooth volume ramps, speed control, audio focus, and system MediaSession integration.
 */
class PauseAudioEngine(
    private val context: Context,
    private val scope: CoroutineScope,
    private val onCompletion: () -> Unit,
    private val onError: () -> Unit,
    private val onMediaPlay: () -> Unit,
    private val onMediaPause: () -> Unit,
    private val onMediaSkip: (Double) -> Unit,
    private val onMediaNext: () -> Unit,
    private val onMediaPrev: () -> Unit,
    private val onMediaSeekTo: (Double) -> Unit
) {
    private val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager

    private var voicePlayer: MediaPlayer? = null
    private var bedPlayer: MediaPlayer? = null
    private var loadedAssetPath: String? = null
    private var isVoicePrepared = false
    private var isBedPrepared = false

    private var currentVoiceVol = 1f
    private var currentBedVol = 0f
    private var muted = false
    private var bedOn = true
    private var playbackRate = 1.0f
    private var sleepFadeMultiplier = 1.0f

    private var voiceRampJob: Job? = null
    private var bedRampJob: Job? = null

    private val audioAttributes = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_MEDIA)
        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
        .build()

    private var focusRequest: AudioFocusRequest? = null
    private val focusChangeListener = AudioManager.OnAudioFocusChangeListener { change ->
        when (change) {
            AudioManager.AUDIOFOCUS_LOSS,
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT -> {
                onMediaPause()
            }
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK -> {
                applyVolumes(ducking = true)
            }
            AudioManager.AUDIOFOCUS_GAIN -> {
                applyVolumes(ducking = false)
            }
        }
    }

    private val mediaSession: MediaSession = MediaSession(context, "ThePauseMediaSession").apply {
        setCallback(object : MediaSession.Callback() {
            override fun onPlay() = onMediaPlay()
            override fun onPause() = onMediaPause()
            override fun onStop() = onMediaPause()
            override fun onFastForward() = onMediaSkip(15.0)
            override fun onRewind() = onMediaSkip(-15.0)
            override fun onSkipToNext() = onMediaNext()
            override fun onSkipToPrevious() = onMediaPrev()
            override fun onSeekTo(pos: Long) = onMediaSeekTo(pos / 1000.0)
        })
        isActive = true
    }

    companion object {
        private const val BED_ASSET = "space/bed.mp3"
        private const val BED_VOLUME = 0.14f
    }

    fun loadChapter(
        assetPath: String,
        initialPositionSeconds: Double = 0.0,
        autoplay: Boolean = false
    ): Boolean {
        if (loadedAssetPath == assetPath && voicePlayer != null && isVoicePrepared) {
            if (initialPositionSeconds > 0.5) {
                seekTo(initialPositionSeconds)
            }
            if (autoplay) startPlayback()
            return true
        }

        releaseVoicePlayer()
        loadedAssetPath = assetPath

        return try {
            val afd = context.assets.openFd(assetPath)
            val player = MediaPlayer()
            player.setAudioAttributes(audioAttributes)
            player.setWakeMode(context, PowerManager.PARTIAL_WAKE_LOCK)
            player.setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)
            afd.close()
            player.prepare()
            isVoicePrepared = true

            val targetVol = if (muted) 0f else sleepFadeMultiplier
            currentVoiceVol = targetVol
            player.setVolume(targetVol, targetVol)

            applySpeedInternal(player, playbackRate)

            if (initialPositionSeconds > 0.5) {
                val durMs = player.duration.coerceAtLeast(0)
                val targetMs = (initialPositionSeconds * 1000.0).toInt().coerceIn(0, (durMs - 500).coerceAtLeast(0))
                player.seekTo(targetMs)
            }

            player.setOnCompletionListener {
                onCompletion()
            }
            player.setOnErrorListener { _, _, _ ->
                onError()
                true
            }

            voicePlayer = player
            if (autoplay) {
                startPlayback()
            }
            true
        } catch (_: Exception) {
            loadedAssetPath = null
            isVoicePrepared = false
            onError()
            false
        }
    }

    fun startPlayback(): Boolean {
        val player = voicePlayer ?: return false
        if (!isVoicePrepared) return false
        requestAudioFocus()
        return try {
            applySpeedInternal(player, playbackRate)
            if (!player.isPlaying) {
                player.start()
            }
            syncBedState(isPlaying = true)
            true
        } catch (_: Exception) {
            onError()
            false
        }
    }

    fun pausePlayback() {
        try {
            voicePlayer?.let { if (it.isPlaying) it.pause() }
        } catch (_: Exception) {
        }
        syncBedState(isPlaying = false)
    }

    fun seekTo(seconds: Double) {
        val player = voicePlayer ?: return
        if (!isVoicePrepared) return
        try {
            val durMs = player.duration.coerceAtLeast(0)
            val targetMs = (seconds * 1000.0).toInt().coerceIn(0, durMs)
            player.seekTo(targetMs)
        } catch (_: Exception) {
        }
    }

    fun currentPositionSeconds(): Double {
        val player = voicePlayer ?: return 0.0
        if (!isVoicePrepared) return 0.0
        return try {
            player.currentPosition / 1000.0
        } catch (_: Exception) {
            0.0
        }
    }

    fun durationSeconds(): Double {
        val player = voicePlayer ?: return 0.0
        if (!isVoicePrepared) return 0.0
        return try {
            val d = player.duration
            if (d > 0) d / 1000.0 else 0.0
        } catch (_: Exception) {
            0.0
        }
    }

    fun isPlaying(): Boolean {
        val player = voicePlayer ?: return false
        if (!isVoicePrepared) return false
        return try {
            player.isPlaying
        } catch (_: Exception) {
            false
        }
    }

    fun setMuted(muted: Boolean) {
        this.muted = muted
        val target = if (muted) 0f else sleepFadeMultiplier
        rampVoiceVolume(target, durationMs = 140L)
    }

    fun setBedOn(on: Boolean) {
        this.bedOn = on
        syncBedState(isPlaying = isPlaying())
    }

    fun setPlaybackRate(rate: Float) {
        this.playbackRate = rate.coerceIn(0.6f, 1.5f)
        voicePlayer?.let { player ->
            if (isVoicePrepared) {
                val wasPlaying = try { player.isPlaying } catch (_: Exception) { false }
                applySpeedInternal(player, this.playbackRate)
                if (!wasPlaying) {
                    try {
                        if (player.isPlaying) player.pause()
                    } catch (_: Exception) {
                    }
                }
            }
        }
    }

    fun setSleepFadeMultiplier(multiplier: Float) {
        sleepFadeMultiplier = multiplier.coerceIn(0f, 1f)
        applyVolumes(ducking = false)
    }

    fun updateMediaMetadata(title: String, seriesTitle: String, durationSeconds: Double) {
        val metadata = MediaMetadata.Builder()
            .putString(MediaMetadata.METADATA_KEY_TITLE, title)
            .putString(MediaMetadata.METADATA_KEY_ARTIST, seriesTitle)
            .putString(MediaMetadata.METADATA_KEY_ALBUM, "The Pause")
            .putLong(MediaMetadata.METADATA_KEY_DURATION, (durationSeconds * 1000).toLong())
            .build()
        mediaSession.setMetadata(metadata)
    }

    fun updateMediaPlaybackState(playing: Boolean, positionSeconds: Double, speed: Float) {
        val state = if (playing) PlaybackState.STATE_PLAYING else PlaybackState.STATE_PAUSED
        val actions = PlaybackState.ACTION_PLAY or
            PlaybackState.ACTION_PAUSE or
            PlaybackState.ACTION_PLAY_PAUSE or
            PlaybackState.ACTION_STOP or
            PlaybackState.ACTION_SEEK_TO or
            PlaybackState.ACTION_FAST_FORWARD or
            PlaybackState.ACTION_REWIND or
            PlaybackState.ACTION_SKIP_TO_NEXT or
            PlaybackState.ACTION_SKIP_TO_PREVIOUS
        val pb = PlaybackState.Builder()
            .setActions(actions)
            .setState(state, (positionSeconds * 1000).toLong(), if (playing) speed else 0f)
            .build()
        mediaSession.setPlaybackState(pb)
    }

    private fun ensureBedPlayer(): MediaPlayer? {
        if (bedPlayer != null && isBedPrepared) return bedPlayer
        return try {
            val afd = context.assets.openFd(BED_ASSET)
            val b = MediaPlayer()
            b.setAudioAttributes(
                AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build()
            )
            b.setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)
            afd.close()
            b.isLooping = true
            b.prepare()
            b.setVolume(0f, 0f)
            currentBedVol = 0f
            isBedPrepared = true
            bedPlayer = b
            b
        } catch (_: Exception) {
            null
        }
    }

    private fun syncBedState(isPlaying: Boolean) {
        if (bedOn && isPlaying) {
            val b = ensureBedPlayer() ?: return
            try {
                if (!b.isPlaying) b.start()
            } catch (_: Exception) {
            }
            rampBedVolume(BED_VOLUME * sleepFadeMultiplier, durationMs = 420L, pauseAfter = false)
        } else {
            val b = bedPlayer ?: return
            if (!isBedPrepared) return
            rampBedVolume(0f, durationMs = 260L, pauseAfter = true)
        }
    }

    private fun applyVolumes(ducking: Boolean) {
        val duck = if (ducking) 0.25f else 1.0f
        val vVol = (if (muted) 0f else sleepFadeMultiplier) * duck
        currentVoiceVol = vVol
        try {
            voicePlayer?.setVolume(vVol, vVol)
        } catch (_: Exception) {
        }
        val bVol = (if (bedOn && isPlaying()) BED_VOLUME * sleepFadeMultiplier else 0f) * duck
        currentBedVol = bVol
        try {
            bedPlayer?.setVolume(bVol, bVol)
        } catch (_: Exception) {
        }
    }

    private fun rampVoiceVolume(target: Float, durationMs: Long) {
        voiceRampJob?.cancel()
        val player = voicePlayer ?: return
        val from = currentVoiceVol
        voiceRampJob = scope.launch {
            val steps = 12
            val stepDelay = (durationMs / steps).coerceAtLeast(10L)
            for (i in 1..steps) {
                if (!isActive) return@launch
                val t = i.toFloat() / steps
                val eased = 1f - (1f - t).pow(3)
                val v = (from + (target - from) * eased).coerceIn(0f, 1f)
                currentVoiceVol = v
                try {
                    player.setVolume(v, v)
                } catch (_: Exception) {
                    return@launch
                }
                delay(stepDelay)
            }
        }
    }

    private fun rampBedVolume(target: Float, durationMs: Long, pauseAfter: Boolean) {
        bedRampJob?.cancel()
        val player = bedPlayer ?: return
        val from = currentBedVol
        bedRampJob = scope.launch {
            val steps = 14
            val stepDelay = (durationMs / steps).coerceAtLeast(12L)
            for (i in 1..steps) {
                if (!isActive) return@launch
                val t = i.toFloat() / steps
                val eased = 1f - (1f - t).pow(3)
                val v = (from + (target - from) * eased).coerceIn(0f, 1f)
                currentBedVol = v
                try {
                    player.setVolume(v, v)
                } catch (_: Exception) {
                    return@launch
                }
                delay(stepDelay)
            }
            if (pauseAfter) {
                try {
                    if (player.isPlaying) player.pause()
                } catch (_: Exception) {
                }
            }
        }
    }

    private fun applySpeedInternal(player: MediaPlayer, speed: Float) {
        try {
            val params = player.playbackParams
            params.speed = speed
            player.playbackParams = params
        } catch (_: Exception) {
            // Some emulators/devices can throw if speed is set in certain states; ignore safely
        }
    }

    private fun requestAudioFocus() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val req = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                .setAudioAttributes(audioAttributes)
                .setOnAudioFocusChangeListener(focusChangeListener)
                .build()
            focusRequest = req
            audioManager.requestAudioFocus(req)
        } else {
            @Suppress("DEPRECATION")
            audioManager.requestAudioFocus(
                focusChangeListener,
                AudioManager.STREAM_MUSIC,
                AudioManager.AUDIOFOCUS_GAIN
            )
        }
    }

    private fun abandonAudioFocus() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            focusRequest?.let { audioManager.abandonAudioFocusRequest(it) }
            focusRequest = null
        } else {
            @Suppress("DEPRECATION")
            audioManager.abandonAudioFocus(focusChangeListener)
        }
    }

    private fun releaseVoicePlayer() {
        voiceRampJob?.cancel()
        isVoicePrepared = false
        try {
            voicePlayer?.stop()
        } catch (_: Exception) {
        }
        try {
            voicePlayer?.release()
        } catch (_: Exception) {
        }
        voicePlayer = null
    }

    fun release() {
        voiceRampJob?.cancel()
        bedRampJob?.cancel()
        releaseVoicePlayer()
        isBedPrepared = false
        try {
            bedPlayer?.stop()
        } catch (_: Exception) {
        }
        try {
            bedPlayer?.release()
        } catch (_: Exception) {
        }
        bedPlayer = null
        abandonAudioFocus()
        mediaSession.isActive = false
        mediaSession.release()
    }
}
