package com.example.cannabisscessation.data

import android.content.Context
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.*
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import java.io.IOException
import java.time.Instant

@RunWith(AndroidJUnit4::class)
class CravingDaoTest {
    private lateinit var cravingDao: CravingDao
    private lateinit var db: AppDatabase

    @Before
    fun createDb() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        // Use an in-memory database for testing
        db = Room.inMemoryDatabaseBuilder(context, AppDatabase::class.java).build()
        cravingDao = db.cravingDao()
    }

    @After
    @Throws(IOException::class)
    fun closeDb() {
        db.close()
    }

    @Test
    @Throws(Exception::class)
    fun insertAndGetCraving() = runBlocking {
        // Arrange
        val craving = Craving(startAt = Instant.now())

        // Act
        cravingDao.insert(craving)
        val allCravings = cravingDao.getAllCravings().first()

        // Assert
        // The retrieved craving should be the one we inserted (Room auto-generates id=1)
        assertEquals(craving.copy(id = 1), allCravings[0])
    }

    @Test
    fun getActiveCraving_returnsNullWhenNoneIsActive() = runBlocking {
        // Arrange: Insert a completed craving
        val craving = Craving(startAt = Instant.now(), endAt = Instant.now())
        cravingDao.insert(craving)

        // Act
        val activeCraving = cravingDao.getActiveCraving().first()

        // Assert
        assertNull("Active craving should be null if it has an end date", activeCraving)
    }

    @Test
    fun getActiveCraving_returnsCravingWhenActive() = runBlocking {
        // Arrange: Insert a craving without an end date
        val craving = Craving(startAt = Instant.now(), endAt = null)
        cravingDao.insert(craving)

        // Act
        val activeCraving = cravingDao.getActiveCraving().first()

        // Assert
        assertNotNull("Active craving should not be null", activeCraving)
        assertEquals(craving.copy(id=1), activeCraving)
    }
}
