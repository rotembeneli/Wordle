import React from "react";
import "../css/Modal.css";

function InstructionsModal({ onClose }) {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h2>Welcome to Wordle!</h2>
                <p>Guess the 5-letter word in 6 tries.</p>
                <p>Each guess must be a valid word. After each guess, the color of the tiles will change to show how close your guess was to the word.</p>
                <button onClick={onClose}>Let's Play</button>
            </div>
        </div>
    );
}

export default InstructionsModal;