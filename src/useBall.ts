import { useEffect, useMemo, useRef, useState } from "react";

export function useBall(
  initialX: number,
  initialY: number,
  initialXVelocity: number,
  initialYVelocity: number,
  note: number,
  radius: number
) {
  const [xPos, setXPos] = useState(initialX);
  const [yPos, setYPos] = useState(initialY);
  const [flag, setFlag] = useState(false);
  const [xVelocity, setXVelocity] = useState(initialXVelocity);
  const [yVelocity, setYVelocity] = useState(initialYVelocity);

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const posHandler = () => {
    if (!flag) return;
    setXPos((prev) => prev + xVelocity);
    setYPos((prev) => prev + yVelocity);
  };

  const notes = [
    "/Achord.mp3",
    "/Bchord.mp3",
    "/Cchord.mp3",
    "/Dchord.mp3",
    "/Echord.mp3",
    "/Fchord.mp3",
    "/Gchord.mp3",
  ];

  const noteRef = useRef(note);
  const audio = useMemo(() => new Audio(notes[noteRef.current]), []);

  const wallBounce = () => {
    if (
      (xPos >= screenWidth - radius && xVelocity > 0) ||
      (xPos <= 0 && xVelocity < 0)
    ) {
      setXVelocity((prev) => prev * -1);
      audio.currentTime = 0;
      audio.play();
      setTimeout(() => {
        audio.pause();
      }, 1000);
    }

    if (
      (yPos >= screenHeight - radius && yVelocity > 0) ||
      (yPos <= 0 && yVelocity < 0)
    ) {
      setYVelocity((prev) => prev * -1);
      audio.currentTime = 0;
      audio.play();
      setTimeout(() => {
        audio.pause();
      }, 1000);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      posHandler();
      wallBounce();
    }, 16);
    return () => clearInterval(timer);
  });

  return { xPos, yPos, setFlag, flag };
}
