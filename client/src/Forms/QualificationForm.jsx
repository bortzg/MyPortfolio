import React, {useState} from "react";


function QualificationForm(){


    const [qualification,setQualification] = useState({
        
        title:"",
        school:"",
        start:"",
        completion:"",
        description:""

    });



    const handleChange=(e)=>{

        setQualification({

            ...qualification,
            [e.target.name]:e.target.value

        });

    };



    const handleSubmit=async(e)=>{

        e.preventDefault();


        const token = localStorage.getItem("token");


        const response = await fetch(

            "http://localhost:3000/api/qualifications",

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json",

                    "Authorization":`Bearer ${token}`

                },


                body:JSON.stringify(qualification)

            }

        );


        const data = await response.json();

        console.log(data);


    };



    return(

        <div>

            <h2>Qualification Form</h2>


            <form onSubmit={handleSubmit}>


                <input
                name="title"
                placeholder="Title"
                onChange={handleChange}
                />


                <br/>


                <input
                name="school"
                placeholder="School"
                onChange={handleChange}
                />


                <br/>


                <input
                name="start"
                placeholder="Start Date"
                onChange={handleChange}
                />


                <br/>


                <input
                name="completion"
                placeholder="Completion Date"
                onChange={handleChange}
                />


                <br/>

                 <input
                name="description"
                placeholder="Description"
                onChange={handleChange}
                />

                <br/>

                <button>
                    Add Qualification
                </button>


            </form>


        </div>

    );

}


export default QualificationForm;