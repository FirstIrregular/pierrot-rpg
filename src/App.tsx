import { useEffect, useState } from "react";
import "./App.css";

type Mode = "neutral" | "smile" | "sad";

const neutralFrames = [
  "/neutral/neutral1.webp",
  "/neutral/neutral1.webp",
  "/neutral/neutral1.webp",
  "/neutral/neutral2.webp",
  "/neutral/neutral3.webp",
  "/neutral/neutral4.webp",
];

const smileFrames = [
  "/smile/smile1.webp",
  "/smile/smile2.webp",
  "/smile/smile3.webp",
];

const sadFrames = [
  "/sad/sad1.webp",
  "/sad/sad2.webp",
  "/sad/sad3.webp",
];

const crackFrames = [
  "/cracks/crack1.webp",
  "/cracks/crack2.webp",
  "/cracks/crack3.webp",
];

export default function App() {
  const [mode, setMode] = useState<Mode>("neutral");
  const [frame, setFrame] = useState(0);
  const [crackFrame, setCrackFrame] = useState(-1);

  useEffect(() => {
    [
      ...neutralFrames,
      ...smileFrames,
      ...sadFrames,
      ...crackFrames,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (mode !== "neutral") return;

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % neutralFrames.length);
    }, 250);

    return () => clearInterval(interval);
  }, [mode]);

  const playSmile = () => {
    setMode("smile");

    setFrame(0);

    setTimeout(() => setFrame(1), 250);
    setTimeout(() => setFrame(2), 550);
  };

  const playSad = () => {
    setMode("sad");

    setFrame(0);
    setCrackFrame(0);

    setTimeout(() => setCrackFrame(1), 50);
    setTimeout(() => setCrackFrame(2), 100);

    setTimeout(() => setFrame(1), 180);
    setTimeout(() => setFrame(2), 300);
  };

  const sprite =
    mode === "neutral"
      ? neutralFrames[frame]
      : mode === "smile"
      ? smileFrames[Math.min(frame, 2)]
      : sadFrames[Math.min(frame, 2)];

  return (
    <div className="screen">
      <div className="game">
        <img
          src={sprite}
          className="pierrot"
        />

        {crackFrame >= 0 && (
          <img
            src={crackFrames[crackFrame]}
            className={`crack crack-${crackFrame}`}
          />
        )}

        {mode === "neutral" && (
          <>
            <div
              className="yes-zone"
              onClick={playSmile}
            />

            <div
              className="no-zone"
              onClick={playSad}
            />
          </>
        )}
      </div>
    </div>
  );
}