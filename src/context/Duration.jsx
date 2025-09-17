import React, { Children, createContext, useContext, useState } from "react";

const Package = createContext();
export const Duration = ({ children }) => {
  const [duration, setDuration] = useState({
    monthly: true,
    yearly: false,
  });

  return (
    <Package.Provider value={{ duration, setDuration }}>
        {children}
    </Package.Provider>
  );
};

export const usePackage = () => useContext(Package)