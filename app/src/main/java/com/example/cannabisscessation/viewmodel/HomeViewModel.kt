package com.example.cannabisscessation.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.example.cannabisscessation.data.AppRepository
import com.example.cannabisscessation.data.Craving
import com.example.cannabisscessation.data.SmokeType
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import java.time.Duration
import java.time.Instant

class HomeViewModel(private val repository: AppRepository) : ViewModel() {

    val activeCraving: StateFlow<Craving?> = repository.activeCraving
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = null
        )

    val smokeFreeStreak: Flow<Duration> = repository.allSmokeEvents.map { events ->
        val lastSmokeTime = events.maxByOrNull { it.occurredAt }?.occurredAt
        // In a real app, you'd fetch the app's install time as the initial value.
        // For now, we use the time of the last smoke or the current time if no smokes are logged.
        val startTime = lastSmokeTime ?: Instant.now()
        Duration.between(startTime, Instant.now())
    }

    fun startCraving() {
        viewModelScope.launch {
            repository.startCraving()
        }
    }

    fun stopCraving(craving: Craving, intensity: Int, trigger: String, copingAction: String) {
        viewModelScope.launch {
            // In a real app, you'd get these values from the dialog.
            repository.stopCraving(craving, intensity, trigger, copingAction)
        }
    }

    fun logSmokeEvent(type: SmokeType, units: Int) {
        viewModelScope.launch {
            repository.logSmokeEvent(type, units)
        }
    }
}

// A simple ViewModel Factory for providing the repository.
class HomeViewModelFactory(private val repository: AppRepository) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(HomeViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return HomeViewModel(repository) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}
