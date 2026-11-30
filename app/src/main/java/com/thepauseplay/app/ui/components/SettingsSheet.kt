package com.thepauseplay.app.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bedtime
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Headphones
import androidx.compose.material.icons.rounded.Speed
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.thepauseplay.app.R
import com.thepauseplay.app.data.EndAction
import com.thepauseplay.app.ui.theme.PauseColors
import kotlin.math.ceil

private val SPEED_OPTIONS = listOf(0.85f, 1.0f, 1.15f)
private val SLEEP_OPTIONS: List<Pair<String, Int?>> = listOf(
    "Off" to null,
    "15 min" to 15,
    "30 min" to 30,
    "60 min" to 60
)

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun SettingsSheet(
    endAction: EndAction,
    rate: Float,
    sleepMinutes: Int?,
    sleepLeftSeconds: Int?,
    bedOn: Boolean,
    onEndActionChange: (EndAction) -> Unit,
    onRateChange: (Float) -> Unit,
    onSleepMinutesChange: (Int?) -> Unit,
    onBedOnChange: (Boolean) -> Unit,
    onClearHistory: () -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    var cleared by remember { mutableStateOf(false) }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = Color(0xFA0A0F18),
        contentColor = PauseColors.StarlightInk,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
        dragHandle = null
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp, vertical = 18.dp)
                .navigationBarsPadding()
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = stringResource(R.string.settings_title).uppercase(),
                    style = MaterialTheme.typography.labelMedium,
                    color = Color.White.copy(alpha = 0.55f)
                )
                IconButton(
                    onClick = onDismiss,
                    modifier = Modifier.testTag("settings_close_button")
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Close,
                        contentDescription = stringResource(R.string.cd_close),
                        tint = Color.White.copy(alpha = 0.6f),
                        modifier = Modifier.size(20.dp)
                    )
                }
            }

            SettingsRow(
                icon = Icons.Rounded.Headphones,
                title = stringResource(R.string.settings_end_title),
                note = stringResource(R.string.settings_end_note)
            ) {
                EndAction.entries.forEach { action ->
                    val label = when (action) {
                        EndAction.NEXT -> stringResource(R.string.chip_next)
                        EndAction.REPEAT -> stringResource(R.string.chip_repeat)
                        EndAction.STOP -> stringResource(R.string.chip_stop)
                    }
                    SettingsChip(
                        label = label,
                        active = endAction == action,
                        onClick = { onEndActionChange(action) },
                        modifier = Modifier.testTag("settings_end_${action.key}")
                    )
                }
            }

            HorizontalDivider(color = Color(0x12FFFFFF))

            SettingsRow(
                icon = Icons.Rounded.Speed,
                title = stringResource(R.string.settings_speed_title),
                note = stringResource(R.string.settings_speed_note)
            ) {
                SPEED_OPTIONS.forEach { option ->
                    val label = if (option == 1.0f) {
                        stringResource(R.string.chip_normal)
                    } else {
                        "${option}x"
                    }
                    SettingsChip(
                        label = label,
                        active = kotlin.math.abs(rate - option) < 0.01f,
                        onClick = { onRateChange(option) },
                        modifier = Modifier.testTag("settings_rate_$option")
                    )
                }
            }

            HorizontalDivider(color = Color(0x12FFFFFF))

            val sleepNote = if (sleepLeftSeconds != null) {
                val mins = maxOf(1, ceil(sleepLeftSeconds / 60.0).toInt())
                stringResource(R.string.settings_sleep_note_active, mins)
            } else {
                stringResource(R.string.settings_sleep_note_default)
            }

            SettingsRow(
                icon = Icons.Rounded.Bedtime,
                title = stringResource(R.string.settings_sleep_title),
                note = sleepNote
            ) {
                SLEEP_OPTIONS.forEach { (label, mins) ->
                    SettingsChip(
                        label = label,
                        active = sleepMinutes == mins,
                        onClick = { onSleepMinutesChange(mins) },
                        modifier = Modifier.testTag("settings_sleep_${mins ?: "off"}")
                    )
                }
            }

            HorizontalDivider(color = Color(0x12FFFFFF))

            SettingsRow(
                icon = Icons.Rounded.GraphicEq,
                title = stringResource(R.string.settings_bed_title),
                note = stringResource(R.string.settings_bed_note)
            ) {
                SettingsChip(
                    label = stringResource(R.string.chip_on),
                    active = bedOn,
                    onClick = { onBedOnChange(true) },
                    modifier = Modifier.testTag("settings_bed_on")
                )
                SettingsChip(
                    label = stringResource(R.string.chip_off),
                    active = !bedOn,
                    onClick = { onBedOnChange(false) },
                    modifier = Modifier.testTag("settings_bed_off")
                )
            }

            HorizontalDivider(color = Color(0x12FFFFFF))

            SettingsRow(
                icon = Icons.Rounded.DeleteOutline,
                title = stringResource(R.string.settings_reset_title),
                note = stringResource(R.string.settings_reset_note)
            ) {
                SettingsChip(
                    label = if (cleared) {
                        stringResource(R.string.settings_reset_cleared)
                    } else {
                        stringResource(R.string.settings_reset_clear)
                    },
                    active = false,
                    leadingIcon = if (cleared) Icons.Rounded.Check else null,
                    onClick = {
                        onClearHistory()
                        cleared = true
                    },
                    modifier = Modifier.testTag("settings_clear_history_button")
                )
            }

            Spacer(modifier = Modifier.height(14.dp))

            Text(
                text = stringResource(R.string.settings_footer).uppercase(),
                style = MaterialTheme.typography.labelSmall.copy(
                    fontSize = 9.5.sp,
                    letterSpacing = 1.8.sp
                ),
                color = Color.White.copy(alpha = 0.45f),
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 8.dp)
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun SettingsRow(
    icon: ImageVector,
    title: String,
    note: String,
    chips: @Composable () -> Unit
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 15.dp)
    ) {
        Row(
            verticalAlignment = Alignment.Top,
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = Color.White.copy(alpha = 0.6f),
                modifier = Modifier
                    .padding(top = 2.dp)
                    .size(18.dp)
            )
            Column(
                verticalArrangement = Arrangement.spacedBy(3.dp),
                modifier = Modifier.weight(1f)
            ) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall.copy(fontSize = 13.5.sp),
                    color = Color.White
                )
                Text(
                    text = note,
                    style = MaterialTheme.typography.bodySmall,
                    color = Color.White.copy(alpha = 0.6f)
                )
            }
        }

        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.padding(start = 30.dp)
        ) {
            chips()
        }
    }
}

@Composable
private fun SettingsChip(
    label: String,
    active: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    leadingIcon: ImageVector? = null
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(999.dp),
        color = if (active) Color.White else Color(0x0DFFFFFF),
        contentColor = if (active) Color(0xFF0D1A29) else Color.White.copy(alpha = 0.62f),
        border = if (active) null else BorderStroke(1.dp, Color(0x1AFFFFFF)),
        modifier = modifier
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(5.dp),
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp)
        ) {
            if (leadingIcon != null) {
                Icon(
                    imageVector = leadingIcon,
                    contentDescription = null,
                    modifier = Modifier.size(13.dp)
                )
            }
            Text(
                text = label.uppercase(),
                style = MaterialTheme.typography.labelSmall.copy(
                    fontSize = 11.sp,
                    letterSpacing = 1.3.sp
                )
            )
        }
    }
}
