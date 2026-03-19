import "./Contact.css";

function Contact() {
  return (
    <div id="contact" className="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">
        {/* 🔹 Left - Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>We are here to help you with your healthcare needs.</p>

          <div className="info">
            <p>
              <strong>Email:</strong> hospital@gmail.com
            </p>
            <p>
              <strong>Phone:</strong> +91 9876543210
            </p>
            <p>
              <strong>Location:</strong> Bangalore, India
            </p>
          </div>
        </div>

        {/* 🔹 Right - Contact Form */}
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
