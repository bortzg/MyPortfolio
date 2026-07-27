import { Link } from "react-router-dom";

function Projects() {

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


            <h1>
                Projects
            </h1>


            <br />


            <div className="project-item">

                <h2>
                    Project 1: Online Restaurant Ordering Website
                </h2>


                <img 
                    className="project-img"
                    src="/images/Honduran.png"
                    alt="Honduras"
                />


                <br />


                <p>
                    This is an Online Restaurant Ordering Website that I developed using HTML, CSS, and JavaScript in
                    my second semester at Centennial College. This is a Honduran themed restaurant that allows customers
                    to browse through the multiple pages it consists of and order Honduran food online.
                </p>

            </div>



            <div className="project-item">

                <h2>
                    Project 2: Drop-In at Cent
                </h2>


                <img 
                    className="project-img"
                    src="/images/Dropin.png"
                    alt="Drop-in at Cent"
                />


                <p>
                    This was a group project I made with 4 other classmates in my second semester at Centennial
                    College. We had to make a SRS Document of a new application idea. It consisted of diagrams,
                    functional and non-functional requirements. I came up with the idea of Centennial College
                    having an app that allows students to view and participate in sport activities
                    at all Centennial College campuses, so students with similar interests in sports can meet
                    and play sports together.
                </p>

            </div>




            <div className="project-item">

                <h2>
                    Project 3: Database for Video Game Store
                </h2>


                <div className="project-images">

                    <img 
                        className="project-img"
                        src="/images/Database.png"
                        alt="Database"
                    />


                    <img 
                        className="project-img"
                        src="/images/Diagram.png"
                        alt="Diagram"
                    />

                </div>


                <br />


                <p>
                    This was a pair project that I did with a classmate in second semester where we made an SQL
                    database for an online video game store. We had to create tables, insert data, and make
                    queries to show the data and also have a visual representation of diagrams of the database.
                </p>

            </div>


        </>
    );

}

export default Projects;