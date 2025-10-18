import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-6 py-20"
    >
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold text-cyan-400 mb-12"
      >
        Contact Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-gray-400 text-center max-w-xl mb-10"
      >
        I’m always open to discussing new projects, creative ideas, or
        opportunities to be part of your vision. Feel free to reach out!
      </motion.p>

      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#111] rounded-2xl shadow-lg p-8 w-full max-w-md text-center space-y-4"
      >
        <div className="flex items-center justify-center gap-3 text-cyan-400 text-lg">
        <FiPhone /> <span>+91 8865872220</span>
         </div>

        <div className="flex items-center justify-center gap-3 text-cyan-400 text-lg">
          <FiMail />{" "}
          <a
            href="mailto:yashkumar.967565@gmail.com"
            className="hover:text-cyan-300 transition"
          >
            yashkumar.967565@gmail.com
          </a>
        </div>
      </motion.div>

      {/* Social Links */}
      <div className="flex gap-6 mt-10 text-2xl text-cyan-400">
        <a
          href="mailto:yashkumar.967565@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-300 transition"
        >
          <FiMail />
        </a>
        <a
          href="https://github.com/coder-yash886"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-300 transition"
        >
          <FiGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/yash-kumar-2a7076325/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-300 transition"
        >
          <FiLinkedin />
        </a>
      </div>

      <p className="text-gray-500 text-sm mt-6">
        © 2025 Yash Kumar — All Rights Reserved
      </p>
    </section>
  );
}
