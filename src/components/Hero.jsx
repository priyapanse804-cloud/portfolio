import React from "react";
import { motion } from "framer-motion";
import github from "../assets/github.webp";
import Instagram from "../assets/Instagram_icon.png";
import LinkedIn from "../assets/LinkedIn.webp";
import priya from "../assets/priya.image.jpeg";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { icon: Instagram, alt: "Instagram", link: "https://instagram.com/YOUR_USERNAME" },
    { icon: github, alt: "GitHub", link: "https://github.com/priyapanse804-cloud" },
    { icon: LinkedIn, alt: "LinkedIn", link: "https://www.linkedin.com/in/priya-panse-006983358/" },
  ];

  // 🔥 Stagger Parent
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  // 🔥 Fade Up Animation
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  const theme = darkMode
    ? {
        textPrimary: "text-white",
        textSecondary: "text-gray-300",
        buttonSecondary:
          "text-white border-2 border-orange-500 hover:bg-orange-600",
        bg: "bg-gray-900",
      }
    : {
        textPrimary: "text-gray-900",
        textSecondary: "text-gray-700",
        buttonSecondary:
          "text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white",
        bg: "bg-white",
      };

  return (
    <div className={`relative overflow-hidden min-h-screen flex items-center justify-center ${theme.bg}`}>
      
      <motion.section
        id="home"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.3 }}   // 🔥 Scroll par trigger
        className="container mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-12"
      >

        {/* LEFT SIDE */}
        <div className="flex-1 text-center lg:text-left">

          {/* Social Icons */}
          <motion.div
            variants={fadeUp}
            className="flex gap-6 mb-6 justify-center lg:justify-start"
          >
            {socialIcons.map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 flex items-center justify-center
                           rounded-full bg-orange-500/10
                           border border-orange-500/30
                           hover:bg-orange-500 hover:shadow-lg 
                           hover:shadow-orange-500/40
                           transition duration-300"
              >
                <img
                  src={social.icon}
                  alt={social.alt}
                  className="w-6 h-6 object-contain"
                />
              </motion.a>
            ))}
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 ${theme.textPrimary}`}
          >
            Hi, I'm Priya
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className={`max-w-xl text-lg sm:text-xl mb-8 leading-relaxed ${theme.textSecondary}`}
          >
            Passionate Full Stack Developer with hands-on experience in the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Next.js. Skilled in building responsive, scalable web applications, developing RESTful APIs, implementing JWT authentication, performing CRUD operations, integrating MongoDB databases, and creating clean, user-friendly interfaces with Tailwind CSS. Proficient in API testing with Postman, Git/GitHub, and focused on writing clean, maintainable code while optimizing performance and delivering seamless user experiences.

          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex gap-4 justify-center lg:justify-start"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow-md 
                         hover:bg-orange-600 transition duration-300"
            >
              Contact Me
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg transition duration-300 ${theme.buttonSecondary}`}
            >
              View Projects
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={fadeUp}
          className="flex-1 flex justify-center mt-10 lg:mt-0"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            whileHover={{ scale: 1.05 }}
            className="w-72 h-72 md:w-80 md:h-80 
                       rounded-full overflow-hidden 
                       border-4 border-orange-500 
                       shadow-2xl hover:shadow-orange-500/50"
          >
            <img
              src={priya}
              alt="Priya"
              className="w-full object-cover object-[center_20%]"
            />
          </motion.div>
        </motion.div>

      </motion.section>
    </div>
  );
};

export default Hero;