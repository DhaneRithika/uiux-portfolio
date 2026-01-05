import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <Navbar />
      <Hero />
      <Projects />
    </div>
  );
}

export default App;
