import ContactForm from "../Components/ContactForm.jsx";


const Contact = () => {

    return (
        <div className="h-screen bp830:h-auto bp830:pt-20 flex bg-black text-white bp830:flex-col bp830:space-y-10 justify-center items-center">
            <div className=" bp830:w-full h-full w-1/2 flex flex-col items-center justify-center space-y-6">
                
                <div className="flex flex-col items-center space-y-4">
                    <h1 className="font-rambla text-5xl">Telephone</h1>
                    <hr className="border-[#4A6FA5] border-2 w-full" />
                    <p className="font-nunito">01198 892893</p>
                </div>
                <div className="flex flex-col items-center space-y-4">
                    <h1 className="font-rambla text-5xl">Email</h1>
                    <hr className="border-[#4A6FA5] border-2 w-full" />
                    <p className="font-nunito">yourgym@yourgymgroup.net</p>
                </div>
                <div className="flex flex-col items-center space-y-4">
                    <h1 className="font-rambla text-5xl">Address</h1>
                    <hr className="border-[#4A6FA5] border-2 w-full" />
                    <div className="flex flex-col items-center">
                        <p className="font-nunito">30 South Park,</p>
                        <p className="font-nunito">Miles Away,</p>
                        <p className="font-nunito">Countyshire,</p>
                        <p className="font-nunito">ZX11 1XZ</p>
                    </div>
                </div>
                
            </div>
            <div className="h-full w-1/2 flex justify-center items-center">
                <ContactForm />
            </div>
        </div>
    );
}

export default Contact
