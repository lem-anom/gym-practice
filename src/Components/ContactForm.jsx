import { useState } from "react";

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        //plugin backernd here 
    };

    return (
        <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto p-6 bg-black text-white rounded-lg shadow-lg space-y-6 flex flex-col items-center"
        >
        <h2 className="text-3xl font-rambla text0brand">Send a Message</h2>
        <hr className="border-[#4A6FA5] border-2 w-full" /> 
        
        <div className="flex flex-col space-y-2">
            <label htmlFor="name" className="text-sm font-semibold">
                Name
            </label>
            <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
            required>
            </input>
        </div>

        <div className="flex flex-col space-y-2">
            <label htmlFor="email" className="text-sm font-semibold">
                Email
            </label>
            <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            className="px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-brand"
            required>
            </input>
        </div>

        <div className="flex flex-col space-y-2">
            <label htmlFor="message" className="text-sm font-semibold">
                Message
            </label>
            <textarea
            name="message"
            id="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="px-4 py-2 bg-gray-900 border border-gray-700 rounded resize-none focus:outline-none focus:ring-2 focus:ring-brand ">

            </textarea>
        </div>

        <button
        type="submit"
        className="bg-[#4A6FA5] text-white font-bold py-2 px-6 rounded hover:bg-orange-800 transition"
        >
            SEND
        </button>
        
        </form>
    );
}


export default ContactForm