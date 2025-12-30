# Wispr Clone – Voice to Text Desktop Application

## Overview
This project is a desktop voice-to-text application inspired by Wispr.  
It captures real-time audio from the system microphone and converts spoken words into text using the Deepgram Speech-to-Text API.  
The application is built using web technologies and packaged as a native desktop app with Tauri.

---

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Desktop Framework:** Tauri (Rust-based)
- **Speech-to-Text API:** Deepgram
- **Runtime:** WebView (Edge WebView2 on Windows)

---

## Features
- Start and stop voice recording
- Real-time speech-to-text conversion
- Desktop application (not browser-based)
- Uses WebSocket streaming for low-latency transcription
- Simple and clean user interface

---

## Project Structure

wispr-clone/
├── index.html # UI structure

├── style.css # Styling

├── script.js # Voice capture & Deepgram integration

├── package.json

└── src-tauri/

├── src/

│ └── lib.rs # Tauri backend entry

├── tauri.conf.json

└── Cargo.toml


---

## Setup Instructions

### Prerequisites
- Node.js (LTS)
- Rust (via rustup)
- Tauri CLI
- Deepgram API Key
- Windows with Edge WebView2 Runtime installed

---

### Steps to Run Locally

1. Clone the repository
```bash
git clone <repository-url>
cd wispr-clone

2.Install dependencies
npm install

3. Add Deepgram API key
Open script.js and update:
const API_KEY = "YOUR_DEEPGRAM_API_KEY";

4.Run the desktop app
npx tauri dev --no-dev-server --no-watch

## 🚀 Usage

1. Launch the application  
2. Click **Start Recording**  
3. Allow microphone access when prompted  
4. Speak clearly into the microphone  
5. Transcribed text appears in **real time**  
6. Click **Stop** to end the recording  

---

## ⚠️ Challenges Faced

- Handling microphone permissions in a desktop WebView environment  
- Configuring Tauri to run **without a frontend dev server**  
- Debugging **Windows-specific file locking issues** during Rust builds  
- Managing **real-time audio streaming** over WebSockets  

---

## 📚 Learnings

- Building desktop applications using **Tauri**  
- Real-time speech recognition using **Deepgram**  
- Integrating browser APIs like `getUserMedia` inside a desktop runtime  
- Debugging **OS-level** and **build-level** issues on Windows  

---

## 🔮 Future Improvements

- Save or download transcriptions  
- Language selection support  
- Improved UI/UX  
- Better error handling and status indicators  

---

## 🧾 Conclusion

This project demonstrates how modern web technologies can be combined with **Tauri** to build efficient, cross-platform desktop applications with **real-time voice-to-text capabilities**.

