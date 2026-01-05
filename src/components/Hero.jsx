const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-pink-50"></div>

      <div className="relative z-10 min-h-[90vh] flex items-center px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>
            <span className="inline-block px-4 py-1 mb-6 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-full">
              UI / UX Designer
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Designing intuitive <br />
              <span className="text-indigo-600">
                digital experiences
              </span>
            </h1>

            <p className="text-slate-600 text-lg mb-10 max-w-xl">
              I create user-centered interfaces with a strong focus on usability,
              accessibility, and clean visual aesthetics.
            </p>

            <div className="flex gap-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="px-8 py-3 bg-white border border-slate-300 rounded-xl font-medium hover:border-indigo-600 hover:text-indigo-600 transition"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-200 rounded-3xl blur-2xl opacity-40"></div>
            <img
              src="/images/profile.jpg"
              alt="UI UX Designer"
              className="relative rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
