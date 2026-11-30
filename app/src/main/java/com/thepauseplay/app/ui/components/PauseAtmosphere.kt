package com.thepauseplay.app.ui.components

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.material3.ripple
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import com.thepauseplay.app.ui.theme.PauseColors

@Composable
fun AssetImage(
    assetPath: String,
    contentDescription: String?,
    modifier: Modifier = Modifier,
    contentScale: ContentScale = ContentScale.Crop,
    alpha: Float = 1f
) {
    val context = LocalContext.current
    val request = remember(assetPath) {
        ImageRequest.Builder(context)
            .data("file:///android_asset/$assetPath")
            .crossfade(300)
            .build()
    }
    AsyncImage(
        model = request,
        contentDescription = contentDescription,
        contentScale = contentScale,
        alpha = alpha,
        modifier = modifier
    )
}

/**
 * Full-bleed atmospheric sky backdrop. Picks the portrait crop on tall screens
 * and landscape on wide screens, layered under subtle legibility washes.
 */
@Composable
fun SpaceBackdrop(
    imageAsset: String,
    mobileImageAsset: String?,
    modifier: Modifier = Modifier
) {
    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .background(PauseColors.VoidBackground)
    ) {
        val useMobile = mobileImageAsset != null && maxWidth < maxHeight && maxWidth <= 820.dp
        val chosen = if (useMobile) mobileImageAsset else imageAsset

        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        0f to Color(0xFF04060C),
                        0.55f to Color(0xFF081120),
                        1f to Color(0xFF120C14)
                    )
                )
        )

        AssetImage(
            assetPath = chosen,
            contentDescription = null,
            contentScale = ContentScale.Crop,
            alpha = 0.56f,
            modifier = Modifier.fillMaxSize()
        )

        // Vertical legibility wash keeping the backdrop behind the UI
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        0f to Color(0x8C03060C),
                        0.22f to Color(0x2E03060C),
                        0.60f to Color(0x1A03060C),
                        1f to Color(0xB8010308)
                    )
                )
        )

        // Radial vignette framing
        Canvas(modifier = Modifier.fillMaxSize()) {
            drawRect(
                brush = Brush.radialGradient(
                    colors = listOf(Color.Transparent, Color(0x8C010308)),
                    center = Offset(size.width * 0.5f, size.height * 0.45f),
                    radius = maxOf(size.width, size.height) * 0.75f
                )
            )
        }
    }
}

/**
 * Frosted glass card with crisp diagonal gradient hairline rim matching .lg-rim.
 */
@Composable
fun GlassCard(
    modifier: Modifier = Modifier,
    shape: Shape = RoundedCornerShape(28.dp),
    containerColor: Color = Color(0x220A1220),
    content: @Composable BoxScope.() -> Unit
) {
    val rimBrush = remember {
        Brush.linearGradient(
            0f to PauseColors.GlassRimTop,
            0.25f to Color(0x24FFFFFF),
            0.55f to PauseColors.GlassRimMid,
            1f to PauseColors.GlassRimBottom
        )
    }

    Box(
        modifier = modifier
            .clip(shape)
            .background(containerColor)
            .background(
                Brush.linearGradient(
                    colors = listOf(Color(0x16FFFFFF), Color(0x05FFFFFF), Color(0x0CFFFFFF))
                )
            )
            .border(BorderStroke(1.dp, rimBrush), shape),
        content = content
    )
}

/**
 * Translucent circular glass button with ripple and guaranteed 48dp minimum touch target.
 */
@Composable
fun GlassCircleButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    size: Dp = 48.dp,
    enabled: Boolean = true,
    content: @Composable BoxScope.() -> Unit
) {
    val rimBrush = remember {
        Brush.linearGradient(
            colors = listOf(Color(0x52FFFFFF), Color(0x14FFFFFF), Color(0x2AFFFFFF))
        )
    }
    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier
            .minimumInteractiveComponentSize()
            .size(size)
            .alpha(if (enabled) 1f else 0.35f)
            .clip(CircleShape)
            .background(Color(0x1AFFFFFF))
            .border(1.dp, rimBrush, CircleShape)
            .clickable(
                enabled = enabled,
                role = Role.Button,
                interactionSource = remember { MutableInteractionSource() },
                indication = ripple(bounded = true, color = Color.White),
                onClick = onClick
            ),
        content = content
    )
}

/**
 * Primary bright circular play/pause disc wrapped by a Canvas progress ring
 * tinted in the active series accent color.
 */
@Composable
fun PlayRingDisc(
    progress: Float,
    accentColor: Color,
    onClick: () -> Unit,
    enabled: Boolean = true,
    modifier: Modifier = Modifier,
    discModifier: Modifier = Modifier,
    content: @Composable BoxScope.() -> Unit
) {
    val animatedProgress by animateFloatAsState(
        targetValue = progress.coerceIn(0f, 1f),
        animationSpec = tween(durationMillis = 500, easing = FastOutSlowInEasing),
        label = "playRingProgress"
    )

    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier.size(102.dp)
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val strokePx = 2.2.dp.toPx()
            val inset = strokePx / 2f
            val arcSize = size.copy(
                width = size.width - strokePx,
                height = size.height - strokePx
            )
            drawArc(
                color = Color(0x1CFFFFFF),
                startAngle = -90f,
                sweepAngle = 360f,
                useCenter = false,
                topLeft = Offset(inset, inset),
                size = arcSize,
                style = Stroke(width = strokePx)
            )
            if (animatedProgress > 0f) {
                drawArc(
                    color = accentColor.copy(alpha = 0.92f),
                    startAngle = -90f,
                    sweepAngle = 360f * animatedProgress,
                    useCenter = false,
                    topLeft = Offset(inset, inset),
                    size = arcSize,
                    style = Stroke(width = strokePx, cap = StrokeCap.Round)
                )
            }
        }

        Surface(
            onClick = onClick,
            enabled = enabled,
            shape = CircleShape,
            color = PauseColors.PlayDiscBg,
            contentColor = PauseColors.PlayDiscIcon,
            shadowElevation = 12.dp,
            modifier = discModifier
                .size(80.dp)
                .alpha(if (enabled) 1f else 0.4f)
        ) {
            Box(contentAlignment = Alignment.Center, content = content)
        }
    }
}

/**
 * Quiet pulsing star dot in The Pause top header.
 */
@Composable
fun PulsingStarDot(modifier: Modifier = Modifier) {
    val transition = rememberInfiniteTransition(label = "starDot")
    val scale by transition.animateFloat(
        initialValue = 1f,
        targetValue = 1.18f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 2500, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "starDotScale"
    )
    Box(
        modifier = modifier
            .size(8.dp)
            .scale(scale)
            .clip(CircleShape)
            .background(
                Brush.radialGradient(
                    colors = listOf(Color.White, PauseColors.WarmAmber)
                )
            )
    )
}
