import todo from "../assets/to-do.png";
import weather from "../assets/weather.png";
import memory from "../assets/memory.png";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "To-Do List App",
      img: todo,
      link: "https://to-do-list-b7qw.vercel.app/",
      desc: "A simple and responsive To-Do List made using HTML, CSS & JavaScript.",
    },
    {
      id: 2,
      title: "Weather App (Fetch API)",
      img: weather,
      link: "https://github.com/coder-yash886/weather-app",
      desc: "A weather app using OpenWeather API to fetch live weather updates.",
    },
    {
      id: 3,
      title: "Memory Game",
      img: memory,
      link: "https://github.com/coder-yash886/memory-game",
      desc: "A fun memory game made during Hacktoberfest contributions.",
    },
  ];

  return (
    <section id="projects" className="bg-black text-white py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        My Projects 🚀
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4">{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black font-medium px-4 py-2 rounded-lg"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
