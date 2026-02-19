import React from "react";
import Header from "./header/Header";
import Category from "./components/Category";
import Cards from "./components/Cards";

const App = () => {
  return (
    <>
      <div className="px-50 py-2 border-b-[1.5px] border-gray-200 sm:px-0 md:px-10">
        <Header />
      </div>

      <div className="max-w-300 mx-auto px-4 py-4 m-7.5">
          <Category />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-6">
          <Cards />
      </div>
    </>
  );
};

export default App;
