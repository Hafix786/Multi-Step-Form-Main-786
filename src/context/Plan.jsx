import React, { createContext, useContext, useState } from 'react'
import arcadeImg from "../assets/images/icon-arcade.svg";
import advancedImg from "../assets/images/icon-advanced.svg";
import proImg from "../assets/images/icon-pro.svg";


const SelectedPlan = createContext()

export const Plan = ({children}) => {
    const [selectedPlan, setSelectedPlan] = useState({
        arcade: true,
        advanced: false,
        pro: false,  
      });
      

  return (
    <SelectedPlan.Provider value={{selectedPlan , setSelectedPlan }}>
        {children}
    </SelectedPlan.Provider>    
  )
}



export const usePlan = () => useContext(SelectedPlan)

export const plans = [
    {
      id: "arcade",
      image: arcadeImg,
      name: "Arcade",
      package: {
        monthly: {
          price: "$9/mo",
        },
        yearly: {
          price: "$90/yr",
        },
      },
    },
    {
      id: "advanced",
      name: "Advanced",
      image: advancedImg,
      package: {
        monthly: {
          price: "$12/mo",
        },
        yearly: {
          price: "$120/yr",
        },
      },
    },
    {
      id: "pro",
      name: "Pro",
      image: proImg,
      package: {
        monthly: {
          price: "$15/mo",
        },
        yearly: {
          price: "$150/yr",
        },
      },
    },
  ];