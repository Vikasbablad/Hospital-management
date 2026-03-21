import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-page">
      <h2>Profile</h2>
      <div className="profile-details">
        <p>
          <strong>Name:</strong> Hasna
        </p>
        <p>
          <strong>Email:</strong> hasna@example.com
        </p>
        <p>
          <strong>Phone:</strong> +91 1234567890
        </p>
      </div>
    </div>
  );
}

export default Profile;
