import "./Hero.css";
// import Photo from "../assets/Photo.jpg";
import Photo from "../assets/Photo.jpg"



function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <span className="tag">
          👋 Welcome to my portfolio
        </span>

        <h1>
          Hi, I'm <span>Kadambari</span>
        </h1>

        <h2>Fullstack Developer & Computer Science Student</h2>

        <p>
          I'm Kadambari Kale, a Computer Science student passionate
          about web development. I enjoy building responsive React
          applications, learning new technologies, and solving
          real-world problems through code.
        </p>

         <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
            href="/Resume.pdf"
            download
            className="secondary-btn"
          >
            Download Resume
          </a>

        </div> 

      </div>

      <div className="hero-right">
        <img src={Photo} alt="Kadambari Kale" />
      </div> 

    </section>
  );
}

export default Hero;