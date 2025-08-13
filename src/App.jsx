import React from "react";

import Header from "./components/Header/Header";
import "./App.css";
import Google from "./components/Google/Google";

import Searchbox from "./components/search/Searchbox";

const App = () => {
  return (
    <div className=" dark:bg-neutral-900 dark:text-amber-50 p-4 dark:w-[100vw] h-[100vh] ">
      <Header></Header>
      <Google></Google>
      <Searchbox></Searchbox>
    </div>
  );
};

export default App;
