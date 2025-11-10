import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom"; // 1. Import Router

import "./index.css";
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";

import App from "./App.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { AuthProvider } from "./context/AuthContext.tsx"; // 2. Import AuthProvider

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* 3. Router must be the outer wrapper for hooks to work */}
    <Router>
      <ThemeProvider>
        {/* 4. AuthProvider wraps your app */}
        <AuthProvider>
          <AppWrapper>
            <App />
          </AppWrapper>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  </StrictMode>
);