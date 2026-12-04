```jsx

 return (
    <div id='Outer' className='w-full h-screen flex items-center justify-center gap-10 bg-zinc-200'>
      {data.map((elem, index)=>(
        <div id='Inner-1' className='w-52 bg-zinc-100 rounded-md overflow-hidden'>
            <div id='inner-2' className='w-full h-32 bg-zinc-300'>
                <img className='w-full h-full object-cover' src={elem.image} alt="" />
            </div>
            <div id='lower-1' className='w-full px-3 py-4'>
                <h2 className='font semibold'>{elem.name}</h2>
                <p className='text-xs font'>{elem.description}</p>
                <button className={`px-4 py-1 ${elem.open ? 'bg-green-400' : 'bg-orange-300'} text-xs rounded-full mt-4`}> 
                  {elem.open ? "Open" : "Explore"}
                   </button>
            </div> 
        </div>
      ))}

    </div>
  );
}

export default Card
```

Conditional rendering is nothing but to add conditions to the components, like here in <u>**button**</u> tag

```jsx
function Card() {

  const data1 = [
    { name: 'Fien - Travis Scott ✞' , description:"The name of the person is travis scott the manrand in the hood"},

   { name: "God's Plan ☮", description:"The name of the person is Drake the rapper from the hood man"}
  ];

  const Download = ()=>{alert("Nigga u thought")};

  return (
    <div  id='Out' className='w-full h-screen bg-zinc-200 flex flex-col gap-10 items-center justify-center'>
      {data1.map((item, index) =>(
        <div className='song  w-70 px-3 py-2 bg-green-400 rounded-md'>
        <h3 className='font-semibold text-xl'>{item.name}</h3>
        <p className='text-xs mt-2'>{item.description}</p>
        <button  onClick={Download} className='px-2 py-1 mt-3 bg-zinc-950 text-white text-xs font-semibold rounded'>Download Now</button>

      </div>))};
    </div>
  )
}

export default Card
```
