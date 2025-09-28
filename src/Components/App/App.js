import './App.css';
import Header from '../App-Header/Header';
 import Section from '../App-Section/Section';
import { Component } from 'react';
import logoWhite from '../App-Header/Header-logo-white.png'
import logoBlack from '../App-Header/Header-logo-black.svg'

class App extends Component  {
  constructor(props){
    super(props);
    this.state = {
      increase: false,
      logo: logoBlack
    }
  }

   onButton1 = () => {
  this.setState({increase: false});
  this.setState({logo: logoBlack});
 }
onButton2 = () => {
  this.setState({increase: true});
   this.setState({logo: logoWhite});
 }


  render(){

    const {increase} = this.state;
    let App = ' App';
    let a = ''
    let btn = ''
    let button = ' btn-orange'
    let button2 = ' btn-black'
    if(increase === true){
      App += ' AppDark';
      a += ' clrr'
      btn += ' clrr'
      button += ' btn-white'
      button2 += ' btn-black2'
    }; 

     return (
    <div className={App}>
    <div className='container'>
      <Header 
      onButtonOrange={this.onButton1}
      onButtonDark={this.onButton2}
      clr={a}
      logo={this.state.logo} 
      btn={button}
      btn2={button2}
      />
      <Section btnColorWhite={btn}  />
    </div>
    </div>
  ); 
  }

}

export default App;
