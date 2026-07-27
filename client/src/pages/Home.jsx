import { Link } from "react-router-dom";
function Home(){

    return(
<>

            <nav>

                {/* Logo */}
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
                    Introduction
                </h1>

                <p>
                    Welcome to my Portfolio. My name is Brandon Ortiz-Nguyen and I am currently
                    a student at Centennial College in the Software Technician program.
                    This portfolio will display my projects, education, and goals as
                    a software developer.
                </p>

                <Link to="/about">
                    <button>
                        Learn More About Me
                    </button>
                </Link>

            </section>


            <section>

                <h1>
                    Mission Statement
                </h1>

                <p>
                    The goal of this portfolio is to week by week show my progression
                    as a software developer. As that is happening this portfolio will be updated with projects
                    and new skills I have learned during my semester 3 at Centennial College.
                </p>

            </section>

        </>
    );

}

export default Home;