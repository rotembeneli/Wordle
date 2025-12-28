import "../css/Header.css";

function Header({ onOpenSettings, onOpenHelp, onOpenStats }) {
    return (
        <header className="header">
            <h1 className="header-title">WORDLE</h1>
            <div className="header-btns">
                <button className="icon-btns" onClick={onOpenHelp}>?</button>
                <button className="icon-btns" onClick={onOpenStats}>statics</button>
                <button className="icon-btns" onClick={onOpenSettings}>set</button>
            </div>
        </header>
    );
}

export default Header;