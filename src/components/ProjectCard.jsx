const ProjectCard = ({ project }) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition"
    >
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-6">
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
          {project.type}
        </span>
        <h3 className="mt-2 text-lg font-semibold">
          {project.title}
        </h3>
      </div>

      <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/10 transition"></div>
    </a>
  );
};

export default ProjectCard;
