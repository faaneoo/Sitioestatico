import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import sneakers from "./data/sneakers";

function App() {
  return (
    <div id="app">
      <Navbar />
      <Hero />
      <ProductList productos={sneakers} />
      <footer className="footer">
        <p>© 2024 SneakerStore. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
