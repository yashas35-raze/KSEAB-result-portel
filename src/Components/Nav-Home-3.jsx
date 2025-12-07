import React, { useState } from "react";
import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand,
  MDBNavbarToggler,
  MDBIcon,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBBtn,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBCollapse,
} from "mdb-react-ui-kit";
// import './navbar.css';

export default function App() {
  const [showBasic, setShowBasic] = useState(false);

  return (
    <>
      <div style={{ marginTop: "-13px", marginBottom: "20px" }}>
        <MDBNavbar
          expand="lg"
          className="isabelline-bg"
          style={{ backgroundColor: "#f6f3ee" }}
        >
          {" "}
          {/* Set background color to #f6f3ee */}
          <MDBContainer fluid>
            <MDBNavbarBrand
              href="#"
              style={{ marginLeft: "25px", marginBottom: "0px" }}
            >
              Home
            </MDBNavbarBrand>

            <MDBNavbarBrand href="#">Contact Us</MDBNavbarBrand>
            <MDBNavbarBrand href="#">
              <MDBDropdown>
                <MDBDropdownToggle tag="a" className="nav-link" role="button">
                  Previos Year Results
                </MDBDropdownToggle>
                <MDBDropdownMenu>
                  <MDBDropdownItem link>Action</MDBDropdownItem>
                  <MDBDropdownItem link>Another action</MDBDropdownItem>
                  <MDBDropdownItem link>Something else here</MDBDropdownItem>
                </MDBDropdownMenu>
              </MDBDropdown>
            </MDBNavbarBrand>

            <MDBNavbarToggler
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
              onClick={() => setShowBasic(!showBasic)}
            >
              <MDBIcon icon="bars" fas />
            </MDBNavbarToggler>

            <MDBCollapse navbar show={showBasic}>
              <MDBNavbarNav className="mr-auto mb-2 mb-lg-0">
                {/* <MDBNavbarItem>
              <MDBNavbarLink active aria-current='page' href='#'>
                Home
              </MDBNavbarLink>
            </MDBNavbarItem> */}
                {/* <MDBNavbarItem>
              <MDBNavbarLink href='#'>Link</MDBNavbarLink>
            </MDBNavbarItem> */}

                <MDBNavbarItem></MDBNavbarItem>
              </MDBNavbarNav>
            </MDBCollapse>
          </MDBContainer>
        </MDBNavbar>
      </div>
    </>
  );
}
