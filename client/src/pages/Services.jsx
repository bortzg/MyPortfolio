import { Link } from "react-router-dom";

function Services() {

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


            <section>

                <h1>
                    My Services
                </h1>


                <div className="service">

                    <h2>
                        Web Development
                    </h2>

                    <p>
                        I am able to create interactive and user-friendly websites using
                        HTML, CSS, and JavaScript.
                    </p>

                </div>



                <div className="service">

                    <h2>
                        Database Design
                    </h2>

                    <p>
                        I have a broad understanding of SQL, being able to make and create tables,
                        insert data, and make queries to get a specific table result from a database.
                    </p>

                </div>



                <div className="image-row">

                    <img 
                        src="/images/Database2.png"
                        alt="Database Design"
                    />

                    <img 
                        src="/images/Database3.png"
                        alt="Database Design"
                    />

                    <img 
                        src="/images/Database4.png"
                        alt="Database Design"
                    />

                </div>


            </section>

        </>
    );

}

export default Services;