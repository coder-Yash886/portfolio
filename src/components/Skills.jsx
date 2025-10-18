import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiFramer, SiCplusplus } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 95, icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS", level: 90, icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", level: 85, icon: <FaJsSquare className="text-yellow-400" /> },
    { name: "React", level: 80, icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Framer Motion", level: 75, icon: <SiFramer className="text-pink-500" /> },
    { name: "C++", level: 85, icon: <SiCplusplus className="text-blue-400" /> },
    { name: "GitHub", level: 80, icon: <FaGithub className="text-gray-300" /> },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-6 py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold text-cyan-400 mb-12"
      >
        My Skills
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-5xl">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-[#111] p-6 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition-all"
          >
            <div className="flex items-center gap-4 mb-3">
              <span className="text-3xl">{skill.icon}</span>
              <h3 className="text-xl font-semibold">{skill.name}</h3>
            </div>

            <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="h-3 bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full"
              ></motion.div>
            </div>

            <p className="text-gray-400 text-sm mt-2">{skill.level}%</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
