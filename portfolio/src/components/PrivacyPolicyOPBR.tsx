import { motion } from "framer-motion";
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faShieldHalved, faDatabase, faLock, faUserSlash, faInfoCircle, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const PrivacyPolicyOPBR = () => {
  return (
    <div className="relative min-h-screen bg-blue-950 text-white font-karla selection:bg-cyan-500 selection:text-blue-950">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-blue-950/80 pointer-events-none" />

      {/* Top Navigation Bar */}
      <nav className="relative z-20 border-b border-blue-900/60 bg-blue-950/70 backdrop-blur-md sticky top-0">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            title="Back to Portfolio"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition group"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="text-xl font-bold font-cormorant text-blue-100">
            ADTS
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Header Card */}
          <div className="rounded-2xl bg-blue-900/40 border border-blue-800/60 p-6 md:p-10 backdrop-blur-md shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-950/80 text-cyan-400 border border-cyan-500/30 mb-4">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>Official Privacy Policy</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold font-cormorant text-white mb-2">
              Privacy Policy for OPBR Companion
            </h1>
            <p className="text-blue-200 text-sm md:text-base">
              <strong>Developer:</strong> Aman Shakya &nbsp;|&nbsp; <strong>Effective Date:</strong> November 2026
            </p>
          </div>

          {/* Section: Overview */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faInfoCircle} className="text-cyan-400 text-xl" />
              1. Overview
            </h2>
            <p className="text-blue-100 leading-relaxed">
              <strong>OPBR Companion</strong> (&quot;the App&quot;) is an informational companion utility developed by <strong>Aman Shakya</strong> for players of One Piece Bounty Rush. We respect and prioritize your personal privacy.
            </p>
            <p className="text-blue-100 leading-relaxed">
              This Privacy Policy explains how our application handles user data. To state clearly and plainly: <strong>OPBR Companion does not collect, store, sell, or transmit any personal information or sensitive user data.</strong>
            </p>
          </section>

          {/* Section: Zero Data Collection */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faUserSlash} className="text-cyan-400 text-xl" />
              2. Information Collection and Use
            </h2>
            <ul className="space-y-3 text-blue-100 list-disc list-inside">
              <li>
                <strong>No Personal Data:</strong> We do not ask for, collect, track, or share any Personally Identifiable Information (such as names, email addresses, phone numbers, location data, or device identifiers).
              </li>
              <li>
                <strong>No Accounts or Registration:</strong> You do not need an account, password, or login to use any feature of OPBR Companion.
              </li>
              <li>
                <strong>Offline-First Operation:</strong> The entire character catalog, medal databases, traits, skill data, and calculation tools are stored locally on your device within the app bundle. The app does not require a persistent internet connection to provide full functionality.
              </li>
            </ul>
          </section>

          {/* Section: Local Storage */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faDatabase} className="text-cyan-400 text-xl" />
              3. Local Device Storage
            </h2>
            <p className="text-blue-100 leading-relaxed">
              Any user preferences—such as favorite characters, saved medal sets, custom filters, or custom team builds—are saved <strong>strictly locally on your device</strong> using standard operating system local storage (e.g., SharedPreferences).
            </p>
            <p className="text-blue-100 leading-relaxed">
              This data remains entirely on your device, is never uploaded to any remote server or external database, and is automatically erased if you uninstall the application or clear application data.
            </p>
          </section>

          {/* Section: Permissions */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faLock} className="text-cyan-400 text-xl" />
              4. Device Permissions
            </h2>
            <p className="text-blue-100 leading-relaxed">
              OPBR Companion does not require or request sensitive device permissions. Specifically:
            </p>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm text-blue-200">
              <li className="bg-blue-950/60 p-2.5 rounded-lg border border-blue-800/50">❌ No Location access</li>
              <li className="bg-blue-950/60 p-2.5 rounded-lg border border-blue-800/50">❌ No Camera or Microphone access</li>
              <li className="bg-blue-950/60 p-2.5 rounded-lg border border-blue-800/50">❌ No Contacts or Phone access</li>
              <li className="bg-blue-950/60 p-2.5 rounded-lg border border-blue-800/50">❌ No Storage media inspection</li>
            </ul>
          </section>

          {/* Section: Third-Party Services & Tracking */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faShieldHalved} className="text-cyan-400 text-xl" />
              5. Third-Party Services and Analytics
            </h2>
            <p className="text-blue-100 leading-relaxed">
              OPBR Companion does not integrate third-party advertising networks (e.g., Google AdMob), third-party analytics trackers (e.g., Google Analytics, Firebase Analytics), or data brokers. No browsing behavior or device telemetry is collected or sold.
            </p>
          </section>

          {/* Section: Children's Privacy */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faUserSlash} className="text-cyan-400 text-xl" />
              6. Children&apos;s Privacy
            </h2>
            <p className="text-blue-100 leading-relaxed">
              OPBR Companion is designed as a general-audience informational utility. We do not knowingly collect personal information from children under the age of 13 (or under 16 in certain jurisdictions). Because our app collects zero personal data from any user, no child&apos;s personal information is ever obtained or processed.
            </p>
          </section>

          {/* Section: Intellectual Property Disclaimer */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faInfoCircle} className="text-cyan-400 text-xl" />
              7. Intellectual Property &amp; Fair Use Disclaimer
            </h2>
            <div className="p-4 rounded-xl bg-blue-950/80 border border-blue-800/60 text-sm text-blue-200 space-y-2">
              <p>
                <strong>ONE PIECE</strong> and <strong>ONE PIECE Bounty Rush</strong> are registered trademarks and copyrights of Eiichiro Oda, Shueisha, Toei Animation, and Bandai Namco Entertainment Inc.
              </p>
              <p>
                <strong>OPBR Companion</strong> is an unofficial, fan-made reference guide and calculator intended solely for informational, non-commercial, and educational purposes under fair use.
              </p>
              <p>
                This application and its developer, <strong>Aman Shakya</strong>, are not affiliated with, endorsed, sponsored, or specifically approved by Bandai Namco Entertainment Inc., Shueisha, or Toei Animation.
              </p>
            </div>
          </section>

          {/* Section: Changes to Privacy Policy */}
          <section className="rounded-2xl bg-blue-900/25 border border-blue-800/40 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faShieldHalved} className="text-cyan-400 text-xl" />
              8. Changes to this Privacy Policy
            </h2>
            <p className="text-blue-100 leading-relaxed">
              We may occasionally update our Privacy Policy to reflect future application updates or legal requirements. Any modifications will be posted directly to this URL and will take effect immediately upon posting.
            </p>
          </section>

          {/* Section: Contact */}
          <section className="rounded-2xl bg-gradient-to-br from-blue-900/50 to-blue-950 border border-cyan-500/30 p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold font-cormorant text-cyan-300 flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} className="text-cyan-400 text-xl" />
              9. Contact Information
            </h2>
            <p className="text-blue-100 leading-relaxed">
              If you have any questions, feedback, or suggestions regarding this Privacy Policy or OPBR Companion, please feel free to reach out:
            </p>
            <div className="space-y-2 text-sm text-blue-200">
              <p><strong>Developer:</strong> Aman Shakya</p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:amanshakya9912@gmail.com"
                  title="Send an email"
                  className="text-cyan-400 hover:underline"
                >
                  amanshakya9912@gmail.com
                </a>
              </p>
              <p><strong>Location:</strong> Lalitpur, Nepal</p>
              <div className="pt-2 flex items-center gap-4">
                <a
                  href="https://github.com/amanshakya912"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub profile"
                  className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
                >
                  <FontAwesomeIcon icon={faGithub} />
                  <span>GitHub (@amanshakya912)</span>
                </a>
              </div>
            </div>
          </section>

          {/* Footer note */}
          <div className="pt-6 text-center text-xs text-blue-300">
            © {new Date().getFullYear()} Aman Shakya. All rights reserved.
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default PrivacyPolicyOPBR;
