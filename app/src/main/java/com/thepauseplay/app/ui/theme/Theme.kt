package com.thepauseplay.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.thepauseplay.app.R

object PauseColors {
    val VoidBackground = Color(0xFF05080F)
    val DeepNight = Color(0xFF081120)
    val SheetSurface = Color(0xF20A0F18)
    val StarlightInk = Color(0xFFEEF4FB)
    val MutedInk = Color(0x94EEF4FB)
    val FaintInk = Color(0x73EEF4FB)
    val WarmAmber = Color(0xFFFFCF9A)
    val SolarGold = Color(0xFFFFB070)
    val GlassFill = Color(0x0DFFFFFF)
    val GlassFillElevated = Color(0x16FFFFFF)
    val GlassFillStrong = Color(0x21FFFFFF)
    val GlassRimTop = Color(0x70FFFFFF)
    val GlassRimMid = Color(0x14FFFFFF)
    val GlassRimBottom = Color(0x33FFFFFF)
    val PlayDiscBg = Color(0xFFF4F8FC)
    val PlayDiscIcon = Color(0xFF17293C)
    val CheckIconDark = Color(0xFF20120A)
}

val PlusJakartaSansFamily = FontFamily(
    Font(R.font.plus_jakarta_sans, FontWeight.Light),
    Font(R.font.plus_jakarta_sans, FontWeight.Normal),
    Font(R.font.plus_jakarta_sans, FontWeight.Medium),
    Font(R.font.plus_jakarta_sans, FontWeight.SemiBold),
)

val InterFontFamily = FontFamily(
    Font(R.font.inter, FontWeight.Normal),
    Font(R.font.inter, FontWeight.Medium),
    Font(R.font.inter, FontWeight.SemiBold),
)

private val PauseDarkColorScheme = darkColorScheme(
    primary = PauseColors.WarmAmber,
    onPrimary = PauseColors.PlayDiscIcon,
    secondary = PauseColors.SolarGold,
    onSecondary = PauseColors.CheckIconDark,
    background = PauseColors.VoidBackground,
    onBackground = PauseColors.StarlightInk,
    surface = PauseColors.SheetSurface,
    onSurface = PauseColors.StarlightInk,
    surfaceVariant = Color(0xFF111927),
    onSurfaceVariant = PauseColors.MutedInk,
    outline = Color(0x26FFFFFF),
    outlineVariant = Color(0x14FFFFFF)
)

val PauseTypography = Typography(
    displaySmall = TextStyle(
        fontFamily = PlusJakartaSansFamily,
        fontWeight = FontWeight.Light,
        fontSize = 32.sp,
        lineHeight = 36.sp,
        letterSpacing = (-0.5).sp
    ),
    headlineMedium = TextStyle(
        fontFamily = PlusJakartaSansFamily,
        fontWeight = FontWeight.Light,
        fontSize = 26.sp,
        lineHeight = 31.sp,
        letterSpacing = (-0.4).sp
    ),
    headlineSmall = TextStyle(
        fontFamily = PlusJakartaSansFamily,
        fontWeight = FontWeight.Light,
        fontSize = 21.sp,
        lineHeight = 25.sp,
        letterSpacing = (-0.3).sp
    ),
    titleMedium = TextStyle(
        fontFamily = PlusJakartaSansFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 16.sp,
        lineHeight = 22.sp,
        letterSpacing = 0.sp
    ),
    titleSmall = TextStyle(
        fontFamily = InterFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.1.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = InterFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 13.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.sp
    ),
    bodySmall = TextStyle(
        fontFamily = InterFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 11.5.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.1.sp
    ),
    labelMedium = TextStyle(
        fontFamily = InterFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 10.5.sp,
        lineHeight = 14.sp,
        letterSpacing = 2.2.sp
    ),
    labelSmall = TextStyle(
        fontFamily = InterFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 9.5.sp,
        lineHeight = 12.sp,
        letterSpacing = 1.6.sp
    )
)

@Composable
fun ThePauseTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = PauseDarkColorScheme,
        typography = PauseTypography,
        content = content
    )
}
