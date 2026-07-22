import { useState, useEffect } from "react";

export default function TypingEffect({ strings, speed = 80, pause = 2000 }) {
  const [displayed, setDisplayed] = useState("");
  const [strIndex, setStrIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = strings[strIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayed(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
          if (charIndex + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), pause);
          }
        } else {
          setDisplayed(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setStrIndex((s) => (s + 1) % strings.length);
          }
        }
      },
      isDeleting ? speed / 2 : speed
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, strIndex, strings, speed, pause]);

  return (
    <span aria-live="polite" aria-label={strings[strIndex]}>
      {displayed}
      <span className="animate-blink text-accent font-light">|</span>
    </span>
  );
}
