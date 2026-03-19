import "./Services.css";

function Services() {
  const servicesData = [
    {
      title: "Appointment Booking",
      desc: "Easily schedule appointments with doctors online.",
      icon: "📅",
    },
    {
      title: "Patient Records",
      desc: "Securely store and access patient medical history.",
      icon: "📂",
    },
    {
      title: "Doctor Management",
      desc: "Manage doctor availability and profiles efficiently.",
      icon: "👨‍⚕️",
    },
    {
      title: "Online Prescription",
      desc: "Doctors can provide digital prescriptions instantly.",
      icon: "💊",
    },
    {
      title: "Billing System",
      desc: "Automated billing and payment management system.",
      icon: "💳",
    },
  ];

  return (
    <div id="service" className="services">
      <h2>Our Services</h2>

      <div className="service-container">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
