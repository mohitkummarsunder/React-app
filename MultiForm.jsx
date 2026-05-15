import { useState } from "react";  //import useState method

export default function MultiForm(){    //creating function called MulitForm

    const [data, setData] = useState({});  //use the useState method and declare the cs & us

    const handleChange = e =>
        setData({...data, [e.target.name]: e.target.value});  //store all the 3 data in 1 common name called data


    const handleSubmit = e => {      //once the data is submitted we want to print that in the console page
        e.preventDefault();         //to prevent the page reload or refresh automatically
        console.log(data);};        //to receive all the data at a time


    return(
        <form onSubmit={handleSubmit}>
          <input name="name" onChange= {handleChange} />
          <input name="email" onChange= {handleChange} />
          <input name= "passeword"  onChange={handleChange} />
          <button>Submit</button>
        </form>
    )
}