import LoginForm from "../Components/LoginForm.jsx"
import loginImage from "../assets/loginImage.jpg"


const Login = () => {

    return (
        <div className="min-h-screen bg-black flex flex-col pt-10">

            <div className="flex w-full bp830:flex-col bp830:items-center">
                <div className="pt-20 w-1/2 bp830:w-full flex items-start justify-center px-6">
                <LoginForm />
            </div>
            <div className="w-1/2 bp830:auto  bp830:h-1/2  flex items-center justify-center bp830:justify-start overflow-hidden">
                            <img src={loginImage} alt="Login Image"
                            className="object-contain w-full h-full max-h-[90vh] bp830:h-auto"></img>
            </div>
            </div>
            
        </div>
    );
}


export default Login;

