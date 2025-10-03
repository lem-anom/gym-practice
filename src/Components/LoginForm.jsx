import { useState } from "react"
import { useNavigate } from "react-router-dom"

const LoginForm = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        const {name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.email && formData.password) {
            console.log("login data:", formData);
            //plug backend in here
            navigate("/account");
        } else {
            alert("please fill in both fields!");

        };
        
        
    };


    return (
        <form
        onSubmit={handleSubmit}
        className="font-nunito max-w-xl mx-auto p-6 bg-black text-white rounded-lg shadow-lg space-y-6 flex flex-col items-center"
        >
            <h2 className="text-5xl font-rambla font-semibold text-white ">LOG IN</h2>
            <hr className="border-[#4A6FA5] border-2 w-full" />
            <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-sm font-semibold">Email</label>
                <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
                required />
                
            </div>
            <div className="flex flex-col space-y-2">
                <label htmlFor="password" className="text-sm font-semibold">Password</label>
                <input
                type="password"
                name="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
                required />
                
            </div>
            
            <div className="flex items-center space-x-3">
                <input
                type="checkbox"
                name="remember"
                id="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="accent-brand" />
                <label htmlFor="remember" className="text-sm">
                    Remember Me
                </label>

            </div>
            <div className="flex flex-col justify-center space-y-4 items-center">
                <button
            type="submit"
            className="bg-brand text-white font-bold py-2 px-6 rounded hover:bg-orange-800 transition ">
                Log In
            </button>
                <a href="/forgot-password" className="text-[#4A6FA5] hover:scale-110 hover:cursor">Forgot Your Password?</a>
            </div>
            
        </form>
    );
}




export default LoginForm;
