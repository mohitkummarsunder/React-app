import {useState, useEffect} from "react";

function Increment() {
    const [count,setCount] = useState(0);

    useEffect(() => {
        console.log('side effect code')
},[]);

return(
    <>
    <h2>Count: {count}</h2>
    <button onClick= {() => setCount(count + 1)}>Increment</button>
    </>

);};

export default Increment