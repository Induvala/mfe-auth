import React from "react";
import { createRoot } from "react-dom/client";
import StandaloneApp from "./StandaloneApp";

const root = createRoot(document.getElementById("root")!);
root.render(<StandaloneApp />);
