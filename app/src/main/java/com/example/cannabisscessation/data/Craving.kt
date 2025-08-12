package com.example.cannabisscessation.data

import androidx.room.Entity
import androidx.room.PrimaryKey
import java.time.Instant

@Entity(tableName = "cravings")
data class Craving(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val startAt: Instant,
    var endAt: Instant? = null,
    var durationMs: Long? = null, // Derived when endAt is set
    var intensity: Int? = null, // 1-5
    var trigger: String? = null,
    var copingAction: String? = null,
    var note: String? = null
)
