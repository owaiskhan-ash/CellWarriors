package com.thepauseplay.app.data

import androidx.compose.ui.graphics.Color
import kotlinx.serialization.Serializable
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

@Serializable
data class CatalogRoot(
    val series: List<SeriesData>
)

@Serializable
data class SeriesData(
    val id: String,
    val ordinal: String,
    val title: String,
    val subtitle: String,
    val blurb: String,
    val cover: String,
    val backdrop: String,
    val backdropMobile: String,
    val accent: String,
    val chapters: List<ChapterData>
) {
    fun chapterByNumber(number: Int): ChapterData =
        chapters.firstOrNull { it.number == number } ?: chapters.first()
}

@Serializable
data class ChapterData(
    val slug: String,
    val number: Int,
    val title: String,
    val minutes: String,
    val duration: Double,
    val track: String,
    val still: String,
    val cues: List<CueData>
)

@Serializable
data class CueData(
    val text: String,
    val start: Double,
    val end: Double
)

enum class EndAction(val key: String) {
    NEXT("next"),
    REPEAT("repeat"),
    STOP("stop");

    fun nextCycle(): EndAction = when (this) {
        NEXT -> REPEAT
        REPEAT -> STOP
        STOP -> NEXT
    }

    companion object {
        fun fromKey(key: String?): EndAction =
            entries.firstOrNull { it.key == key } ?: NEXT
    }
}

data class ResumePoint(
    val seriesId: String,
    val chapterNumber: Int,
    val seconds: Double,
    val duration: Double
) {
    val progressFraction: Float
        get() = if (duration > 0.0) (seconds / duration).toFloat().coerceIn(0f, 1f) else 0f
}

object PauseFormat {
    private const val HEARD_AT = 0.9
    private const val HEARD_TAIL_SECONDS = 45.0

    fun listenedKey(seriesId: String, chapterNumber: Int): String = "$seriesId:$chapterNumber"

    fun isHeard(elapsedSeconds: Double, durationSeconds: Double): Boolean {
        if (durationSeconds < 5.0) return false
        val threshold = min(durationSeconds * HEARD_AT, durationSeconds - HEARD_TAIL_SECONDS)
        return elapsedSeconds >= threshold
    }

    fun clockLength(durationSeconds: Double): String {
        if (!durationSeconds.isFinite() || durationSeconds <= 0.0) return ""
        val total = durationSeconds.roundToInt()
        val m = total / 60
        val s = total % 60
        return "$m:${s.toString().padStart(2, '0')}"
    }

    fun spokenLength(durationSeconds: Double): String {
        if (!durationSeconds.isFinite() || durationSeconds <= 0.0) return ""
        val total = durationSeconds.roundToInt()
        val m = total / 60
        val s = total % 60
        return when {
            m == 0 -> "$s sec"
            s == 0 -> "$m min"
            else -> "$m min ${s.toString().padStart(2, '0')} sec"
        }
    }

    fun formatElapsed(seconds: Double): String {
        val safe = if (!seconds.isFinite() || seconds < 0.0) 0.0 else seconds
        val m = floor(safe / 60.0).toInt()
        val s = floor(safe % 60.0).toInt()
        return "$m:${s.toString().padStart(2, '0')}"
    }

    fun timeLeft(point: ResumePoint): String {
        val left = max(0.0, point.duration - point.seconds)
        val total = left.roundToInt()
        val m = total / 60
        val s = total % 60
        return "$m:${s.toString().padStart(2, '0')} left"
    }

    fun heardSoFar(point: ResumePoint): String {
        val total = point.seconds.roundToInt().coerceAtLeast(0)
        val m = total / 60
        val s = total % 60
        return "$m:${s.toString().padStart(2, '0')}"
    }

    fun parseAccentColor(hex: String): Color {
        return try {
            val clean = hex.removePrefix("#")
            val parsed = clean.toLong(16)
            Color((0xFF000000L or parsed).toInt())
        } catch (_: Exception) {
            Color(0xFFFFB070)
        }
    }
}
