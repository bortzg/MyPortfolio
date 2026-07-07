import { Link } from "react-router-dom";

function Contact() {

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
                    Contact Me
                </h1>


                <div className="contact-info">

                    <h2>
                        My Contact Information
                    </h2>

                    <p>
                        Personal Email: brandonortiznguyen@gmail.com
                    </p>

                    <p>
                        School Email: bortizng@my.centennialcollege.ca
                    </p>

                    <p>
                        Phone: 647-807-1916
                    </p>

                    <p>
                        GitHub: github.com/bortzng
                    </p>

                </div>


                <h2>
                    Send Me a Message
                </h2>


                <form id="contactForm">

                    <label htmlFor="fname">
                        First Name:
                    </label>
                    <br />

                    <input 
                        type="text" 
                        id="fname"
                        required
                    />

                    <br />
                    <br />


                    <label htmlFor="lname">
                        Last Name:
                    </label>
                    <br />

                    <input 
                        type="text" 
                        id="lname"
                        required
                    />

                    <br />
                    <br />


                    <label htmlFor="phone">
                        Contact Number:
                    </label>
                    <br />

                    <input 
                        type="tel" 
                        id="phone"
                        required
                    />

                    <br />
                    <br />


                    <label htmlFor="email">
                        Email Address:
                    </label>
                    <br />

                    <input 
                        type="email" 
                        id="email"
                        required
                    />

                    <br />
                    <br />


                    <label htmlFor="message">
                        Message:
                    </label>
                    <br />

                    <textarea 
                        id="message"
                        rows="5"
                        cols="40"
                        required
                    />

                    <br />
                    <br />


                    <button type="submit">
                        Send Message
                    </button>


                </form>

            </section>

        </>
    );

}

export default Contact;