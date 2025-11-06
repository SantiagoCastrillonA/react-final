import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import TaskCreator from "./TaskCreator.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TaskCreator />
  </StrictMode>
);
