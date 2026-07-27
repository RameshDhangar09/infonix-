import React from "react";
import "@/App.css";
import { KioskProvider } from "@/context/KioskContext";
import KioskShell from "@/components/KioskShell";

function App() {
  return (
    <div className="App">
      <KioskProvider>
        <KioskShell />
      </KioskProvider>
    </div>
  );
}

export default App;
