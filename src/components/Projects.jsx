import { motion } from "framer-motion";
import freelencer from "../assets/freelencer.png";
import foodblog from "../assets/foodblog.png";
import chat from "../assets/chat.png"
import pass from "../assets/pass.png"
import bitlink from "../assets/bitlink.png"
const Projects = ({ darkMode }) => {
  const projects = [
    {
  title: "Food Blog (Full Stack)",
  desc: "A full-stack food blog application with user authentication, allowing users to register and log in to access features. Authenticated users can create, read, update, and delete recipes, view detailed recipe information, and mark recipes as favorites. Unauthorized users cannot access recipes or their details.",
  image: foodblog,
  tech: ["Reactjs", "Tailwind CSS","html", "Authetication","Node.js", "Express", "MongoDB","Jwt"],
  github: "https://github.com/priyapanse804-cloud/recipe-frontend",
  live: "https://recipe-frontend-brown.vercel.app",
},
  {
  title: "Freelancer Marketplace",
  desc: "A responsive frontend freelancer marketplace UI where users can explore freelancer profiles, check availability status, view pricing, and browse skills. It includes interactive profile cards, filtering options, and a clean, user-friendly design for hiring exploration.",
  image: freelencer,
  tech: ["js", "Tailwind CSS", "Framer Motion"],
  github: "https://github.com/YOUR_USERNAME/freelancer-app",
},
   {
  title: "Chat-app",
  desc: "A real-time chat application that allows users to send and receive messages instantly. It supports creating, joining, and deleting groups, along with add/remove members functionality and real-time notifications for messages and activities.",
  tech: ["Reactjs", "Tailwind CSS","html", "socket.io","Authetication","Node.js", "Express", "MongoDB","Jwt"],
  image: chat,
  github: "https://github.com/priyapanse804-cloud/chataap-frontend",
},
 {
  title: "Password Manager",
  desc: "A secure password management application that allows users to store, manage, and organize their credentials efficiently. Users can save website URLs, usernames, and passwords, with all data securely stored in a MongoDB database. The application provides features like  editing, deleting, and copying passwords with an intuitive user interface.",
   image: pass,
  tech: ["Next.js",  "Tailwind CSS", "MongoDB",  "Node.js"],
  github: "https://github.com/priyapanse804-cloud/passwordmanage",
  live: "https://passwordmanage-teal.vercel.app/",
},
{
  title: "Bitlink (ShortURL)",
  desc: "A URL shortening web application built with Next.js that enables users to generate short, shareable links from long URLs. The application features a modern Home page, an About page, and quick navigation to the URL shortening interface. Shortened URLs are stored in a MongoDB database for efficient management, providing a fast, responsive, and user-friendly experience.",
  image: bitlink,
  tech: ["Next.js", "Tailwind CSS", "MongoDB", "Node.js"],
  github: "https://github.com/priyapanse804-cloud/shorturl",
  live: "https://shorturl-kappa-two.vercel.app/shorten",
}

  ];

  // 🔥 Stagger Animation
  const containerVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6"
      style={{
        backgroundColor: darkMode ? "#0f172a" : "#f9fafb",
      }}
    >
      {/* Heading Animation */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2
          className="text-4xl font-bold"
          style={{ color: darkMode ? "white" : "#1f2937" }}
        >
          My{" "}
          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
      </motion.div>

      {/* Animated Grid */}
      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={cardVariant}
            transition={{ duration: 0.6 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 20px 40px rgba(255,165,0,0.15)",
            }}
            className="rounded-2xl overflow-hidden border transition-all duration-300"
            style={{
              background: darkMode
                ? "linear-gradient(to bottom right,#1f2937,#111827)"
                : "white",
              borderColor: darkMode ? "#374151" : "#e5e7eb",
            }}
          >
            {/* Image */}
            <div className="overflow-hidden rounded-t-2xl flex items-center justify-center bg-white">
              <motion.img
                src={project.image}
                alt={project.title}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-56 object-contain p-4 hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3
                className="text-xl font-semibold mb-2"
                style={{ color: darkMode ? "white" : "#1f2937" }}
              >
                {project.title}
              </h3>

              <p
                className="text-sm mb-4"
                style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}
              >
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-gray-800/50 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition"
                >
                  Code
                </a>

                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:opacity-90 transition"
                  >
                    Live
                  </a>
                ) : (
                  <button
                    disabled
                    className="flex-1 py-2 rounded-lg bg-gray-400 text-white cursor-not-allowed"
                  >
                    Demo N/A
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;