import React, { useEffect, useState } from "react";

const useLocalStorage = (key, initialInfo) => {
  const [info, setInfo] = useState(initialInfo);

  useEffect(() => {
    const rawInfo = localStorage.getItem(key);
    const existingInfo =
      rawInfo && rawInfo !== "undefined" ? JSON.parse(rawInfo) : null;
    if (existingInfo) {
      setInfo(existingInfo);
    } else {
      localStorage.setItem(key, JSON.stringify(initialInfo));
    }
  }, []);

  function updateLocalStorage(newInfo) {
    if (typeof newInfo === "function") {
      localStorage.setItem(key, JSON.stringify(newInfo(info)));
    } else {
      localStorage.setItem(key, JSON.stringify(newInfo));
    }
    setInfo(newInfo);
  }

  return [info, updateLocalStorage];
};

export default useLocalStorage;
