import React, {useState} from "react";


function ContactForm(){

    const [contact,setContact] = useState({

        firstname:"",
        lastname:"",
        contactNumber:"",
        email:"",
        github:""

    });



    const handleChange=(e)=>{

        setContact({

            ...contact,
            [e.target.name]:e.target.value

        });

    };



    const handleSubmit=async(e)=>{

        e.preventDefault();

        console.log(contact);


        const response = await fetch(
            "http://localhost:3000/api/contacts",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(contact)
            }
        );


        const data = await response.json();


        console.log(data);

    };



    return(

        <div>

            <h2>Contact Form</h2>


            <form onSubmit={handleSubmit}>


               <input
                name="firstname"
                placeholder="First Name"
                onChange={handleChange}
                />


                <input
                name="lastname"
                placeholder="Last Name"
                onChange={handleChange}
/>


                <br/>

                <input
                name="contactNumber"
                placeholder="Contact Number"
                onChange={handleChange}
                />


                <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
                />


                <br/>


                <textarea
                name="github"
                placeholder="GitHub Username"
                onChange={handleChange}
                />


                <br/>


                <button>
                    Submit
                </button>


            </form>


        </div>

    );

}


export default ContactForm;