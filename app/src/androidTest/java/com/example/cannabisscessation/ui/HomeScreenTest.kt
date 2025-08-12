package com.example.cannabisscessation.ui

import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.cannabisscessation.data.AppRepository
import com.example.cannabisscessation.viewmodel.HomeViewModel
import io.mockk.mockk
import io.mockk.verify
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class HomeScreenTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    // Use a mock repository to create a real ViewModel, or mock the ViewModel directly.
    // Mocking the ViewModel is often simpler for pure UI tests.
    private val mockRepository: AppRepository = mockk(relaxed = true)
    private val viewModel = HomeViewModel(mockRepository)

    @Test
    fun startCravingButton_isDisplayed_and_callsViewModel() {
        // Arrange: Set the content for the test
        composeTestRule.setContent {
            // It's important to wrap the composable in a theme
            // for predictable styling and to avoid crashes.
            // MaterialTheme { HomeScreen(viewModel = viewModel) }
            HomeScreen(viewModel = viewModel)
        }

        // Act: Find the button and click it
        composeTestRule.onNodeWithText("START CRAVING TIMER", ignoreCase = true).performClick()

        // Assert: Verify that the ViewModel's method was called
        verify { mockRepository.startCraving() }
    }

    @Test
    fun logSmokeEventButton_isDisplayed_and_showsDialog() {
        // Arrange
        composeTestRule.setContent {
            HomeScreen(viewModel = viewModel)
        }

        // Act
        composeTestRule.onNodeWithText("LOG A SMOKE EVENT", ignoreCase = true).performClick()

        // Assert
        // The dialog with the title "Log Smoke" should now be visible.
        composeTestRule.onNodeWithText("Log Smoke").assertExists()
    }
}
