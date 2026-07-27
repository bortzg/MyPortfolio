import React, { useState } from "react";

function SignUp(){

    const [user, setUser] = useState({
        name:"",
        email:"",
        password:""
    });


    const handleChange = (e)=>{
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e)=>{
    e.preventDefault();

    console.log("Register button clicked");
    console.log(user);


    try {

        const response = await fetch(
            "http://localhost:3000/api/users",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(user)
            }
        );


        console.log("Response status:", response.status);


        const data = await response.json();

        console.log("Server response:", data);


    } catch(error){

        console.log("Fetch error:", error);

    }

};


    return(
        <div>
            <h2>Sign Up</h2>

            <form onSubmit={handleSubmit}>

                <input
                name="name"
                placeholder="Name"
                onChange={handleChange}
                />


                <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
                />


                <input
                name="password"
                type="password"
                placeholder="Password"
                onChange={handleChange}
                />


                <button>
                    Register
                </button>

            </form>
        </div>
    );
}

export default SignUp;