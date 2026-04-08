import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-flex">

          {/* Contact Info */}
          <div className="contact-box">
            <h4>Get in Touch</h4>
            <p>
              📞 8600740507
            </p>
            <p>
              📧 akshaykumar200219@gmail.com
            </p>

            <h4>Education</h4>
            <p>
              MSc Computer Science — Savitribai Phule Pune University
            </p>
            <p>
              BSc Computer Science
            </p>
          </div>

          {/* Social Links */}
          <div className="contact-box">
            <h4>Social</h4>

            <a
              href="https://github.com/AkshayShingade19"
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>

            <a
              href="https://www.linkedin.com/in/akshay-shingade-2317192b5"
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>

          </div>

          {/* Footer */}
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Akshay Shingade</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;