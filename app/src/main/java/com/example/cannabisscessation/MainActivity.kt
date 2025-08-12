package com.example.cannabisscessation

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import com.example.cannabisscessation.data.AppDatabase
import com.example.cannabisscessation.data.AppRepository
import com.example.cannabisscessation.ui.HomeScreen
import com.example.cannabisscessation.ui.theme.CannabisCessationTheme
import com.example.cannabisscessation.viewmodel.HomeViewModel
import com.example.cannabisscessation.viewmodel.HomeViewModelFactory

class MainActivity : ComponentActivity() {

    // Simple dependency injection for the starter.
    // In a larger app, use Hilt or another DI framework.
    private val database by lazy { AppDatabase.getDatabase(this) }
    private val repository by lazy { AppRepository(database.cravingDao(), database.smokeEventDao()) }
    private val homeViewModel: HomeViewModel by viewModels {
        HomeViewModelFactory(repository)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            CannabisCessationTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    HomeScreen(viewModel = homeViewModel)
                }
            }
        }
    }
}
