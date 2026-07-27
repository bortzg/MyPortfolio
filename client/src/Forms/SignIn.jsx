import React, { useState } from "react";

function SignIn(){

    const [user, setUser] = useState({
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


        try{

            const response = await fetch(
                "http://localhost:3000/auth/signin",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body: JSON.stringify(user)
                }
            );


            const data = await response.json();


            console.log(data);

            localStorage.setItem(
            "user",
            JSON.stringify(data.user)
            );

            localStorage.setItem("token", data.token);
        


        }
        catch(error){

            console.log(error);

        }

    };


    return(

        <div>

            <h2>Sign In</h2>


            <form onSubmit={handleSubmit}>


                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={user.email}
                    onChange={handleChange}
                    autoComplete="email"
                />


                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={user.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                />


                <button type="submit">
                    Sign In
                </button>


            </form>


        </div>

    );

}


export default SignIn;