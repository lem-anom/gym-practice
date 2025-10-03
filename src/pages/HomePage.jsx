import hero from "../assets/homepage.jpg";
import { Link } from "react-router-dom";

const HomePage = () => {

    return (
        <div className="pt-12 bg-black text-white h-auto flex bp830:flex-col bp830:items-start font-bold">
            <div className="flex flex-col h-full justify-center pt-12 px-12 w-1/2 space-y-8 bp830:w-full bp830: items-center">
            
                <h1 className="font-rambla text-[clamp(2.25rem,8vw,9.9rem)] bp830:text-[clamp(3.75rem,5.5vw,5.5rem)] leading-none">
                SURPASS
                </h1>

                <h1 className="font-rambla text-[clamp(2.25rem,8vw,9.9rem)] bp830:text-[clamp(3.75rem,5.5vw,5.5rem)] text-brand leading-none">
                YOUR
                </h1>

                <h1 className="font-rambla text-[clamp(2.25rem,8vw,9.9rem)] bp830:text-[clamp(3.75rem,5.5vw,5.5rem)] leading-none">
                LIMITS
                </h1>

                <div className="flex space-x-4 bp830:flex-col bp830:space-y-4">
                    <Link to="/register" className="text-center bg-brand hover:bg-orange-500 text-white px-6 py-2 rounded bp830:w-full">JOIN US</Link>
                    <Link to="/login" className="text-center bg-[#4A6FA5] hover:bg-gray-500 text-white px-6 py-2 rounded bp830:w-full">LOG IN</Link>
                </div>
            </div>

            <div className="bp830:pt-15 w-1/2 bp830:w-full flex items-center justify-center overflow-hidden">
                <img src={hero} alt="muscular man"
                className="object-cover w-full bp830:h-auto"></img>
            </div>
            
        </div>
    );
}

export default HomePage;
