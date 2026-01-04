import React, { useState, useEffect, useCallback } from 'react'
import Board from '../components/Board';
import InstructionsModal from "../components/InstructionsModal";
import Keyboard from '../components/Keyboard';
import Header from "../components/Header";
import SettingsModal from "../components/SettingsModal";
import HelpModal from "../components/HelpModal";
// import StatsModal from "../components/StatsModal";


export default function GamePage() {
    const [showModal, setShowModal] = useState(true);
    const [statuses, setStatuses] = useState(Array.from({ length: 6 }, () => Array(5).fill("")));
    const [isWin, setIsWin] = useState(false);
    const [guesses, setGuesses] = useState(Array(6).fill(""));
    const [currentRow, setCurrentRow] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [keyColors, setKeyColors] = useState({});
    const [message, setMessage] = useState("");
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") || "light";
        } catch (e) {
            return "light";
        }
    });
    const [colorBlindMode, setColorBlindMode] = useState(() => {
        try {
            return localStorage.getItem("colorBlindMode") === "true";
        } catch (e) {
            return false;
        }
    });
    const [showSettings, setShowSettings] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const [showStats, setShowStats] = useState(false);
    const TARGET_WORD = "table";
    const VALID_WORDS = ["table", "apple", "chair", "world", "smart"];
    // const theme = darkMode ? "dark" : "light";

    const handleKeyPress = useCallback((key) => {
        if (gameOver) return;

        key = key.toLowerCase();

        if (/^[a-z]$/.test(key)) {
            if (guesses[currentRow].length < 5) {
                const newGuesses = [...guesses];
                newGuesses[currentRow] += key;
                setGuesses(newGuesses);
            }
        }

        else if (key == "backspace") {
            const newGuesses = [...guesses];
            newGuesses[currentRow] = newGuesses[currentRow].slice(0, -1);
            setGuesses(newGuesses);
        }

        else if (key == "enter") {
            const guess = guesses[currentRow];
            if (guess.length < 5) {
                setMessage("Not Enough Letters");
                setTimeout(() => setMessage(""), 1500);
                return;
            }
            if (guess.length === 5) {
                if (!VALID_WORDS.includes(guess)) {
                    setMessage("Word not in list");
                    setTimeout(() => setMessage(""), 1500);
                    return;
                }
                const newStatuses = [...statuses];
                const guessResult = getGuessStatuses(guess, TARGET_WORD);
                newStatuses[currentRow] = guessResult;
                setStatuses(newStatuses);

                const newColors = { ...keyColors };
                const priority = { correct: 3, present: 2, absent: 1 };

                for (let i = 0; i < guess.length; i++) {
                    const letter = guess[i];
                    const status = guessResult[i];
                    const current = newColors[letter];

                    if (!current || priority[status] > priority[current]) {
                        newColors[letter] = status;
                    }
                }
                setKeyColors(newColors);

                if (guess === TARGET_WORD) {
                    setIsWin(true);
                    setGameOver(true);
                } else if (currentRow === 5) {
                    setGameOver(true);
                    setTimeout(() => alert("YOU LOST"), 100)
                } else {
                    setCurrentRow(currentRow + 1)
                }
            }
        }
    }, [gameOver, guesses, currentRow, keyColors]);

    useEffect(() => {
        const handleKeyDown = (event) => handleKeyPress(event.key);
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyPress])

    function getGuessStatuses(guess, target) {
        const result = Array(5).fill("absent");
        const targetLetters = target.split("");
        const guessLetters = guess.split("");

        for (let i = 0; i < 5; i++) {
            if (guessLetters[i] === targetLetters[i]) {
                result[i] = "correct";
                targetLetters[i] = null;
            }
        }

        for (let i = 0; i < 5; i++) {
            if (result[i] === "correct") continue;
            const index = targetLetters.indexOf(guessLetters[i]);
            if (index !== -1) {
                result[i] = "present";
                targetLetters[index] = null;
            }
        }

        return result;
    }

    function resetGame() {
        setGuesses(Array(6).fill(""));
        setStatuses(Array.from({ length: 6 }, () => Array(5).fill("")));
        setCurrentRow(0);
        setIsWin(false);
        setGameOver(false);
        setKeyColors({});
        setShowModal(false);
        setMessage("");
    }

    function toggleDarkMode() {
        setTheme((prev) => {
            const next = prev === "dark" ? "light" : "dark";
            try { localStorage.setItem("theme", next); } catch (e) { }
            return next;
        });
    }

    function toggleColorBlindMode() {
        setColorBlindMode((prev) => {
            const next = !prev;
            try { localStorage.setItem("colorBlindMode", next ? "true" : "false"); } catch (e) { }
            return next;
        });
    }


    return (
        <>
            <div className={`GamePage ${theme} ${colorBlindMode ? "color-blind" : ""}`}>

                {showModal && <InstructionsModal onClose={() => setShowModal(false)} />}

                <Header onOpenSettings={() => setShowSettings(true)}
                    onOpenHelp={() => setShowHelp(true)}
                    onOpenStats={() => setShowStats(true)} />

                {showSettings && (
                    <SettingsModal onClose={() => setShowSettings(false)}
                        theme={theme}
                        colorBlindMode={colorBlindMode}
                        toggleDarkMode={toggleDarkMode}
                        toggleColorBlindMode={toggleColorBlindMode}
                    />
                )}

                {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}

                {/* {showStats && <StatsModal onClose={() => setShowStats(false)} />} */}

                <Board guesses={guesses} statuses={statuses} />
                <Keyboard onKeyPress={handleKeyPress} keyColors={keyColors} />
                {message && <div className="user-message">{message}</div>}
                {isWin && <div className="win-message">YOU WON!</div>}
                {gameOver && !isWin && <div className="loss-message">You Lost... Again?</div>}
                {(isWin || gameOver) && (
                    <button className="new-game-btn" onClick={resetGame}>New Game</button>
                )}
            </div>
        </>
    );
}
