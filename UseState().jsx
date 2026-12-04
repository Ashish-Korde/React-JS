```jsx
import React, { useState } from 'react';

function use() {

//    here we using array destructuring
    const [Tom, jerry] = useState(false); 
  //
  return (
    <div>
        <div className=''>
        //Below will show value of Tom which is "false"
            <h1>{Tom.toString()}</h1>
        </div>
        <button  onClick={()=>jerry(!Tom)} className='px-2 py-1 rounded bg-blue-300 mt-3'>
            change state
        </button>
    </div>
  )
}

export default use
```

```jsx
  const [val, setval] = useState(10);
 
 
  
        <button  onClick={()=>setval((prev_val)=> prev_val+1)} className='px-2 py-1 rounded bg-blue-300 mt-3'>
            change state
        </button>
```

```jsx
function use() {

//    here we using array destructuring
   const [val, setVal] = useState({name: "Ashish", isBanned: false});

  return (
    <div>
        <div className=''>
            <h1>Candidate : {val.name}</h1>
            <h1>isBanned : {val.isBanned}</h1>
        </div>
        <button  onClick={()=>setVal({...val, isBanned: !val.isBanned})} className='px-2 py-1 rounded bg-blue-300 mt-3'>
            change state
        </button>
    </div>
  )
}

export default use
```

In above useState example you have to use spread operator to spread array/object/ pass array in setVal function and again use override value of the original object i.e  ‘isBanned: !val.isBanned’ which can be change now.s
