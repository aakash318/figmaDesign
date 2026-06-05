import React from "react";
import "./myStyle/Header.css"

const Header = () => {
  return (
<>
     
      <div className="header">
         <div className="logo">
        <span>Elementum</span>
      </div>
      <div className="layout">
      <div className="home">Home</div>
        <div className="studio">Studio</div>
          <div className="services">Services</div>
            <div className="contact">Contact</div>
            <div className="FAQ">FAQ's</div>
            </div >
             <div className="menu-btn">
                <div className="line1"><svg width="46" height="2" viewBox="0 0 46 2" fill="none" xmlns="http://www.w3.org/2000/svg">
<line y1="1" x2="45.3555" y2="1" stroke="black" stroke-width="2"/>
</svg>
</div>
                <div className="line1"><svg width="46" height="2" viewBox="0 0 46 2" fill="none" xmlns="http://www.w3.org/2000/svg">
<line y1="1" x2="45.3555" y2="1" stroke="black" stroke-width="2"/>
</svg>
</div>

             </div>
            </div>
      

    

      </>
   
  );
};

export default Header;