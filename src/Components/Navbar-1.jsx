import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { Navbar, Nav, Dropdown, Button } from "react-bootstrap";
import { MDBBtn } from "mdb-react-ui-kit";

import { Link } from "react-router-dom";
import Login from "./Login";

export default function App() {
  const buttonStyle = {
    padding: "2px 6px",
  };
  const textStyle = {
    fontFamily: "Poppins, sans-serif",
    fontSize: "16px",
    padding: "0px ",
    textAlign: "left",
    marginLeft: "40px",
  };

  return (
    <>
      <div style={{ marginBottom: "0px", padding: "0px", marginTop: "0px" }}>
        <Navbar
          className="isabelline-bg"
          expand="lg"
          style={{ backgroundColor: "#f6f3ee" }}
        >
          <h6 className="text" style={textStyle}>
            Government of India | Minister of Education
          </h6>
          {/* <Navbar.Toggle aria-controls="basic-navbar-nav" /> */}
          <>
            <Nav className="mr-auto">
              {" "}
              {/* Align items to the right */}
              <div
                style={{
                  justifyContent: "end",
                  marginLeft: "850px",
                  marginBottom: "1px",
                }}
              >
                <form className="d-flex input-group">
                  <input
                    type="search"
                    className="form-control form-control-sm"
                    placeholder="Search"
                  />

                  <button className="btn btn-sm">
                    <FontAwesomeIcon
                      icon={faSearch}
                      style={{ marginRight: "3px", marginBottom: "6" }}
                    />
                  </button>
                </form>
              </div>
              <Link to="/Login">
                <Button variant="contained">Admin</Button>
              </Link>
            </Nav>
          </>
        </Navbar>
      </div>
    </>
  );
}
