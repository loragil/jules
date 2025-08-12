package com.example.cannabisscessation.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.cannabisscessation.data.Craving
import com.example.cannabisscessation.data.SmokeType
import com.example.cannabisscessation.viewmodel.HomeViewModel
import kotlinx.coroutines.delay
import java.time.Duration
import java.time.Instant

@Composable
fun HomeScreen(viewModel: HomeViewModel) {
    val activeCraving by viewModel.activeCraving.collectAsState()
    val smokeFreeStreak by viewModel.smokeFreeStreak.collectAsState(initial = Duration.ZERO)

    var showLogSmokeDialog by remember { mutableStateOf(false) }
    // When a craving is stopped, its ID is stored here to show the details dialog
    var cravingToDetail by remember { mutableStateOf<Craving?>(null) }

    if (showLogSmokeDialog) {
        LogSmokeDialog(
            onDismiss = { showLogSmokeDialog = false },
            onConfirm = { type, count ->
                viewModel.logSmokeEvent(type, count)
                showLogSmokeDialog = false
            }
        )
    }

    cravingToDetail?.let { craving ->
        LogCravingDetailsDialog(
            onDismiss = { cravingToDetail = null },
            onConfirm = { intensity, trigger, coping ->
                viewModel.stopCraving(craving, intensity, trigger, coping)
                cravingToDetail = null
            }
        )
    }

    Scaffold(
        topBar = { TopAppBar(title = { Text("Quit Weed") }) }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            if (activeCraving == null) {
                // Default view: streak and primary actions
                StreakDisplay(streak = smokeFreeStreak)
                Spacer(modifier = Modifier.height(32.dp))
                Button(onClick = { viewModel.startCraving() }, modifier = Modifier.fillMaxWidth()) {
                    Text("START CRAVING TIMER")
                }
                Spacer(modifier = Modifier.height(16.dp))
                OutlinedButton(onClick = { showLogSmokeDialog = true }, modifier = Modifier.fillMaxWidth()) {
                    Text("LOG A SMOKE EVENT")
                }
            } else {
                // Active craving view
                ActiveCravingCard(
                    craving = activeCraving!!,
                    onStop = { cravingToDetail = activeCraving }
                )
            }
        }
    }
}

@Composable
fun StreakDisplay(streak: Duration) {
    val days = streak.toDays()
    val hours = streak.toHours() % 24
    val minutes = streak.toMinutes() % 60

    Text(
        text = "Smoke-free for:",
        style = MaterialTheme.typography.titleMedium,
        textAlign = TextAlign.Center
    )
    Text(
        text = "${days}d ${hours}h ${minutes}m",
        style = MaterialTheme.typography.displaySmall,
        textAlign = TextAlign.Center
    )
}

@Composable
fun ActiveCravingCard(craving: Craving, onStop: () -> Unit) {
    var duration by remember { mutableStateOf(Duration.between(craving.startAt, Instant.now())) }

    LaunchedEffect(Unit) {
        while(true) {
            duration = Duration.between(craving.startAt, Instant.now())
            delay(1000)
        }
    }

    val seconds = duration.seconds % 60
    val minutes = duration.toMinutes() % 60
    val hours = duration.toHours()

    Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
        Text("Craving in progress...", style = MaterialTheme.typography.titleLarge)
        Spacer(Modifier.height(8.dp))
        Text(
            text = String.format("%02d:%02d:%02d", hours, minutes, seconds),
            fontSize = 48.sp,
            style = MaterialTheme.typography.displayMedium
        )
        Spacer(modifier = Modifier.height(24.dp))
        Button(onClick = onStop, modifier = Modifier.fillMaxWidth()) {
            Text("STOP CRAVING TIMER")
        }
    }
}

// NOTE: These are simplified dialogs for the snippet.
@Composable
fun LogSmokeDialog(onDismiss: () -> Unit, onConfirm: (SmokeType, Int) -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Log Smoke") },
        text = { Text("This is a placeholder. A real dialog would have inputs for smoke type and count.") },
        confirmButton = {
            Button(onClick = { onConfirm(SmokeType.JOINT, 1) }) { Text("Log") }
        },
        dismissButton = { Button(onClick = onDismiss) { Text("Cancel") } }
    )
}

@Composable
fun LogCravingDetailsDialog(onDismiss: () -> Unit, onConfirm: (Int, String, String) -> Unit) {
     AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Craving Details") },
        text = { Text("Placeholder for intensity, trigger, and coping action inputs.") },
        confirmButton = {
            Button(onClick = { onConfirm(3, "Boredom", "Drank water") }) { Text("Save") }
        },
        dismissButton = { Button(onClick = onDismiss) { Text("Skip") } }
    )
}
