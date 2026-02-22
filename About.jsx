  
    import React from "react";

function About() {
  return (
    <section id="about" className="about fadeIn">

      <img src="/pfp.jpg" className="pfp" />

      <div class="abouttt">

        <h2>Hi, Safa Iman Here👋</h2>
<p>     
        💻 Expert in Full Stack Development: React.js, Node.js <br />
      🎨 UI/UX Focused: Creating responsive and user-friendly interfaces <br />
      🚀 Projects That Speak: Built apps deployed on GitHub and live platforms <br />     
      ⚡ Continuous Learner: Always exploring new tools, frameworks, and tech trends <br />
      Open Source Enthusiast: Contributing to projects and sharing knowledge      
</p>
        <button
          onClick={() =>
            window.open("https://github.com/safaaimaan")
          }
        >
          View My Work 🚀
        </button>

      </div>

    </section>
  );
}


export default About;
