import Book from "./components/Book";
import Pen from "./components/Pen";
import { books } from "./data/books";
import { pens } from "./data/pens";
import Fruits from "./components/Fruits";
import Event from "./components/Event";

const MyButton = () => {
  let count = 0;
  const handleSubmit = () => {
    console.log("Button Clicked:", count);
    count++;
  };
  return (
    <button
    className="bg-black text-white text-xl rounded-md m-4 px-4 py-2" onClick={handleSubmit}>
    Submit
    Clicked {count} times
    </button>
  );
};

export default function App() {
  return (
    <>
  <MyButton/>
  </>

  );
}
