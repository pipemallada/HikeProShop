import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/styles.css";
import App, { FUTURO_ROUTER } from "./App";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter future={FUTURO_ROUTER}>
            <App />
        </BrowserRouter>
    </StrictMode>
);
