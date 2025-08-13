import React from "react";

const Button = () => {
  return (
    <div>
      <div className="flex justify-center gap-6 mt-10">
        <button className="border p-3 border-gray-200 hover:outline-gray-200 bg-gray-100 hover:outline outline-gray-500 text-sm tracking-normal dark:bg-amber-50 dark:text-black">
          Google Search
        </button>
        <button className="border p-3 border-gray-200  hover:outline-gray-200  bg-gray-100  hover:outline outline-gray-500 text-sm dark:bg-amber-50 dark:text-black">
          I'm Feeling Lucky
        </button>
      </div>
    </div>
  );
};

export default Button;
