import accountImage from "../assets/accountImage.jpg";
import { useState } from "react";

const Account = () => {

    const [selected, setSelected] = useState(null);

    const plans = [
        { name: "BRONZE", desc: "GYM ONLY" },
        { name: "SILVER", desc: "GYM + POOL" },
        { name: "GOLD", desc: "GYM + POOL + PT" },
    ];


  return (
    <div className="pt-20 bg-black min-h-screen flex flex-col items-center w-full px-4">
      <h1 className="font-rambla text-3xl md:text-5xl font-bold text-brand mb-10">
        ACCOUNT DETAILS
      </h1>

      <div className="flex flex-col md:flex-row items-center bg-[#1E1E1E] rounded-3xl p-6 md:p-10 w-3/4 max-w-3xl text-white font-nunito space-y-6 md:space-y-0 md:space-x-10">

        <div className="flex flex-col w-full space-y-4">
          {[
            { label: "Name", value: "Michael Lewis" },
            { label: "Date of Birth", value: "23/03/2000" },
            { label: "Plan Type", value: "Silver" },
            { label: "Contact Number", value: "+12345678910" },
            { label: "Next Payment", value: "02/02/2027" },
          ].map(({ label, value }) => (
            <div key={label} className="grid grid-cols-2 gap-4 items-center">
              <span className="font-semibold text-sm md:text-base">{label}:</span>
              <span className="text-sm md:text-base">{value}</span>
              <div className="col-span-2 border-t border-gray-700 mt-2" />
            </div>
          ))}
        </div>
        
      </div>
        <h1 className="py-10 text-white font-rambla text-3xl">CHANGE YOUR PLAN</h1>
        <div className="w-full max-w-4xl border border-gray-600 rounded-xl p-6 mb-20 flex justify-around items-center bg-[#1e1e1e] shadow-md">
            {plans.map((plan, index) => {
                const isSelected = selected === index;

                return (
                    <div
                    key={index}
                    onClick={() => setSelected(index)}
                    className={`bg-brand w-1/4 h-48 flex flex-col text-center justify-center items-center rounded-lg transition-transform duration-300 cursor-pointer shadow-lg ${
                        isSelected ? "ring-2 ring-white scale-[1.05]" : "hover:scale-[1.03]"
                    }`}
                    >
                    <h4
                    className="text-white font-bold text-lg whitespace-pre-line">
                        <div>{plan.name}</div>
                        <div>{plan.desc}</div>
                    </h4>
                    {isSelected && (
                        <svg
                  className="mt-4"
                  width="24px"
                  height="24px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 13L9 17L19 7"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                    )}
                    </div>

                );
            })}
        </div>
    


      
    </div>
  );
};

export default Account;
