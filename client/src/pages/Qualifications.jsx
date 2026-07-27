import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";


function Qualifications() {

    const [qualifications, setQualifications] = useState([]);

    const [selectedQualification, setSelectedQualification] = useState(null);


    const user = JSON.parse(localStorage.getItem("user"));



    // GET qualifications
    useEffect(() => {

        fetch("http://localhost:3000/api/qualifications")
        .then(response => response.json())
        .then(data => {

            console.log(data);

            setQualifications(data);

        })
        .catch(error => {

            console.log(error);

        });


    }, []);




    // DELETE qualification
    const deleteQualification = async (id) => {

        try {

            await fetch(
                `http://localhost:3000/api/qualifications/${id}`,
                {
                    method:"DELETE",

                    headers:{
                        Authorization:
                        `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );


            setQualifications(
                qualifications.filter(
                    qualification => qualification._id !== id
                )
            );


        }
        catch(error){

            console.log(error);

        }

    };





    // Select qualification to edit
    const editQualification = (qualification) => {

        setSelectedQualification(qualification);

    };






    // UPDATE qualification
    const updateQualification = async (e) => {

        e.preventDefault();


        try {


            const response = await fetch(
                `http://localhost:3000/api/qualifications/${selectedQualification._id}`,
                {

                    method:"PUT",

                    headers:{
                        "Content-Type":"application/json",

                        Authorization:
                        `Bearer ${localStorage.getItem("token")}`
                    },


                    body: JSON.stringify(selectedQualification)

                }
            );



            const updatedQualification = await response.json();



            setQualifications(

                qualifications.map((qualification)=>

                    qualification._id === updatedQualification._id
                    ? updatedQualification
                    : qualification

                )

            );



            setSelectedQualification(null);


        }
        catch(error){

            console.log(error);

        }


    };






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
                Qualifications
            </h1>





            {/* EDIT FORM */}

            {
            selectedQualification && user?.role === "admin" && (

                <form onSubmit={updateQualification}>


                    <h2>
                        Edit Qualification
                    </h2>



                    <input

                        type="text"

                        value={selectedQualification.title}

                        onChange={(e)=>

                            setSelectedQualification({

                                ...selectedQualification,

                                title:e.target.value

                            })

                        }

                    />




                    <input

                        type="text"

                        value={selectedQualification.school}

                        onChange={(e)=>

                            setSelectedQualification({

                                ...selectedQualification,

                                school:e.target.value

                            })

                        }

                    />





                    <input

                        type="text"

                        value={selectedQualification.description}

                        onChange={(e)=>

                            setSelectedQualification({

                                ...selectedQualification,

                                description:e.target.value

                            })

                        }

                    />




                    <button type="submit">

                        Save Changes

                    </button>



                    <button

                        type="button"

                        onClick={() => 
                            setSelectedQualification(null)
                        }

                    >

                        Cancel

                    </button>


                </form>

            )
            }

             {
                qualifications.map((qualification)=>(


                    <div

                    className="education-item"

                    key={qualification._id}

                    >



                        <h2>
                            {qualification.title}
                        </h2>




                        <p>
                            {qualification.school}
                        </p>




                        <p>

                            Start Date:

                            {
                            new Date(
                                qualification.start
                            ).toLocaleDateString()

                            }

                        </p>




                        <p>

                            Completion Date:

                            {
                            new Date(
                                qualification.completion
                            ).toLocaleDateString()

                            }

                        </p>





                        <p>
                            {qualification.description}
                        </p>





                        {
                        user?.role === "admin" && (

                            <>


                            <button

                            onClick={()=>
                                editQualification(qualification)
                            }

                            >

                                Edit

                            </button>





                            <button

                            onClick={()=>
                                deleteQualification(
                                    qualification._id
                                )
                            }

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


export default Qualifications;