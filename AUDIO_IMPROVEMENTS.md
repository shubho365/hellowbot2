# Audio Recording Improvements

## What Changed

### ✅ Automatic Audio Saving
- Both client and server now automatically save recorded audio files
- **Client**: Downloads to your Downloads folder as `recording-[timestamp].webm`
- **Server**: Saves to `/tmp/debug_[timestamp]_recording.webm`

### ✅ Better Audio Quality
Updated recording settings:
- Echo cancellation enabled
- Noise suppression enabled
- Auto gain control enabled
- Sample rate: 48000 Hz

### ✅ Improved Whisper Detection
Added parameters to detect quieter speech:
- `no_speech_threshold=0.6` (lower = more sensitive)
- `temperature=0.0` (more deterministic)
- `fp16=False` (better compatibility)
- Fallback: tries transcription if translation fails

### ✅ Better Error Messages
Now tells you exactly what to do:
- Speak louder and closer to microphone
- Check microphone settings
- Record for 3-5 seconds
- Ensure you're speaking, not just background noise

### ✅ Debug Tools
- `test_audio.py` - Test script to check saved audio files
- Detailed logging at every step

## How to Use

### Restart Servers
Both servers need to be restarted to apply changes:

**Terminal 1:**
```bash
cd hintoeng
venv/bin/python app.py
```

**Terminal 2:**
```bash
npm run dev
```

### Recording Tips
1. **Speak louder**: The microphone needs to hear you clearly
2. **Get closer**: Position microphone closer to your mouth
3. **Speak longer**: Record for 3-5 seconds minimum
4. **Avoid noise**: Minimize background noise

### Check Saved Audio

**From your Downloads folder:**
Open the most recent `recording-*.webm` file with VLC or your media player to hear what was recorded.

**Test server-side audio:**
```bash
cd hintoeng
venv/bin/python test_audio.py
```

This will:
- Find all debug audio files in /tmp
- Test the most recent one
- Show if speech was detected
- Show what was transcribed/translated

### Verify Your Microphone

**Test recording quality:**
```bash
# Record 5 seconds of audio
arecord -d 5 -f cd test.wav
# Play it back
aplay test.wav
```

If you can't hear yourself clearly, your microphone volume is too low.

**Increase microphone volume:**
- Open system sound settings
- Go to Input/Microphone
- Increase input volume to 80-100%
- Test again

## Troubleshooting

### "No speech detected" but audio file exists

1. **Check Downloads folder** - Open the saved `.webm` file
2. **Can you hear yourself?**
   - YES → Microphone works, might be format issue
   - NO → Microphone volume too low

3. **Run test script:**
   ```bash
   cd hintoeng
   venv/bin/python test_audio.py
   ```

4. **Check microphone settings:**
   ```bash
   # List audio devices
   arecord -l
   
   # Test recording
   arecord -d 3 test.wav && aplay test.wav
   ```

### Audio file is too small (< 1000 bytes)

- Speak for at least 3 seconds
- Check microphone is not muted
- Verify browser has microphone permission

### Still not working?

Share the output of:
1. Browser console (F12) logs
2. Flask server terminal logs
3. Result of playing the saved audio file

## Expected Behavior

```
✅ Click mic → Recording starts
✅ Speak clearly → Audio chunks being received
✅ Click again → Recording stops (3000+ bytes)
✅ File auto-downloads to Downloads folder
✅ File saved to /tmp/debug_*.webm
✅ Whisper processes the audio
✅ Text appears in input field
```

## File Locations

- **Client audio**: `~/Downloads/recording-[timestamp].webm`
- **Server audio**: `/tmp/debug_[timestamp]_recording.webm`
- **Test script**: `hintoeng/test_audio.py`
