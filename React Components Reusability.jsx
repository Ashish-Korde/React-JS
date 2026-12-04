Components Reusability
#####++++++++++++++++++++++++++++++

import React from 'react';
 import Card from './Components/Card';

 function App(){
 
  return(
    <div>
          <Card />   /here we are rendering the card component/
    </div>
    
  );
 }

 export default App;
 
```


Components Reusability  using basic array and map function by passing the entire ‘div’ in return of map function.

```jsx


function Card() {

   const data = [
    {image:'https://i.pinimg.com/736x/9b/b4/52/9bb45231c6bb4ce8b579bbc72df4b6e6.jpg', name:"Sladorn basics", description:"This is a semi-Adult show called as 'We bare bears'.It was first board-casted on CN-Cartoon Network"},
    {image:"https://static.vecteezy.com/system/resources/previews/007/711/545/non_2x/aesthetic-graphic-design-for-t-shirt-street-wear-and-urban-style-vector.jpg", name:"Mind Blowing", description: "This is a semi-Adult show called as 'We bare bears'.It was first board-casted on CN-Cartoon Network" },
    {image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_XVQJ1NP-IEfdLsUhjp2N8R8ZxApXzNpCnA&s", name:"Domain Expansion", description:"This is a curse technique that creates a domain within a range of 7km from the center of the source"}

   ];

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
            </div> 
        </div>))}

    </div>
  )
}

export default Card
```

Components Reusability  using basic array and map function by passing the entire ‘div’ in return of map function.
