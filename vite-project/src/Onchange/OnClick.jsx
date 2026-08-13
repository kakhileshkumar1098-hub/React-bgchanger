import React from "react";
import { toast } from "react-toastify";

const OnClick = () => {
  const showMessage = () => {
    toast.success("Button clicked!");
    
  };

  return (
    <div className="text-center mt-80">
      <button
        className="shadow-lg h-8 w-40 rounded-2xl bg-blue-500 text-white hover:bg-green-500"
        onClick={showMessage}
      >
        Click Me
      </button>
    </div>
  );
};

export default OnClick;