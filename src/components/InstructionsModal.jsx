import React, { useEffect, useRef } from "react";
import "../css/Modal.css";

function InstructionsModal({ onClose }) {
    const closeBtnRef = useRef(null);

    useEffect(() => {
        // focus the close button when modal opens
        closeBtnRef.current?.focus();

        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div
            className="modal-backdrop"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Instructions"
        >
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Welcome to Wordle!</h2>
                <p>Guess the 5-letter word in 6 tries.</p>
                <p>
                    Each guess must be a valid word. After each guess, the color of the tiles
                    will change to show how close your guess was to the word.
                </p>
                <button ref={closeBtnRef} onClick={onClose} className="start-button">
                    Let's Play
                </button>
            </div>
        </div>
    );
}

export default InstructionsModal;