import React from "react";
import "../css/Keyboard.css";

export default function Keyboard({ onKeyPress, keyColors }) {
    const keys = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
        ["Enter", "Z", "X", "C", "V", "B", "N", "M", "Backspace"]
    ];

    return (
        <div className="keyboard">
            {keys.map((row, rowIndex) => (
                <div key={rowIndex} className="keyboard-row">
                    {row.map((key) => (
                        <button
                            key={key}
                            className={`key ${keyColors[key.toLowerCase()] || ""}`}
                            onClick={() => onKeyPress(key)}
                        >
                            {key === "Backspace" ? "⌫" : key}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );

}