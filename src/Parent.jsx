// import { useState } from "react";
// import { Button } from "./Button";
// import { Counter } from "./Counter";

// export function Parent()
// {
//     let [count, setCount]= useState(0)
//     function changeCounter()
//     {
//         setCount(count+1)
//     }
//     return(
//         <>
//             <Counter countVariable={count}/>
//             <Button changeCounterFunction={changeCounter}/> 
//         </>
//     )
// }



import { useState } from "react";
import { Button } from "./Button";
import { Counter } from "./Counter";

export function Parent() 
{
    let [count, setCount] = useState(1);

    function increment() 
    {
        if (count < 10) 
            {
            setCount(count + 1);
            }
    }

    function decrement() 
    {
        if (count > 1) 
            {  
            setCount(count - 1);
            }
    }

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
            
            <Button text="+1" changeCounterFunction={increment} />

            <Counter countVariable={count} />

            <Button text="-1" changeCounterFunction={decrement} />

        </div>
    );
}
