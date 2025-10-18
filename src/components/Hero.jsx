import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center bg-black text-white px-6 md:px-20"
    >
      {/* Left Side - Text */}
      <motion.div
        className="md:w-1/2 text-center md:text-left space-y-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-cyan-400">
          Hi, I'm Yash Kumar 👋
        </h1>
        <p className="text-lg text-gray-300 mt-4 leading-relaxed">
          A passionate <span className="text-cyan-400 font-semibold">Frontend Developer </span> 
          crafting modern, fast, and responsive websites using 
          <b> React.js</b> and <b>Tailwind CSS</b>.
        </p>

        <div className="mt-6">
          <a
            href="https://www.linkedin.com/in/yash-kumar-2a7076325/"
            target="_blank"
            className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-xl hover:bg-cyan-300 transition-all duration-300"
          >
            Connect on LinkedIn
          </a>
        </div>
      </motion.div>

      {/* Right Side - Image */}
      <motion.div
        className="md:w-1/2 flex justify-center mb-10 md:mb-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/yash.png"
          alt="Yash Kumar"
          className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_25px_#22d3ee] hover:scale-105 transition-transform duration-300"
        />
      </motion.div>
    </section>
  );
}
