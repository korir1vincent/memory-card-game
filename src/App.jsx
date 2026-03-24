import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";
import { WinMessage } from "./components/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍍",
  "🥝",
  "🍉",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍍",
  "🥝",
  "🍉",
  "🍒",
];

function App() {

  const {cards, score, moves, handleCardClick, initializeGame, isGameComplete} = useGameLogic(cardValues);

  // const [cards, setCards] = useState([]);
  // const [flippedCards, setFlippedCards] = useState([]);
  // const [matchedCards, setMatchedCards] = useState([]);
  // const [score, setScore] = useState(0);
  // const [moves, setMoves] = useState(0);
  // const [isLocked, setIsLocked] = useState(false);
  
  // const shuffleArray = (array) => {
  //   const shuffled = [...array];
  //   for (let i = shuffled.length - 1; i > 0; i--) {
  //     const j = Math.floor(Math.random() * (i + 1));
  //     [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  //   }
  //   return shuffled;
  // };

  // const initializeGame = () => {
  //   //Shuffle the cards and set them to state

  //   const shuffled = shuffleArray(cardValues);

  //   const finalCards = shuffled.map((value, index) => ({
  //     id: index,
  //     value,
  //     isFlipped: false,
  //     isMatched: false,
  //   }));

  //   setCards(finalCards);
  //   setIsLocked(false);
  //   setMoves(0);
  //   setScore(0);
  //   setMatchedCards([]);
  //   setFlippedCards([]);
  // };

  // useEffect(() => {
  //   initializeGame();
  // }, []);

  // const handleCardClick = (card) => {
  //   //Dont allow clicking on already flipped or matched cards
  //   if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) {
  //     return;
  //   }

  //   //Update the card flipped state

  //   const newCards = cards.map((c) => {
  //     if (c.id === card.id) {
  //       return { ...c, isFlipped: true };
  //     } else {
  //       return c;
  //     }
  //   });
  //   setCards(newCards);

  //   const newflippedCards = [...flippedCards, card.id];
  //   setFlippedCards(newflippedCards);
  //   //check if two cards are flipped

  //   if (flippedCards.length === 1) {
  //     setIsLocked(true);
  //     const firstCard = cards[flippedCards[0]];
  //     if (firstCard.value === card.value) {
  //       setTimeout(() => {
  //         setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
  //         setScore((prev) => prev + 1);
  //         // const newMatchedCards = cards.map((c) => {
  //         //   if (c.id === card.id || c.id === firstCard.id) {
  //         //     return { ...c, isMatched: true };
  //         //   } else {
  //         //     return c;
  //         //   }
  //         // });
  //         setCards((prev) =>
  //           prev.map((c) => {
  //             if (c.id === card.id || c.id === firstCard.id) {
  //               return { ...c, isMatched: true };
  //             } else {
  //               return c;
  //             }
  //           }),
  //         );
  //         setFlippedCards([]);
  //         setIsLocked(false);
  //       }, 500);
  //     } else {
  //       setTimeout(() => {
  //         const flippedBackCard = newCards.map((c) => {
  //           if (newflippedCards.includes(c.id) || c.id === card.id) {
  //             return { ...c, isFlipped: false };
  //           } else {
  //             return c;
  //           }
  //         });
  //         setCards(flippedBackCard);
  //         setFlippedCards([]);
  //         setIsLocked(false);
  //       }, 1000);
  //     }
  //     setMoves((prev) => prev + 1);
  //   }
  // };

  // const isGameComplete = matchedCards.length === cardValues.length;

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />

      {isGameComplete && <WinMessage moves={moves}/>}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
