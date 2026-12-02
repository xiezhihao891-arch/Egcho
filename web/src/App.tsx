import { NavLink, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { SettingsPage } from "./pages/SettingsPage";
import { HelpPage } from "./pages/HelpPage";
import { Mark } from "./Mark";

export function App() {
  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Egcho 首页">
          <Mark className="brand-mark" />
          <div className="brand-name">
            Egcho<span>.</span>
          </div>
        </NavLink>
        <nav className="top-links">
          <NavLink to="/help" className="top-link top-link-help">
            求助
          </NavLink>
          <NavLink to="/settings" className="top-link">
            设置
          </NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  );
}
