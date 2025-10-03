import logo from './logo.svg';
import './App.css';
import StarRatings from './components/StarRatings';

function App() {
  return (
    <div className="App">
      <StarRatings numberOfStars={10} currentRating={0}/>
    </div>
  );
}

export default App;
