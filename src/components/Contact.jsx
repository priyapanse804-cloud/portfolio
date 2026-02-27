import { useState } from "react";
import { motion } from "framer-motion";

const Contact = ({ darkMode }) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  // 🔥 Stagger Parent
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  // 🔥 Fade Up Variant
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section
      id="contact"
      className=" flex items-center justify-center px-6 py-20"
      style={{
        backgroundColor: darkMode ? "#0f172a" : "#f9fafb",
      }}
    >
      <div className="w-full max-w-2xl">

        {/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2
            className="text-4xl font-bold mb-3"
            style={{ color: darkMode ? "white" : "#1f2937" }}
          >
            Get In{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
        </motion.div>

        {/* Animated Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          className="p-8 rounded-2xl backdrop-blur-lg border space-y-8"
          style={{
            background: darkMode
              ? "linear-gradient(to bottom right,#1f2937,#111827)"
              : "white",
            borderColor: darkMode ? "#374151" : "#e5e7eb",
          }}
        >

          {/* Name */}
          <motion.input
            variants={fadeUp}
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-transparent border-b-2 outline-none py-2 focus:border-orange-500 transition"
            style={{
              borderColor: darkMode ? "#374151" : "#d1d5db",
              color: darkMode ? "white" : "#111827",
            }}
          />

          {/* Email */}
          <motion.input
            variants={fadeUp}
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-transparent border-b-2 outline-none py-2 focus:border-orange-500 transition"
            style={{
              borderColor: darkMode ? "#374151" : "#d1d5db",
              color: darkMode ? "white" : "#111827",
            }}
          />

          {/* Message */}
          <motion.textarea
            variants={fadeUp}
            rows="4"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full bg-transparent border-b-2 outline-none py-2 resize-none focus:border-orange-500 transition"
            style={{
              borderColor: darkMode ? "#374151" : "#d1d5db",
              color: darkMode ? "white" : "#111827",
            }}
          />

          {/* Button */}
          <motion.div variants={fadeUp} className="text-center pt-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold transition"
            >
              Send Message
            </motion.button>
          </motion.div>

          {/* Success Message */}
          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-400 text-center font-medium"
            >
              ✅ Message Sent Successfully!
            </motion.p>
          )}

        </motion.form>
      </div>
    </section>
  );
};

export default Contact;