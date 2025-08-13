import React, { useState } from "react";
import List from "../Lists/List";
import Button from "../Buttons/Button";

const Searchbox = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState(false);

  const Handleclick = (e) => {
    setText(e.target.value);
    setResult(!result);
  };

  //   const Handlesubmit = (e) => {
  //     e.preventDefault();
  //   };
  return (
    <div>
      <div className="flex justify-center items-center mt-5">
        <div className="border-2 flex h-[45px] items-center rounded-full gap-3 border-gray-100 hover:shadow-lg ">
          <div className="h-5 w-5 m-2">
            <svg
              focusable="false"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
            </svg>
          </div>
          <div className="sm:w-[150px] lg:w-[500px]">
            {/* <form onSubmit={handlesubmit}> */}
            <input
              value={text}
              type="text"
              className="outline-0 "
              onChange={Handleclick}
            />
            {/* </form> */}
          </div>
          <div className="h-5 w-5 ">
            <svg
              class="goxjub"
              focusable="false"
              viewBox="0 -960 960 960"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="var(--bbQxAb)"
                d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Z"
              ></path>
            </svg>
          </div>
          <div className="h-5 w-5 mr-2">
            <svg
              className="dark:text-amber-50"
              class="Gdd5U"
              focusable="false"
              viewBox="0 -960 960 960"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="var(--bbQxAb)"
                d="M480-320q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm240 160q-33 0-56.5-23.5T640-240q0-33 23.5-56.5T720-320q33 0 56.5 23.5T800-240q0 33-23.5 56.5T720-160Zm-440 40q-66 0-113-47t-47-113v-80h80v80q0 33 23.5 56.5T280-200h200v80H280Zm480-320v-160q0-33-23.5-56.5T680-680H280q-33 0-56.5 23.5T200-600v120h-80v-120q0-66 47-113t113-47h80l40-80h160l40 80h80q66 0 113 47t47 113v160h-80Z"
              ></path>
            </svg>
          </div>
        </div>
      </div>
      {result ? <List></List> : <Button></Button>}
    </div>
  );
};

export default Searchbox;
