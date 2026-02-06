import { useState, useEffect, useRef, useCallback } from 'react';

const ProposalButtons = ({ onYesClick }) => {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [isNoButtonEscaping, setIsNoButtonEscaping] = useState(false);
    const [yesHovered, setYesHovered] = useState(false);
    const noButtonRef = useRef(null);
    const containerRef = useRef(null);

    // Initialize No button position relative to container
    useEffect(() => {
        if (containerRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            setNoButtonPos({
                x: containerRect.width / 2 + 50,
                y: 0,
            });
        }
    }, []);

    const moveNoButton = useCallback(() => {
        const padding = 100;
        const maxX = window.innerWidth - padding;
        const maxY = window.innerHeight - padding;

        const newX = Math.random() * (maxX - padding) + padding / 2;
        const newY = Math.random() * (maxY - padding) + padding / 2;

        setNoButtonPos({ x: newX, y: newY });
        setIsNoButtonEscaping(true);
    }, []);

    const handleNoMouseEnter = () => {
        moveNoButton();
    };

    const handleNoMouseMove = (e) => {
        if (!noButtonRef.current || !isNoButtonEscaping) return;

        const button = noButtonRef.current;
        const rect = button.getBoundingClientRect();
        const buttonCenterX = rect.left + rect.width / 2;
        const buttonCenterY = rect.top + rect.height / 2;

        const distance = Math.sqrt(
            Math.pow(e.clientX - buttonCenterX, 2) +
            Math.pow(e.clientY - buttonCenterY, 2)
        );

        // If cursor gets close, escape again
        if (distance < 150) {
            moveNoButton();
        }
    };

    useEffect(() => {
        if (isNoButtonEscaping) {
            window.addEventListener('mousemove', handleNoMouseMove);
            return () => window.removeEventListener('mousemove', handleNoMouseMove);
        }
    }, [isNoButtonEscaping]);

    return (
        <div className="buttons-container" ref={containerRef}>
            <button
                className={`proposal-btn btn-yes ${yesHovered ? 'hovered' : ''}`}
                onClick={onYesClick}
                onMouseEnter={() => setYesHovered(true)}
                onMouseLeave={() => setYesHovered(false)}
            >
                Yes ❤️
            </button>

            <button
                ref={noButtonRef}
                className="proposal-btn btn-no"
                onMouseEnter={handleNoMouseEnter}
                style={isNoButtonEscaping ? {
                    left: `${noButtonPos.x}px`,
                    top: `${noButtonPos.y}px`,
                    transform: 'translate(-50%, -50%)',
                } : {
                    position: 'relative',
                }}
            >
                No 💔
            </button>
        </div>
    );
};

export default ProposalButtons;
