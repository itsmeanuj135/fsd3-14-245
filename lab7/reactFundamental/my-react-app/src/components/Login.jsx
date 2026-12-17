import { useState } from "react";
const Login = () => {
    const [username, setUsername] = useState("");   
    const [password, setPassword] = useState("");  

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ username, password });
    };
    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                 name ="username"
                  placeholder=" Enter Username"
                   onChange={(e) => setUsername(e.target.value)}
                    />
                <input type="password"
                 name="password"
                  placeholder=" Enter Password"
                   onChange={(e) => setPassword(e.target.value)}
                    />
                <button type="Submit" >Login</button>
            </form>
        </div>
    );
};
export default Login;