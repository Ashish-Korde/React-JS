# 1. useRef:

const elem = useRef(null) 

In React, `useRef(null)` is a hook that creates a mutable reference object initialized with a null value.
It's commonly used to directly access DOM elements or to persist values between renders without causing re-renders.

import { useRef } from "react";
// import { formatPostcssSourceMap } from "vite";



function App() {

  const name = useRef(null);
  const age = useRef(null);
  const email = useRef(null);

  const handleSubmit = (details) => {
         details.preventDefault();
         console.log(details.target);
}

return (

  <form action="" onSubmit={handleSubmit} >
    
    <input name={name} type="text" placeholder="name" />
    <input age={age} type="text" placeholder="age" />
    <input email={email} type="email" placeholder="email" />
    <input type ="submit" />
 
     </form>

)

}


export default App;
