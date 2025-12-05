import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState("");
  const [savedValue, setSavedValue] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("myData");
    if (stored) {
      setSavedValue(stored);
    }
  }, []);

  const saveToLocalStorage = () => {
    localStorage.setItem("myData", inputValue);
    setSavedValue(inputValue);
  };

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Írj be valamit..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="input"
      />

      <button className="save-btn" onClick={saveToLocalStorage}>
        Mentés
      </button>

      {savedValue && (
        <p>Elmentett érték: <strong>{savedValue}</strong></p>
      )}
    </div>
  );
}

export default App;
