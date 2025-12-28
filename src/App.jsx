import { BrowserRouter, Routes, Route } from "react-router-dom";
// import LoginPage from './pages/LoginPage';
import GamePage from './pages/GamePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<LoginPage />} /> */}
        <Route path="/" element={<GamePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// import { useState, useEffect } from 'react'
// import './App.css'
// import Board from './components/Board';

// function App() {

//   const [statuses, setStatuses] = useState(Array(6).fill(Array(5).fill("")));
//   const [isWin, setIsWin] = useState(false);
//   const [guesses, setGuesses] = useState(Array(6).fill(""));
//   const [currentRow, setCurrentRow] = useState(0);
//   const [gameOver, setGameOver] = useState(false);
//   const TARGET_WORD = "table";

//   useEffect(() => {

//     const handleKeyDown = (event) => {
//       if (gameOver) return;

//       const key = event.key.toLowerCase();

//       if (/^[a-z]$/.test(key)) {
//         if (guesses[currentRow].length < 5) {
//           const newGuesses = [...guesses];
//           newGuesses[currentRow] += key;
//           setGuesses(newGuesses);
//         }
//       }

//       else if (key == "backspace") {
//         const newGuesses = [...guesses];
//         newGuesses[currentRow] = newGuesses[currentRow].slice(0, -1);
//         setGuesses(newGuesses);
//       }

//       else if (key == "enter") {
//         const guess = guesses[currentRow];
//         if (guess.length === 5) {
//           const newStatuses = [...statuses];
//           newStatuses[currentRow] = getGuessStatuses(guess, TARGET_WORD);
//           setStatuses(newStatuses);

//           if (guess === TARGET_WORD) {
//             setIsWin(true);
//             setGameOver(true);
//           } else if (currentRow === 5) {
//             setGameOver(true);
//             setTimeout(() => {
//               alert("YOU LOST");
//             }, 100)
//           } else {
//             setCurrentRow(currentRow + 1)
//           }
//         }
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [guesses, currentRow]);

//   function getGuessStatuses(guess, target) {
//     const result = Array(5).fill("absent");
//     const targetLetters = target.split("");
//     const guessLetters = guess.split("");

//     for (let i = 0; i < 5; i++) {
//       if (guessLetters[i] === targetLetters[i]) {
//         result[i] = "correct";
//         targetLetters[i] = null;
//       }
//     }

//     for (let i = 0; i < 5; i++) {
//       if (result[i] === "correct") continue;
//       const index = targetLetters.indexOf(guessLetters[i]);
//       if (index !== -1) {
//         result[i] = "present";
//         targetLetters[index] = null;
//       }
//     }

//     return result;
//   }

//   return (
//     <>
//       <div className="title">
//         <h1>WORDLE</h1>
//       </div>

//       <Board guesses={guesses} statuses={statuses} />

//       {isWin && <div className="win-message">YOU WON!</div>}
//       {currentRow === 6 && <div className="loss-message">You Lost... Again?</div>}

//     </>
//   );
// }

// export default App
