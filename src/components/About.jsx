import React from "react";
import { motion } from "framer-motion";
import priya from "../assets/priya.image.jpeg";

const About = ({ darkMode }) => {

  const leftVariant = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0 }
  };

  const rightVariant = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section
      id="about"
      className={`min-h-screen flex items-center justify-center px-6 ${
        darkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <div className=" w-full flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* LEFT SIDE IMAGE */}
        <motion.div
          variants={leftVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-72  md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-orange-500 shadow-2xl"
          >
            <img
              src={priya}
              alt="Priya"
              className="w-full  object-cover object-[center_20%]"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE TEXT */}
        <motion.div
          variants={rightVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-orange-500">
            About Me
          </h1>

          <p
            className={`text-lg mb-8 leading-relaxed ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >      
          My name is Priya Panse, and I am a Computer Science Engineering student with a strong interest in web development. 
          I  am currently pursuing my B.Tech in Computer Science. 
          I have learned Full Stack Web Development with hands-on practice in React, Redux, Tailwind CSS, Node.js, Express, and MongoDB. 
          I built projects including a full stack food blog application and responsive frontend applications. 
          I am passionate about learning new technologies, improving my coding skills, and building modern, user-friendly web applications that solve real-world problems.  
          </p>

          

          <button className="px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition duration-300">
            Learn More
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default About;