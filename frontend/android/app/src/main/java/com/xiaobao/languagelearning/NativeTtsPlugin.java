package com.xiaobao.languagelearning;

import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.UUID;

@CapacitorPlugin(name = "NativeTts")
public class NativeTtsPlugin extends Plugin {

    private TextToSpeech tts;
    private volatile boolean initialized = false;
    private volatile boolean available = false;
    private final Object pendingLock = new Object();
    private PluginCall pendingCall;
    private String pendingText;
    private String pendingLang;
    private float pendingRate = 1.0f;
    private String lastUtteranceId;

    @Override
    public void load() {
        if (getActivity() == null) {
            initialized = true;
            available = false;
            return;
        }
        getActivity().runOnUiThread(() -> {
            try {
                tts = new TextToSpeech(getContext(), status -> {
                    initialized = true;
                    available = status == TextToSpeech.SUCCESS;
                    if (available && tts != null) {
                        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override
                            public void onStart(String utteranceId) {
                                notifyState("start", utteranceId);
                            }

                            @Override
                            public void onDone(String utteranceId) {
                                notifyState("end", utteranceId);
                            }

                            @Override
                            public void onError(String utteranceId) {
                                notifyState("error", utteranceId);
                            }

                            @Override
                            public void onError(String utteranceId, int errorCode) {
                                notifyState("error", utteranceId);
                            }
                        });
                    }
                    PluginCall call;
                    String text;
                    String lang;
                    float rate;
                    synchronized (pendingLock) {
                        call = pendingCall;
                        text = pendingText;
                        lang = pendingLang;
                        rate = pendingRate;
                        pendingCall = null;
                        pendingText = null;
                        pendingLang = null;
                    }
                    if (call == null) {
                        return;
                    }
                    if (available && text != null) {
                        speakNow(call, text, lang, rate);
                    } else {
                        resolveFailure(call, "init_failed");
                    }
                });
            } catch (Exception ex) {
                initialized = true;
                available = false;
                PluginCall call;
                synchronized (pendingLock) {
                    call = pendingCall;
                    pendingCall = null;
                    pendingText = null;
                    pendingLang = null;
                }
                if (call != null) {
                    resolveFailure(call, "init_failed");
                }
            }
        });
    }

    private void notifyState(final String state, String utteranceId) {
        if (utteranceId == null || !utteranceId.equals(lastUtteranceId)) {
            return;
        }
        final JSObject data = new JSObject();
        data.put("state", state);
        if (getActivity() != null) {
            getActivity().runOnUiThread(() -> notifyListeners("ttsState", data));
        }
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String rawText = call.getString("text", "");
        if (rawText == null || rawText.trim().isEmpty()) {
            resolveFailure(call, "empty_text");
            return;
        }
        String rawLang = call.getString("lang", "en-US");
        Double rawRate = call.getDouble("rate", 1.0);
        float rate = rawRate == null ? 1.0f : rawRate.floatValue();
        if (Float.isNaN(rate) || rate < 0.5f) {
            rate = 0.5f;
        } else if (rate > 1.4f) {
            rate = 1.4f;
        }
        String text = rawText.trim();
        String lang = rawLang == null ? "en-US" : rawLang;
        float finalRate = rate;
        if (getActivity() == null) {
            resolveFailure(call, "no_activity");
            return;
        }
        getActivity().runOnUiThread(() -> {
            if (!initialized) {
                synchronized (pendingLock) {
                    if (pendingCall != null) {
                        resolveFailure(pendingCall, "cancelled");
                    }
                    pendingCall = call;
                    pendingText = text;
                    pendingLang = lang;
                    pendingRate = finalRate;
                }
                return;
            }
            if (!available || tts == null) {
                resolveFailure(call, "unavailable");
                return;
            }
            speakNow(call, text, lang, finalRate);
        });
    }

    private void speakNow(PluginCall call, String text, String langTag, float rate) {
        if (tts == null) {
            resolveFailure(call, "unavailable");
            return;
        }
        Locale locale = Locale.forLanguageTag(langTag == null ? "en-US" : langTag);
        int languageResult = tts.setLanguage(locale);
        if (languageResult == TextToSpeech.LANG_MISSING_DATA || languageResult == TextToSpeech.LANG_NOT_SUPPORTED) {
            resolveFailure(call, "language_unavailable");
            return;
        }
        tts.setSpeechRate(rate);
        String utteranceId = UUID.randomUUID().toString();
        lastUtteranceId = utteranceId;
        int result = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, utteranceId);
        if (result == TextToSpeech.ERROR) {
            resolveFailure(call, "speak_failed");
            return;
        }
        JSObject response = new JSObject();
        response.put("spoken", true);
        call.resolve(response);
    }

    private void resolveFailure(PluginCall call, String reason) {
        if (call == null) {
            return;
        }
        JSObject response = new JSObject();
        response.put("spoken", false);
        response.put("reason", reason);
        call.resolve(response);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        lastUtteranceId = null;
        if (getActivity() == null) {
            call.resolve();
            return;
        }
        getActivity().runOnUiThread(() -> {
            if (tts != null) {
                try {
                    tts.stop();
                } catch (Exception ignored) {
                    // Ignore shutdown races from the system TTS engine.
                }
            }
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        lastUtteranceId = null;
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {
                // Ignore shutdown errors during Activity teardown.
            }
            tts = null;
        }
    }
}
