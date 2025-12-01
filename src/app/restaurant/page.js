"use client"
import { useState } from "react";
import RestaurantLogin from "../_components/RestaurantLogin";
import RestaurantSignUp from "../_components/RestaurantSignUp";
import RestaurantHeader from "../_components/RestaurantHeader";
import "./style.css"
import RestaurantFooter from "../_components/Footer";
const Restaurant = () => {
  const [login, setLogin] = useState(true)
  return (<>
  <div className="container">
    <RestaurantHeader/>
    <h1>
        Restaurant login/signup Page
        <hr></hr>
        {login?<RestaurantLogin/>:<RestaurantSignUp/>}
        <hr></hr>
        <button className="button-link" onClick={()=>{
          setLogin(!login)
        }}>{login?"Don't have account?SignUp":"Already have one, Login"}</button>
    </h1>
    </div>
    <RestaurantFooter/>
  </>
  )
};
export default Restaurant;