import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Get In Touch</h2>

      <p>
        I'm currently looking for internships and
        entry-level software development opportunities.
      </p>

      <div className="contact-info">
<div className="contact-card">
  <h3>Email</h3>

  <a href="mailto:kalekadambari03@gmail.com">
    kadambarikale02@gmail.com
  </a>
</div>

        <div className="contact-card">
          <h3>GitHub</h3>

          <a
            href="https://github.com/Kadambari1702"
            target="_blank"
            rel="noreferrer"
          >
            github.com/kadambari
          </a>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>

          <a
            href="https://www.linkedin.com/in/kadambari-k-75a519259"
            target="_blank"
            rel="noreferrer"
          >
            View LinkedIn Profile
          </a>
        </div>

      

      </div>

    </section>
  );
}

export default Contact;