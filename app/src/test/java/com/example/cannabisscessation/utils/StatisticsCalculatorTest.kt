package com.example.cannabisscessation.utils

import com.example.cannabisscessation.data.Craving
import com.example.cannabisscessation.data.SmokeEvent
import com.example.cannabisscessation.data.SmokeType
import org.junit.Assert.assertEquals
import org.junit.Test
import java.time.Duration
import java.time.Instant
import java.time.temporal.ChronoUnit

class StatisticsCalculatorTest {

    @Test
    fun `calculateStats returns correct report for a given period`() {
        // Arrange
        val now = Instant.now()
        val period = now.minus(1, ChronoUnit.DAYS)..now

        val cravings = listOf(
            // Craving inside the period
            Craving(id = 1, startAt = now.minus(2, ChronoUnit.HOURS), endAt = now.minus(1, ChronoUnit.HOURS), durationMs = 3600000), // 1 hour
            // Craving outside the period
            Craving(id = 2, startAt = now.minus(2, ChronoUnit.DAYS), endAt = now.minus(2, ChronoUnit.DAYS).plus(1, ChronoUnit.HOURS), durationMs = 3600000)
        )
        val smokeEvents = listOf(
            // Smoke event inside the period
            SmokeEvent(id = 1, occurredAt = now.minus(4, ChronoUnit.HOURS), type = SmokeType.JOINT, units = 1),
            // Smoke event outside the period
            SmokeEvent(id = 2, occurredAt = now.minus(3, ChronoUnit.DAYS), type = SmokeType.PUFFS, units = 5)
        )

        // Act
        val report = StatisticsCalculator.calculateStats(cravings, smokeEvents, period)

        // Assert
        assertEquals("Should only count cravings within the period", 1, report.cravingCount)
        assertEquals("Average duration should be calculated correctly", Duration.ofHours(1), report.avgCravingDuration)
        assertEquals("Should only count joints within the period", 1, report.totalJoints)
        assertEquals("Puffs should be zero as they are outside the period", 0, report.totalPuffs)
    }
}
