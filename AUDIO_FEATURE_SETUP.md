# Audio Recording and Translation Setup

This feature allows users to record audio in any language (especially Hindi) and automatically translate it to English before sending to the chatbot.

## Components Created

1. **Audio Recording Hook** (`hooks/use-audio-recorder.ts`)
   - Custom React hook that handles audio recording using the MediaRecorder API
   - Manages recording state, pause/resume, and audio blob generation

2. **Audio Recorder Button** (`components/ai-elements/audio-recorder-button.tsx`)
   - UI component with microphone icon
   - Visual feedback during recording (red pulsing icon)
   - Handles the complete flow: record → stop → translate → insert text

3. **Translation API Route** (`app/api/translate-audio/route.ts`)
   - Next.js API endpoint that proxies requests to the Flask server
   - Handles audio file upload and returns translated text

## How to Use

### 1. Start the Flask Translation Server

The Flask server must be running before using the audio feature.

**First time setup:**
```bash
cd hintoeng
python3 -m venv venv --copies
venv/bin/pip install -r requirements.txt
```

**To start the server:**
```bash
cd hintoeng
venv/bin/python app.py
```

The server will start on `http://localhost:5000`

**Note:** The Flask server requires:
- Python 3.8+ (tested with Python 3.13)
- PyTorch with CUDA support (for GPU acceleration)
- OpenAI Whisper model
- Virtual environment (venv) - already set up in the `hintoeng` folder
- See `hintoeng/requirements.txt` for full dependencies

### 2. Start the Next.js Application

In a separate terminal:

```bash
npm run dev
```

### 3. Using the Audio Feature

1. Navigate to the chat page (`/chat`)
2. Click the microphone icon next to the input field
3. Allow microphone permissions if prompted
4. Speak in any language (Hindi, English, etc.)
5. Click the icon again to stop recording
6. The audio will be automatically:
   - Sent to the translation server
   - Transcribed and translated to English
   - Inserted into the text input field
7. Review the translated text and click Send or edit as needed

## Features

- **Multi-language Support**: Automatically detects and translates from any language to English
- **Real-time Feedback**: Visual indicators show recording and processing states
- **Error Handling**: User-friendly error messages with toast notifications
- **Browser Compatibility**: Works with modern browsers supporting MediaRecorder API

## Technical Details

### Audio Format
- Records in WebM format (widely supported)
- Automatically converted by the Flask server

### Translation Flow
1. Browser records audio using MediaRecorder API
2. Audio blob sent to Next.js API route (`/api/translate-audio`)
3. Next.js forwards to Flask server (`http://localhost:5000/translate`)
4. Flask uses OpenAI Whisper model to transcribe and translate
5. Translated text returned to the browser
6. Text inserted into the input field

### GPU Requirements

The Flask server uses OpenAI Whisper "small" model optimized for:
- 6GB+ GPU memory
- CUDA-compatible GPU recommended for faster processing
- Falls back to CPU if CUDA unavailable (slower)

## Troubleshooting

### "Make sure the Flask server is running"
- Ensure Flask server is started: `cd hintoeng && python app.py`
- Check server is accessible at `http://localhost:5000`

### "Audio recording is not supported"
- Use a modern browser (Chrome, Firefox, Edge)
- Ensure HTTPS or localhost (required for microphone access)

### "No speech detected in audio"
- Speak louder and closer to the microphone
- Check microphone permissions in browser settings
- Ensure recording duration is at least 1-2 seconds

### GPU Memory Issues
- Close other GPU-intensive applications
- Flask server uses memory optimization settings
- Consider using smaller Whisper model or CPU fallback

## Dependencies

All required dependencies are already in `package.json`. If needed, install:

```bash
npm install
```

Python dependencies for Flask server:

```bash
cd hintoeng
python3 -m venv venv --copies
venv/bin/pip install -r requirements.txt
```

**Note:** The virtual environment is already created with all dependencies installed.
