package com.seon.studyroom;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

public class StudyWidgetProvider extends AppWidgetProvider {

    public static final String PREFS_NAME = "SeonStudyWidgetPrefs";
    public static final String ACTION_REFRESH = "com.seon.studyroom.ACTION_REFRESH_WIDGET";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (ACTION_REFRESH.equals(intent.getAction())) {
            refreshAllWidgets(context);
        }
    }

    public static void refreshAllWidgets(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        ComponentName widget = new ComponentName(context, StudyWidgetProvider.class);
        int[] ids = manager.getAppWidgetIds(widget);
        for (int id : ids) {
            updateAppWidget(context, manager, id);
        }
    }

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);

        String userName = prefs.getString("userName", "Scholar");
        int coins = prefs.getInt("coins", 0);
        int streak = prefs.getInt("streakDays", 0);
        int tasksCount = prefs.getInt("tasksCount", 0);
        int doneCount = prefs.getInt("doneCount", 0);
        String tasksSummary = prefs.getString("tasksSummary", "No daily timetable tasks yet.\nTap to add tasks for today!");
        int hwPending = prefs.getInt("hwPendingCount", 0);
        String nextHw = prefs.getString("nextPendingHw", "");
        String updatedAt = prefs.getString("updatedAt", "Synced");

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.seon_study_widget);
        views.setTextViewText(R.id.widget_title, "SEON STUDY • " + userName.toUpperCase());
        views.setTextViewText(R.id.widget_stats_pill, "🪙 " + coins + "  •  🔥 " + streak + "d");

        String dailyHeader = tasksCount > 0
                ? "Today's Daily Timetable (" + doneCount + "/" + tasksCount + " done)"
                : "Today's Daily Timetable";
        views.setTextViewText(R.id.widget_daily_header, dailyHeader);
        views.setTextViewText(R.id.widget_tasks_body, tasksSummary);

        String hwText = hwPending > 0
                ? "📚 " + hwPending + " Homework Pending" + (nextHw.isEmpty() ? "" : ": " + nextHw)
                : "✅ Zero Pending Homework";
        views.setTextViewText(R.id.widget_homework_footer, hwText);
        views.setTextViewText(R.id.widget_updated_at, updatedAt);

        // Tap widget body -> open Seon Study Room app
        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent launchPendingIntent = PendingIntent.getActivity(
                context, 0, launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_root, launchPendingIntent);

        // Tap refresh pill -> refresh widget view from SharedPreferences
        Intent refreshIntent = new Intent(context, StudyWidgetProvider.class);
        refreshIntent.setAction(ACTION_REFRESH);
        PendingIntent refreshPendingIntent = PendingIntent.getBroadcast(
                context, 1, refreshIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_refresh_btn, refreshPendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
