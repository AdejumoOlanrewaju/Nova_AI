

import { easeIn, motion } from "framer-motion"

export default function PrivacyPolicy() {
    const fadeUp = (delay: number = 0) => ({
        hidden: { opacity: 0, y: 40 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay, easeIn },
        },
    })

    return (
        <div className="relative min-h-screen overflow-hidden bg-[var(--bg-clr)] text-gray-300">
            {/* Gradient background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[var(--primary-clr)] blur-[200px] opacity-15 rounded-full" />
            <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-[var(--secondary-clr-2)] blur-[180px] opacity-20 rounded-full" />

            <div className="relative ">
                {/* Header Section */}
                <section
                    className="text-center bg-[var(--bg-clr-prp)]"
                >
                    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 bg-gradient-to-r from-[var(--primary-clr)] to-[var(--secondary-clr-2)] bg-clip-text text-transparent">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        We value your trust. This policy explains how we collect, use, and
                        safeguard your information — transparently and responsibly.
                    </p>
                </section>
                <div className="max-w-[1440px] mx-auto mt-24">
                    {/* Intro Section */}
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.2)}
                        className="relative text-center px-2"
                    >
                        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-[var(--primary-clr-dark)] blur-[150px] opacity-20 rounded-full" />
                        <p className="relative text-xl md:text-2xl font-light text-gray-300 leading-relaxed max-w-3xl mx-auto">
                            Our commitment is simple:{" "}
                            <span className="text-[var(--secondary-clr-2)] font-medium">
                                protect your privacy
                            </span>{" "}
                            and give you full control over your data.
                        </p>
                    </motion.div>

                    {/* Flowing Sections */}
                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.3)}
                        className="mt-8"
                    >
                        <h2 className="text-3xl font-semibold text-[var(--primary-clr)]">
                            1. Information We Collect
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            We collect information you provide — like your name, email address,
                            and messages — when you contact us or use our services. We may also
                            gather analytical data like browser type, session duration, and
                            location (approximate) to improve user experience and performance.
                        </p>
                    </motion.section>

                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.4)}
                        className=""
                    >
                        <h2 className="text-3xl font-semibold text-[var(--primary-clr)]">
                            2. How We Use Your Data
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            Your data helps us operate, improve, and personalize our services.
                            It enables better communication, resolves issues faster, and allows
                            us to send updates when needed — never spam, never sold.
                        </p>
                    </motion.section>

                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.5)}
                        className=""
                    >
                        <h2 className="text-3xl font-semibold text-[var(--primary-clr)]">
                            3. Protecting Your Information
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            We use encryption, secure servers, and restricted access to keep
                            your data safe. While no system is completely invulnerable, our
                            security measures are designed to prevent unauthorized access or
                            misuse.
                        </p>
                    </motion.section>

                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.6)}
                        className=""
                    >
                        <h2 className="text-3xl font-semibold text-[var(--primary-clr)]">
                            4. Third-Party Integrations
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            Our platform may use trusted third-party tools (like analytics or
                            payment processors). These services only collect information
                            necessary to perform their roles and are bound by strict data
                            protection policies.
                        </p>
                    </motion.section>

                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.7)}
                        className=""
                    >
                        <h2 className="text-3xl font-semibold text-[var(--primary-clr)]">
                            5. Your Rights
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            You can request to view, edit, or delete your personal data anytime.
                            We believe your data belongs to you — we simply safeguard it while
                            helping you use our services seamlessly.
                        </p>
                    </motion.section>


                </div>
                <div className="bg-black">
                    {/* Final Section */}
                    <motion.section
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp(0.8)}
                        className="text-center mt-24"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary-clr-2)] mb-6">
                            Have a question about your data?
                        </h2>
                        <p className="text-gray-400 text-lg mb-10">
                            We’re always transparent about how we handle your information.
                            Reach out anytime — we’d love to hear from you.
                        </p>
                        <a
                            href="mailto:support@yourbrand.com"
                            className="inline-block px-10 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:opacity-90"
                            style={{
                                background:
                                    "linear-gradient(90deg, var(--primary-clr), var(--secondary-clr-2))",
                            }}
                        >
                            Contact Us
                        </a>
                    </motion.section>

                </div>
            </div>
        </div>
    )
}
