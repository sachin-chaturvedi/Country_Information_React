import { useState } from "react"
import { NavLink } from "react-router-dom"
import { GiHamburgerMenu } from "react-icons/gi";

export const Headers = () =>{
    const [show,setShow] = useState(false);
    const handleButtonToggle =() => {
        return setShow(!show);
    };
        return (
        
        <header>
            <div className="container">
                  <div className="grid  navbar-grid">
                    
                  
                      <div >
                            <h1 className="mainWorld">WorldAtLas</h1>
                      </div>
                      <nav className={show ? "menu-mobile" : "menu-web"}>
                        <ul>
                            <li>
                                <NavLink 
                                className="active no-underline"
                                
                                 to="/"  >Home</NavLink>
                            </li>
                            <li>
                               <NavLink to="/about" className="no-underline">About</NavLink>
                            </li>
                            <li>
                                <NavLink to="/country"className="no-underline">country</NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact"className="no-underline"> Contact</NavLink>
                            </li>
                            
                        </ul>
                      </nav >
                      <div className="ham-menu">
                        <button onClick={handleButtonToggle}><GiHamburgerMenu></GiHamburgerMenu></button>
                      </div>
                      </div>
            </div>
        </header>
        
      
    )
}