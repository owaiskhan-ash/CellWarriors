package com.thepauseplay.app.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.ripple
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.thepauseplay.app.R
import com.thepauseplay.app.data.PauseFormat
import com.thepauseplay.app.data.ResumePoint
import com.thepauseplay.app.data.SeriesData
import com.thepauseplay.app.ui.components.AssetImage
import com.thepauseplay.app.ui.components.GlassCard
import com.thepauseplay.app.ui.components.GlassCircleButton
import com.thepauseplay.app.ui.components.PulsingStarDot
import com.thepauseplay.app.ui.components.SpaceBackdrop
import com.thepauseplay.app.ui.theme.PauseColors

@Composable
fun HomeScreen(
    seriesList: List<SeriesData>,
    listenedKeys: Set<String>,
    resumePoint: ResumePoint?,
    onOpenSeries: (String) -> Unit,
    onOpenChapter: (String, Int) -> Unit,
    onOpenSettings: () -> Unit,
    modifier: Modifier = Modifier
) {
    val nothingHeard = resumePoint == null && listenedKeys.isEmpty()

    Box(modifier = modifier.fillMaxSize()) {
        SpaceBackdrop(
            imageAsset = "space/sky.jpg",
            mobileImageAsset = "space/sky-mobile.jpg"
        )

        BoxWithConstraints(
            contentAlignment = Alignment.TopCenter,
            modifier = Modifier.fillMaxSize()
        ) {
            val columns = when {
                maxWidth >= 840.dp -> 4
                maxWidth >= 600.dp -> 3
                else -> 2
            }

            LazyVerticalGrid(
                columns = GridCells.Fixed(columns),
                contentPadding = PaddingValues(
                    start = 16.dp,
                    end = 16.dp,
                    top = 20.dp,
                    bottom = 112.dp
                ),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 960.dp)
                    .statusBarsPadding()
                    .navigationBarsPadding()
            ) {
                // Header
                item(span = { GridItemSpan(columns) }, key = "header") {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 14.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            PulsingStarDot()
                            Text(
                                text = stringResource(R.string.app_name).uppercase(),
                                style = MaterialTheme.typography.labelMedium.copy(
                                    fontSize = 13.sp,
                                    letterSpacing = 3.2.sp
                                ),
                                color = Color.White
                            )
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Surface(
                                shape = RoundedCornerShape(999.dp),
                                color = Color(0x0FFFFFFF),
                                border = BorderStroke(1.dp, Color(0x1AFFFFFF))
                            ) {
                                Text(
                                    text = stringResource(
                                        R.string.series_count_badge,
                                        seriesList.size
                                    ).uppercase(),
                                    style = MaterialTheme.typography.labelSmall.copy(
                                        fontSize = 10.sp,
                                        letterSpacing = 1.6.sp
                                    ),
                                    color = Color.White.copy(alpha = 0.58f),
                                    modifier = Modifier.padding(horizontal = 13.dp, vertical = 8.dp)
                                )
                            }

                            GlassCircleButton(
                                onClick = onOpenSettings,
                                size = 40.dp,
                                modifier = Modifier.testTag("home_settings_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.Settings,
                                    contentDescription = stringResource(R.string.cd_settings),
                                    tint = Color.White.copy(alpha = 0.72f),
                                    modifier = Modifier.size(18.dp)
                                )
                            }
                        }
                    }
                }

                // Continue Listening Card
                if (resumePoint != null) {
                    val resumeSeries = seriesList.firstOrNull { it.id == resumePoint.seriesId }
                    val resumeChapter = resumeSeries?.chapters?.firstOrNull {
                        it.number == resumePoint.chapterNumber
                    }
                    if (resumeSeries != null && resumeChapter != null) {
                        item(span = { GridItemSpan(columns) }, key = "continue_card") {
                            ContinueListeningSection(
                                series = resumeSeries,
                                chapterTitle = resumeChapter.title,
                                chapterStill = resumeChapter.still,
                                point = resumePoint,
                                onOpen = { onOpenChapter(resumeSeries.id, resumePoint.chapterNumber) }
                            )
                        }
                    }
                }

                // Series section header
                item(span = { GridItemSpan(columns) }, key = "series_header") {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 4.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = stringResource(R.string.section_series).uppercase(),
                            style = MaterialTheme.typography.labelMedium,
                            color = Color.White.copy(alpha = 0.55f)
                        )
                        Text(
                            text = stringResource(R.string.choose_to_listen).uppercase(),
                            style = MaterialTheme.typography.labelSmall.copy(letterSpacing = 1.6.sp),
                            color = Color.White.copy(alpha = 0.48f)
                        )
                    }
                }

                // Series Cards Grid
                items(items = seriesList, key = { it.id }) { series ->
                    val prefix = "${series.id}:"
                    val heard = listenedKeys.count { it.startsWith(prefix) }
                    SeriesGridCard(
                        series = series,
                        heardCount = heard,
                        onClick = { onOpenSeries(series.id) }
                    )
                }

                // First-launch quiet intro card
                if (nothingHeard) {
                    item(span = { GridItemSpan(columns) }, key = "intro_card") {
                        Surface(
                            shape = RoundedCornerShape(22.dp),
                            color = Color(0x08FFFFFF),
                            border = BorderStroke(1.dp, Color(0x14FFFFFF)),
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(top = 12.dp)
                        ) {
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.spacedBy(6.dp),
                                modifier = Modifier.padding(horizontal = 20.dp, vertical = 18.dp)
                            ) {
                                Text(
                                    text = stringResource(R.string.intro_body),
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = Color.White.copy(alpha = 0.58f),
                                    textAlign = TextAlign.Center
                                )
                                Text(
                                    text = stringResource(R.string.intro_cta).uppercase(),
                                    style = MaterialTheme.typography.labelSmall.copy(
                                        fontSize = 10.5.sp,
                                        letterSpacing = 1.8.sp
                                    ),
                                    color = Color.White.copy(alpha = 0.45f)
                                )
                            }
                        }
                    }
                }

                // Footer tagline
                item(span = { GridItemSpan(columns) }, key = "tagline") {
                    Text(
                        text = stringResource(R.string.tagline).uppercase(),
                        style = MaterialTheme.typography.labelSmall.copy(
                            fontSize = 10.5.sp,
                            letterSpacing = 2.0.sp
                        ),
                        color = Color.White.copy(alpha = 0.45f),
                        textAlign = TextAlign.Center,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 16.dp, bottom = 8.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun ContinueListeningSection(
    series: SeriesData,
    chapterTitle: String,
    chapterStill: String,
    point: ResumePoint,
    onOpen: () -> Unit
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(10.dp),
        modifier = Modifier
            .fillMaxWidth()
            .padding(bottom = 10.dp)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 4.dp)
        ) {
            Text(
                text = stringResource(R.string.section_continue).uppercase(),
                style = MaterialTheme.typography.labelMedium,
                color = Color.White.copy(alpha = 0.55f)
            )
            Text(
                text = stringResource(
                    R.string.heard_so_far_in,
                    PauseFormat.heardSoFar(point)
                ).uppercase(),
                style = MaterialTheme.typography.labelSmall.copy(letterSpacing = 1.6.sp),
                color = Color.White.copy(alpha = 0.5f)
            )
        }

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(92.dp)
                .clip(RoundedCornerShape(22.dp))
                .background(Color(0x0DFFFFFF))
                .border(1.dp, Color(0x1AFFFFFF), RoundedCornerShape(22.dp))
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = ripple(color = Color.White),
                    onClick = onOpen
                )
                .testTag("home_continue_card")
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.fillMaxSize()
            ) {
                Box(
                    modifier = Modifier
                        .width(108.dp)
                        .fillMaxHeight()
                ) {
                    AssetImage(
                        assetPath = chapterStill,
                        contentDescription = stringResource(
                            R.string.cd_chapter_still,
                            point.chapterNumber,
                            chapterTitle
                        ),
                        modifier = Modifier.fillMaxSize()
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(
                                Brush.horizontalGradient(
                                    0.55f to Color.Transparent,
                                    1f to Color(0x8C03060C)
                                )
                            )
                    )
                }

                Column(
                    verticalArrangement = Arrangement.spacedBy(3.dp),
                    modifier = Modifier
                        .weight(1f)
                        .padding(horizontal = 14.dp)
                ) {
                    Text(
                        text = stringResource(
                            R.string.label_series_chapter,
                            series.title,
                            point.chapterNumber
                        ).uppercase(),
                        style = MaterialTheme.typography.labelSmall.copy(
                            fontSize = 9.sp,
                            letterSpacing = 1.8.sp
                        ),
                        color = PauseColors.WarmAmber.copy(alpha = 0.85f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = chapterTitle,
                        style = MaterialTheme.typography.titleMedium.copy(
                            fontWeight = FontWeight.Light,
                            fontSize = 16.sp
                        ),
                        color = Color.White,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = PauseFormat.timeLeft(point),
                        style = MaterialTheme.typography.bodySmall,
                        color = Color.White.copy(alpha = 0.55f)
                    )
                }

                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier
                        .padding(end = 14.dp)
                        .size(44.dp)
                        .clip(CircleShape)
                        .background(PauseColors.PlayDiscBg)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.PlayArrow,
                        contentDescription = stringResource(R.string.cd_play),
                        tint = PauseColors.PlayDiscIcon,
                        modifier = Modifier.size(22.dp)
                    )
                }
            }

            // Hairline position bar pinned to bottom edge
            Box(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
                    .height(2.dp)
                    .background(Color(0x14FFFFFF))
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxHeight()
                        .fillMaxWidth(point.progressFraction)
                        .background(
                            Brush.horizontalGradient(
                                colors = listOf(
                                    PauseColors.WarmAmber.copy(alpha = 0.85f),
                                    Color.White.copy(alpha = 0.95f)
                                )
                            )
                        )
                )
            }
        }
    }
}

@Composable
private fun SeriesGridCard(
    series: SeriesData,
    heardCount: Int,
    onClick: () -> Unit
) {
    val shape = RoundedCornerShape(24.dp)
    GlassCard(
        shape = shape,
        containerColor = Color(0xFF0A101B),
        modifier = Modifier
            .fillMaxWidth()
            .aspectRatio(4f / 5f)
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = ripple(color = Color.White),
                onClick = onClick
            )
            .testTag("series_card_${series.id}")
    ) {
        AssetImage(
            assetPath = series.cover,
            contentDescription = stringResource(R.string.cd_series_cover, series.title),
            modifier = Modifier.fillMaxSize()
        )

        // Legibility gradient wash
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        0f to Color(0x1A03060C),
                        0.45f to Color(0x4D03060C),
                        1f to Color(0xE003060C)
                    )
                )
        )

        // Top-left Series ordinal pill
        Surface(
            shape = RoundedCornerShape(999.dp),
            color = Color(0x240A1220),
            border = BorderStroke(1.dp, Color(0x28FFFFFF)),
            modifier = Modifier
                .align(Alignment.TopStart)
                .padding(12.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp),
                modifier = Modifier.padding(horizontal = 9.dp, vertical = 5.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.AutoAwesome,
                    contentDescription = null,
                    tint = Color.White.copy(alpha = 0.78f),
                    modifier = Modifier.size(10.dp)
                )
                Text(
                    text = stringResource(R.string.series_ordinal, series.ordinal).uppercase(),
                    style = MaterialTheme.typography.labelSmall.copy(
                        fontSize = 8.5.sp,
                        letterSpacing = 1.4.sp
                    ),
                    color = Color.White.copy(alpha = 0.82f)
                )
            }
        }

        // Bottom info
        Column(
            verticalArrangement = Arrangement.spacedBy(3.dp),
            modifier = Modifier
                .align(Alignment.BottomStart)
                .fillMaxWidth()
                .padding(14.dp)
        ) {
            Text(
                text = series.title,
                style = MaterialTheme.typography.headlineSmall,
                color = Color.White,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = series.subtitle,
                style = MaterialTheme.typography.bodySmall.copy(fontSize = 11.sp),
                color = Color.White.copy(alpha = 0.62f),
                maxLines = 2,
                overflow = TextOverflow.Ellipsis
            )
            Spacer(modifier = Modifier.height(4.dp))
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.PlayArrow,
                    contentDescription = null,
                    tint = Color.White.copy(alpha = 0.6f),
                    modifier = Modifier.size(12.dp)
                )
                val progressText = if (heardCount > 0) {
                    stringResource(R.string.chapters_heard, heardCount, series.chapters.size)
                } else {
                    stringResource(R.string.chapters_count, series.chapters.size)
                }
                Text(
                    text = progressText.uppercase(),
                    style = MaterialTheme.typography.labelSmall.copy(
                        fontSize = 9.sp,
                        letterSpacing = 1.4.sp
                    ),
                    color = Color.White.copy(alpha = 0.6f)
                )
            }
        }
    }
}
