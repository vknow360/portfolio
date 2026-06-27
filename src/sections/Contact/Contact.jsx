import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, FileText, Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import styles from './Contact.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(infoRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );

      gsap.fromTo(formRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { subject, message, name, email } = formData;

    // Construct mailto link
    const mailtoSubject = encodeURIComponent(subject || `Portfolio Contact from ${name}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    // Change this to your actual email
    const myEmail = 'contact@example.com';

    window.location.href = `mailto:${myEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section id="contact" className={styles.contact} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="section-title">Let's Connect</h2>
        </div>

        <div className={styles.content}>
          {/* Contact Info Side */}
          <div className={styles.info} ref={infoRef}>
            <div className={`glass-card ${styles.infoCard}`}>
              <h3>Reach Out</h3>
              <p>
                I'm currently available for freelance work and open to new opportunities.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className={styles.socialLinks}>
                <a href="https://github.com/sunny-kumar-gupta" target="_blank" rel="noreferrer" className="interactive">
                  <Github /> GitHub
                </a>
                <a href="https://linkedin.com/in/sunny-kumar-gupta" target="_blank" rel="noreferrer" className="interactive">
                  <Linkedin /> LinkedIn
                </a>
              </div>

              <div className={styles.resumeSection}>
                <a href="/assets/resume.pdf" download className="glow-button interactive">
                  <FileText size={18} />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className={styles.formWrapper} ref={formRef}>
            <form className={`glass-card ${styles.form}`} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="interactive"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="interactive"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="interactive"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="interactive"
                ></textarea>
              </div>

              <button type="submit" className={`glow-button interactive ${styles.submitBtn}`}>
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
