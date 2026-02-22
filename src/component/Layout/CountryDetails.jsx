import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom"
import { getCountryIndData } from "../../Api/postApi";
import { Loader } from "../UI/Loader";

export const CountryDetails = () =>{
    const params = useParams();

      const [isPending,starTransition]  = useTransition();
      const [country , setCountry] = useState();
   
       useEffect(()=>{
           
            starTransition(async () => {
               const res = await  getCountryIndData(params.id);
               if(res.status === 200){

                   setCountry(res.data[0]);
               }
            });
   
   
   
       }, [params.id])
   
       if(isPending) return <h1><Loader/> </h1>

       return (
        <section className="card country-details-card container">
            <div className="container-card bg-white-box">
            {
            country && ( 
                <div className="country-image grid grid-two-cols">

                    <img src={country.flags.svg} alt={country.flags.alt} className="flag"/>
                    <div className="country-content">
                        <p className="card-title">
                            {country.name.official}
                        </p>
                        <div className="infoContainer">
                            <p>
                                <span className="card-description">Native Name</span>
                                {Object.keys(country.name.nativeName).map((key)=>country.name.nativeName[key].common)
                                .join(", ")}
                            </p>
                             <p><span className="card-description">Popularion:</span>
            {country.population.toLocaleString()} 
            </p>
            <p>
                <span className="card-description">Region:</span>{country.region}
            </p>
            <p>
                <span className="card-description">Capital:</span>{ country.capital[0]}
            </p>
                        </div>
                    </div>
                    
                </div>
            )
                }

                <div className="country-card-backBtn">

                        <NavLink to ="/country" className="backBtn">
                        <button>
                            Go Back
                        </button>

                        </NavLink>
                    </div>
            </div>
        </section>
       )
}