package com.example.cannabisscessation.data

import androidx.room.Entity
import androidx.room.PrimaryKey
import java.time.Instant

enum class SmokeType {
    JOINT, PUFFS
}

@Entity(tableName = "smoke_events")
data class SmokeEvent(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val occurredAt: Instant,
    val type: SmokeType,
    val units: Int, // e.g., number of joints or puffs
    val note: String? = null
)
