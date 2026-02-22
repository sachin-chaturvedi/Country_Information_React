import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../../Api/postApi";
import { Loader } from "../../component/UI/Loader";
import { CountryCard } from "../../component/Layout/CountryCard";
import { SerachFilter } from "../../component/UI/SerachFilter";

export const Country = () =>{
   const [isPending,starTransition]  = useTransition();
   const [countries , setCountries] = useState([]);
   const [search , setSearch] = useState();
   const [filter, setFilter] = useState("all");


    useEffect(()=>{
        
         starTransition(async () => {
            const res = await  getCountryData();
            console.log(res);
           
            setCountries(res.data);
         });
    }, [])

    if(isPending) return <h1><Loader/> </h1>
    const searchCountry = (country) =>{
      if(search){
         return country.name.common.toLowerCase().includes(search.toLowerCase());
      }
      return country;

    }
    const filterRegion = (country) =>{
      if(filter === "all") return country;
      return country.region === filter;
    };

    const filterCountries = countries.filter((country) => searchCountry(country)&& filterRegion(country));

    return <section className="country-section">
      <SerachFilter
       search = {search} 
       setSearch = {setSearch} 
       filter={filter} 
       setFilter={setFilter}
       countries={countries}
       setCountries={setCountries}
       ></SerachFilter>


      <ul className="grid grid-four-cols">
         {
           filterCountries.map((country , index) =>{
            if(index < 30){

                      return<CountryCard country={country} key={index}/>
            }

            })
         }

      </ul>
    </section>
     }