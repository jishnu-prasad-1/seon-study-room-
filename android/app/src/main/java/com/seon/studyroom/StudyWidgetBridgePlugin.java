package com.seon.studyroom;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "StudyWidgetBridge")
public class StudyWidgetBridgePlugin extends Plugin {

    @PluginMethod
    public void updateWidgetData(PluginCall call) {
        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences(StudyWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = prefs.edit();

        editor.putString("userName", call.getString("userName", "Scholar"));
        editor.putInt("coins", call.getInt("coins", 0));
        editor.putInt("streakDays", call.getInt("streakDays", 0));
        editor.putInt("tasksCount", call.getInt("tasksCount", 0));
        editor.putInt("doneCount", call.getInt("doneCount", 0));
        editor.putString("tasksSummary", call.getString("tasksSummary", "No tasks scheduled for today."));
        editor.putInt("hwPendingCount", call.getInt("hwPendingCount", 0));
        editor.putString("nextPendingHw", call.getString("nextPendingHw", ""));
        editor.putString("updatedAt", call.getString("updatedAt", "Synced"));
        editor.apply();

        StudyWidgetProvider.refreshAllWidgets(context);

        JSObject ret = new JSObject();
        ret.put("updated", true);
        call.resolve(ret);
    }
}
