import React, {useState, useEffect} from "react";

function Increments() {
    const [count,setCount] = useState(0);
    const [name, setCounter] = useState(0);

    useEffect(()=> {
        console.log('side effect code')
    }, [count]); //runs only when count changes

    return(
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <h2>Counters: {name}</h2>
            <button onClick={() => setCounter(name + 1)}>Counters</button>
        </div>
    );
}


export default Increments;