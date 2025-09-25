import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Modal from './Modal';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="App">
      <h2>Modal</h2>
      <button onClick={()=> setIsOpen(isOpen => !isOpen)}>Open Modal</button>
      <Modal show={isOpen} closeModal={()=> setIsOpen(false)}/>
    </div>
  );
}

export default App;
