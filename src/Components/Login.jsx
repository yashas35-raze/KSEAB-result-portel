import React, { useState } from "react";
import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBInput,
  MDBCheckbox,
} from "mdb-react-ui-kit";
import {
  MDBNavbar,
  MDBNavbarBrand,
  MDBNavbarToggler,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBIcon,
  MDBCollapse
} from 'mdb-react-ui-kit';
import { Link } from "react-router-dom";
import { Button, Navbar } from "react-bootstrap";


function App() {
  const [showNavSecond, setShowNavSecond] = useState(false);
  return (
    <>  

<MDBNavbar expand='lg' light bgColor='light'>
      <MDBContainer fluid>
        <MDBNavbarBrand href='#'>Admin</MDBNavbarBrand>
        <MDBNavbarToggler
          aria-expanded='false'
          aria-label='Toggle navigation'
          onClick={() => setShowNavSecond(!showNavSecond)}
        >
          <MDBIcon icon='bars' fas />
        </MDBNavbarToggler>
        <MDBCollapse navbar show={showNavSecond}>
          <MDBNavbarNav>
            <MDBNavbarLink active aria-current='page' href='/'>
              Home
            </MDBNavbarLink>
            {/* <MDBNavbarLink href='#'>Features</MDBNavbarLink>
            <MDBNavbarLink href='#'>Pricing</MDBNavbarLink>
            <MDBNavbarLink disabled href='#' tabIndex={-1} aria-disabled='true'>
              Disabled
            </MDBNavbarLink> */}
          </MDBNavbarNav>
        </MDBCollapse>
      </MDBContainer>
    </MDBNavbar>
      <div style={{ width: "600px", marginLeft: "550px", marginTop: "120px" }}>
        <MDBContainer className="my-5">
        
            <MDBRow className="g-0 d-flex align-items-center">
              {/* <MDBCol md="4">
                {/* <MDBCardImage
                  src="https://mdbootstrap.com/img/new/ecommerce/vertical/004.jpg"
                  alt="phone"
                  className="rounded-t-5 rounded-tr-lg-0"
                  fluid
                /> 
              </MDBCol> */}
         
              
              <h3 style={{marginLeft:"100px",marginBottom:'40px'}}>Admin Login</h3>

              <MDBCol md="8">
                <MDBCardBody>
                  <MDBInput
                    wrapperClass="mb-4"
                    label="Email address"
                    value="admin@gmail.com"
                    id="form1"
                    type="email"
                  />
                  <MDBInput
                    wrapperClass="mb-4"
                    value="*******"
                    label="Password"
                    id="form2"
                    type="password"
                  />

                  <div className="d-flex justify-content-between mx-4 mb-4">
                    <MDBCheckbox
                      name="flexCheck"
                      value=""
                      id="flexCheckDefault"
                      label="Remember me"
                    />
                    <a href="!#">Forgot password?</a>
                  </div>

                  <Link to="/Table">
                    <MDBBtn className="mb-4 w-100">Log In</MDBBtn>
                  </Link>
                  {/* <Link to="/Table"><Button variant="contained">login</Button></Link> */}
                </MDBCardBody>
              </MDBCol>
            </MDBRow>
        
        </MDBContainer>
      </div>
    </>
  );
}

export default App;
