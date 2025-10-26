import { useState } from "react";
import PortfolioCard from "./components/PortfolioCard";

function App() {
  return (
    <>
      <div className="bg-white min-h-screen overflow-x-hidden">
        <PortfolioCard />
      </div>
    </>
  );
}

export default App;
