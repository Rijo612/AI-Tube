"use client";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaBrain,
} from "react-icons/fa";

export default function AboutDeveloper() {
  return (
    <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl">
      <div className="flex flex-col md:flex-row items-center gap-8">

        {/* Profile */}
        <div className="flex flex-col items-center">
          <img
            src="RIJO.png"
            alt="Rijo Thomas"
            className="w-32 h-32 rounded-full border-4 border-red-500 object-cover"
          />

          <h2 className="mt-4 text-3xl font-bold text-white">
            Rijo Thomas
          </h2>

          <p className="text-red-500 font-semibold">
            AI & Machine Learning Developer
          </p>
        </div>

        {/* Details */}
        <div className="flex-1">

          <h3 className="text-2xl font-bold text-white mb-4">
            👨‍💻 About the Developer
          </h3>

          <p className="text-gray-300 leading-8">
            Hi, I'm <span className="text-red-500 font-semibold">Rijo Thomas</span>,
            a Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning, Python, and
            Full-Stack Web Development.

            <br /><br />

            I enjoy building intelligent applications that solve real-world
            problems using AI technologies such as Large Language Models,
            Retrieval-Augmented Generation (RAG), Computer Vision,
            Firebase, and modern web frameworks like Next.js and React.

            <br /><br />

            AI Tube is one of my portfolio projects that combines the
            YouTube Data API, Groq AI, Firebase, and Next.js to create
            an AI-powered learning platform.
          </p>

          {/* Skills */}

          <div className="mt-6">
            <h4 className="text-xl font-semibold text-white mb-3">
              🚀 Skills
            </h4>

            <div className="flex flex-wrap gap-3">
              {[
                "Python",
                "Machine Learning",
                "Deep Learning",
                "Next.js",
                "React",
                "TypeScript",
                "Firebase",
                "Groq AI",
                "RAG",
                "TensorFlow",
                "Scikit-learn",
                "Streamlit",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Social */}

          <div className="flex gap-6 mt-8 text-white text-2xl">

            <a
              href="https://github.com/Rijo612"
              target="_blank"
              className="hover:text-red-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rijo-thomas-rt/"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:rijothomas612@gmail.com"
              className="hover:text-yellow-400 transition"
            >
              <FaEnvelope />
            </a>

            <FaCode className="text-green-400" />

            <FaBrain className="text-pink-400" />

          </div>
        </div>
      </div>
    </div>
  );
}