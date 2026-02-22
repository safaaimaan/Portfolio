function Hero() {
     const openGithub = () => {
    window.open("https://github.com/safaaimaan?tab=repositories", "_blank");
  };
  return (
    <section className="hero">
<br />
      <h1>Hello, I'm Safa Iman 👋</h1>

      <p>Full Stack Developer 💻</p>
    </section>
  );
}

export default Hero;