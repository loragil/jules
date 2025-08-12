package com.example.cannabisscessation.utils

import com.example.cannabisscessation.data.Craving
import com.example.cannabisscessation.data.SmokeEvent
import com.example.cannabisscessation.data.SmokeType
import java.time.Instant

object CsvHelper {
    private const val CRAVING_HEADER = "id,startAt,endAt,durationMs,intensity,trigger,copingAction,note"
    private const val SMOKE_EVENT_HEADER = "id,occurredAt,type,units,note"

    // --- EXPORT ---

    fun cravingsToCsv(cravings: List<Craving>): String {
        val csvBuilder = StringBuilder()
        csvBuilder.appendLine(CRAVING_HEADER)
        cravings.forEach {
            csvBuilder.appendLine(
                "${it.id},${it.startAt},${it.endAt},${it.durationMs},${it.intensity},\"${it.trigger}\",\"${it.copingAction}\",\"${it.note}\""
            )
        }
        return csvBuilder.toString()
    }

    fun smokeEventsToCsv(smokeEvents: List<SmokeEvent>): String {
        val csvBuilder = StringBuilder()
        csvBuilder.appendLine(SMOKE_EVENT_HEADER)
        smokeEvents.forEach {
            csvBuilder.appendLine(
                "${it.id},${it.occurredAt},${it.type},${it.units},\"${it.note}\""
            )
        }
        return csvBuilder.toString()
    }

    // --- IMPORT ---

    fun csvToCravings(csv: String): List<Craving> {
        return csv.lines().drop(1).mapNotNull { line ->
            val parts = line.split(",")
            try {
                Craving(
                    id = parts[0].toLong(),
                    startAt = Instant.parse(parts[1]),
                    endAt = if (parts[2] != "null") Instant.parse(parts[2]) else null,
                    durationMs = if (parts[3] != "null") parts[3].toLong() else null,
                    intensity = if (parts[4] != "null") parts[4].toInt() else null,
                    trigger = parts[5].removeSurrounding("\""),
                    copingAction = parts[6].removeSurrounding("\""),
                    note = parts[7].removeSurrounding("\"")
                )
            } catch (e: Exception) {
                // Handle parsing errors, e.g., log them
                null
            }
        }
    }

    fun csvToSmokeEvents(csv: String): List<SmokeEvent> {
        return csv.lines().drop(1).mapNotNull { line ->
            val parts = line.split(",")
            try {
                SmokeEvent(
                    id = parts[0].toLong(),
                    occurredAt = Instant.parse(parts[1]),
                    type = SmokeType.valueOf(parts[2]),
                    units = parts[3].toInt(),
                    note = parts[4].removeSurrounding("\"")
                )
            } catch (e: Exception) {
                null
            }
        }
    }
}
