import RegistrationForm from "../Components/RegistrationForm.jsx"
import signupImage from "../assets/signup.jpg"


const Register = () => {

    return (
        <div className="pt-10 bg-black flex flex-col items-center justify-start min-h-10/12">

            <div className="flex bp830:flex-col items-start justify-center w-full">
                <div className="w-1/2 bp830:w-full flex items-start justify-center px-6">
                <RegistrationForm />
            </div>
            <div className="w-1/2 bp830:w-full flex items-center justify-center overflow-hidden">
                            <img src={signupImage} alt="Signup Image"
                            className="object-contain object-bottom w-full h-full max-h-[90vh] bp830:h-auto"></img>
            </div>
            </div>
            
        </div>
    );
}


export default Register;

