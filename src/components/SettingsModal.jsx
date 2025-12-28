import "../css/Modals.css";

function SettingsModal({
    onClose,
    theme,
    colorBlindMode,
    toggleDarkMode,
    toggleColorBlindMode
}) {
    return (
        <div className="settings-backdrop" onClick={onClose}>
            <div className="settings-modal" onClick={(e) => e.stopPropagation()}>

                <h2>Settings</h2>

                <div className="settings-option">
                    <span>Dark Mode</span>
                    <button
                        className={`toggle-btn ${theme ? "on" : ""}`}
                        onClick={toggleDarkMode}
                    >
                        {theme === "dark" ? "ON" : "OFF"}
                    </button>
                </div>

                <div className="settings-option">
                    <span>Color Blind Mode</span>
                    <button
                        className={`toggle-btn ${colorBlindMode ? "on" : ""}`}
                        onClick={toggleColorBlindMode}
                    >
                        {colorBlindMode ? "ON" : "OFF"}
                    </button>
                </div>

                <button className="close-settings" onClick={onClose}>
                    Close
                </button>

            </div>
        </div>
    );
}

export default SettingsModal;