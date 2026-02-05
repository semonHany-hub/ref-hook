import './App.css';
import InputFocus from './components/inputFocus';
import TimerWithClass from './components/timerWithClass';
import {useState} from 'react';
import TimerWithHooks from './components/timerWithHooks';

function App() {
  const [showClassTimer, setClassTimer]=useState(true);
  const [showFunctionalTimer, setFunctionalTimer]=useState(true);

  return (
    <div className="App">
      <h1>useRef Hook</h1>
      <InputFocus></InputFocus>
      <br/><br/>

      <div>
        <h3>class component timer</h3>
        <button onClick={()=>setClassTimer(!showClassTimer)}>toggleClassTimer</button>
        {
          showClassTimer&&
          <TimerWithClass/>
        }
      </div>

      <div>
        <h4>functional component timer</h4>
        <button onClick={()=>setFunctionalTimer(!showFunctionalTimer)}>toggleFunctionalTimer</button>
        {
          showFunctionalTimer&&
          <TimerWithHooks/>
        }
      </div>
    </div>
  );
}

export default App;
