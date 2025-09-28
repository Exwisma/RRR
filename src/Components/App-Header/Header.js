import { Component } from "react";
import './Header.css'


class Header extends Component {


  

  render() {
    
    return (
      <header>
        <img src={this.props.logo} alt="Фотка" />
         <nav>
            <li><a className={this.props.clr} href="">Home</a></li>
            <li><a className={this.props.clr}  href="">About us</a></li>
            <li><a className={this.props.clr}  href="">Portfolio</a></li>
     <div>
             <button onClick={this.props.onButtonOrange} className={this.props.btn}>LightMode</button>
            <button onClick={this.props.onButtonDark} className={this.props.btn2}>DarkMode</button>
     </div>  
              </nav>
 
        
      </header>
    );
  }
}

export default Header;
