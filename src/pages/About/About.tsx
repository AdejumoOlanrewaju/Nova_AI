
import { easeIn, motion } from "framer-motion";
import { FaLightbulb, FaUsers, FaCode, FaHandshake } from "react-icons/fa";

export default function About() {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 60, easeIn },
    visible: { opacity: 1, y: 0, easeIn },
  };

  return (
    <div className="bg-[var(--bg-clr)] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 md:py-44">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-clr-prp)] to-[var(--bg-clr)] opacity-90" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[var(--primary-clr)] to-[var(--secondary-clr-2)] bg-clip-text text-transparent mb-4">
            About Our Company
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            We’re a team of passionate developers and designers creating
            high-impact digital experiences that empower brands, businesses, and
            startups.
          </p>
        </motion.div>

        {/* Background Glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[var(--primary-clr)] opacity-20 blur-[180px] rounded-full"></div>
      </section>

      {/* Mission Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative px-6 py-20 flex flex-col items-center"
      >
        <div className="absolute -top-32 w-96 h-96 bg-[var(--primary-clr)] opacity-20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--secondary-clr)] opacity-10 blur-[140px] rounded-full" />

        <div className="relative max-w-5xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-[0_0_40px_rgba(146,97,251,0.15)] text-center">
          <h2 className="text-4xl font-semibold text-[var(--primary-clr)] mb-4">
            Our Mission
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            Our mission is to empower businesses through creativity and
            technology. We craft digital products that are modern, scalable, and
            driven by a purpose — to make brands stand out and grow in the
            digital world.
          </p>
        </div>
      </motion.section>

      {/* What We Do Section */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-4xl font-semibold text-[var(--secondary-clr-2)] mb-16"
        >
          What We Do
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {[
            {
              icon: <FaCode size={30} />,
              title: "Web Development",
              desc: "We build modern, responsive, and high-performing web platforms tailored to your business goals.",
            },
            {
              icon: <FaLightbulb size={30} />,
              title: "Creative Design",
              desc: "Beautiful, user-focused designs that make your brand visually stunning and memorable.",
            },
            {
              icon: <FaHandshake size={30} />,
              title: "Partnership",
              desc: "We partner with you long-term, providing reliable support, updates, and continuous improvement.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center hover:shadow-[0_0_40px_rgba(146,97,251,0.25)] transition-transform hover:-translate-y-3"
            >
              <div className="flex justify-center text-[var(--primary-clr)] mb-4">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="relative px-6 py-24 bg-[var(--bg-clr-prp)] border-t border-white/10">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl font-semibold mb-14 text-[var(--primary-clr)]"
        >
          Our Core Values
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "Innovation",
              desc: "We constantly explore new technologies to deliver cutting-edge solutions that inspire progress.",
              icon: <FaLightbulb />,
            },
            {
              title: "Collaboration",
              desc: "We believe teamwork, transparency, and communication are the key to lasting success.",
              icon: <FaUsers />,
            },
            {
              title: "Excellence",
              desc: "We pay attention to every detail to ensure we deliver quality work that exceeds expectations.",
              icon: <FaCode />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center hover:bg-white/[0.08] hover:shadow-[0_0_40px_rgba(146,97,251,0.2)] transition-all"
            >
              <div className="text-[var(--secondary-clr-2)] text-3xl mb-3 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 text-center bg-[var(--bg-clr)] border-t border-white/5 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[var(--secondary-clr-2)] opacity-10 blur-[130px] rounded-full"></div>
        <h2 className="text-4xl font-semibold text-white relative z-10">
          Ready to work with us?
        </h2>
        <p className="text-gray-400 mt-3 mb-6 relative z-10 text-lg">
          Let’s bring your ideas to life with design, innovation, and
          technology.
        </p>
        <a
          href="/contact"
          className="relative z-10 inline-block px-10 py-4 rounded-full font-medium text-white transition-transform hover:scale-105 text-lg"
          style={{
            background:
              "linear-gradient(90deg, var(--primary-clr), var(--secondary-clr-2))",
          }}
        >
          Get in Touch
        </a>
      </motion.section>
    </div>
  );
}
