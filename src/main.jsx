import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { iniciarAutoRefresh } from "./api/apiFetch";

iniciarAutoRefresh();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);