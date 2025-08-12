package com.example.cannabisscessation.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import androidx.room.Update
import kotlinx.coroutines.flow.Flow
import java.time.Instant

@Dao
interface CravingDao {
    @Insert
    suspend fun insert(craving: Craving): Long

    @Update
    suspend fun update(craving: Craving)

    @Query("SELECT * FROM cravings WHERE id = :id")
    suspend fun getCravingById(id: Long): Craving?

    @Query("SELECT * FROM cravings ORDER BY startAt DESC")
    fun getAllCravings(): Flow<List<Craving>>

    @Query("SELECT * FROM cravings WHERE startAt >= :since")
    fun getCravingsSince(since: Instant): Flow<List<Craving>>

    @Query("SELECT * FROM cravings WHERE endAt IS NULL ORDER BY startAt DESC LIMIT 1")
    fun getActiveCraving(): Flow<Craving?>
}
