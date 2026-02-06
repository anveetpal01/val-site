import { useEffect, useState, useRef } from 'react';

const AnimatedBackground = () => {
  const [stars, setStars] = useState([]);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate stars
    const generatedStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3,
    }));
    setStars(generatedStars);

    // Generate floating hearts
    const generatedHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 20 + 15,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.3,
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="animated-background">
      {/* Twinkling Stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--twinkle-duration': `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <div
          key={`heart-${heart.id}`}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            '--heart-size': `${heart.size}px`,
            '--float-duration': `${heart.duration}s`,
            '--max-opacity': heart.opacity,
            animationDelay: `${heart.delay}s`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default AnimatedBackground;
