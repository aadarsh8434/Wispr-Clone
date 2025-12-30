const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const output = document.getElementById("output");

const API_KEY = "cde4e532f54da15636ebee1c19050587fee94678";

let socket;
let recorder;
let stream;

startBtn.onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    console.log("Microphone access granted");

    socket = new WebSocket(
      "wss://api.deepgram.com/v1/listen?punctuate=true",
      ["token", API_KEY]
    );

    socket.onopen = () => {
      recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });

      recorder.ondataavailable = (event) => {
        if (socket.readyState === WebSocket.OPEN && event.data.size > 0) {
          socket.send(event.data);
        }
      };

      recorder.start(250);
    };

    socket.onmessage = (message) => {
      const data = JSON.parse(message.data);
      const transcript = data.channel?.alternatives[0]?.transcript;
      if (transcript) {
        output.value += transcript + " ";
      }
    };

    startBtn.disabled = true;
    stopBtn.disabled = false;
  } catch (err) {
    alert("Microphone error");
    console.error(err);
  }
};

stopBtn.onclick = () => {
  recorder?.stop();
  stream?.getTracks().forEach(track => track.stop());
  socket?.close();

  startBtn.disabled = false;
  stopBtn.disabled = true;
};
