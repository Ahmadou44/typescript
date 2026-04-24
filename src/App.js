import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Greeting name="Marie" />
        <Counter />
      </header>
    </div>
  );
}

export default App;
