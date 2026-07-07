import { Link } from "react-router-dom";

function Education() {

    return (
        <>

            <nav>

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
                        <Link to="/education">Education</Link>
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
                    Education
                </h1>


                <div className="education-item">

                    <h2>
                        Software Engineering Technician Diploma
                    </h2>

                    <p>
                        Centennial College
                    </p>

                    <p>
                        2025 - Present
                    </p>

                </div>


                <div className="education-item">

                    <h2>
                        Ontario Secondary School Diploma
                    </h2>

                    <p>
                        Pine Ridge Secondary School
                    </p>

                    <p>
                        2016 - 2020
                    </p>

                </div>


            </section>

        </>
    );

}

export default Education;