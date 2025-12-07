import React from "react";
import banner from "./img/HGT-Banner-2023-Download.png";

export default function Newpage() {
  const imageStyle = {
    width: "90%",

    boxShadow: "20px", // Set box-shadow to none
    borderRadius: "5px 5px 0px 0px", // Apply border-radius
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          height: "50vh",
          marginBottom: "20px",
          marginTop: "70px",
        }}
      >
        <img src={banner} style={imageStyle} alt="" />
      </div>
    </>
  );
}
