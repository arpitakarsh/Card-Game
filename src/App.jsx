import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [country, setCountry] = useState(null);
  const [score, setScore] = useState(0);
  const arr = Array.from({ length: 31 }, (_, i) => i);
  const [num, setNum] = useState(arr);

  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/flag/images")
      .then((res) => res.json())
      .then((res) => {
        setCountry(res.data);
        console.log(res.data);
      })
      .catch((err) => {
        console.log("Error {$err}");
      });
  }, []);

  useEffect(() => {
    arr.sort(() => Math.random() - 0.5);
    setNum(arr);
  }, [score]);

  const handleClick = (ev) => {
    setScore(score + 1);
  };
  const handleReset = (e) => {
    setScore(0);
  };

  if (!country) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-2xl font-semibold text-gray-600">
          Loading flags...
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-blue-700">
          Flag Memory Game
        </h1>
        <div className="text-xl font-bold text-gray-800 bg-blue-100 px-4 py-2 rounded-full shadow-inner">
          Score : {score}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mt-4">
        {num.map((item) => (
          <Card
            key={item}
            country={country ? country[item] : undefined}
            handleClick={handleClick}
            handleReset={handleReset}
          />
        ))}
      </div>
       <div className="text-center text-sm text-gray-500 mt-8 p-4">
                Click an unselected card to increase score. Click a selected card to reset score.
            </div>
    </>
  );
}

export default App;
