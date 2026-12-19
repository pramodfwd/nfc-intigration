import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./page/Home";
import Menu from "./page/Menu";
import Feedback from "./page/Feedback";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/tap/:tableId" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
