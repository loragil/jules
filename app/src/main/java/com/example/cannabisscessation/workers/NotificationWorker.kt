package com.example.cannabisscessation.workers

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.example.cannabisscessation.R // Make sure to have a placeholder drawable

const val NOTIFICATION_CHANNEL_ID = "CANNABIS_CESSATION_CHANNEL"
const val NOTIFICATION_ID = 1

class NotificationWorker(
    private val context: Context,
    workerParams: WorkerParameters
) : CoroutineWorker(context, workerParams) {

    override suspend fun doWork(): Result {
        // Data can be passed to the worker to customize the notification
        val title = inputData.getString("title") ?: "Evening Check-in"
        val message = inputData.getString("message") ?: "How are you feeling? Remember your goals."

        showNotification(title, message)

        return Result.success()
    }

    private fun showNotification(title: String, content: String) {
        val notificationManager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        // Create a notification channel for Android 8.0+
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                NOTIFICATION_CHANNEL_ID,
                "App Reminders",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "Channel for gentle reminders and coaching."
            }
            notificationManager.createNotificationChannel(channel)
        }

        val notification = NotificationCompat.Builder(context, NOTIFICATION_CHANNEL_ID)
            // Replace with a real, meaningful icon
            .setSmallIcon(R.drawable.ic_notification_placeholder)
            .setContentTitle(title)
            .setContentText(content)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(NOTIFICATION_ID, notification)
    }
}
