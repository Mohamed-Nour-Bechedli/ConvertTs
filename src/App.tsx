import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/Counter';



function App() {
  return (
    <div className="App">
       <Greeting name='alice' />
       <Counter counter={0} />
    </div>
  );
}

export default App;
