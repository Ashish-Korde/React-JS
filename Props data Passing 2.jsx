import React from 'react'


//Passing the data from app.jsx to here via props below
function Card({image,name, friend,profession,handleClick,cardindex}) {
  

  return (
    
       <div className='w-52 bg-green-400 rounded-md overflow-hidden px-2 py-2 m-1'>
        <div className='w-full h-32  rounded px-1 py-1'>
          <img className='w-full h-full rounded object-cover' src={image} alt="" />
        </div>
        <div className='w-full p-3'>
          <h3 className='text-xl'>{name}</h3>
          <h5 className='text-xs'>{profession}</h5>
          //here passing the cardindex to know which array index  user has selected 
          <button onClick={()=>handleClick(cardindex)} className='px-2 py-1 mt-4 text-xs rounded text-white bg-blue-600 font-semibold'>{friend === true ? "Friends" : "Add Friend" }</button>
        </div>
       </div>
        
  )
}

export default Card



+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

import React, { useState } from "react";

import Card from "./Components/Card";



//Implementing main code (data) and the passing function in App.jsx

function App() {

  const data = [
    {name: "Amir", profession: " Dhor-Doctor, Multi Specialist", image:"https://i.pinimg.com/736x/10/69/78/106978ee91833c26c509563a0bc89b87.jpg", friend: false},
    {name: "Pawan", profession: "Mistri,Chapai Master", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQibL4a7epvQ1_B-vmZjYYBDluBlAH6UVTQGQ&s", friend: false},
    {name: "Raja", profession: "Agent, Valorant", image:"https://i.pinimg.com/736x/d7/76/46/d776468f623b5d3b28981b825259e392.jpg", friend: false},
    {name: "Walia", profession: "Sonar, Tech lead", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgkNtv7I1mhQ7L2U6EMcohbZ4VhjBbi03OvQ&s", friend: false}
    
  ]


  const [realdata, setReal] = useState(data);
  
//Here implementing/using  the handlebutton fucntion to pass to Card component via Props

   const handleButton = (cardindex)=>{
    setReal((previous)=>{
      return previous.map((item, index)=>{
        if(index === cardindex){
        return {...item, friend:!item.friend}
        }
        return item;
      })
    }) 
   } 
  return (
    <>
       <div className="w-full h-screen bg-gray-300 flex gap-4 items-center justify-center">
       //Using map function on data array to reuse the Card component
       {realdata.map((item, index) => (
        //using props for passing data from here to Card components
        <Card key={index} image={item.image} handleClick={handleButton} friend={item.friend} cardindex={index} name={item.name} profession={item.profession}/>
       ))}
       </div>
       
    </>
  )
}

export default App


