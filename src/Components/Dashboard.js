import { useLocation } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();
  const user = location.state;

  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f6f8",
        }}
      >
        <h1>No profile found. Please go back and create one!</h1>
      </div>
    );
  }

  const age = parseInt(user.age);

  // Position-specific recommendation logic
  let opportunity;
  if (age <= 14) {
    if (user.position === "Quarterback") {
      opportunity = {
        name: "U14 QB Skills Camp",
        link: "https://qbcamps.com",
      };
    } else if (user.position === "Wide Receiver") {
      opportunity = {
        name: "U14 WR Elite Training Camp",
        link: "https://receiveracademy.com",
      };
    } else {
      opportunity = {
        name: "Nike U14 Development Camp",
        link: "https://www.nike.com/camps/football",
      };
    }
  } else if (age <= 17) {
    if (user.position === "Quarterback") {
      opportunity = {
        name: "Rivals QB High School Showcase",
        link: "https://n.rivals.com/camps",
      };
    } else if (user.position === "Linebacker") {
      opportunity = {
        name: "Under Armour LB Combine",
        link: "https://underarmourcamps.com",
      };
    } else {
      opportunity = {
        name: "Rivals High School Showcase",
        link: "https://n.rivals.com/camps",
      };
    }
  } else {
    opportunity = {
      name: "College Prospect Recruiting Combine",
      link: "https://www.collegeprospectcombine.com/",
    };
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef2f7",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "#fff",
          padding: "2rem",
          borderRadius: "1rem",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          Welcome, {user.name}!
        </h1>
        <p>{user.position} at {user.school}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            marginTop: "1rem",
          }}
        >
          <p><strong>Height:</strong> {user.height}</p>
          <p><strong>Weight:</strong> {user.weight}</p>
          <p><strong>40 Time:</strong> {user.forty}</p>
        </div>
        <p style={{ marginTop: "1rem", fontStyle: "italic" }}>{user.bio}</p>

        {/* Opportunity Section */}
        <div
          style={{
            marginTop: "2rem",
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "0.5rem",
          }}
        >
          <h2>Recommended Opportunity</h2>
          <p>
            Based on your profile, we recommend:{" "}
            <a
              href={opportunity.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#007bff", textDecoration: "underline" }}
            >
              {opportunity.name}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}