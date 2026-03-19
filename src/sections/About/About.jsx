import "./About.css";
import img3 from "../../assets/img3.jpg";

function About() {
  return (
    <div id="about" className="about">
      <div className="about-container">
        {/* Left Content */}
        <div className="about-text">
          <h2>About Our System</h2>

          <p>
            Our Hospital Management System is designed to simplify and
            digitalize healthcare operations. It enables hospitals to
            efficiently manage patient records, doctor schedules, and
            appointments in one place.
          </p>

          <p>
            With the integration of modern technologies like secure databases
            and blockchain-based record management, we ensure data privacy,
            transparency, and quick access to medical information.
          </p>

          {/* Features */}
          <div className="about-features">
            <div>✔ Easy Appointment Booking</div>
            <div>✔ Secure Patient Records</div>
            <div>✔ Doctor & Staff Management</div>
            <div>✔ Digital Prescriptions</div>
          </div>
        </div>

        {/* Right Side (Image or Illustration) */}
        <div className="about-image">
          <img src={img3} alt="Hospital" />
        </div>
      </div>
    </div>
  );
}

export default About;
