import React, { createContext, useContext, useState } from 'react'

const AddsOn = createContext()
export const SelectedAddsOn = ({children}) => {
     const [selectedAddsOn, setSelectedAddsOn] = useState({
            onlineService: false,
            storage: false,
            profile: false,
          })
  return (
    <AddsOn.Provider value={{selectedAddsOn, setSelectedAddsOn}}>
        {children}
    </AddsOn.Provider>  
  )
}

export const useSelectedAddsOn = () => useContext(AddsOn)
export const addsOnArr = [
    {
      id: 'onlineService',
      heading: "Online service",
      subHeading: "Access to multiplayer games",
      price: {
          monthly: "+$1/mo",
          yearly: "+$10/yr",
        },
    },
    {
      id: 'storage',
      heading: "Larger storage",
      subHeading: "Extra 1TB of cloud save",
      price: {
          monthly: "+$2/mo",
          yearly: "+$20/yr",
        },
    },
    {
    id: 'profile',
      heading: "Customizable Profile",
      subHeading: "Custom theme on your profile",
      price: {
        monthly: "+$2/mo",
        yearly: "+$20/yr",
      },
    },
];