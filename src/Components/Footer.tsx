import {
  FaThreads,
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>TIGER MOTORS</h2>
          <p>Driving the next era of electric performance and status.</p>
        </div>

        <div className="footer-contact">
          <a href="mailto:support@tigermotors.com">
            ✉ SUPPORT@TIGERMOTORS.COM
          </a>
          <a href="tel:+263777123456">☎ +263 (0) 777 123 4567</a>
          <a href="tel:+263772354678">☎ +263 (0) 772 354 678</a>
        </div>

        <nav className="footer-links">
          <a href="#home">HOME</a>
          <a href="#products">PRODUCTS</a>
          <a href="#blog">BLOG</a>
          <a href="#about">ABOUT</a>
          <a href="/contact">CONTACT</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="footer-socials">
          <a href="#threads" aria-label="Threads"><FaThreads /></a>
          <a href="#x" aria-label="X"><FaXTwitter /></a>
          <a href="#facebook" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>

        <div className="footer-bottom">
          <div>
            <a href="#terms">Terms &amp; Conditions</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#cookies">Cookie Settings</a>
          </div>
          <p>©2025 Tiger Motors. All Rights Reserved.</p>
        </div>

        <a className="back-to-top" href="#home">
          ↑ <span>BACK TO TOP</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;