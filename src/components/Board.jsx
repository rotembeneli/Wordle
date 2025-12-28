import Row from './Row';
import "../css/Board.css";

function Board({ guesses, statuses }) {
    return (
        <div className="board">
            {guesses.map((guess, i) => (
                <Row key={i} guess={guess} statusRow={statuses[i] || []} />
            ))}
        </div>
    );
}

export default Board;