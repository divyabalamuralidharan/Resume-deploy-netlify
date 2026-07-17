import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { SEO } from "./components/SEO";
import { useThemeStore } from "./hooks/useThemeStore";
import { MainLayout } from "./layouts/MainLayout";
import { HomePage } from "./pages/HomePage";

const sections = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "achievements",
  "resume",
  "contact",
];

const App = () => {
  const [loading, setLoading] = useState(true);
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
    const timer = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, [initTheme]);

  return (
    <MainLayout>
      <SEO
        title="Divya B|Software Engineer|Playwright Developer"
        description="Portfolio of Divya B, a Software Engineer and Full Stack Developer specializing in React, JavaScript, TypeScript, Playwright, and API testing."
        url="https://portfolio.example.com"
        image="/og-image.png"
      />

      <AnimatePresence>{loading ? <LoadingScreen /> : null}</AnimatePresence>
      <Navbar sections={sections} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
};

export default App;
