package com.thepauseplay.app.ui.screens

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.VolumeOff
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.ChevronLeft
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.FastForward
import androidx.compose.material.icons.rounded.FastRewind
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.material3.ripple
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.thepauseplay.app.R
import com.thepauseplay.app.data.ChapterData
import com.thepauseplay.app.data.CueData
import com.thepauseplay.app.data.EndAction
import com.thepauseplay.app.data.PauseFormat
import com.thepauseplay.app.data.SeriesData
import com.thepauseplay.app.ui.PlayerTimeState
import com.thepauseplay.app.ui.components.AssetImage
import com.thepauseplay.app.ui.components.GlassCard
import com.thepauseplay.app.ui.components.GlassCircleButton
import com.thepauseplay.app.ui.components.PlayRingDisc
import com.thepauseplay.app.ui.components.SpaceBackdrop
import com.thepauseplay.app.ui.theme.PauseColors

private const val SCRIPT_LEAD_SECONDS = 0.9

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ChapterPlayerScreen(
    series: SeriesData,
    chapter: ChapterData,
    playing: Boolean,
    muted: Boolean,
    bedOn: Boolean,
    endAction: EndAction,
    failed: Boolean,
    timeState: PlayerTimeState,
    onBack: () -> Unit,
    onTogglePlay: () -> Unit,
    onRetry: () -> Unit,
    onSeek: (Double) -> Unit,
    onSkip: (Double) -> Unit,
    onCycleEndAction: () -> Unit,
    onToggleMuted: () -> Unit,
    onToggleBed: () -> Unit,
    onPrevChapter: (() -> Unit)?,
    onNextChapter: (() -> Unit)?,
    modifier: Modifier = Modifier
) {
    val accentColor = remember(series.accent) { PauseFormat.parseAccentColor(series.accent) }
    val spokenLength = remember(chapter.duration, chapter.minutes) {
        PauseFormat.spokenLength(chapter.duration).ifEmpty { chapter.minutes }
    }
    val paddedNumber = remember(chapter.number) { chapter.number.toString().padStart(2, '0') }

    // Keep the screen gently awake while playing on the player screen
    val view = LocalView.current
    DisposableEffect(view, playing) {
        val previous = view.keepScreenOn
        view.keepScreenOn = playing
        onDispose {
            view.keepScreenOn = previous
        }
    }

    Box(modifier = modifier.fillMaxSize()) {
        SpaceBackdrop(
            imageAsset = series.backdrop,
            mobileImageAsset = series.backdropMobile
        )

        Box(
            contentAlignment = Alignment.TopCenter,
            modifier = Modifier.fillMaxSize()
        ) {
            Column(
                verticalArrangement = Arrangement.spacedBy(18.dp),
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 760.dp)
                    .verticalScroll(rememberScrollState())
                    .statusBarsPadding()
                    .navigationBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 16.dp)
            ) {
                // Header
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier
                            .minimumInteractiveComponentSize()
                            .clip(RoundedCornerShape(999.dp))
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = ripple(color = Color.White),
                                onClick = onBack
                            )
                            .padding(horizontal = 6.dp, vertical = 8.dp)
                            .testTag("player_back_button")
                    ) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                            contentDescription = stringResource(R.string.cd_back),
                            tint = Color.White.copy(alpha = 0.65f),
                            modifier = Modifier.size(18.dp)
                        )
                        Text(
                            text = series.title.uppercase(),
                            style = MaterialTheme.typography.labelMedium.copy(
                                fontSize = 11.sp,
                                letterSpacing = 2.0.sp
                            ),
                            color = Color.White.copy(alpha = 0.65f)
                        )
                    }

                    Text(
                        text = stringResource(
                            R.string.label_chapter_counter,
                            paddedNumber,
                            series.chapters.size
                        ).uppercase(),
                        style = MaterialTheme.typography.labelSmall.copy(
                            fontSize = 10.sp,
                            letterSpacing = 1.8.sp,
                            fontFeatureSettings = "tnum"
                        ),
                        color = Color.White.copy(alpha = 0.52f)
                    )
                }

                // Main Glass Player Card
                GlassCard(
                    shape = RoundedCornerShape(32.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        verticalArrangement = Arrangement.spacedBy(18.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(20.dp)
                    ) {
                        // Title + Series Cover Row
                        Row(
                            verticalAlignment = Alignment.Top,
                            horizontalArrangement = Arrangement.SpaceBetween,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(
                                verticalArrangement = Arrangement.spacedBy(5.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .padding(end = 12.dp)
                            ) {
                                Text(
                                    text = stringResource(
                                        R.string.label_series_chapter,
                                        series.title,
                                        chapter.number
                                    ).uppercase(),
                                    style = MaterialTheme.typography.labelSmall.copy(
                                        fontSize = 10.sp,
                                        letterSpacing = 2.2.sp
                                    ),
                                    color = accentColor.copy(alpha = 0.88f)
                                )
                                Text(
                                    text = chapter.title,
                                    style = MaterialTheme.typography.headlineMedium,
                                    color = Color.White
                                )
                                Text(
                                    text = if (failed) {
                                        stringResource(R.string.label_audio_error)
                                    } else {
                                        stringResource(R.string.label_voiced_spoken, spokenLength)
                                    },
                                    style = MaterialTheme.typography.bodySmall.copy(fontSize = 12.sp),
                                    color = if (failed) PauseColors.WarmAmber else Color.White.copy(alpha = 0.55f),
                                    modifier = if (failed) {
                                        Modifier.clickable(onClick = onRetry)
                                    } else {
                                        Modifier
                                    }
                                )
                            }

                            AssetImage(
                                assetPath = series.cover,
                                contentDescription = stringResource(
                                    R.string.cd_series_cover,
                                    series.title
                                ),
                                modifier = Modifier
                                    .size(56.dp)
                                    .clip(RoundedCornerShape(16.dp))
                                    .border(1.dp, Color(0x1CFFFFFF), RoundedCornerShape(16.dp))
                            )
                        }

                        // Hero Chapter Still
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .aspectRatio(16f / 10f)
                                .clip(RoundedCornerShape(22.dp))
                                .border(1.dp, Color(0x14FFFFFF), RoundedCornerShape(22.dp))
                        ) {
                            AssetImage(
                                assetPath = chapter.still,
                                contentDescription = stringResource(
                                    R.string.cd_chapter_still,
                                    chapter.number,
                                    chapter.title
                                ),
                                modifier = Modifier.fillMaxSize()
                            )
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .background(
                                        Brush.verticalGradient(
                                            0f to Color(0x1A03060C),
                                            0.38f to Color.Transparent,
                                            1f to Color(0xC203060C)
                                        )
                                    )
                            )
                            Row(
                                verticalAlignment = Alignment.Bottom,
                                horizontalArrangement = Arrangement.SpaceBetween,
                                modifier = Modifier
                                    .align(Alignment.BottomCenter)
                                    .fillMaxWidth()
                                    .padding(16.dp)
                            ) {
                                Column(
                                    verticalArrangement = Arrangement.spacedBy(3.dp),
                                    modifier = Modifier
                                        .weight(1f)
                                        .padding(end = 10.dp)
                                ) {
                                    Text(
                                        text = stringResource(
                                            R.string.label_series_chapter_padded,
                                            series.title,
                                            paddedNumber
                                        ).uppercase(),
                                        style = MaterialTheme.typography.labelSmall.copy(
                                            fontSize = 9.sp,
                                            letterSpacing = 2.0.sp
                                        ),
                                        color = accentColor.copy(alpha = 0.88f)
                                    )
                                    Text(
                                        text = chapter.title,
                                        style = MaterialTheme.typography.headlineSmall.copy(
                                            fontSize = 19.sp
                                        ),
                                        color = Color.White,
                                        maxLines = 2,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                                Text(
                                    text = spokenLength.uppercase(),
                                    style = MaterialTheme.typography.labelSmall.copy(
                                        fontSize = 9.sp,
                                        letterSpacing = 1.5.sp
                                    ),
                                    color = Color.White.copy(alpha = 0.52f)
                                )
                            }
                        }

                        // Interactive Progress Bar
                        ChapterSeekBar(
                            elapsed = timeState.elapsed,
                            duration = timeState.duration,
                            onSeek = onSeek
                        )

                        // Transport Row
                        val progressFraction = if (timeState.duration > 0.0) {
                            (timeState.elapsed / timeState.duration).toFloat().coerceIn(0f, 1f)
                        } else {
                            0f
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(26.dp, Alignment.CenterHorizontally),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            GlassCircleButton(
                                onClick = { onSkip(-15.0) },
                                size = 52.dp,
                                modifier = Modifier.testTag("player_rewind_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.FastRewind,
                                    contentDescription = stringResource(R.string.cd_rewind_15),
                                    tint = Color.White.copy(alpha = 0.88f),
                                    modifier = Modifier.size(22.dp)
                                )
                            }

                            PlayRingDisc(
                                progress = progressFraction,
                                accentColor = accentColor,
                                onClick = onTogglePlay,
                                discModifier = Modifier.testTag("player_play_pause_button")
                            ) {
                                Icon(
                                    imageVector = if (playing) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                                    contentDescription = stringResource(
                                        if (playing) R.string.cd_pause else R.string.cd_play
                                    ),
                                    tint = PauseColors.PlayDiscIcon,
                                    modifier = Modifier.size(34.dp)
                                )
                            }

                            GlassCircleButton(
                                onClick = { onSkip(15.0) },
                                size = 52.dp,
                                modifier = Modifier.testTag("player_forward_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.FastForward,
                                    contentDescription = stringResource(R.string.cd_forward_15),
                                    tint = Color.White.copy(alpha = 0.88f),
                                    modifier = Modifier.size(22.dp)
                                )
                            }
                        }

                        HorizontalDivider(color = Color(0x14FFFFFF))

                        // Secondary Controls Row
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            FlowRow(
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                // End action cycle button
                                Surface(
                                    onClick = onCycleEndAction,
                                    shape = RoundedCornerShape(999.dp),
                                    color = Color(0x0DFFFFFF),
                                    border = BorderStroke(1.dp, Color(0x1AFFFFFF)),
                                    modifier = Modifier
                                        .minimumInteractiveComponentSize()
                                        .testTag("player_end_action_button")
                                ) {
                                    Text(
                                        text = stringResource(
                                            R.string.label_end_action,
                                            endAction.key
                                        ).uppercase(),
                                        style = MaterialTheme.typography.labelSmall.copy(
                                            fontSize = 9.5.sp,
                                            letterSpacing = 1.4.sp
                                        ),
                                        color = Color.White.copy(alpha = 0.65f),
                                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp)
                                    )
                                }

                                // Mute toggle
                                GlassCircleButton(
                                    onClick = onToggleMuted,
                                    size = 40.dp,
                                    modifier = Modifier.testTag("player_mute_button")
                                ) {
                                    Icon(
                                        imageVector = if (muted) {
                                            Icons.AutoMirrored.Rounded.VolumeOff
                                        } else {
                                            Icons.AutoMirrored.Rounded.VolumeUp
                                        },
                                        contentDescription = stringResource(
                                            if (muted) R.string.cd_unmute else R.string.cd_mute
                                        ),
                                        tint = Color.White.copy(alpha = if (muted) 0.45f else 0.85f),
                                        modifier = Modifier.size(18.dp)
                                    )
                                }

                                // Space bed toggle
                                Surface(
                                    onClick = onToggleBed,
                                    shape = RoundedCornerShape(999.dp),
                                    color = if (bedOn) Color(0x21FFFFFF) else Color.Transparent,
                                    border = if (bedOn) BorderStroke(1.dp, Color(0x2BFFFFFF)) else null,
                                    modifier = Modifier
                                        .minimumInteractiveComponentSize()
                                        .testTag("player_space_bed_button")
                                ) {
                                    Text(
                                        text = stringResource(R.string.label_space_bed).uppercase(),
                                        style = MaterialTheme.typography.labelSmall.copy(
                                            fontSize = 9.5.sp,
                                            letterSpacing = 1.5.sp
                                        ),
                                        color = Color.White.copy(alpha = if (bedOn) 0.95f else 0.42f),
                                        modifier = Modifier.padding(horizontal = 13.dp, vertical = 10.dp)
                                    )
                                }
                            }

                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                GlassCircleButton(
                                    onClick = { onPrevChapter?.invoke() },
                                    enabled = onPrevChapter != null,
                                    size = 40.dp,
                                    modifier = Modifier.testTag("player_prev_chapter_button")
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.ChevronLeft,
                                        contentDescription = stringResource(R.string.cd_prev_chapter),
                                        tint = Color.White.copy(alpha = 0.85f),
                                        modifier = Modifier.size(20.dp)
                                    )
                                }

                                GlassCircleButton(
                                    onClick = { onNextChapter?.invoke() },
                                    enabled = onNextChapter != null,
                                    size = 40.dp,
                                    modifier = Modifier.testTag("player_next_chapter_button")
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.ChevronRight,
                                        contentDescription = stringResource(R.string.cd_next_chapter),
                                        tint = Color.White.copy(alpha = 0.85f),
                                        modifier = Modifier.size(20.dp)
                                    )
                                }
                            }
                        }
                    }
                }

                // Synchronized Script Card
                ScriptPanelCard(
                    cues = chapter.cues,
                    elapsed = timeState.elapsed,
                    activeCue = timeState.activeCue,
                    onJumpToCue = { cueStart -> onSeek(cueStart) }
                )

                Spacer(modifier = Modifier.height(24.dp))
            }
        }
    }
}

@Composable
private fun ChapterSeekBar(
    elapsed: Double,
    duration: Double,
    onSeek: (Double) -> Unit
) {
    var barWidthPx by remember { mutableFloatStateOf(1f) }
    val progress = if (duration > 0.0) (elapsed / duration).toFloat().coerceIn(0f, 1f) else 0f

    Column(
        verticalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Box(
            contentAlignment = Alignment.CenterStart,
            modifier = Modifier
                .fillMaxWidth()
                .height(30.dp)
                .onSizeChanged { barWidthPx = it.width.toFloat().coerceAtLeast(1f) }
                .pointerInput(duration) {
                    detectTapGestures { offset ->
                        if (duration > 0.0) {
                            val pct = (offset.x / barWidthPx).coerceIn(0f, 1f)
                            onSeek(pct * duration)
                        }
                    }
                }
                .pointerInput(duration) {
                    detectHorizontalDragGestures { change, _ ->
                        change.consume()
                        if (duration > 0.0) {
                            val pct = (change.position.x / barWidthPx).coerceIn(0f, 1f)
                            onSeek(pct * duration)
                        }
                    }
                }
                .testTag("player_seek_bar")
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(6.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(Color(0x1FFFFFFF))
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxHeight()
                        .fillMaxWidth(progress)
                        .clip(RoundedCornerShape(999.dp))
                        .background(
                            Brush.horizontalGradient(
                                colors = listOf(
                                    PauseColors.WarmAmber.copy(alpha = 0.7f),
                                    Color.White
                                )
                            )
                        )
                )
            }
        }

        Row(
            horizontalArrangement = Arrangement.SpaceBetween,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = PauseFormat.formatElapsed(elapsed),
                style = MaterialTheme.typography.bodySmall.copy(
                    fontSize = 11.sp,
                    letterSpacing = 1.2.sp,
                    fontFeatureSettings = "tnum"
                ),
                color = Color.White.copy(alpha = 0.52f)
            )
            Text(
                text = PauseFormat.formatElapsed(duration),
                style = MaterialTheme.typography.bodySmall.copy(
                    fontSize = 11.sp,
                    letterSpacing = 1.2.sp,
                    fontFeatureSettings = "tnum"
                ),
                color = Color.White.copy(alpha = 0.52f)
            )
        }
    }
}

@Composable
private fun ScriptPanelCard(
    cues: List<CueData>,
    elapsed: Double,
    activeCue: Int,
    onJumpToCue: (Double) -> Unit
) {
    val listState = rememberLazyListState()

    val leadCue = remember(elapsed, cues, activeCue) {
        if (cues.isEmpty()) {
            activeCue
        } else {
            var found = cues.lastIndex
            for (i in cues.indices) {
                if (elapsed < cues[i].start - SCRIPT_LEAD_SECONDS) {
                    found = (i - 1).coerceAtLeast(0)
                    break
                }
            }
            found
        }
    }

    LaunchedEffect(leadCue, cues.size) {
        if (leadCue in cues.indices) {
            val targetIndex = (leadCue - 1).coerceAtLeast(0)
            listState.animateScrollToItem(index = targetIndex)
        }
    }

    GlassCard(
        shape = RoundedCornerShape(26.dp),
        modifier = Modifier
            .fillMaxWidth()
            .testTag("player_script_card")
    ) {
        Column(
            verticalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier
                .fillMaxWidth()
                .padding(18.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = stringResource(R.string.label_script).uppercase(),
                    style = MaterialTheme.typography.labelMedium,
                    color = Color.White.copy(alpha = 0.55f)
                )
                Text(
                    text = stringResource(R.string.label_script_lines, cues.size).uppercase(),
                    style = MaterialTheme.typography.labelSmall.copy(letterSpacing = 1.6.sp),
                    color = Color.White.copy(alpha = 0.45f)
                )
            }

            LazyColumn(
                state = listState,
                verticalArrangement = Arrangement.spacedBy(6.dp),
                contentPadding = PaddingValues(vertical = 4.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 180.dp, max = 320.dp)
            ) {
                itemsIndexed(cues) { index, cue ->
                    val isActive = index == activeCue
                    val bgColor by animateColorAsState(
                        targetValue = if (isActive) Color(0x18FFFFFF) else Color.Transparent,
                        animationSpec = tween(durationMillis = 450),
                        label = "cueBg"
                    )
                    val textColor by animateColorAsState(
                        targetValue = if (isActive) Color.White else Color.White.copy(alpha = 0.42f),
                        animationSpec = tween(durationMillis = 450),
                        label = "cueText"
                    )

                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(bgColor)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = ripple(color = Color.White),
                                onClick = { onJumpToCue(cue.start) }
                            )
                            .padding(horizontal = 11.dp, vertical = 8.dp)
                            .testTag("script_cue_$index")
                    ) {
                        Text(
                            text = cue.text,
                            style = MaterialTheme.typography.bodyMedium.copy(
                                fontSize = 13.sp,
                                lineHeight = 20.5.sp,
                                fontWeight = if (isActive) FontWeight.Medium else FontWeight.Normal
                            ),
                            color = textColor
                        )
                    }
                }
            }
        }
    }
}
