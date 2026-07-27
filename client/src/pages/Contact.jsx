import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";


function Contact() {


    const [contacts, setContacts] = useState([]);

    const [selectedContact, setSelectedContact] = useState(null);


    const user = JSON.parse(localStorage.getItem("user"));



    // GET contacts
    useEffect(() => {


        fetch("http://localhost:3000/api/contacts")

        .then(response => response.json())

        .then(data => {

            console.log(data);

            setContacts(data);

        })

        .catch(error => {

            console.log(error);

        });


    }, []);





    // DELETE contact
    const deleteContact = async(id)=>{


        try{


            await fetch(

                `http://localhost:3000/api/contacts/${id}`,

                {

                    method:"DELETE",

                    headers:{

                        Authorization:
                        `Bearer ${localStorage.getItem("token")}`

                    }

                }

            );



            setContacts(

                contacts.filter(

                    contact => contact._id !== id

                )

            );


        }

        catch(error){

            console.log(error);

        }


    };





    // Select contact for editing
    const editContact = (contact)=>{


        setSelectedContact(contact);


    };





    // UPDATE contact
    const updateContact = async(e)=>{


        e.preventDefault();



        try{


            const response = await fetch(

                `http://localhost:3000/api/contacts/${selectedContact._id}`,

                {

                    method:"PUT",

                    headers:{

                        "Content-Type":"application/json",

                        Authorization:
                        `Bearer ${localStorage.getItem("token")}`

                    },


                    body: JSON.stringify(selectedContact)


                }

            );



            const updatedContact = await response.json();



            setContacts(

                contacts.map(contact =>

                    contact._id === updatedContact._id

                    ? updatedContact

                    : contact

                )

            );



            setSelectedContact(null);



        }

        catch(error){

            console.log(error);

        }


    };






    return(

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
                    <Link to="/qualifications">
                        Qualifications
                    </Link>
                </li>


                <li>
                    <Link to="/services">
                        Services
                    </Link>
                </li>


                <li>
                    <Link to="/contact">
                        Contact
                    </Link>
                </li>


            </ul>

        </nav>





        <section>


            <h1>
                Contact
            </h1>




            {
            selectedContact && user?.role === "admin" && (

                <form onSubmit={updateContact}>


                    <h2>
                        Edit Contact
                    </h2>



                    <input

                    value={selectedContact.firstname}

                    onChange={(e)=>

                        setSelectedContact({

                            ...selectedContact,

                            firstname:e.target.value

                        })

                    }

                    />




                    <input

                    value={selectedContact.lastname}

                    onChange={(e)=>

                        setSelectedContact({

                            ...selectedContact,

                            lastname:e.target.value

                        })

                    }

                    />




                    <input

                    value={selectedContact.email}

                    onChange={(e)=>

                        setSelectedContact({

                            ...selectedContact,

                            email:e.target.value

                        })

                    }

                    />




                    <input

                    value={selectedContact.contactNumber}

                    onChange={(e)=>

                        setSelectedContact({

                            ...selectedContact,

                            contactNumber:e.target.value

                        })

                    }

                    />





                    <input

                    value={selectedContact.github}

                    onChange={(e)=>

                        setSelectedContact({

                            ...selectedContact,

                            github:e.target.value

                        })

                    }

                    />




                    <button type="submit">
                        Save Changes
                    </button>


                    <button

                    type="button"

                    onClick={()=>setSelectedContact(null)}

                    >

                    Cancel

                    </button>


                </form>

            )
            }








            {
                contacts.map((contact)=>(


                    <div

                    className="contact-item"

                    key={contact._id}

                    >


                        <h2>
                            {contact.firstname} {contact.lastname}
                        </h2>


                        <p>
                            Email: {contact.email}
                        </p>


                        <p>
                            Contact Number: {contact.contactNumber}
                        </p>


                        <p>
                            Github: {contact.github}
                        </p>




                        {
                        user?.role === "admin" && (

                            <>


                            <button

                            onClick={()=>editContact(contact)}

                            >

                            Edit

                            </button>





                            <button

                            onClick={()=>deleteContact(contact._id)}

                            >

                            Delete

                            </button>


                            </>

                        )
                        }




                    </div>


                ))
            }





        </section>


        </>

    );


}


export default Contact;