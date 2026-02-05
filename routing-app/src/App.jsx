import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header>
        <h2>My Demo Website</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <section>
                <h1>Home</h1>
                <p>Welcome to our fully centered demo website using React Router!</p>
              </section>
            }
          />
          <Route
            path="/about"
            element={
              <section>
                <h1>About</h1>
                <p>This page tells you a bit about our website and its purpose.</p>
              </section>
            }
          />
          <Route
            path="/contact"
            element={
              <section>
                <h1>Contact</h1>
                <p>You can place your contact info here for visitors to reach you.</p>
              </section>
            }
          />
        </Routes>
      </main>

      <footer>&copy; 2026 My Demo Website</footer>
    </BrowserRouter>
  );
}

export default App;
