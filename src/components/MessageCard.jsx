import { useState, useCallback } from 'react';
import ProposalButtons from './ProposalButtons';

const MessageCard = () => {
    const [isOpened, setIsOpened] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [sparkles, setSparkles] = useState([]);
    const [heartBursts, setHeartBursts] = useState([]);

    const createSparkles = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Create heart bursts
        const newHearts = Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * 360;
            const distance = 100 + Math.random() * 100;
            const tx = Math.cos((angle * Math.PI) / 180) * distance;
            const ty = Math.sin((angle * Math.PI) / 180) * distance;

            return {
                id: Date.now() + i,
                x: centerX,
                y: centerY,
                tx,
                ty,
            };
        });

        // Create sparkles
        const newSparkles = Array.from({ length: 20 }, (_, i) => ({
            id: Date.now() + i + 100,
            x: centerX + (Math.random() - 0.5) * 200,
            y: centerY + (Math.random() - 0.5) * 200,
            size: Math.random() * 20 + 10,
        }));

        setHeartBursts(newHearts);
        setSparkles(newSparkles);

        // Clean up after animation
        setTimeout(() => {
            setHeartBursts([]);
            setSparkles([]);
        }, 1500);
    }, []);

    const handleCardClick = (e) => {
        if (!isOpened) {
            createSparkles(e);
            setIsOpened(true);
        }
    };

    const handleYesClick = () => {
        setShowSuccess(true);
    };

    if (showSuccess) {
        return (
            <div className="success-container">
                <div className="success-title">Yay! 💕</div>
                <div className="success-hearts">💖💗💖</div>
                <p style={{ marginTop: '20px', fontSize: '1.3rem', opacity: 0.9 }}>
                    You just made me the happiest person! 🥰
                </p>
            </div>
        );
    }

    return (
        <>
            {/* Sparkle Effects */}
            <div className="sparkle-container">
                {heartBursts.map((heart) => (
                    <div
                        key={heart.id}
                        className="heart-burst"
                        style={{
                            left: heart.x,
                            top: heart.y,
                            '--tx': `${heart.tx}px`,
                            '--ty': `${heart.ty}px`,
                        }}
                    >
                        ❤️
                    </div>
                ))}
                {sparkles.map((sparkle) => (
                    <div
                        key={sparkle.id}
                        className="sparkle"
                        style={{
                            left: sparkle.x,
                            top: sparkle.y,
                            fontSize: `${sparkle.size}px`,
                        }}
                    >
                        ✨
                    </div>
                ))}
            </div>

            {/* Main Card */}
            <div className="message-card" onClick={handleCardClick}>
                {!isOpened ? (
                    <div className="card-closed">
                        <span className="card-text">There's a message for you 💌</span>
                    </div>
                ) : (
                    <div className="card-opened">
                        <h1 className="proposal-title">Will you be my Valentine? ❤️</h1>
                        <p className="proposal-subtitle">You must answer by clicking the button</p>
                        <ProposalButtons onYesClick={handleYesClick} />
                    </div>
                )}
            </div>
        </>
    );
};

export default MessageCard;
