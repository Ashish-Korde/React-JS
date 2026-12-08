```jsx
import React, { useState } from "react";
import { FaRegArrowAltCircleRight } from "react-icons/fa";

// import Card from "./Components/Card";

function App(){

//    here we using array destructuring
   const [val, setVal] = useState(false);

  return (
    <div className=" w-full h-screen bg-green-100 flex justify-center items-center">
        
      <div id="card" className=" relative flex w-60 h-32 rounded  overflow-hidden">
           <img  className={`w-full h-full transition-transform duration-700 ease-in-out shrink-0 ${val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"} rounded-md obejct-cover`} src="https://thumbs.dreamstime.com/b/full-color-workspaces-dpi-resolution-can-be-used-digital-printing-screenprinting-enjoy-aesthetic-graphic-design-223726729.jpg" alt="" />
           {/* <img  className={`w-full h-full shrink-0 ${val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"} rounded-md obejct-cover`} src="https://www.creativefabrica.com/wp-content/uploads/2021/11/19/Aesthetic-Graphic-Design-Graphics-20425071-580x386.jpg" alt="" /> */}
           <img  className={`w-full h-full transition-transform duration-700 ease-in-out shrink-0 ${val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"} rounded-md obejct-cover`} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQigQrS-RLVClDdCM5SG1xVJBYyDmdRZvPRYUscGTOPpoh_22pNPVQ2O71RryswoxoDnss&usqp=CAU" alt="" />
           <span onClick={()=>setVal(()=>!val)}   className="w-6 h-6 bg-blue-200 flex items-center justify-center bg-[#dadada6b] inset-x-1.5  inset-y-1.5 rounded-full absolute">
             <FaRegArrowAltCircleRight size={"1.25em"}/> 
             </span>
          
      </div>
        
    </div>
  )
}

  
   
       
  

export default App;
  

```
