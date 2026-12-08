import {useState} from "react";
const MyButton = () => {
    const [counter, setCounter] = useState(0);
    const handleClick = () => {
        setCounter(counter + 1);
    };

    return (
        <>
        <button style={{ height: '50px', width: '100px' , fontSize: '1rem' }} onClick={handleClick}>
            Clicked {counter}
            </button>
        </>
    );
};
export default MyButton;