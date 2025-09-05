// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "26px", fontFamily: "Arial" }}>
      <h1>Welcome to My Book App</h1>
      <h2>Your simple place for books</h2>
      <p>
        This is a minimal book web application. You can browse pages using the navigation links above.
      </p>
    </div>
  );
}

function Books() {
  return (
    <div style={{ padding: "26px", fontFamily: "Arial" }}>
      <h1>Books</h1>
      <p>Page is coming.</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/books">Books</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
      </Routes>
    </Router>
  );
}
