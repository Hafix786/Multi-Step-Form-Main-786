import React from "react";
import { usePackage} from "../context/Duration";
import checkmarkImg from "../assets/images/icon-checkmark.svg";
const SelectedCheckbox = ({ addsOn, selectedAddsOn, setSelectedAddsOn }) => {
  const { duration } = usePackage();  
  
  return (
    <label
      htmlFor={addsOn.id} 
      className={`w-full border-2 gap-4 ${
        selectedAddsOn[addsOn.id] ? "border-purple-600" : "border-gray-300"
      } flex items-center justify-between cursor-pointer p-4 my-4 rounded-xl`}
      onClick={() => {
        setSelectedAddsOn((prev) => ({
          ...prev,
          [addsOn.id]: !prev[addsOn.id],
        }));
      }}
    >
      <input
        type="checkbox"
        name="adds-on"
        id={addsOn.id}
        hidden
        className=""
      />
      <div className="flex items-center gap-4">
        <div className={`${selectedAddsOn[addsOn.id] ? 'bg-blue-600' : 'border-2 border-gray-300 bg-gray-100'}  p-2 shrink-0 rounded-sm`}>
          <img className={`${!selectedAddsOn[addsOn.id] && 'opacity-0'}`} src={checkmarkImg} alt="" />
        </div>
        <div className="flex-col items-center">
          <div className="font-ubuntu-bold text-[14px]">{addsOn.heading}</div>
          <div className="text-gray-500 text-xs">{addsOn.subHeading}</div>
        </div>
      </div>
      <div className="text-purple-600">
        {duration.monthly ? addsOn.price.monthly : addsOn.price.yearly}
      </div>
    </label>
  );
};

export default SelectedCheckbox;
