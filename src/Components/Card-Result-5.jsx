import React, { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./style.css";
import {
  MDBFooter,
  MDBContainer,
  MDBIcon,

  MDBCol,
  MDBRow,

} from 'mdb-react-ui-kit';

export default function Card() {
  const [regNo, setRegNo] = useState("");
  const [DOB, setDOB] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSearch = () => {
    const searchData = JSON.parse(localStorage.getItem("Result")) || [];
    const result = searchData.find(
      (data) => data.RegNo === regNo && data.DOB === DOB
    );

  

    if (result) {
      const totalMarks =
        Number(result.Hindi) +
        Number(result.English) +
        Number(result.Kannada) +
        Number(result.Maths) +
        Number(result.Science) +
        Number(result.Social);

      let studentClass = "";
      if (totalMarks >= 450) {
        studentClass = "Distinction";
      } else if (totalMarks >= 350) {
        studentClass = "First Class";
      } else if (totalMarks >= 250) {
        studentClass = "Second Class";
      } else if (totalMarks >= 150) {
        studentClass = "Third Class";
      } else {
        studentClass = "Fail";
      }

      // Calculate percentage (totalMarks out of 600)
      const percentage = ((totalMarks / 600) * 100).toFixed(2);

      const resultWithTotal = {
        ...result,
        totalMarks: totalMarks,
        class: studentClass,
        percentage: percentage, // Add percentage to the result
      };

      setSearchResult(resultWithTotal);
      setShowModal(true);
    } else {
      setSearchResult(null);
      alert("INVALID!!!!(DATA DOES'nt Match)")
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const getGrade = (marks) => {
    switch (true) {
      case marks >= 90:
        return "A+";
      case marks <= 89 && marks >= 75:
        return "A";
      case marks <= 74 && marks >= 65:
        return "B";
      case marks <= 64 && marks >= 55:
        return "C";
      case marks <= 54 && marks >= 35:
        return "C";
      case marks <= 34 && marks >= 0:
        return "F";
        default:
          return "Invalid";
    }
  };

  return (
    <div>
      <div
        className="text-center"
        style={{ marginRight: "1000px", marginLeft: "50px" }}
      >
        <div className="card-header">
          <ul
            className="nav nav-tabs card-header-tabs"
            style={{ marginLeft: "20px" }}
          >
            <li className="nav-item">
              <a className="nav-link active" aria-current="true" href="#!">
                Current Events
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#!">
                News & Events
              </a>
            </li>
          </ul>
        </div>
        <div
          className="card"
          style={{
            marginLeft: "20px",
            padding: "20px",
            boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
            borderRadius: "8px",
          }}
        >
          <h5 className="card-title">Check Exam Results</h5>

          <div style={{ marginTop: "20px" }}>
            <label
              htmlFor="regNo"
              style={{ marginRight: "10px", fontSize: "16px" }}
            >
              Enter Register Num:
            </label>
            <input
              type="number"
              id="regNo"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
              style={{
                padding: "8px",
                fontSize: "14px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
            <br />
            <label
              htmlFor="DOB"
              style={{
                marginRight: "10px",
                marginTop: "10px",
                fontSize: "16px",
              }}
            >
              Enter Date of Birth :
            </label>
            <input
              type="text"
              id="DOB"
              value={DOB}
              onChange={(e) => setDOB(e.target.value)}
              style={{
                padding: "8px",
                fontSize: "14px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
            <br />
            <Button
              variant="outline-success"
              size="sm"
              style={{
                marginTop: "10px",
                fontSize: "16px",
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onClick={handleSearch}
            >
              Check Result
            </Button>
          </div>
        </div>
      </div>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Result</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {searchResult && (
            <div>
              <center>
                <table
                  border="2"
                  cellPadding="5"
                  cellSpacing="0"
                  className="result-table"
                >
                  <tr className="horizontal-line">
                    <td className="vertical-line oo">Name</td>
                    <td className="oo" colSpan="3">
                      {searchResult.Name}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">DOB</td>
                    <td className="oo" colSpan="3">
                      {searchResult.DOB}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">Class</td>
                    <td className="oo" colSpan="3">
                      {searchResult.Class}
                    </td>
                    <tr></tr>
                  </tr>
                  <tr>
                    <td className="oo">School Name</td>
                    <td className="oo" colSpan="3">
                      {searchResult.SchoolName}
                    </td>
                  </tr>
            
<tr>
    <td className="oo">Year</td>
    <td className="oo" colSpan="2">
        {searchResult.Year}
    </td>
    <td className="oo">Gender</td>

</tr>
<tr>
    <td className="oo">Register No</td>
    <td className="oo" colSpan="2">
        {regNo}
    </td>
    <td className="oo">{searchResult.Gender}</td>
    
</tr>






                  <tr>
                    <th className="hii">Subject</th>
                    <th className="hii">Marks</th>
                    <th className="hii">Grade</th>
                    <th className="hii">Percentage</th>
                  </tr>

                  <tr>
                    <td className="hi">Hindi</td>
                    <th className="lll"> {searchResult.Hindi}</th>
                    <th className="mm">{getGrade(searchResult.Hindi)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">English</td>
                    <th className="lll">{searchResult.English} </th>
                    <th className="mm">{getGrade(searchResult.English)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">Kannada</td>
                    <th className="lll">{searchResult.Kannada} </th>
                    <th className="mm">{getGrade(searchResult.Kannada)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">Maths</td>
                    <th className="lll"> {searchResult.Maths}</th>
                    <th className="mm">{getGrade(searchResult.Maths)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">Science</td>
                    <th className="lll"> {searchResult.Science}</th>
                    <th className="mm">{getGrade(searchResult.Science)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">Social</td>
                    <th className="lll">{searchResult.Social}</th>
                    <th className="mm">{getGrade(searchResult.Social)}</th>
                    <th className="ppp">-</th>
                  </tr>
                  <tr>
                    <td className="hi">Total</td>
                    <th className="lll">{searchResult.totalMarks}</th>
                    <th className="lll">{searchResult.class}</th>
                    <th className="lll">{searchResult.percentage}</th>
                  </tr>
                </table>
              </center>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button>Print</Button>
          <Button variant="danger" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <div
        className="border-container"
        style={{
          marginLeft: "600px",
          marginRight: "70px",
          marginTop: "-15%",
        }}
      >
        <div className="card">
          <h5
            style={{
              marginTop: "17px",
              marginRight: "20px",
              textAlign: "left",
              marginLeft: "20px",
              lineHeight: "20px",
            }}
          >
            2023 Results
          </h5>
          <ul style={{ fontSize: "19px", lineHeight: "40px" }}>
            <li>
              <Link to="#">
                CTET AUG-2023 Results Announced on 25th September 2023
              </Link>
            </li>
            <li>
              <Link to="#">
                Class XII- After Re-evaluation/Verification – Lot 3 Result 2023
                – Announced on 7th August 2023
              </Link>
            </li>
            <li>
              <Link to="#">
                Secondary School (Class X) Examination (Supplementary) Results
                2023 – Announced on 4th August 2023
              </Link>
            </li>
            <li>
              <Link to="#">
                Class XII- After Re-evaluation/Verification – Lot 2 Result 2023
              </Link>
            </li>
            <li>
              <Link to="#">
                Class X – After Re-evaluation/Verification – Lot 2 Result 2023
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <br />

      <MDBFooter bgColor='light' className='text-center text-lg-start text-muted'>
      <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
        {/* <div className='me-5 d-none d-lg-block'>
          <span>Follow for updates</span>
        </div>

        <div>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="facebook-f" />
          </a>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="twitter" />
          </a>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="google" />
          </a>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="instagram" />
          </a>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="linkedin" />
          </a>
          <a href='' className='me-4 text-reset'>
            <MDBIcon fab icon="github" />
          </a>
        </div> */}
      </section>

      <section className=''>
        <MDBContainer className='text-center text-md-start mt-5'>
          <MDBRow className='mt-3'>
            <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>
                <MDBIcon icon="gem" className="me-3" />
                Government of India
              </h6>
              <p>
               This website for Checking student results
              </p>
            </MDBCol>

            <MDBCol md="2" lg="2" xl="2" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>School</h6>
              <p>
                <a href='#!' className='text-reset'>
                  BREMS
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  GDC
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  KPT
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  NITK
                </a>
              </p>
            </MDBCol>

            <MDBCol md="3" lg="2" xl="2" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>Useful links</h6>
              <p>
                <a href='#!' className='text-reset'>
                  Home
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  Login
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  Contact Us
                </a>
              </p>
              <p>
                <a href='#!' className='text-reset'>
                  Help
                </a>
              </p>
            </MDBCol>

            <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>Contact</h6>
              <p>
                <MDBIcon icon="home" className="me-2" />
                Karnataka, NY 10012, India
              </p>
              <p>
                <MDBIcon icon="envelope" className="me-3" />
                CBSE2023@example.com
              </p>
              <p>
                <MDBIcon icon="phone" className="me-3" /> + 01 234 567 88
              </p>
              <p>
                <MDBIcon icon="print" className="me-3" /> + 01 234 567 89
              </p>
            </MDBCol>
          </MDBRow>
        </MDBContainer>
      </section>

      <div className='text-center p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
        © 2023 Copyright:
        <a className='text-reset fw-bold' href='https://mdbootstrap.com/'>
       
        </a>
      </div>
    </MDBFooter>
      
    </div>
  );
}
