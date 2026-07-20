import { useState } from 'react';
import './App.css';


function App() {
const [height, setHeight] = useState("");
const [weight, setWeight] = useState("");
const [bmi, setBmi] = useState("");
const [bmiStatus, setBmiStatus] = useState("");


const calculateBmi = () => {
  if (height && weight) {
    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);
    setBmi(bmiValue.toFixed(2));
    if (bmiValue < 18.5){
      setBmiStatus("underweight")
    } else if (bmiValue>= 18.5 && bmiValue < 24.9){
      setBmiStatus("Normal weight");
    } else if (bmiValue>= 25 && bmiValue < 29.9){
      setBmiStatus("over weight");
    } else{
      setBmiStatus("obese");
    }
  } else {
    setBmi(null);
    setBmiStatus("");
  }
};

  return (
    <div className='bmi-calculator'>
    <div className='box'></div>
      <div className='data'>
        <h1>BMI Calculator</h1>
        <div className='input-container'>
          <label htmlFor='height'>Height (cm):</label>
          <input type='text' value={height} id='height' onChange={(e)=> setHeight(e.target.value)} />
          </div>
          <div className='input-container'>
          <label htmlFor='weight'>Weight (kg):</label>
          <input type='text' value={weight} id='weight' onChange={(e)=> setWeight(e.target.value)} /> 
        </div>
        <button onClick={calculateBmi}>Calculate BMI</button>
        <div className='result'>
          <p>Your BMI is : {bmi}</p>
          <p>Status:{bmiStatus} </p>
        </div>
      </div>
    </div>
    
  );
}

export default App;
