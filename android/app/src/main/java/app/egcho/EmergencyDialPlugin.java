package app.egcho;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;

@CapacitorPlugin(
    name = "EmergencyDial",
    permissions = { @Permission(alias = "phone", strings = { Manifest.permission.CALL_PHONE }) }
)
public class EmergencyDialPlugin extends Plugin {

    @PluginMethod
    public void startCall(PluginCall call) {
        Boolean confirmed = call.getBoolean("confirmed", false);
        if (confirmed == null || !confirmed) {
            call.reject("Call was not confirmed");
            return;
        }
        String raw = call.getString("number", "");
        if (raw == null || !raw.matches("^\\d{2,12}$")) {
            call.reject("Invalid emergency number");
            return;
        }
        getBridge()
            .executeOnMainThread(() -> {
                Uri uri = Uri.fromParts("tel", raw, null);
                boolean canCall =
                    ContextCompat.checkSelfPermission(getContext(), Manifest.permission.CALL_PHONE) ==
                    PackageManager.PERMISSION_GRANTED;
                try {
                    Intent intent = new Intent(canCall ? Intent.ACTION_CALL : Intent.ACTION_DIAL, uri);
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    getContext().startActivity(intent);
                    JSObject ret = new JSObject();
                    ret.put("method", canCall ? "call" : "dial");
                    ret.put("number", raw);
                    call.resolve(ret);
                } catch (Exception ex) {
                    try {
                        Intent dial = new Intent(Intent.ACTION_DIAL, uri);
                        dial.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        getContext().startActivity(dial);
                        JSObject ret = new JSObject();
                        ret.put("method", "dial");
                        ret.put("number", raw);
                        call.resolve(ret);
                    } catch (Exception e2) {
                        call.reject("Unable to open the phone dialer");
                    }
                }
            });
    }
}
