import Cell from './Cell';

function Row({ guess, statusRow }) {
    const letters = guess.split("");
    const cells = Array.from({ length: 5 });

    return (
        <div className="row">
            {cells.map((_, i) => (
                <Cell key={i} letter={letters[i] || ""} status={statusRow?.[i] || ""} />
            ))}
        </div>
    );
}

export default Row;
