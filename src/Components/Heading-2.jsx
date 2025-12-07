import React from "react";
import pic from "./img/Screenshot 2023-10-11 100954.png";

const paragraphStyle = {
  marginTop: "-30px",
  marginLeft: "700px",

  lineHeight: "-2", // Set line height to 1 to remove additional spacing
};

export default function Info() {
  return (
    <>
      <p
        style={{ marginLeft: "680px", marginTop: "8px", marginBottom: "-25px" }}
      >
        केन्द्रीय माध्यमिक शिक्षा बोर्ड
      </p>
      <div>
        {/* <img src={pic} alt="" style={{width:'3px',marginLeft:'0px',height:'0px',marginTop:'0px',marginBottom:'10px'}} /> */}
        <img
          src={pic}
          alt=""
          style={{
            width: "300px",
            height: "80px",
            marginLeft: "20px",
            marginBottom: "-95px",
            marginTop: "-25px",
          }}
        />

        <div>
          {" "}
          <h3 style={{ marginLeft: "519px" }}>
            <b>Central Board of Secondary Education</b>
          </h3>
          <br />
        </div>
      </div>
      <p style={paragraphStyle}>
        <b>CBSE Exam Results</b>
      </p>
    </>
  );
}
