import { useEffect, useState } from "react";
import "./App.css";
import FollowersGrid from "./components/FollowersGrid";
import Header from "./components/Header";
import OverviewSection from "./components/OverviewSection";

function App() {
  // State do DarkMode habitando o App.jsx // Começa no Light
  const [isDark, setIsDark] = useState(false);

  // Função Inversora
  // Reentender essas Arrwofuctions
  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Função Que Altera a tag da classe
  // Entender BEMMM MELHOR
  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [isDark]); // Array para o React Observar
  return (
    <>
      <div className="bg-top-pattern"></div>
      <main className="dashboard-container">
        <Header isDark={isDark} toggleTheme={toggleTheme} />
        <FollowersGrid />
        <OverviewSection />
      </main>
    </>
  );
}

export default App;
