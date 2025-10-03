import { useState } from "react"


const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreedToTerms: false,
    });

    const handleChange = (e) => {
        const {name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        console.log("registration data:", formData);
        //plug backend in here
    };


    return (
        <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto p-6 bg-black text-white rounded-lg shadow-lg space-y-6 flex flex-col items-center"
        >
            <h2 className="text-4xl font-rambla font-semibold">Create Account</h2>
            <hr className="border-[#4A6FA5] border-2 w-full" />

            <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-sm font-semibold">Name</label>
                <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
                required />
                
            </div>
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
            <div className="flex flex-col space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-semibold">Confirm Password</label>
                <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
                required />
                
            </div>
            <div className="flex items-center space-x-3">
                <input
                type="checkbox"
                name="agreedToTerms"
                id="agreedToTerms"
                checked={formData.agreedToTerms}
                onChange={handleChange}
                className="accent-brand"
                required />
                <label htmlFor="agreedToTerms" className="text-sm">
                    I agree to the <span className="underline cursor-pointer text-[#a1c9f1]">terms and conditions</span>
                </label>

            </div>
            <button
            type="submit"
            className="bg-brand text-white font-bold py-2 px-6 rounded hover:bg-orange-800 transition ">
                Register
            </button>
        </form>
    );
}




export default RegistrationForm;
