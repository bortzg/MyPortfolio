import React, { useState } from "react";

function ProjectForm(){

    const [project, setProject] = useState({
        title:"",
        description:"",
        Application:""
        
    });


    const handleChange = (e)=>{
        setProject({
            ...project,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e)=>{

        e.preventDefault();


        const token = localStorage.getItem("token");


        const response = await fetch(
            "http://localhost:3000/api/projects",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${token}`
                },

                body:JSON.stringify(project)
            }
        );


        const data = await response.json();

        console.log(data);

    };


    return(

        <div>

            <h2>Add Project</h2>


            <form onSubmit={handleSubmit}>


                <input
                    name="title"
                    placeholder="Project Title"
                    onChange={handleChange}
                />


                <br/>


                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                />


                <br/>


                <input
                    name="Application"
                    placeholder="Application"
                    onChange={handleChange}
                />


                <br/>




                <button>
                    Add Project
                </button>


            </form>

        </div>

    );

}


export default ProjectForm;