# Troubleshooting: 400 Error on Voice Translation

## Common Causes and Solutions

### 1. Recording Too Short
**Problem**: Audio recording is less than 1 second or file size is less than 1000 bytes.

**Solutions**:
- Speak for at least 2-3 seconds
- Speak clearly and at normal volume
- Ensure microphone is working properly

**Now Fixed**: Added client-side checks for:
- Minimum 1 second recording duration
- Blob size validation (must be > 100 bytes)
- Better error messages showing the exact issue

### 2. Check What's Happening

**View Flask Server Logs**: The Flask terminal will now show detailed logs:
```
Received file: recording.webm, content_type: audio/webm
Processing audio file: recording.webm
File path: /tmp/recording.webm
File size: XXX bytes
```

**View Browser Console**: Press F12 and check for:
```
Audio blob size: XXX bytes
Translation successful: {...}
```

### 3. Test Your Microphone

Before using the feature, test your microphone:
1. Go to browser settings → Privacy & Security → Site Settings → Microphone
2. Ensure microphone permission is granted for localhost
3. Try recording with another app to verify microphone works

### 4. Restart Both Servers

After the updates, restart both servers:

**Terminal 1** (stop with Ctrl+C, then):
```bash
cd hintoeng
venv/bin/python app.py
```

**Terminal 2** (stop with Ctrl+C, then):
```bash
npm run dev
```

Or use the convenience script:
```bash
./start-with-audio.fish
```

### 5. What the Logs Tell You

**Flask Server Logs:**
- `ERROR: No audio file in request` → Client didn't send the file properly
- `ERROR: Empty filename` → File object is malformed
- `ERROR: Invalid file type` → Filename doesn't have .webm extension
- `ERROR: File too small (X bytes < 1000 bytes minimum)` → **Most Common!** Recording is too short or silent

**Browser Console Logs:**
- `Audio chunk received: X bytes` → Recording is working
- `Recording stopped. Total size: X bytes` → Shows final recording size
- `Audio blob size: X bytes` → Shows size before sending
- `Translation successful: {...}` → Everything worked!

### 6. Updated Features

**Client-Side Improvements:**
- ✅ Minimum 1-second recording check
- ✅ Audio blob size validation
- ✅ Detailed console logging
- ✅ Better MIME type support
- ✅ 100ms data collection for better recording

**Server-Side Improvements:**
- ✅ Detailed error logging for each 400 case
- ✅ Shows received file info
- ✅ Shows file size before rejection

## Quick Test

1. Click microphone icon
2. Say "Hello, this is a test" clearly
3. Wait 2-3 seconds
4. Click microphone icon again
5. Check logs in both terminals

**If it still fails:**
1. Check browser console (F12) for the blob size
2. Check Flask terminal for which error is triggered
3. Share both logs for further diagnosis

## Expected Flow

```
✅ User clicks mic → "Recording started"
✅ Speak for 2+ seconds → "Audio chunk received: X bytes" (multiple times)
✅ Click mic again → "Recording stopped. Total size: X bytes"
✅ "Audio blob size: X bytes"
✅ POST to /translate → "Received file: recording.webm"
✅ "File size: X bytes" (should be > 1000)
✅ Whisper processes → "Translation result: '...'"
✅ "Translation successful: { text: '...' }"
✅ Text appears in input field
```

## Still Having Issues?

Run these diagnostic commands:

```bash
# Check if Flask server is running
curl http://localhost:5000

# Check if Next.js is running
curl http://localhost:3000

# Test with a known audio file
cd hintoeng
curl -F "audio=@test.webm" http://localhost:5000/translate
```
