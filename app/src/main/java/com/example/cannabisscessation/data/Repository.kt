package com.example.cannabisscessation.data

import kotlinx.coroutines.flow.Flow
import java.time.Instant

class AppRepository(
    private val cravingDao: CravingDao,
    private val smokeEventDao: SmokeEventDao
) {
    // Craving Flows
    val activeCraving: Flow<Craving?> = cravingDao.getActiveCraving()
    val allCravings: Flow<List<Craving>> = cravingDao.getAllCravings()

    // Smoke Event Flows
    val allSmokeEvents: Flow<List<SmokeEvent>> = smokeEventDao.getAllSmokeEvents()
    fun getSmokeEventsSince(since: Instant): Flow<List<SmokeEvent>> = smokeEventDao.getSmokeEventsSince(since)
    suspend fun getLatestSmokeEvent(): SmokeEvent? = smokeEventDao.getLatestSmokeEvent()


    // Craving Actions
    suspend fun startCraving(): Long {
        val craving = Craving(startAt = Instant.now())
        return cravingDao.insert(craving)
    }

    suspend fun stopCraving(craving: Craving, intensity: Int, trigger: String, copingAction: String) {
        val now = Instant.now()
        craving.endAt = now
        craving.durationMs = now.toEpochMilli() - craving.startAt.toEpochMilli()
        craving.intensity = intensity
        craving.trigger = trigger
        craving.copingAction = copingAction
        cravingDao.update(craving)
    }

    // Smoke Event Actions
    suspend fun logSmokeEvent(type: SmokeType, units: Int) {
        val smokeEvent = SmokeEvent(
            occurredAt = Instant.now(),
            type = type,
            units = units
        )
        smokeEventDao.insert(smokeEvent)
    }
}
