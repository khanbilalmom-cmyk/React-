import "./index.css";
function App() {
  return (
    <div className="headeres">
      <header>
        <h1>Bilal khan</h1>
        <p>welcome to my page</p>
      </header>

      <section id="profile">
        <img src="1789287341113.png" alt="profile" />
        <h2>Introducation</h2>
        <p>i am computer sciences student</p>
      </section>
      <section className="skill">
        <h2>My skill</h2>
        <ul>
          <li>HTMl</li>
          <li>CSS</li>
          <li>JAVASCRPT</li>
        </ul>
      </section>
      <footer>
        <p>thanks to complete first assignment</p>
      </footer>
    </div>
  );
}
export default App;
