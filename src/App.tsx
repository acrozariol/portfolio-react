import { useState } from "react";

import Header from "./components/Header";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  function toggleTheme() {
    setDarkMode(!darkMode);
  }

  return (
    <main className={darkMode ? "dark" : "light"}>
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      <Projects />
      <Services />
      <Footer />
    </main>
  );
}
