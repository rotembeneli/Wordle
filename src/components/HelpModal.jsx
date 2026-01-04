import React, { useEffect, useRef } from "react";
import "../css/Modal.css";

function HelpModal({ onClose }) {
    const closeBtnRef = useRef(null);

    useEffect(() => {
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
            aria-label="Help"
        >
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>How to play</h2>
                <p>Guess the 5-letter word in 6 tries.</p>
                <ol style={{ textAlign: "left" }}>
                    <li>Type a 5-letter word or use the on-screen keyboard.</li>
                    <li>Press Enter to submit your guess.</li>
                    <li>Tiles will show:
                        <ul>
                            <li><strong>Green</strong> — correct letter in correct position.</li>
                            <li><strong>Yellow</strong> — correct letter in wrong position.</li>
                            <li><strong>Gray</strong> — letter not in word.</li>
                        </ul>
                    </li>
                    <li>Keyboard keys will be colored to reflect the strongest known status.</li>
                </ol>

                <button ref={closeBtnRef} onClick={onClose} className="start-button">
                    Close
                </button>
            </div>
        </div>
    );
}

export default HelpModal;
