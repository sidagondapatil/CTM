import React, { useEffect, useState } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const App = () => {
  const [message, setMessage] = useState("");

  const commands = [
    {
      command: "hii class how are you",
      callback: () => {
        setMessage("yes i am fine");
      },
    },
    {
      command: "clear",
      callback: () => {
        resetTranscript();
        setMessage("");
      },
    },
  ];

  const {
    listening,
    browserSupportsSpeechRecognition,
    resetTranscript,
    transcript,
  } = useSpeechRecognition({ commands });

  if (!browserSupportsSpeechRecognition) {
    return <h1>Bye Bye</h1>;
  }

  useEffect(() => {
    if (message !== "") {
      const speech = new SpeechSynthesisUtterance(message);
      speechSynthesis.speak(speech);
    }
  }, [message]);

  return (
    <div>
      <h1>MICROPHONE: {listening ? "ON" : "OFF"}</h1>

      <div id="max">
        <h1>{message}</h1>
      </div>

      <h1>{transcript}</h1>

      <button onClick={() => SpeechRecognition.startListening()}>
        TALK
      </button>
    </div>
  );
};

export default App;
