import React, {useState, useEffect} from "react";

function Counters(){
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('side effect code')
    return () =>{
        console.log("Unmounting code");

    };
    },[count]);
    return(
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}
 function Clean() {
    const [showCounter, setShowCounter] = useState(true);

    return(
        <div>
            <button onClick={() => setShowCounter(!showCounter)}>Toggle Counter</button>
            {showCounter && <Counters/>}
        </div>
    );
}

export default Clean;