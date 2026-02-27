import { motion } from "framer-motion";
import html from "../assets/html.png";
import css from "../assets/css.png";
import javaScript from "../assets/Javascript_Logo.png";
import mongoDb from "../assets/Mongodb.png";
import react from "../assets/react.svg";
import tailwind from "../assets/tailwind.png";

const Skills = ({ darkMode }) => {
  const skills = [
    { name: "HTML", icon: html, level: 95, color: "from-orange-500 to-amber-500" },
    { name: "CSS", icon: css, level: 90, color: "from-blue-500 to-cyan-500" },
    { name: "JavaScript", icon: javaScript, level: 88, color: "from-yellow-400 to-orange-500" },
    { name: "MongoDB", icon: mongoDb, level: 85, color: "from-green-500 to-emerald-500" },
    { name: "React", icon: react, level: 92, color: "from-cyan-400 to-blue-500" },
    { name: "Tailwind", icon: tailwind, level: 90, color: "from-sky-400 to-teal-500" },
  ];

  // 🔥 Parent Stagger Animation
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // 🔥 Card Animation
  const cardVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6"
      style={{
        backgroundColor: darkMode ? "#0f172a" : "#f9fafb",
      }}
    >
      {/* Animated Heading */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h2
          className="text-4xl font-bold"
          style={{ color: darkMode ? "white" : "#1f2937" }}
        >
          My{" "}
          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Skills
          </span>
        </h2>
      </motion.div>

      {/* Grid with Stagger */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            variants={cardVariant}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl border backdrop-blur-lg transition-all duration-300"
            style={{
              background: darkMode
                ? "linear-gradient(to bottom right,#1f2937,#111827)"
                : "white",
              borderColor: darkMode ? "#374151" : "#e5e7eb",
              boxShadow: darkMode
                ? "0 0 25px rgba(255,165,0,0.08)"
                : "0 5px 20px rgba(0,0,0,0.05)",
            }}
          >
            {/* Top Row */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gray-800/40 rounded-xl flex items-center justify-center">
                <img src={skill.icon} alt="" className="w-8 h-8" />
              </div>
              <h3
                className="text-lg font-semibold"
                style={{ color: darkMode ? "white" : "#1f2937" }}
              >
                {skill.name}
              </h3>
            </div>

            {/* Proficiency */}
            <div className="mb-2 flex justify-between text-sm">
              <span style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}>
                Proficiency
              </span>
              <span className="text-orange-500 font-semibold">
                {skill.level}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-gray-700/40 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 1.2 }}
                className={`h-3 rounded-full bg-gradient-to-r ${skill.color}`}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;