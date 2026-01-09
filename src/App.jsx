import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Planner from "./Planner";

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home user={user} setUser={setUser} />} />
        <Route path="/planner" element={<Planner user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}
