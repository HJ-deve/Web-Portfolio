function Skills() {
  return (
    <section id="Skills">
      <h2>Skills</h2>
      <p>
        {" "}
        <ul class="skill-icons" style={{
          display: "flex",
        }}>
          <li>
            <i class="devicon-html5-plain colored"></i>
            <span>HTML</span>
          </li>
          <li>
            <i className="devicon-css3-plain colored"></i>
\
            <span>CSS</span>
          </li>
          <li>
            <i className="devicon-javascript-plain colored"></i>

            <span>JavaScript</span>
          </li>
          <li>
            <i class="devicon-react-original colored"></i>
            <span>React</span>
          </li>
          <li>
            {/*<i class="devicon-nodejs-original colored"></i>*/}
            <i className="devicon-nodejs-plain-wordmark colored"></i>
            <span>Node.js</span>
          </li>
          <li>


            <i className="devicon-github-original colored"></i>
            <span>GitHub</span>
          </li>
        </ul>
      </p>
    </section>
  );
}

export default Skills;
