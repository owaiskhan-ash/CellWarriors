package com.thepauseplay.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.material3.ripple
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.thepauseplay.app.R
import com.thepauseplay.app.data.ChapterData
import com.thepauseplay.app.data.PauseFormat
import com.thepauseplay.app.data.SeriesData
import com.thepauseplay.app.ui.components.AssetImage
import com.thepauseplay.app.ui.components.GlassCard
import com.thepauseplay.app.ui.components.SpaceBackdrop
import com.thepauseplay.app.ui.theme.PauseColors

@Composable
fun SeriesScreen(
    series: SeriesData,
    listenedKeys: Set<String>,
    onBack: () -> Unit,
    onOpenChapter: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val accentColor = remember(series.accent) { PauseFormat.parseAccentColor(series.accent) }
    val heardCount = remember(series.id, listenedKeys) {
        val prefix = "${series.id}:"
        listenedKeys.count { it.startsWith(prefix) }
    }
    val nextUnheardChapter = remember(series, listenedKeys) {
        series.chapters.firstOrNull { ch ->
            PauseFormat.listenedKey(series.id, ch.number) !in listenedKeys
        }?.number ?: series.chapters.firstOrNull()?.number ?: 1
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
            LazyColumn(
                contentPadding = PaddingValues(
                    start = 16.dp,
                    end = 16.dp,
                    top = 16.dp,
                    bottom = 112.dp
                ),
                verticalArrangement = Arrangement.spacedBy(20.dp),
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 720.dp)
                    .statusBarsPadding()
                    .navigationBarsPadding()
            ) {
                // Header
                item(key = "series_top_bar") {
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
                                .testTag("series_back_button")
                        ) {
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                                contentDescription = stringResource(R.string.cd_back),
                                tint = Color.White.copy(alpha = 0.65f),
                                modifier = Modifier.size(18.dp)
                            )
                            Text(
                                text = stringResource(R.string.nav_back_series).uppercase(),
                                style = MaterialTheme.typography.labelMedium.copy(
                                    fontSize = 11.sp,
                                    letterSpacing = 2.0.sp
                                ),
                                color = Color.White.copy(alpha = 0.65f)
                            )
                        }

                        Text(
                            text = stringResource(
                                R.string.chapters_heard,
                                heardCount,
                                series.chapters.size
                            ).uppercase(),
                            style = MaterialTheme.typography.labelSmall.copy(
                                fontSize = 10.sp,
                                letterSpacing = 1.8.sp
                            ),
                            color = Color.White.copy(alpha = 0.52f)
                        )
                    }
                }

                // Series Hero
                item(key = "series_hero") {
                    Row(
                        verticalAlignment = Alignment.Top,
                        horizontalArrangement = Arrangement.spacedBy(16.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        AssetImage(
                            assetPath = series.cover,
                            contentDescription = stringResource(
                                R.string.cd_series_cover,
                                series.title
                            ),
                            modifier = Modifier
                                .size(104.dp)
                                .clip(RoundedCornerShape(20.dp))
                                .border(1.dp, Color(0x1CFFFFFF), RoundedCornerShape(20.dp))
                        )

                        Column(
                            verticalArrangement = Arrangement.spacedBy(6.dp),
                            modifier = Modifier.weight(1f)
                        ) {
                            Text(
                                text = stringResource(
                                    R.string.series_ordinal,
                                    series.ordinal
                                ).uppercase(),
                                style = MaterialTheme.typography.labelSmall.copy(
                                    fontSize = 10.sp,
                                    letterSpacing = 2.2.sp
                                ),
                                color = accentColor.copy(alpha = 0.88f)
                            )
                            Text(
                                text = series.title,
                                style = MaterialTheme.typography.displaySmall,
                                color = Color.White
                            )
                            Text(
                                text = series.blurb,
                                style = MaterialTheme.typography.bodySmall.copy(
                                    fontSize = 12.5.sp,
                                    lineHeight = 19.sp
                                ),
                                color = Color.White.copy(alpha = 0.58f)
                            )
                        }
                    }
                }

                // Primary CTA Pill
                item(key = "series_cta") {
                    Surface(
                        onClick = { onOpenChapter(nextUnheardChapter) },
                        shape = RoundedCornerShape(999.dp),
                        color = Color.White,
                        contentColor = Color(0xFF0D1A29),
                        shadowElevation = 10.dp,
                        modifier = Modifier.testTag("series_primary_play_button")
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            modifier = Modifier.padding(horizontal = 20.dp, vertical = 12.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.PlayArrow,
                                contentDescription = null,
                                modifier = Modifier.size(18.dp)
                            )
                            Text(
                                text = stringResource(
                                    if (heardCount > 0) R.string.cta_keep_listening
                                    else R.string.cta_start_chapter_one
                                ),
                                style = MaterialTheme.typography.titleSmall.copy(
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold
                                )
                            )
                        }
                    }
                }

                // Chapter List Glass Card
                item(key = "chapter_list_card") {
                    GlassCard(
                        shape = RoundedCornerShape(28.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(10.dp)
                        ) {
                            series.chapters.forEach { chapter ->
                                val isDone = PauseFormat.listenedKey(
                                    series.id,
                                    chapter.number
                                ) in listenedKeys
                                ChapterRowItem(
                                    chapter = chapter,
                                    isListened = isDone,
                                    onClick = { onOpenChapter(chapter.number) }
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ChapterRowItem(
    chapter: ChapterData,
    isListened: Boolean,
    onClick: () -> Unit
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp))
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = ripple(color = Color.White),
                onClick = onClick
            )
            .padding(horizontal = 10.dp, vertical = 11.dp)
            .testTag("chapter_row_${chapter.number}")
    ) {
        Box(modifier = Modifier.size(width = 76.dp, height = 48.dp)) {
            AssetImage(
                assetPath = chapter.still,
                contentDescription = stringResource(
                    R.string.cd_chapter_still,
                    chapter.number,
                    chapter.title
                ),
                modifier = Modifier
                    .fillMaxSize()
                    .clip(RoundedCornerShape(12.dp))
                    .border(1.dp, Color(0x1CFFFFFF), RoundedCornerShape(12.dp))
                    .alpha(if (isListened) 0.7f else 1f)
            )
            if (isListened) {
                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .offset(x = 3.dp, y = 3.dp)
                        .size(18.dp)
                        .clip(CircleShape)
                        .background(PauseColors.SolarGold)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Check,
                        contentDescription = stringResource(R.string.label_listened),
                        tint = PauseColors.CheckIconDark,
                        modifier = Modifier.size(12.dp)
                    )
                }
            }
        }

        Text(
            text = chapter.number.toString().padStart(2, '0'),
            style = MaterialTheme.typography.bodySmall.copy(
                fontSize = 12.sp,
                fontWeight = FontWeight.Medium,
                fontFeatureSettings = "tnum"
            ),
            color = Color.White.copy(alpha = 0.48f),
            modifier = Modifier.width(22.dp)
        )

        Column(
            verticalArrangement = Arrangement.spacedBy(3.dp),
            modifier = Modifier.weight(1f)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = chapter.title,
                    style = MaterialTheme.typography.titleSmall,
                    color = Color.White,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f, fill = false)
                )
                if (isListened) {
                    Text(
                        text = stringResource(R.string.label_listened).uppercase(),
                        style = MaterialTheme.typography.labelSmall.copy(
                            fontSize = 8.5.sp,
                            letterSpacing = 1.4.sp
                        ),
                        color = PauseColors.WarmAmber.copy(alpha = 0.85f)
                    )
                }
            }

            val runtime = PauseFormat.clockLength(chapter.duration)
            Text(
                text = stringResource(R.string.label_voiced_clock, runtime).uppercase(),
                style = MaterialTheme.typography.labelSmall.copy(
                    fontSize = 10.sp,
                    letterSpacing = 1.3.sp,
                    fontWeight = FontWeight.Normal
                ),
                color = Color.White.copy(alpha = 0.5f)
            )
        }

        Icon(
            imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
            contentDescription = null,
            tint = Color.White.copy(alpha = 0.42f),
            modifier = Modifier.size(18.dp)
        )
    }
}
