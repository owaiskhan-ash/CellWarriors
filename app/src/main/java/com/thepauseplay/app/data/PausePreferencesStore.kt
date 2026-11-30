package com.thepauseplay.app.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.doublePreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.pauseDataStore: DataStore<Preferences> by preferencesDataStore(name = "the_pause_prefs")

data class StoredPausePrefs(
    val listenedKeys: Set<String> = emptySet(),
    val resumeSeriesId: String? = null,
    val resumeChapterNumber: Int? = null,
    val resumeSeconds: Double = 0.0,
    val endAction: EndAction = EndAction.NEXT,
    val playbackRate: Float = 1.0f,
    val bedOn: Boolean = true
)

class PausePreferencesStore(private val context: Context) {
    private object Keys {
        val LISTENED = stringSetPreferencesKey("listened_keys")
        val RESUME_SERIES_ID = stringPreferencesKey("resume_series_id")
        val RESUME_CHAPTER = intPreferencesKey("resume_chapter")
        val RESUME_SECONDS = doublePreferencesKey("resume_seconds")
        val END_ACTION = stringPreferencesKey("end_action")
        val PLAYBACK_RATE = floatPreferencesKey("playback_rate")
        val BED_ON = booleanPreferencesKey("bed_on")
    }

    val prefsFlow: Flow<StoredPausePrefs> = context.pauseDataStore.data.map { prefs ->
        val rate = prefs[Keys.PLAYBACK_RATE] ?: 1.0f
        StoredPausePrefs(
            listenedKeys = prefs[Keys.LISTENED] ?: emptySet(),
            resumeSeriesId = prefs[Keys.RESUME_SERIES_ID],
            resumeChapterNumber = prefs[Keys.RESUME_CHAPTER],
            resumeSeconds = prefs[Keys.RESUME_SECONDS] ?: 0.0,
            endAction = EndAction.fromKey(prefs[Keys.END_ACTION]),
            playbackRate = if (rate in 0.6f..1.5f) rate else 1.0f,
            bedOn = prefs[Keys.BED_ON] ?: true
        )
    }

    suspend fun savePosition(seriesId: String, chapterNumber: Int, seconds: Double) {
        context.pauseDataStore.edit { prefs ->
            prefs[Keys.RESUME_SERIES_ID] = seriesId
            prefs[Keys.RESUME_CHAPTER] = chapterNumber
            prefs[Keys.RESUME_SECONDS] = seconds
        }
    }

    suspend fun markListened(seriesId: String, chapterNumber: Int) {
        val key = PauseFormat.listenedKey(seriesId, chapterNumber)
        context.pauseDataStore.edit { prefs ->
            val current = prefs[Keys.LISTENED] ?: emptySet()
            if (key !in current) {
                prefs[Keys.LISTENED] = current + key
            }
        }
    }

    suspend fun setEndAction(action: EndAction) {
        context.pauseDataStore.edit { prefs ->
            prefs[Keys.END_ACTION] = action.key
        }
    }

    suspend fun setPlaybackRate(rate: Float) {
        context.pauseDataStore.edit { prefs ->
            prefs[Keys.PLAYBACK_RATE] = rate
        }
    }

    suspend fun setBedOn(on: Boolean) {
        context.pauseDataStore.edit { prefs ->
            prefs[Keys.BED_ON] = on
        }
    }

    suspend fun clearHistory() {
        context.pauseDataStore.edit { prefs ->
            prefs.remove(Keys.LISTENED)
            prefs.remove(Keys.RESUME_SERIES_ID)
            prefs.remove(Keys.RESUME_CHAPTER)
            prefs.remove(Keys.RESUME_SECONDS)
        }
    }
}
