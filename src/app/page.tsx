"use client";
import { useState, useEffect } from "react";

export default function Page() {
  const [active, setActive] = useState("home");
  const [darkMode, setDarkMode] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // ✅ Background color control
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#0a0a0a" : "#f9fafb";
  }, [darkMode]);

  // ✅ Form handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  // ✅ Projects data
  const projects = [
    {
      title: "AI Portfolio Generator",
      desc: "An AI tool that builds your personal portfolio automatically. It uses NLP and Machine Learning to understand user skills and generate complete portfolio designs intelligently.",
      link: "#",
    },
    {
      title: "3D Endless Runner Game",
      desc: "A Subway Surfers–style 3D running game using Three.js & React.",
      link: "#",
    },
    {
      title: "E-Commerce App",
      desc: "A modern shopping app built with Next.js and TailwindCSS.",
      link: "#",
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col items-center relative transition-all duration-700 ${
        darkMode ? "text-white" : "text-gray-900"
      }`}
      style={{
        backgroundImage: darkMode
          ? "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1950&q=80')"
          : "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          darkMode ? "bg-black/70 backdrop-blur-sm" : "bg-white/70 backdrop-blur-sm"
        }`}
      ></div>

      {/* Navbar */}
      <nav className="w-full fixed top-0 z-50 py-4 bg-black/60 backdrop-blur-md flex justify-between px-6 items-center">
        {/* ✅ Profile Picture + Glow + Professional Title */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActive("home")}
        >
          <img
            src="/front.jpg"
            alt="Profile"
            className="w-[100px] h-[100px] rounded-full border border-blue-400 object-cover transition-all duration-700 ease-in-out group-hover:shadow-[0_0_40px_15px_rgba(59,130,246,0.6)] group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <h1 className="text-2xl font-bold text-blue-400">Laiba’s Portfolio</h1>
            <p className="text-sm text-gray-300">Welcome to my Portfolio</p>
            <p className="text-[13px] text-blue-400 italic">
              Professional AI & Web Developer
            </p>
          </div>
        </div>

        <div className="flex gap-6 items-center">
          {["home", "about", "projects", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => setActive(section)}
              className={`capitalize font-semibold transition-all duration-300 ${
                active === section
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:text-blue-300"
              }`}
            >
              {section}
            </button>
          ))}

          {/* Dark/Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 px-3 py-2 rounded-full border border-gray-500 hover:bg-blue-600 transition"
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center text-center px-6 mt-24 relative z-10">
        <div className="p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-gray-700 shadow-xl max-w-4xl animate-fadeIn">
          {/* Home */}
          {active === "home" && (
            <div>
              <h2 className="text-5xl font-bold text-blue-400 mb-4">
                Welcome to My Portfolio
              </h2>
              <p className="text-lg text-gray-200">
                Hi, I’m <b>Laiba Malik</b> — a passionate{" "}
                <b>Web Developer</b> and <b>AI Developer</b> who loves building
                creative digital experiences.
              </p>
            </div>
          )}

          {/* About */}
          {active === "about" && (
            <div>
              <h2 className="text-4xl font-bold text-blue-400 mb-4">About Me</h2>
              <p className="text-lg text-gray-200 leading-relaxed">
                I’m a creative developer skilled in{" "}
                <span className="text-blue-400">Next.js, React, and AI tools</span>.
                I focus on merging artificial intelligence with modern web design.
                My passion lies in developing intelligent systems like chatbots,
                automated portfolio builders, and AI-based content generators.
                I’ve studied how neural networks, deep learning, and natural
                language processing can change the future of the web. 🚀 <br />
                My goal is to use AI to make websites smarter, more interactive,
                and more human — because I believe technology should understand
                people, not the other way around.
              </p>
            </div>
          )}

          {/* Projects */}
          {active === "projects" && (
            <div>
              <h2 className="text-4xl font-bold text-blue-400 mb-8">
                My Projects
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {projects.map((proj, i) => (
                  <a
                    key={i}
                    href={proj.link}
                    className="p-5 rounded-xl bg-gray-900/60 border border-gray-700 hover:border-blue-500 hover:shadow-[0_0_20px_#3b82f6] transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold text-blue-400 mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{proj.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          {active === "contact" && (
            <div>
              <h2 className="text-4xl font-bold text-blue-400 mb-4">
                Contact Me
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-4 max-w-md mx-auto text-left"
              >
                <label className="block text-gray-300 text-sm">
                  Name:
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full mt-1 p-2 rounded bg-gray-900 border border-gray-700 text-white"
                  />
                </label>

                <label className="block text-gray-300 text-sm">
                  Email:
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full mt-1 p-2 rounded bg-gray-900 border border-gray-700 text-white"
                  />
                </label>

                <label className="block text-gray-300 text-sm">
                  Message:
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full mt-1 p-2 rounded bg-gray-900 border border-gray-700 text-white"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
                >
                  Send Message
                </button>
              </form>

              {submitted && (
                <p className="mt-4 text-green-400 font-medium text-center">
                  ✅ Message received successfully! (demo)
                </p>
              )}

              {/* ✅ Email Info */}
              <div className="mt-6 text-center text-gray-300">
                <p>You can also reach me directly at:</p>
                <p className="text-blue-400 font-semibold">
                  📧 laibamalik38901@gmail.com
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 border-t border-gray-800 w-full mt-10 relative z-10 bg-black/60">
        <p>© 2025 Laiba Malik | Built with 💙 using Next.js</p>
      </footer>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }
      `}</style>
    </div>
  );
}
