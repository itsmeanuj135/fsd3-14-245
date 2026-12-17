// import BookList from "./components/BookList";
import MyButton from "./components/MyButton";
import { useState } from "react";
import Clicker from "./components/Clicker";
import Products from "./components/Products";
import Products19 from "./components/Products19";
import Login19 from "./components/Login19";
export default function App() {
const [counter, setCounter] = useState(10);
 
  return (
    <>
        <h1>HELLO REACT</h1>
        {/* <BookList />
        {/* <h2>Counter: {counter}</h2> */}
        {/* <button onClick={handleClick}>Click me</button> */}
        {/* <MyButton />
        <MyButton />
        <Clicker />  */}
        {/* <Products /> */}
        {/* <Products19 /> */}
        <Login19 />
    </>
  );
}