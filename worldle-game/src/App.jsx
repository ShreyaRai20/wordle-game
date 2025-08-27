
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = "/api/api/fe/wordle-words"

function App() {
  const [solution, setSolution] = useState('')
  const [guesses, setGuesses] = useState(Array(5).fill(null))
  const [currentGuess, setCurrentGuess] = useState('')
  const [isGameOver, setIsGameOver] = useState(false)

  useEffect(() => {
    const handleType = (e) => {
      if (e.key === 'Enter') {
        if (currentGuess.length !== 5) return

        const newGuesses = [...guesses]
        newGuesses[guesses.findIndex(val => val == null)] = currentGuess
        setGuesses(newGuesses)
        setCurrentGuess('')

        const isCorrect = solution === currentGuess
        if (isCorrect) {
          setIsGameOver(true)
        }
      }

      if (e.key === 'Backspace') {
        setCurrentGuess(currentGuess.slice(0, -1))
        return
      }
      if (currentGuess.length >= 5) return

      setCurrentGuess(currentGuess => currentGuess + e.key)
    }

    window.addEventListener('keydown', handleType)

    return () => window.removeEventListener('keydown', handleType)
  }, [currentGuess, isGameOver, solution, guesses])

  useEffect(() => {
    const fetchWord = async () => {
      const res = await fetch(API_URL)
      const words = await res.json()
      const randomWord = words[Math.floor(Math.random() * words.length)]
      setSolution(randomWord)
    }
    fetchWord()

  }, [])

  return (
    <>
      {
        guesses.map((guess, i) => {
          const isCurrentGuess = i === guesses.findIndex(val => val == null)
          return <Line key={i} guess={isCurrentGuess ? currentGuess : guess ?? ''
          }
            isFinal={!isCurrentGuess && guess != null}
            solution={solution}
          />
        }
        )}
      <div>{isGameOver ? solution : ''}</div>
      <div className='box'>
        <div className='inner-box'>
          hello
        </div>
      </div>
    </>
  )
}

export default App


function Line({ guess, isFinal, solution }) {
  const tiles = []

  for (let i = 0; i < 5; i++) {
    const char = guess[i];
    let className = 'tile'

    if (isFinal) {
      if (char.toUpperCase() === solution[i]) {
        className += ' correct';
      } else if (solution.includes(char.toUpperCase())) {
        className += ' close'
      } else {
        className += ' incorrect'
      }
    }
    tiles.push((<div key={i} className={className}>{char}</div>))

  }
  return (
    <>
      <div className='line'>
        {tiles}
      </div>
    </>
  )
}
