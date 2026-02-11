import React from "react";
import Header from "./header/header";
import Category from "./components/Category";
import Cards from "./components/Cards";

const App = () => {
  return (
    <>
      <div className="px-50 py-2 border-b-[1.5px] border-gray-200 sm:px-0 md:px-10">
        <Header />
      </div>
      <Category />
      <Cards />
    </>
  );
};

export default App;
