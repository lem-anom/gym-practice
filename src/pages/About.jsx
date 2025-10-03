import AboutPic from "../assets/About.jpg"

const About = () => {

    return(
        <div className="pt-20 bg-black text-white flex h-screen [@media(max-width:700px)]:h-auto [@media(max-width:700px)]:flex-col">
            <div className=" pt-12 w-1/2 bp830:w-full  p-10 flex-col spacing-y-5 items-center">
                <div className="flex space-x-3 justify-center">
                    <h1 className="font-rambla text-5xl">ABOUT</h1>
                    <h1 className="font-rambla text-5xl"><span className="text-brand">YOUR</span></h1>
                    <h1 className="font-rambla text-5xl">GYM</h1>
                </div>
             
                <p className="pt-12 text-2xs font-nunito text-center">
                    We’re not your polished, spa-style fitness club - we’re the place where real work gets done. 
                    Our gym was built for lifters, fighters, and everyday grinders who value strength, sweat, and results over gimmicks.
                    Here you’ll find heavy iron, chalk in the air, and a community that pushes you to go harder every set.
                    Whether you’re chasing plates, building muscle, or just proving something to yourself — this is where you get <span className="font-brand font-bold  text-brand">STRONG</span>. 
                </p>
            </div>
            <div className="w-1/2 bp830:w-full flex items-center justify-center overflow-hidden">
                <img src={AboutPic} alt="aboutPic"
                className="object-contain w-auto h-4/5 bp830:h-auto"/>
            </div>

        </div>
    );
}

export default About;
