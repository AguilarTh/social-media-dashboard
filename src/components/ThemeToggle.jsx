import "./ThemeToggle.css";

export default function ThemeToggle({ isDark, toggleTheme }) {
  // Agora o UseState fica no App.jsx e não mais dentro desse container
  return (
    <div className="toggle-container">
      {/* Por que label e n <p>? R: Explicado no gemini */}
      <span className={`toggle-labble ${isDark ? "dark-active" : ""}`}>
        Dark Mode
      </span>

      <button
        className="toggle-button"
        onClick={toggleTheme}
        aria-label="Toggle Dark Mode"
      >
        <span className={`toggle-circle ${isDark ? "active" : ""}`}></span>
      </button>
    </div>
  );
}
