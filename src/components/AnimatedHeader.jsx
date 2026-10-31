import { useState, useEffect } from 'react';

const AnimatedHeader = () => {
  const text = "Nithin Konda";
  const [displayedText, setDisplayedText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (displayedText.length >= text.length) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      setDisplayedText((prev) => text.slice(0, prev.length + 1));
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [displayedText, text]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <h1 aria-label="Nithin Konda" className="relative">
      <span className="border-4 border-white p-4 inline-block">
        <span aria-hidden="true" className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-mono relative">
          {displayedText}
          {cursorVisible && <span className="ml-1">|</span>}
        </span>
      </span>
    </h1>
  );
};

export default AnimatedHeader;