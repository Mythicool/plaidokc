import React, { useEffect, useRef, useState } from 'react';
import './SplitText.css';

const SplitText = ({ 
  children, 
  className = '', 
  splitBy = 'chars', // 'chars' or 'words'
  delay = 0.05,
  duration = 0.6,
  stagger = true,
  animationType = 'fadeUp' // 'fadeUp', 'slideIn', 'scale', 'rotate'
}) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const splitText = (text) => {
    if (splitBy === 'words') {
      return text.split(' ').map((word, index) => (
        <span
          key={index}
          className={`split-word ${animationType} ${isVisible ? 'animate' : ''}`}
          style={{
            animationDelay: stagger ? `${index * delay}s` : '0s',
            animationDuration: `${duration}s`
          }}
        >
          {word}
          {index < text.split(' ').length - 1 && ' '}
        </span>
      ));
    } else {
      return text.split('').map((char, index) => (
        <span
          key={index}
          className={`split-char ${animationType} ${isVisible ? 'animate' : ''}`}
          style={{
            animationDelay: stagger ? `${index * delay}s` : '0s',
            animationDuration: `${duration}s`
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ));
    }
  };

  return (
    <div ref={containerRef} className={`split-text-container ${className}`}>
      {typeof children === 'string' ? splitText(children) : children}
    </div>
  );
};

export default SplitText;