import { useState } from "react";

function App() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  const handleReset = () => {
    setClicks(0);
  };

  const getMessage = () => {
    if (clicks === 0) return "Start clicking!";
    if (clicks < 10) return "Good job! Keep going 🚀";
    if (clicks < 20) return "Awesome! You're getting fast 🔥";
    return "🏆 Click Master!";
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex justify-center items-center">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96 text-center">

        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Click Tracker
        </h1>

        <p className="text-6xl font-bold text-blue-600 mb-2">
          {clicks}
        </p>

        <p className="text-gray-600 mb-6">{getMessage()}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleClick}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-300"
          >
            Click Me
          </button>

          <button
            onClick={handleReset}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition duration-300"
          >
            Reset
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(clicks , 100)}%` }}
            ></div>
          </div>

          <p className="text-sm mt-2 text-gray-500">
            Progress: {Math.min(clicks , 100)}%
          </p>
        </div>

        {/* Achievement */}
        {clicks >= 20 && (
          <div className="mt-6 bg-yellow-100 border border-yellow-400 rounded-lg p-3">
            <h2 className="text-xl font-semibold text-yellow-700">
              🎉 Achievement Unlocked!
            </h2>
            <p className="text-gray-700">
              You reached 20 clicks.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;