import React from "react";

function Projects() {

  const data = [

    

    {
      name: "Calculator",
      image: "/project2.png",
      desc: "JavaScript Calculator"
    },

    {
      name: "Weather",
      image: "/project3.png",
      desc: "Weather Using Api"

    }

  ];

  return (

    <section id="projects" className="projects fadeIn">

      <h1>My Projects 💻</h1>

      <div className="projectContainer">

        {data.map((project, index) => (

          <div className="card" key={index}>

            <img src={project.image} />

            <h3>{project.name}</h3>

            <p>{project.desc}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;