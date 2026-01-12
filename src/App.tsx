import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let timer: number | undefined;

    if (isRunning) {
      timer = window.setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  function startTimer() {
    setIsRunning(true);
  }

  function pauseTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setIsRunning(false);
    setTime(0);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-72 text-center">
        <h1 className="text-xl font-bold mb-4">Stopwatch</h1>

        <p className="text-3xl mb-4">{time}s</p>

        <div className="flex justify-center gap-3">
          {!isRunning ? (
            <button
              className="bg-green-500 text-white px-4 py-1 rounded"
              onClick={startTimer}
            >
              Start
            </button>
          ) : (
            <button
              className="bg-yellow-500 text-white px-4 py-1 rounded"
              onClick={pauseTimer}
            >
              Pause
            </button>
          )}

          <button
            className="bg-red-500 text-white px-4 py-1 rounded"
            onClick={resetTimer}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
