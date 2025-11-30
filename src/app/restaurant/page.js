"use client"
import { useState } from "react";
import RestaurantLogin from "../_components/restaurantLogin";
import RestaurantSignUp from "../_components/restaurantSignUp";

const Restaurant = () => {
  const [login, setLogin] = useState(true)
  return (<>
  <div className="container">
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
  </>
  )
};
export default Restaurant;