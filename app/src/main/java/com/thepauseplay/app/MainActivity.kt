package com.thepauseplay.app

import android.graphics.Color as AndroidColor
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import com.thepauseplay.app.ui.PauseViewModel
import com.thepauseplay.app.ui.components.MiniPlayer
import com.thepauseplay.app.ui.components.SettingsSheet
import com.thepauseplay.app.ui.screens.ChapterPlayerScreen
import com.thepauseplay.app.ui.screens.HomeScreen
import com.thepauseplay.app.ui.screens.SeriesScreen
import com.thepauseplay.app.ui.theme.PauseColors
import com.thepauseplay.app.ui.theme.ThePauseTheme
import kotlinx.serialization.Serializable

@Serializable
data object HomeRoute

@Serializable
data class SeriesRoute(val seriesId: String)

@Serializable
data class ChapterRoute(val seriesId: String, val chapterNumber: Int)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT)
        )
        setContent {
            ThePauseTheme {
                ThePauseApp()
            }
        }
    }
}

@Composable
fun ThePauseApp(viewModel: PauseViewModel = viewModel()) {
    val catalog by viewModel.catalog.collectAsStateWithLifecycle()
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val timeState by viewModel.timeState.collectAsStateWithLifecycle()

    if (!uiState.isReady || catalog.isEmpty()) {
        Box(
            contentAlignment = Alignment.Center,
            modifier = Modifier
                .fillMaxSize()
                .background(PauseColors.VoidBackground)
        ) {
            CircularProgressIndicator(color = PauseColors.WarmAmber)
        }
        return
    }

    val navController = rememberNavController()
    var settingsOpen by rememberSaveable { mutableStateOf(false) }

    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentRouteName = backStackEntry?.destination?.route.orEmpty()
    val onChapterScreen = currentRouteName.contains("ChapterRoute")

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(PauseColors.VoidBackground)
    ) {
        NavHost(
            navController = navController,
            startDestination = HomeRoute,
            modifier = Modifier.fillMaxSize()
        ) {
            composable<HomeRoute> {
                HomeScreen(
                    seriesList = catalog,
                    listenedKeys = uiState.listenedKeys,
                    resumePoint = uiState.resumePoint,
                    onOpenSeries = { seriesId ->
                        navController.navigate(SeriesRoute(seriesId))
                    },
                    onOpenChapter = { seriesId, chapterNumber ->
                        navController.navigate(ChapterRoute(seriesId, chapterNumber))
                    },
                    onOpenSettings = { settingsOpen = true }
                )
            }

            composable<SeriesRoute> { entry ->
                val route = entry.toRoute<SeriesRoute>()
                val series = viewModel.seriesById(route.seriesId) ?: catalog.first()
                SeriesScreen(
                    series = series,
                    listenedKeys = uiState.listenedKeys,
                    onBack = { navController.popBackStack() },
                    onOpenChapter = { chapterNum ->
                        navController.navigate(ChapterRoute(series.id, chapterNum))
                    }
                )
            }

            composable<ChapterRoute> { entry ->
                val route = entry.toRoute<ChapterRoute>()
                val series = viewModel.seriesById(route.seriesId) ?: catalog.first()
                val chapter = series.chapterByNumber(route.chapterNumber)

                var syncedToRoute by rememberSaveable(route.seriesId, route.chapterNumber) {
                    mutableStateOf(
                        uiState.seriesId == route.seriesId && uiState.chapterNumber == route.chapterNumber
                    )
                }

                LaunchedEffect(route.seriesId, route.chapterNumber) {
                    viewModel.openChapter(route.seriesId, route.chapterNumber, autoplay = false)
                }

                // Follow automatic chapter advancement (when EndAction.NEXT triggers while viewing this screen)
                LaunchedEffect(uiState.seriesId, uiState.chapterNumber) {
                    if (uiState.seriesId == route.seriesId && uiState.chapterNumber == route.chapterNumber) {
                        syncedToRoute = true
                    } else if (syncedToRoute && uiState.seriesId == route.seriesId) {
                        navController.navigate(ChapterRoute(uiState.seriesId, uiState.chapterNumber)) {
                            popUpTo(route) { inclusive = true }
                        }
                    }
                }

                val prevChapter = series.chapters.firstOrNull { it.number == chapter.number - 1 }
                val nextChapter = series.chapters.firstOrNull { it.number == chapter.number + 1 }

                ChapterPlayerScreen(
                    series = series,
                    chapter = chapter,
                    playing = uiState.playing,
                    muted = uiState.muted,
                    bedOn = uiState.bedOn,
                    endAction = uiState.endAction,
                    failed = uiState.failed,
                    timeState = timeState,
                    onBack = { navController.popBackStack() },
                    onTogglePlay = { viewModel.toggle() },
                    onRetry = { viewModel.retryLoadCurrent() },
                    onSeek = { viewModel.seek(it) },
                    onSkip = { viewModel.skip(it) },
                    onCycleEndAction = { viewModel.cycleEndAction() },
                    onToggleMuted = { viewModel.setMuted(!uiState.muted) },
                    onToggleBed = { viewModel.setBedOn(!uiState.bedOn) },
                    onPrevChapter = prevChapter?.let { prev ->
                        {
                            val wasPlaying = uiState.playing
                            viewModel.openChapter(series.id, prev.number, autoplay = wasPlaying)
                            navController.navigate(ChapterRoute(series.id, prev.number)) {
                                popUpTo(route) { inclusive = true }
                            }
                        }
                    },
                    onNextChapter = nextChapter?.let { next ->
                        {
                            val wasPlaying = uiState.playing
                            viewModel.openChapter(series.id, next.number, autoplay = wasPlaying)
                            navController.navigate(ChapterRoute(series.id, next.number)) {
                                popUpTo(route) { inclusive = true }
                            }
                        }
                    }
                )
            }
        }

        // Persistent floating MiniPlayer when not viewing the active chapter screen
        val activeSeries = viewModel.currentSeries()
        val activeChapter = viewModel.currentChapter()
        val hasNextChapter = activeSeries?.chapters?.any {
            it.number == uiState.chapterNumber + 1
        } == true
        val progress = if (timeState.duration > 0.0) {
            (timeState.elapsed / timeState.duration).toFloat().coerceIn(0f, 1f)
        } else {
            0f
        }

        MiniPlayer(
            visible = !onChapterScreen && !uiState.miniPlayerDismissed && activeSeries != null && activeChapter != null,
            series = activeSeries,
            chapter = activeChapter,
            playing = uiState.playing,
            progressFraction = progress,
            hasNext = hasNextChapter,
            onOpenChapter = {
                if (activeSeries != null && activeChapter != null) {
                    navController.navigate(ChapterRoute(activeSeries.id, activeChapter.number))
                }
            },
            onTogglePlay = { viewModel.toggle() },
            onNextChapter = { viewModel.skipToAdjacentChapter(1, autoplay = true) },
            onDismiss = { viewModel.dismissMiniPlayer() },
            modifier = Modifier.align(Alignment.BottomCenter)
        )

        if (settingsOpen) {
            SettingsSheet(
                endAction = uiState.endAction,
                rate = uiState.rate,
                sleepMinutes = uiState.sleepMinutes,
                sleepLeftSeconds = uiState.sleepLeftSeconds,
                bedOn = uiState.bedOn,
                onEndActionChange = { viewModel.setEndAction(it) },
                onRateChange = { viewModel.setRate(it) },
                onSleepMinutesChange = { viewModel.setSleepMinutes(it) },
                onBedOnChange = { viewModel.setBedOn(it) },
                onClearHistory = { viewModel.clearHistory() },
                onDismiss = { settingsOpen = false }
            )
        }
    }
}
