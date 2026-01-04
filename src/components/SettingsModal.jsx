import React, { useEffect, useRef } from "react";
import "../css/Modals.css";

function SettingsModal({
    onClose,
    theme,
    colorBlindMode,
    toggleDarkMode,
    toggleColorBlindMode,
}) {
    const modalRef = useRef(null);
    const firstButtonRef = useRef(null);

    useEffect(() => {
        // focus the first control when modal opens
        firstButtonRef.current?.focus();

        // close on Escape
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div
            className="settings-backdrop"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Settings"
        >
            <div
                className="settings-modal"
                onClick={(e) => e.stopPropagation()}
                ref={modalRef}
            >
                <h2>Settings</h2>

                <div className="settings-option">
                    <label htmlFor="dark-mode-toggle">Dark Mode</label>
                    <button
                        id="dark-mode-toggle"
                        ref={firstButtonRef}
                        className={`toggle-btn ${theme === "dark" ? "on" : ""}`}
                        onClick={toggleDarkMode}
                        aria-pressed={theme === "dark"}
                    >
                        {theme === "dark" ? "ON" : "OFF"}
                    </button>
                </div>

                <div className="settings-option">
                    <label htmlFor="color-blind-toggle">Color Blind Mode</label>
                    <button
                        id="color-blind-toggle"
                        className={`toggle-btn ${colorBlindMode ? "on" : ""}`}
                        onClick={toggleColorBlindMode}
                        aria-pressed={colorBlindMode}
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