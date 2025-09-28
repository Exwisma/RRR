import { Component } from "react";
import logo from './Section-logo.png'
import './Section.css'

class Section extends Component {
  render() {
    return (
      <section className="">
        <div className="div-section">
            <h2>Work that we produce for our clients</h2>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
            <button className={this.props.btnColorWhite}  >Get more details</button>
        </div>
            <img src={logo} alt="" />
      </section>
    );
  }
}

export default Section;
