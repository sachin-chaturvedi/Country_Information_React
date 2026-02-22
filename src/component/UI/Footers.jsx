import footerContact from "../../Api/footerApi.json"
import { NavLink } from "react-router-dom";

export const Footers = () =>{
    return <footer className="footer-section">
        <div className="container grid grid-three-cols">
            {
               footerContact.map((curData,index)=>{
                const { icon,title,details } = curData;
                return(
                    <div className="footer-contact" key={index}>
                        <div className="icon">{icon}</div>
                        <div className="footer-contact-text">
                            <p >{title}</p>
                            <p>{details}</p>
                        </div>
                    </div>
                )

               })
            }
        </div>

        <div className="copyright-area">
            <div className="container">
                <div className="grid grid-two-cols">
                    <div className="copyright-text">
                        <p>
                            © 2025 MyWebsite. All rights reserved.
                            <NavLink to=" www.linkedin.com/in/sachin-chaturvedi9179" target="_blank">
                            Sachin chaturvedi
                            </NavLink>
                        </p>
                    </div>
                    <div className="footer-menu">
                        <ul>
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/" target="_blank">Social</NavLink>
                            </li>

                             <li>
                                <NavLink to="/" target="_blank">Source code</NavLink>
                            </li>
                             <li>
                                <NavLink to="/" target="_blank">Contact</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
}