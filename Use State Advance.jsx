```jsx
function use() {

//    here we using array destructuring
   const [val, setVal] = useState({name: "Ashish", isBanned: false});

  return (
    <div>
        <div className=''>
            <h1>Candidate : {val.name}</h1>
            <h1>isBanned : {val.isBanned.toString()}</h1>
        </div>
        <button onClick={()=>setVal({...val, isBanned:!val.isBanned  })} className={`px-2 py-1 rounded ${val.isBanned ? "bg-blue-300" : "bg-red-300"} mt-3`}>
            change state
        </button>
    </div>
  )
}

export default use
```

```jsx
function App(){

//    here we using array destructuring
   const [val, setVal] = useState([1,2,3,4,5,6,7,8,9,10]);

  return (
    <div className="p-5">
        {val.map(item=><h1>{item}</h1>)}

//here passing fucntion inside 'setVal' and then returning the val.filter array 
//which gives the redueced array by onClick fucntion 

        <button onClick={()=>setVal(()=>{
          return val.filter((item, index)=> index!=val.length-1)
        })} className="px-2 py-1 test-xs rounded-md bg-blue-400"> Click Me</button>
    </div>
  )
}
  

export default App;

================================================================================

function App(){

//    here we using array destructuring
   const [val, setVal] = useState([1,2,3,4,5,6,7,8,9,10]);

  return (
    <div className="p-5">
        {val.map(item=><h1>{item}</h1>)}

        <button onClick={()=>setVal(()=>{
          return val.filter(item=> item%2 != 0)
        })} className="px-2 py-1 test-xs rounded-md bg-blue-400"> Click Me</button>
    </div>
  )
}
  

```

```jsx
function App(){

//    here we using array destructuring
   const [val, setVal] = useState([
    {name: "Sova", age:34},
     {name: "viper", age: 43}, 
     {name: "Jett", age: 30}
   ]);

  return (
    <div className="p-5 flex space-x-9">
        {val.map((item)=>(
         <div>
           <h1>{item.name}</h1>
           <h1>{item.age}</h1>
         </div>
          ))}

        <button onClick={()=>setVal(()=>val.map(item=> item.name === "viper" ? ({name:"viper", age: 45}) : item))} className="px-2 py-1 test-xs rounded-md bg-blue-400"> Click Me</button>
    </div>
  )
}

```

How to add a element in an array using useState:

```jsx
import React from "react";

import { useState } from "react";

function Card (){

 const [val, setVal] =  useState([1,2,3,4,5,6,7,8]);

  return (
      <div className="px-4">
        {val.map(item => <h1>{item}</h1>)}
        <button onClick={()=>setVal ([...val, val.length + 1])} className="px-2 py-2 rounded-md tex-xs bg-blue-500 mt-5">click me</button>
      </div>
  )
}

export default Card;

```

another use sate altering example

```jsx
import React, { useState } from 'react';

function Card(){

const [val, setVal]= useState ([

  {name :"askhay", age: 23, gender: "male"},
  {name:"priti", age:24, gender:"female"},
  {name:"jiten", age:30, gender:"male"}
])

  return(
    <div className="px-3 py-4 bg-green-100">
    {val.map((item) => 
      <div>
        <h1>{item.name}</h1>
        <h1>{item.age}</h1>
      </div>
    )}
  

     <button onClick={()=>(setVal(()=> val.map(item=> item.name === "jiten" ? ({name:"jitendra" , age:56}) :item )))}  className='px-2 py-2 rounded-md bg-blue-300 text-xs'>CLick Me</button>
  </div>
     
  )
  
}

export default Card;

```
