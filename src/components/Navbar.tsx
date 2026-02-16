import React from "react";

const Navbar = () => {
  return (
    <div className="bg-black flex  p-4 items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-9 w-9 items-center font-extrabold text-xl justify-center rounded bg-white text-black">
          B
        </span>
        <p className="font-extrabold text-white text-2xl tracking-widest ">
          BRUTAL
        </p>
      </div>
      <div className="flex gap-4 text-lg">
        <div className="flex gap-4 cursor-pointer">
          <p className="text-white font-extrabold">WORK</p>
          <p className="text-white font-extrabold">ABOUT</p>
          <p className="text-white font-extrabold">SERVICES</p>
          <p className="text-white font-extrabold">CONTACT</p>
        </div>
        <button className="font-bold text-xl">
          <span className="bg-yellow-300 p-2 text-base cursor-pointer rounded text-black">
            GET STARTED
          </span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
