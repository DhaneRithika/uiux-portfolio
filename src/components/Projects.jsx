import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-28 px-8 max-w-6xl mx-auto"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white to-indigo-50"></div>

      <div className="relative z-10">
        <div className="mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Selected Projects
          </h2>
          <p className="text-slate-600 max-w-xl">
            A curated selection of UX case studies and UI design projects
            showcasing my design process and visual skills.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
