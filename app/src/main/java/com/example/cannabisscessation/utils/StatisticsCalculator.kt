package com.example.cannabisscessation.utils

import com.example.cannabisscessation.data.Craving
import com.example.cannabisscessation.data.SmokeEvent
import com.example.cannabisscessation.data.SmokeType
import java.time.Duration
import java.time.Instant

// Data class to hold the results of a statistics computation
data class StatsReport(
    val cravingCount: Int = 0,
    val avgCravingDuration: Duration = Duration.ZERO,
    val totalJoints: Int = 0,
    val totalPuffs: Int = 0,
    val period: ClosedRange<Instant>
)

object StatisticsCalculator {

    /**
     * Calculates statistics for a given period from lists of cravings and smoke events.
     */
    fun calculateStats(
        cravings: List<Craving>,
        smokeEvents: List<SmokeEvent>,
        period: ClosedRange<Instant>
    ): StatsReport {
        val cravingsInPeriod = cravings.filter { it.startAt in period }
        val smokesInPeriod = smokeEvents.filter { it.occurredAt in period }

        val completedCravings = cravingsInPeriod.filter { it.durationMs != null && it.durationMs!! > 0 }

        val avgDuration = if (completedCravings.isNotEmpty()) {
            Duration.ofMillis(
                completedCravings.mapNotNull { it.durationMs }.average().toLong()
            )
        } else {
            Duration.ZERO
        }

        val totalJoints = smokesInPeriod
            .filter { it.type == SmokeType.JOINT }
            .sumOf { it.units }

        val totalPuffs = smokesInPeriod
            .filter { it.type == SmokeType.PUFFS }
            .sumOf { it.units }

        return StatsReport(
            cravingCount = cravingsInPeriod.size,
            avgCravingDuration = avgDuration,
            totalJoints = totalJoints,
            totalPuffs = totalPuffs,
            period = period
        )
    }

    /**
     * Calculates the longest smoke-free period.
     * Requires app install time to correctly calculate the initial streak.
     */
    fun calculateLongestStreak(smokeEvents: List<SmokeEvent>, appInstallTime: Instant): Duration {
        if (smokeEvents.isEmpty()) {
            return Duration.between(appInstallTime, Instant.now())
        }

        val sortedEvents = smokeEvents.sortedBy { it.occurredAt }

        // Initial streak is from app install to the first smoke event
        var longestStreak = Duration.between(appInstallTime, sortedEvents.first().occurredAt)

        // Compare with streaks between consecutive smoke events
        for (i in 0 until sortedEvents.size - 1) {
            val currentStreak = Duration.between(sortedEvents[i].occurredAt, sortedEvents[i+1].occurredAt)
            if (currentStreak > longestStreak) {
                longestStreak = currentStreak
            }
        }

        // Finally, compare with the current streak (from the last smoke event to now)
        val currentStreak = Duration.between(sortedEvents.last().occurredAt, Instant.now())
        if (currentStreak > longestStreak) {
            longestStreak = currentStreak
        }

        return longestStreak
    }
}

// Extension to check if an Instant is within a ClosedRange
operator fun ClosedRange<Instant>.contains(instant: Instant): Boolean {
    return instant.isAfter(start) && instant.isBefore(endInclusive)
}
