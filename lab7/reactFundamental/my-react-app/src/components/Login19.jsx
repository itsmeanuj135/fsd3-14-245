
const Login19 = () => {
    const handleLogin = (formData) => {
        const username = formData.get("username");
        const password = formData.get("password");

        console.log(username, password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">

            <form
                action={handleLogin}
                className="bg-white p-8 rounded-2xl shadow-2xl w-96 flex flex-col gap-5"
            >
                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Login Form
                </h1>

                <p className="text-center text-gray-500">
                    Welcome back! Please login.
                </p>

                <input
                    type="text"
                    name="username"
                    placeholder="Enter Username"
                    className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 cursor-pointer"
                >
                    Login
                </button>

            </form>
        </div>
    );
};

export default Login19;
