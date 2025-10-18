// import React from "react";

// export default function About() {
//   return (
//     <section
//       id="about"
//       className="min-h-screen bg-black text-white flex flex-col justify-center px-8 md:px-32 py-10"
//     >
//       <h2 className="text-4xl font-bold text-cyan-400 mb-8">About Me</h2>

//       <div className="space-y-6 text-lg leading-relaxed">
//         <p>
//           Hi! I'm <span className="font-semibold">Yash Kumar</span> from{" "}
//           <span className="text-cyan-400">Bijnor, Uttar Pradesh</span>. I'm
//           currently pursuing my{" "}
//           <span className="text-cyan-400">
//             B.Tech in Computer Science and Information Technology (CSIT)
//           </span>{" "}
//           from <span className="font-semibold">Ajay Kumar Garg Engineering College, Ghaziabad</span>.
//         </p>

//         <p>
//           I completed my schooling at{" "}
//           <span className="font-semibold">
//             St. Mary’s Inter College, Mandawali, Bijnor
//           </span>
//           , where I scored{" "}
//           <span className="text-cyan-400 font-semibold">90%</span> in High
//           School and{" "}
//           <span className="text-cyan-400 font-semibold">91%</span> in
//           Intermediate.
//         </p>

//         <p>
//           As a passionate{" "}
//           <span className="text-cyan-400">Frontend Developer</span>, I enjoy
//           designing and developing modern, interactive, and responsive web
//           applications using technologies like React, Tailwind CSS, and Framer
//           Motion. 
//         </p>

//         <p>
//           Beyond coding, I explore UI/UX trends, work on side projects, and
//           constantly learn new tools to improve my development workflow. My goal
//           is to grow into a full-stack developer and build products that make an
//           impact 🚀
//         </p>

//         <p>
//           Currently I am doing Data Structure Algorithm My Code Chef Rating is 1084 CodeForces Rating is 367 and LeetCode Rating is 1500.
//           and I have Solved 220 Problems All The Coding PlateForm 

//         </p>

//       </div>

//       {/* ✅ Small side-aligned button */}
//       <div className="flex justify-end mt-8">
//         <button className="px-5 py-2 bg-cyan-400 text-black font-medium rounded-md shadow-md hover:bg-cyan-300 transition duration-300">
//           View My Projects
//         </button>
//       </div>
//     </section>
//   );
// }
import React from "react";

export default function About() {
  // Function to scroll to Projects section
  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white flex flex-col justify-center px-8 md:px-32 py-10"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-8">About Me</h2>

      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          Hi! I'm <span className="font-semibold">Yash Kumar</span> from{" "}
          <span className="text-cyan-400">Bijnor, Uttar Pradesh</span>. I'm
          currently pursuing my{" "}
          <span className="text-cyan-400">
            B.Tech in Computer Science and Information Technology (CSIT)
          </span>{" "}
          from <span className="font-semibold">Ajay Kumar Garg Engineering College, Ghaziabad</span>.
        </p>

        <p>
          I completed my schooling at{" "}
          <span className="font-semibold">
            St. Mary’s Inter College, Mandawali, Bijnor
          </span>
          , where I scored{" "}
          <span className="text-cyan-400 font-semibold">90%</span> in High
          School and{" "}
          <span className="text-cyan-400 font-semibold">91%</span> in
          Intermediate.
        </p>

        <p>
          As a passionate{" "}
          <span className="text-cyan-400">Frontend Developer</span>, I enjoy
          designing and developing modern, interactive, and responsive web
          applications using technologies like React, Tailwind CSS, and Framer
          Motion. 
        </p>

        <p>
          Beyond coding, I explore UI/UX trends, work on side projects, and
          constantly learn new tools to improve my development workflow. 
        
        </p>

        <p>
          Currently I am doing Data Structure Algorithm And Web Devlopment My Code Chef Rating is 1084 , CodeForces Rating is 367 and LeetCode Rating is 1500.
          and I have Solved 220 Problems All The Coding PlateForm 

        </p>

        
      </div>

      {/* ✅ Small side-aligned working button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={scrollToProjects}
          className="px-5 py-2 bg-cyan-400 text-black font-medium rounded-md shadow-md hover:bg-cyan-300 transition duration-300"
        >
          View My Projects →
        </button>
      </div>
    </section>
  );
}
