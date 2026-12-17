const Login = () => {
    const handleLogin = (formData) => {
        const username =  formData.get("username");
        const password = formData.get("password");
        console.log(username, password);
  

   
    };
    return (
        <div>
            <form action={handleLogin}
            >
            <h1>Login form by React19</h1>
            
                <input type="text"
                 name ="username"
                  placeholder=" Enter Username"
                
                    />
                <input type="password"
                 name="password"
                  placeholder=" Enter Password"
                   
                    />
                <button type="Submit" >Login</button>
            </form>
        </div>
    );

};
export default Login;