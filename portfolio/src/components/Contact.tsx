import { useEffect, useState, type ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faEnvelope, faMapMarkedAlt, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import MomoIcon from "./MomoIcon";

type FormDataState = {
  name: string;
  email: string;
  message: string;
};

const Contact = () => {
  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    email: "",
    message: "",
  });
  const [state, handleSubmit] = useForm("xwvvelrr");

  useEffect(() => {
    if (state.succeeded) {
      setFormData({ name: "", email: "", message: "" });
    }
  }, [state.succeeded]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof FormDataState;
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <section
      id="Contact"
      className="relative bg-blue-950 text-white pt-30 pb-5"
    >
      <div className="relative max-w-6xl mx-auto px-6 font-karla z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-center font-cormorant mb-4"
        >
          Contact Me
        </motion.h2>

        <div className="mx-auto mb-12 h-0.5 w-28 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl p-px
              bg-gradient-to-br from-blue-400/30 via-cyan-300/10 to-transparent"
          >
            <div
              className="rounded-2xl bg-blue-950/85 backdrop-blur-xl
              border border-blue-800/50 p-6"
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-100">
                Get in Touch
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
                {(["name", "email"] as const).map((field) => (
                  <div key={field}>
                    <label htmlFor={`contact-${field}`} className="block mb-1 capitalize">
                      {field}
                    </label>
                    <input
                      id={`contact-${field}`}
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      disabled={state.submitting}
                      placeholder={`Enter your ${field}`}
                      className="w-full rounded-lg px-3 py-2
                        bg-blue-900/60 border border-blue-800/60
                        focus:outline-none focus:ring-2 focus:ring-cyan-400
                        disabled:opacity-60
                        text-white placeholder:text-blue-300"
                    />
                    <ValidationError
                      prefix={field === "email" ? "Email" : "Name"}
                      field={field}
                      errors={state.errors}
                      className="text-rose-300 text-xs mt-1"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="contact-message" className="block mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={state.submitting}
                    placeholder="Write your message..."
                    className="w-full h-28 rounded-lg px-3 py-2
                      bg-blue-900/60 border border-blue-800/60
                      focus:outline-none focus:ring-2 focus:ring-cyan-400
                      disabled:opacity-60
                      text-white placeholder:text-blue-300"
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-rose-300 text-xs mt-1"
                  />
                </div>
                <button
                  type="submit"
                  disabled={state.submitting}
                  title="Send message"
                  className="w-full py-2.5 rounded-lg cursor-pointer
                    bg-gradient-to-r from-cyan-500 to-blue-600
                    hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed
                    transition font-semibold"
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                </button>
                {state.succeeded && (
                  <p role="status" className="text-cyan-300 text-sm">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                )}
                {state.errors && !state.succeeded && (
                  <p role="alert" className="text-rose-300 text-sm">
                    Something went wrong while sending your message. Please try again.
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 text-center md:text-left"
          >
            <h3 className="text-xl font-semibold text-blue-100">
              Contact Information
            </h3>
            <InfoRow icon={faEnvelope}>
              <a
                href="mailto:amanshakya9912@gmail.com"
                title="Send an email"
                className="hover:text-cyan-300 transition"
              >
                amanshakya9912@gmail.com
              </a>
            </InfoRow>
            <InfoRow icon={faPhone}>
              <a
                href="tel:+9779818313576"
                title="Call Aman Shakya"
                className="hover:text-cyan-300 transition"
              >
                +977-9818313576
              </a>
            </InfoRow>
            <InfoRow icon={faMapMarkedAlt}>Lalitpur, Nepal</InfoRow>

            <h3 className="text-xl font-semibold mt-8 text-blue-100">
              Find Me Online
            </h3>
            <div className="flex justify-center md:justify-start items-center gap-6 text-xl">
              <SocialLink
                href="https://github.com/amanshakya912"
                icon={faGithub}
                label="GitHub profile"
                title="GitHub"
              />
              <SocialLink
                href="https://linkedin.com/in/amanshakya912"
                icon={faLinkedin}
                label="LinkedIn profile"
                title="LinkedIn"
              />
              <a
                href="https://buymemomo.com/adts912"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Support me on Buy Me a Momo"
                title="Buy Me a Momo"
                className="hover:text-amber-300 transition"
              >
                <MomoIcon className="w-5 h-5" />
              </a>
            </div>

            <div className="pt-2 flex justify-center md:justify-start">
              <a
                href="https://buymemomo.com/adts912"
                target="_blank"
                rel="noopener noreferrer"
                title="Support me on Buy Me a Momo"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full
                  bg-gradient-to-r from-amber-400/15 to-orange-500/15
                  hover:from-amber-400/25 hover:to-orange-500/25
                  border border-amber-400/35 hover:border-amber-300/60
                  text-amber-200 hover:text-white text-sm font-medium
                  transition-all duration-300 cursor-pointer"
              >
                <MomoIcon className="w-4 h-4 text-amber-300" />
                <span>Support My Work &mdash; Buy Me a Momo</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 text-center text-sm text-blue-300">
          © {new Date().getFullYear()} Aman Shakya. All rights reserved.
        </div>
      </div>
    </section>
  );
};

const InfoRow = ({ icon, children }: { icon: IconProp; children: ReactNode }) => (
  <div className="flex items-center justify-center md:justify-start gap-4">
    <FontAwesomeIcon icon={icon} className="text-cyan-400" />
    <span>{children}</span>
  </div>
);

const SocialLink = ({
  href,
  icon,
  label,
  title,
}: {
  href: string;
  icon: IconProp;
  label: string;
  title: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={title}
    className="hover:text-cyan-300 transition"
  >
    <FontAwesomeIcon icon={icon} />
  </a>
);

export default Contact;