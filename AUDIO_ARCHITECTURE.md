# Audio Recording Feature - Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Interface                           │
│                      (Chat Page - /chat)                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Microphone     │
                    │  Button Click   │
                    └────────┬────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
         Recording                      Stop Recording
              │                             │
              ▼                             ▼
    ┌─────────────────┐          ┌──────────────────┐
    │ MediaRecorder   │          │  Audio Blob      │
    │    API          │──────────│  (WebM format)   │
    │ (Browser API)   │          └────────┬─────────┘
    └─────────────────┘                   │
                                          │
                             ┌────────────▼───────────┐
                             │   FormData Upload      │
                             └────────────┬───────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │  Next.js API Route         │
                             │  /api/translate-audio      │
                             │  (TypeScript)              │
                             └────────────┬───────────────┘
                                          │
                                     HTTP POST
                                          │
                             ┌────────────▼───────────────┐
                             │   Flask Server             │
                             │   localhost:5000/translate │
                             │   (Python + Whisper)       │
                             └────────────┬───────────────┘
                                          │
                        ┌─────────────────┴─────────────────┐
                        │  OpenAI Whisper Model Processing  │
                        │  1. Transcribe Audio              │
                        │  2. Detect Language               │
                        │  3. Translate to English          │
                        └─────────────────┬─────────────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │   Translated Text          │
                             │   { text: "...",           │
                             │     language: "hi" }       │
                             └────────────┬───────────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │  Return to Browser         │
                             └────────────┬───────────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │  Insert into Input Field   │
                             │  (User can edit)           │
                             └────────────┬───────────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │  User Clicks Send          │
                             └────────────┬───────────────┘
                                          │
                             ┌────────────▼───────────────┐
                             │  Message Sent to Chatbot   │
                             │  via useChat hook          │
                             └────────────────────────────┘
```

## Key Files

### Frontend
- `hooks/use-audio-recorder.ts` - Audio recording logic
- `components/ai-elements/audio-recorder-button.tsx` - UI component
- `app/chat/page.tsx` - Integration point

### Backend
- `app/api/translate-audio/route.ts` - Next.js API proxy
- `hintoeng/app.py` - Flask translation server
- `hintoeng/translate.py` - Whisper translation logic

## Data Flow

1. **Recording Phase**
   - User clicks mic button → Browser requests mic permission
   - MediaRecorder captures audio stream
   - Red pulsing animation indicates recording

2. **Processing Phase**
   - User clicks again → Recording stops
   - Audio blob created (WebM format)
   - Loading spinner shows processing state

3. **Translation Phase**
   - FormData sent to Next.js API
   - Next.js proxies to Flask server
   - Whisper model processes audio
   - Returns English translation

4. **Completion Phase**
   - Text inserted into input field
   - User can review/edit
   - Submit to chatbot when ready

## Error Handling

- Microphone permission denied
- Flask server not running
- Audio too short or no speech detected
- Network errors
- Translation failures

All errors show user-friendly toast notifications.
