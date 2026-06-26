import landingPage from "./assets/landingPage.jpg";
import "./App.css";

function App() {
  return (
    <>
      <header className="navbar">
        <div className="logo">
          <h2>Miloš Klepić</h2>
        </div>

        <nav>
          <a href="#">Početna</a>
          <a href="#">O meni</a>
          <a href="#">Projekti</a>
          <a href="#">Kontakt</a>
        </nav>
      </header>

      <section
        className="hero"
        style={{ backgroundImage: `url(${landingPage})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <div className="left">
            <span className="tag">HEY, I'M A</span>

            <h1>
              Creative <br />
              Developer
            </h1>
          </div>

          <div className="right">
            <h2>
              Kreativnost koja ostavlja
              <br />
              utisak.
            </h2>

            <p>
              Bavim se grafičkim dizajnom, video montažom i izradom modernih
              vizuala za društvene mreže, reklame i brendove.
            </p>

            <div className="buttons">
              <button className="btn-primary">Pogledaj radove</button>
              <button className="btn-secondary">Preuzmi CV</button>
            </div>
          </div>
        </div>

        <div className="services">
          <div>
            <span>#01</span>
            <p>Grafički Dizajn</p>
          </div>

          <div>
            <span>#02</span>
            <p>Video Editing</p>
          </div>

          <div>
            <span>#03</span>
            <p>Web Design</p>
          </div>

          <div>
            <span>#04</span>
            <p>Social Media Design</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats">
          <div className="stat-card">
            <h2>50+</h2>
            <p>Projekata</p>
          </div>

          <div className="stat-card">
            <h2>20+</h2>
            <p>Klijenata</p>
          </div>

          <div className="stat-card">
            <h2>4+</h2>
            <p>Godine iskustva</p>
          </div>

          <div className="stat-card">
            <h2>100%</h2>
            <p>Zadovoljstvo</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
