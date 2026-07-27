import { Link } from "react-router-dom";
function About(){

    return(
 <>

            <nav className="navbar">

                <div className="logo">
                    B.O.N
                </div>

                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/about">About Me</Link>
                    </li>

                    <li>
                        <Link to="/projects">Projects</Link>
                    </li>

                    <li>
                        <Link to="/qualifications">Qualifications</Link>
                    </li>

                    <li>
                        <Link to="/services">Services</Link>
                    </li>

                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>
                </ul>

            </nav>


            <section>

                <h1>
                    About Me
                </h1>


                <img 
                    src="/images/Profile.jpg" 
                    alt="Photo of Brandon"
                    width="250"
                />


                <h2>
                    Brandon Ortiz-Nguyen
                </h2>


                <p>
                    I am a Software Technician Student at Centennial College. With an interest in 
                    software development, web development, and database management fields.
                    I am still sharpening my skills in HTML, CSS, and JavaScript. I also have 
                    experience in Python, C#, SQL and have started learning Java. I am looking forward
                    to learning and growing more during my time at Centennial College.
                </p>


                <h3>
                    Resume
                </h3>


                <p>
                    Click below to view my resume:
                </p>


                <a 
                    href="/docs/BrandonOrtiz-NguyenResume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View My Resume
                </a>


            </section>

        </>
    );

}

export default About;