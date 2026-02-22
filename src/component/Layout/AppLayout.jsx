import { Headers } from "../UI/Headers";
import { Footers } from "../UI/Footers";
import { Outlet } from "react-router-dom";


export const Applayout = () =>{
    return<>  
    <Headers></Headers>
    <Outlet></Outlet>
    <Footers></Footers>

    </>
}