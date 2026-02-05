import React, {useState, useEffect, useRef} from 'react'

function TimerWithHooks() {
    const [timer, setTimer]=useState(0);
    var timerInterval=useRef(null); 
    //we used ref to the interval here because using a normal variable will be reset to null while rerendering due to state change and the jsx button won't work.
    //useRef keeps the same value between renders, so the interval ID remains accessible to the button.

    useEffect(()=>{
        timerInterval.current= setInterval(()=>{
            setTimer(prevValue=>prevValue+1);
        }, 1000);

        return ()=>{
            clearInterval(timerInterval.current);
        }
    }, []);

    console.log(`hook timer-> ${timer}`);
  return (
    <div>
      <h4>Timer_ {timer}</h4>
      <button onClick={()=>clearInterval(timerInterval.current)}>clearInterval</button>
    </div>
  )
}

export default TimerWithHooks
