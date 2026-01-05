import { useState } from "react";
import "./counter.css";
function Counter () {
    var [count,setCount]= useState(0);
    function increment ()
    {
        setCount(count+1)
    }
    function decrement ()
    {
        setCount(count-1)
    }

    function reset() {
        setCount(0)
    }


return(
    <div className="counter-container">
        <h1>Count : {count}</h1>
        
        <div className="btn-group">
            <button className="btn" onClick={increment}>+</button>
        <button className="btn" onClick={decrement}>-</button>
        <button className="btn reset" onClick={reset}>Reset</button>
            </div>
    </div>
)
}

export default Counter