import React, { Component } from 'react'

class TimerWithClass extends Component {
    constructor(props){
        super(props);
        this.state={
            timer:0
        }
    }

    componentDidMount(){
        this.interval= setInterval(()=>{
            this.setState(prevState=>({timer:prevState.timer+1}));
        },1000);
    }

    componentWillUnmount(){
        clearInterval(this.interval);
    }

  render() {
    console.log(`class timer-> ${this.state.timer}`);
    return (
      <div>
        <h4>Timer_ {this.state.timer}</h4>
        <button onClick={()=>clearInterval(this.interval)}>clearInterval</button>
      </div>
    )
  }
}

export default TimerWithClass
