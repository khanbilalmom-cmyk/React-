import "./index.css";
const name = "Bilal khan";
const profession = "Frontend Developer";
const experience = 2;

const skills = ["HTML", "CSS", "JAVASCRIPT", "REACT"];

const developers = [
  {
    id: 1,
    name: "Bilal khan",
    profession: "Fronted Developer",
    experience: "2 year",
    Image: "1789287341113.png",
    bio: " I am learning react",
    skills: ["HTML", "CSS", "JAVASCRIPT"],
  },
  {
    id: 2,
    name: "Ali khan",
    profession: "Backend developer",
    experience: "4 year",
    Image: "1789287341113.png",
    bio: "I worked in database",
    skills: ["Node.js", "Expree", "MongoDB"],
  },
  {
    id: 3,
    name: "khalil khan",
    profession: "Full stack developer",
    experience: "3 year",
    Image: "1789287341113.png",
    bio: "I worked as Full Stack developer",
    skills: ["Html", "css", "js", "react"],
  },
];
function ProfileLayout() {
  return (
    <div className="profile-card">
      <img src="1789287341113.png" alt="profile" className="profile-image" />

      <h2>{name}</h2>
      <h3>{profession}</h3>
      <p>{experience}years</p>

      <h3>Skills</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}> {skill}</li>
        ))}
      </ul>

      <button
        className="contact-button"
        style={{ backgroundColor: "blue", color: "white" }}
      >
        Contact me
      </button>
    </div>
  );
}

function DeveloperCard({ developer }) {
  return (
    <div className="developer-card">
      <img src={developer.Image} alt={developer.name} />
      <h3>{developer.name}</h3>
      <p>{developer.profession}</p>
      <p>expericence: {developer.experience}</p>
      <button className="contact-button">view profile</button>
    </div>
  );
}
function App() {
  return (
    <>
      {/* <h1 style={{ color: "blue", textAlign: "center" }}>React assignement</h1> */}
      <h2 className="section">My Developer Profile Card</h2>
      {/* <h3 className="section-title">three developer profile</h3> */}
      <div className="developer-container">
        {developers.map((developer) => (
          <DeveloperCard key={developer.id} developer={developer} />
        ))}
      </div>
    </>
  );
}
export default App;
