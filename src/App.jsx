import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css'
export default class App extends Component 
{
   constructor ()
  { 
    super();
    this.state = 
    {
  courses: [
    { name: "FEDFUI", duration: "40hrs", price: "$199", img: "fed.jpg" },
    { name: "DSA", duration: "40hrs", price: "$229", img: "DSA.jpg" },
    
    { name: "Mathematics for AI", duration: "40hrs", price: "$10", img: "mathematic.webp" },
    { name: "Communication skills for Engineers", duration: "40hrs", price: "$99", img: "English image.webp" }
           ]
    };
  }
 
  render() {
  return (
    <div>
        <div>
        <div className='app'>
            <div className='header'>Cource Catalog - 2500031775 <br /> Aalia Srivastava </div>
            <div className='section'>
              {this.state.courses.map((data)=>(
              <CourseCard data = {data}/>
          
          ))}

          </div>

          <div className='footer'>
            <h2> @ KL University.      -2026  </h2>
          </div>
        </div>
      </div> 

      </div>
    )
  
}
}