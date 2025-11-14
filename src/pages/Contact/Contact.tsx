
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-[var(--bg-clr)] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-clr-prp)] to-[var(--bg-clr)] opacity-90" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[var(--primary-clr)] to-[var(--secondary-clr-2)] bg-clip-text text-transparent mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Have a project in mind or need help with your website? We’d love to
            hear from you — let’s build something great together.
          </p>
        </motion.div>

        {/* Glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[var(--primary-clr)] opacity-20 blur-[180px] rounded-full"></div>
      </section>

      {/* Contact Info Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid gap-10 md:grid-cols-3">
        {[
          {
            icon: <FaEnvelope />,
            title: "Email",
            info: "info@yourcompany.com",
          },
          {
            icon: <FaPhoneAlt />,
            title: "Phone",
            info: "+234 812 345 6789",
          },
          {
            icon: <FaMapMarkerAlt />,
            title: "Location",
            info: "Lagos, Nigeria",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center hover:shadow-[0_0_40px_rgba(146,97,251,0.25)] transition-transform hover:-translate-y-2"
          >
            <div className="text-[var(--primary-clr)] text-3xl mb-3 flex justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-400">{item.info}</p>
          </motion.div>
        ))}
      </section>

      {/* Contact Form Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative py-20 px-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-clr-prp)] to-[var(--bg-clr)] opacity-90" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--secondary-clr-2)] opacity-10 blur-[160px] rounded-full" />

        <div className="relative max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 shadow-[0_0_40px_rgba(146,97,251,0.15)]">
          <h2 className="text-3xl font-semibold text-[var(--primary-clr)] text-center mb-8">
            Send Us a Message
          </h2>

          <form className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 text-sm">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white focus:outline-none focus:border-[var(--primary-clr)]"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white focus:outline-none focus:border-[var(--primary-clr)]"
                />
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-sm">Subject</label>
              <input
                type="text"
                placeholder="Let's talk about your project"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white focus:outline-none focus:border-[var(--primary-clr)]"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm">Message</label>
              <textarea
                rows={5}
                placeholder="Write your message here..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-white focus:outline-none focus:border-[var(--primary-clr)]"
              ></textarea>
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="px-10 py-3 rounded-full text-white font-medium transition-transform hover:scale-105"
                style={{
                  background:
                    "linear-gradient(90deg, var(--primary-clr), var(--secondary-clr-2))",
                }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 text-center bg-[var(--bg-clr)] border-t border-white/5 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[var(--primary-clr)] opacity-10 blur-[130px] rounded-full"></div>
        <h2 className="text-4xl font-semibold text-white relative z-10">
          We’d love to hear from you
        </h2>
        <p className="text-gray-400 mt-3 mb-6 relative z-10 text-lg">
          Reach out to us for collaborations, partnerships, or just to say hi!
        </p>
        <a
          href="mailto:info@yourcompany.com"
          className="relative z-10 inline-block px-10 py-4 rounded-full font-medium text-white transition-transform hover:scale-105 text-lg"
          style={{
            background:
              "linear-gradient(90deg, var(--primary-clr), var(--secondary-clr-2))",
          }}
        >
          Email Us
        </a>
      </motion.section>
    </div>
  );
}
