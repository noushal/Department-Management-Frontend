import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Departments from "./components/Departments";
import Employees from "./components/Employees";

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/employees">Employees</Link>
        </nav>
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/employees" element={<Employees />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="home-page">
      <h1>Department Management System</h1>
      <div className="home-buttons">
        <Link to="/departments" className="home-button">
          <h3>Departments</h3>
        </Link>
        <Link to="/employees" className="home-button">
          <h3>Employees</h3>
        </Link>
      </div>
    </div>
  );
}

export default App;
