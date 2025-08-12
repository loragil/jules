package com.example.cannabisscessation.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import kotlinx.coroutines.flow.Flow
import java.time.Instant

@Dao
interface SmokeEventDao {
    @Insert
    suspend fun insert(smokeEvent: SmokeEvent)

    @Query("SELECT * FROM smoke_events ORDER BY occurredAt DESC")
    fun getAllSmokeEvents(): Flow<List<SmokeEvent>>

    @Query("SELECT * FROM smoke_events WHERE occurredAt >= :since")
    fun getSmokeEventsSince(since: Instant): Flow<List<SmokeEvent>>

    @Query("SELECT * FROM smoke_events ORDER BY occurredAt DESC LIMIT 1")
    suspend fun getLatestSmokeEvent(): SmokeEvent?
}
