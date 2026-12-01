
import { useState } from 'react';
import './index.css';

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculate = () => {
    if (weight <= 0 || height <= 0 || !weight || !height) {
      alert('Enter valid details');
      return;
    }
    setBmi((weight / (height / 100) ** 2).toFixed(2));
  };

  const category = bmi < 18.5 ? 'Underweight' :
    bmi < 25 ? 'Normal Weight' :
    bmi < 30 ? 'Overweight' : 'Obese';

  return (
    <div className="container">
      <div className="card">
        <h1>💪 BMI Calculator</h1>
        <p>Check your Body Mass Index</p>

        <input type="number" placeholder="Weight (kg)"
          value={weight} onChange={e => setWeight(e.target.value)} />

        <input type="number" placeholder="Height (cm)"
          value={height} onChange={e => setHeight(e.target.value)} />

        <button onClick={calculate}>Calculate BMI</button>

        {bmi && (
          <div className="result">
            <h2>Your BMI: {bmi}</h2>
            <h3>{category}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
