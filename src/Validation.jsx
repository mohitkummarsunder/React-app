import  {useState} from "react";

function Validation() {

    const [data, setData] =useState({    //initial value is an empty object

        name:"",
        email:"",
        password:""
    });

    const [error, setError] = useState(""); //use the useState method to receive the console.error;
     const handleChange = (e) => {

        setData({

            ...data,       //copies the existing values without it, old values would disappear
            [e.target.name]: e.target.value   //Represents the user input field.
        });
     };

     const handleSubmit = (e) => {

        e.preventDefault();         //stops page refresh.  Normally forms reload the page after submit.

        if(!data.name || !data.email || !data.password) {
            return setError("All fields are required");
        }
        if (!data.email.includes("@")) {
            return setError("Invalid email");
        }

        if(data.password.length < 6){
            return setError("Password too short");
        }

        setError("");
        console.log(data);
        alert("Form submitted successfully");
     };

     return(
        <div>
            <h2>Form Validation</h2>

            <form onSubmit={handleSubmit}>
                
                 <h3>Name:</h3><input 
                 type="text"
                 name="name"
                 placeholder="Enter Name"
                 value = {data.name} 
                 onChange={handleChange}
                 
                />
                

                <br/> <br/>

                <h3>Email:</h3><input 
                 type="email"
                 name="email"
                 placeholder="Enter email"
                 value = {data.email} 
                 onChange={handleChange}
                />
                <br /><br />


                <h3>Password:</h3><input 
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value = {data.password} 
                    onChange={handleChange}
                />
                    <br /><br />
                
                <button type ="submit">Submit</button>

            </form>

            {error && <p style = {{color: "red"}}>{error}</p>}
        </div>

     );
}

export default Validation;