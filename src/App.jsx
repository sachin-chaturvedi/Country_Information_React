import {createBrowserRouter, RouterProvider} from "react-router-dom"

import { Applayout } from "./component/Layout/AppLayout";

import "./App.css";

import { Home } from "./assets/pages/Home";
import { About } from "./assets/pages/About";
import { Country } from "./assets/pages/Country";
import { Contact } from "./assets/pages/Contact";
import { ErrorPage } from "./assets/pages/ErrorPage";
import {CountryDetails} from "./component/Layout/CountryDetails";



const router = createBrowserRouter([
  {
    path:"/",
    element:<Applayout/>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
    path: "/",
    element:<Home/>,
  },
  {
    path: "about",
    element:<About/>,

  },
  {
    path: "country",
    element:<Country/>,
  },
  {
    path: "contact/:id",
    element:<CountryDetails/>,
  },
  // {
  //   path:"contact/:id",
  //   element:
  // },
  {
    path: "contact",
    element:<Contact/>,
  },

    ]
  },
  
  
])
const App = () =>{
  return <RouterProvider router={router}></RouterProvider>
}
export default App;