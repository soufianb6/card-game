import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Scoreboard from './components/Scoreboard';
import Card from './components/Card';

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [clicked, setClicked] = useState([]);

const shuffleCards = () => {
  setData(prev => [...prev].sort(() => Math.random() - 0.5));
};

  
  const handleClick = (id) => {
    
    if(clicked.includes(id)){
      setClicked([]);
      setCurrentScore(0);
    }else{
      const newScore = currentScore +1;
      setCurrentScore(newScore);
      if(newScore > bestScore){
        setBestScore(newScore);
        
    };
    setClicked(prev => [...prev, id]);
    };

    
    shuffleCards();
    

  };
  useEffect(() => {
  const fetchData = async () => {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");
    const list = await res.json();

    // Fetch each Pokémon's details
    const detailedData = await Promise.all(
      list.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url);
        const details = await res.json();
        return {
          name: details.name,
          image: details.sprites.front_default, // 👈 here’s the image
        };
      })
    );

    setData(detailedData);
  };

  fetchData();
}, []);



  return (
    <>

      <Scoreboard currentScore={currentScore} bestScore={bestScore} />

      <div className='grid'>
        {
          data.map((pokimon, index) => {
            return  (<Card 
              image={pokimon.image}
              id={pokimon.name}
              name={pokimon.name}
              key={index}
              onClick={() =>handleClick(pokimon.name)}
            />)
          })
        }
      </div>
    </>
  )
}

export default App
