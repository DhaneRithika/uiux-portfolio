const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
      <div className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold tracking-tight">
          Dhane <span className="text-indigo-600">Rithika</span>
        </h1>

        <div className="space-x-8 text-sm font-medium text-slate-700">
          <a href="#projects" className="hover:text-indigo-600 transition">
            Projects
          </a>
          <a href="#about" className="hover:text-indigo-600 transition">
            About
          </a>
          <a href="#contact" className="hover:text-indigo-600 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
