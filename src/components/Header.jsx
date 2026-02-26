import "./Header.css";
import ThemeToggle from "./ThemeToggle";

export default function Header({ isDark, toggleTheme }) {
  return (
    <div className="header-container">
      <div className="title-container">
        <h1>Social Media Dashboard</h1>
        <p>Total Followers: 23,004</p>
      </div>
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
    </div>
  );
}
