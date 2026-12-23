import { useState } from 'react';
import './App.css'
import chessBoard from './assets/Chess-board.png';

function App() {
  const [trainingMessage, setTrainingMessage] = useState('');

  function handleStartTraining() {
    setTrainingMessage('Training is coming soon. Stay ready!');
  }

  return (
    <main className="app">
      <header className="navbar">
        <a href="/" className="brand">
        TACTIQ
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#progress">
            <span className='onDestop'>My Progress</span>
            <span className='onMobile'>Progress</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className='hero-content'>
        <p className="eyebrow">
          WELCOME TO YOUR TRAINING SPACE
        </p>
        
        <h1>THINK BETTER, PLAY SMARTER</h1>

        <p className="hero-description">
          Improve your tactical vision, recognize patterns, and become a more confident chess player.
        </p>

        <button className='primary-button' onClick={handleStartTraining}>
          Start Training <span>→</span>
        </button>

        {trainingMessage && (
          <p className='training-message' role = "status">
            {trainingMessage}
          </p>
        )}
        </div>

        <div className='hero-visual'>
          <img src={chessBoard}
           alt="Knight checking the king" 
          className='hero-image'/>
        </div>
      </section>

      <section className='progress-section' id='progress'>
        <h2>
          Your Progress
        </h2>

        <div className='empty-state'>
          <p className="empty-state-title">
            Your journey starts here
          </p>

          <p>
            Your training statistics will appear here as you solve puzzles 
          </p>
        </div>
      </section>
    </main>
  );
}

export default App
