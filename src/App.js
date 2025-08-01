import React, { useEffect, useState } from 'react';



function App() {
   const [quotes,getq] =useState([])
   useEffect(()=>{
    fetch('https://dummyjson.com/quotes')
    .then(result=>result.json())
    .then(data=>{getq(data.quotes.slice(0,10))})
   })

 
  return(
    <>
    
      {quotes.map(i=>(<h3 key={i.id}>{i.quote}</h3>))}
    
    
    </>
  )
  
}

export default App;
