import React, { useRef } from "react";

const VerifyOTP = () => {
  const navigationInputs = useRef([]);
  const length = 5;
  

  return (
    <div className="grid place-items-center h-screen ">
      <div className="w-[500px] h-[500px] bg-slate-800 grid place-items-center ">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold mb-10">Verify </h1>
          <p>Please Check your Email</p>
          <p>Email : mr.aminul118@gmail.com</p>
          <div>
            <form className="grid grid-cols-5 gap-[10px] w-96 px-12 mt-24">
              {Array.from({ length }).map((_, index) => (
                <input
                  key={index}
                  ref={(el) => (navigationInputs.current[index] = el)}
                  className="p-3 text-center dark:bg-transparent dark:border-slate-700 dark:text-[#abc2d3] dark:placeholder:text-slate-500 border border-[#bcbcbc] rounded-md outline-none focus:border-[#3B9DF8]"
                  placeholder="0"
                  onWheel={(e) => e.target.blur()}
                />
              ))}
            </form>
          </div>
          <button type="submit" className="btn btn-info mt-10">
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
