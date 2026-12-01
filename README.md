# Ex06 BMI Calculator
## Date:01.12.2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM
## App.jsx
```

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
```
# Index.css
```

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  background: white;
  padding: 40px;
  width: 350px;
  text-align: center;
  border-radius: 20px;
  box-shadow: 0 10px 30px #3335;
}

h1 { color: #5145a5; }

input {
  width: 100%;
  padding: 13px;
  margin: 12px 0;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  width: 100%;
  padding: 13px;
  background: #6655cc;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #4835a5;
}

.result {
  margin-top: 20px;
  color: #5145a5;
}

```


## OUTPUT
<img width="1292" height="886" alt="image" src="https://github.com/user-attachments/assets/6cff2f3f-c124-462f-882e-669371e47381" />



## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
