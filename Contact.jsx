function Contact() {
  return (
     <section id="contact" className="contact fadeIn">

      <h1>Contact Me 📩</h1>

      <div className="contactContainer">

        <form className="contactForm">

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

            <textarea placeholder="Message" cols={20} rows={5}></textarea><br /><br />
          <button>Send Message 🚀</button>

        </form>
<br /><br />

        <div className="contactInfo">

          <h3>Email</h3>

          <p>safa@email.com</p>

          <button
            onClick={() =>
              window.open("https://github.com/safaaimaan")
            }
          >
            GitHub 💻
          </button>

        </div>

      </div>

    </section>

  );
}

export default Contact;
