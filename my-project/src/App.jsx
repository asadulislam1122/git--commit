import React from "react";

const App = () => {
  function handleClick() {
    alert("Hello World");
  }
  return (
    <div>
      <h2 className="text-2xl text-center p-4 font-bold text-pink-800">
        Wellcome to my Collaborate Website
      </h2>
      <div className="flex justify-center">
        <input
          className=" rounded-2xl p-2  border-2 border-pink-800"
          type="text"
          placeholder="No Search Me  "
        />
        <button
          onClick={handleClick}
          className="bg-pink-800 text-white cursor-pointer p-2 rounded-lg ml-6"
        >
          Click Me{" "}
        </button>
      </div>
      <section className="w-11/12 mx-auto border-2 bg-gray-100 mt-6 rounded-2xl">
        <h2 className="text-2xl text-center p-4 font-bold text-pink-800">
          This is a section
        </h2>
        <p className="text-center text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
          voluptate, doloremque, cumque, deleniti corporis consequatur
          voluptate, doloremque, cumque, deleniti corporis consequatur
        </p>
      </section>
    </div>
  );
};

export default App;
