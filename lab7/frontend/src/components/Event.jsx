import React from 'react'
const handleClick = () => {
    alert("Button Clicked");
}
const MyButton = () => {
    return ( 
    <button className="bg-black text-red-500" onClick={handleClick}>
        Click Me</button>
)
};

const Event = () => {
  return (
    <div><MyButton /></div>
  )
}

export default Event