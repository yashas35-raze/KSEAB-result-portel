import React, { useEffect, useState } from "react";
import { Button, Nav, Navbar } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";

export default function EditForm() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    RegNo: "",
    SchoolName: "",
    Name: "",
    DOB: "",
    Gender: "",
    Year: "",
    Class: "",
    English: "",
    Kannada: "",
    Maths: "",
    Science: "",
    Social: "",
    Hindi: "",
  });

  useEffect(() => {
    // Fetch data for the given ID and populate the form fields
    const storedData = JSON.parse(localStorage.getItem("Result"));
    const selectedUser = storedData.find((user) => user.RegNo === id);

    if (selectedUser) {
      setFormData(selectedUser);
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    // Update the data in localStorage with the edited form data
    const updatedData = JSON.parse(localStorage.getItem("Result")).map((user) =>
      user.RegNo === id ? formData : user
    );
    localStorage.setItem("Result", JSON.stringify(updatedData));
    // Redirect to the main page or any other desired page after editing
    window.location.href = "/table";
  };

  return (
    <>
      <Navbar bg="primary" variant="dark">
        <Navbar.Brand style={{ color: "white", marginLeft: "30px" }}>
        <b>EDIT FORM</b>
        </Navbar.Brand>
        <Nav className="mr-auto">
          <Link to="/" className="nav-link" style={{ color: "white" }}>
            Home
          </Link>
          <Link to="/table" className="nav-link" style={{ color: "white" }}>
            Back
          </Link>
        </Nav>
      </Navbar>

      {/* <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "0px",
          marginLeft: "0px",
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "0px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            backgroundColor: "white",
            marginLeft: "400px",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "40px",
              borderRadius: "10px",
              boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.1)",
            }}
          >
            <h1
              style={{
                color: "#007BFF",
                marginBottom: "20px",
                textAlign: "center",
                marginLeft: "70px",
              }}
            >
              <b>EDIT FORM</b>
            </h1>
            <div
              style={{
                marginLeft: "0px",
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: "20px",
              }}
            >
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="RegNo"
                onChange={handleChange}
                value={formData.RegNo}
                placeholder="Enter RegNo"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="SchoolName"
                onChange={handleChange}
                value={formData.SchoolName}
                placeholder="School Name"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="Name"
                onChange={(e) => handleChange(e)}
                value={formData.Name}
                placeholder="Name"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="DOB"
                onChange={handleChange}
                value={formData.DOB}
                placeholder="DOB"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="Gender"
                onChange={handleChange}
                value={formData.Gender}
                placeholder="Gender"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="Year"
                onChange={handleChange}
                value={formData.Year}
                placeholder="year"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="text"
                name="Class"
                onChange={handleChange}
                value={formData.Class}
                placeholder="Class"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="English"
                value={formData.English}
                placeholder="Enter English Marks"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="Kannada"
                onChange={(e) => handleChange(e)}
                value={formData.Kannada}
                placeholder="Enter Kannada Marks"
              />
              
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="Maths"
                onChange={(e) => handleChange(e)}
                value={formData.Maths}
                placeholder="Enter Maths Marks"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="Social"
                onChange={(e) => handleChange(e)}
                value={formData.Social}
                placeholder="Enter Social Marks"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="Science"
                onChange={(e) => handleChange(e)}
                value={formData.Science}
                placeholder="Enter Science Marks"
              />
              <input
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  width: "300px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
                type="number"
                name="Hindi"
                onChange={(e) => handleChange(e)}
                value={formData.Hindi}
                placeholder="Enter Hindi Marks"
              />

            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "20px",
              }}
            >
            
              <Button
                style={{
                  backgroundColor: "#28a745",
                  color: "white",
                  marginRight: "10px",
                }}
                type="submit"
                onClick={handleSubmit}
              >
                Save Changes
              </Button>
              <Link to="/table">
                <Button style={{ backgroundColor: "#ffc107", color: "black" }}>
                  View Tables
                </Button>
              </Link>
            </div>
          </div>
        </div>

        
      </div> */}

<div
    style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "0px",
        marginLeft: "0px",
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: "0px",
    }}
>
    <div
        style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            backgroundColor: "white",
            marginLeft: "400px",
        }}
        
    >
      
        <div
            style={{
                backgroundColor: "white",
                padding: "40px",
                borderRadius: "10px",
                boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.1)",
            }}
        >
            <h1
                style={{
                    color: "#007BFF",
                    marginBottom: "80px",
                    textAlign: "center",
                    marginLeft: "70px",
                }}
            >
              
            </h1>
            <div
                style={{
                    marginLeft: "0px",
                    display: "grid",
                    gridTemplateColumns: "repeat(2,1fr)",
                    gap: "20px",
                }}
            >
              
                <div>
                    <label htmlFor="RegNo">Reg No</label>
                    <input
                        type="text"
                        name="RegNo"
                        onChange={handleChange}
                        value={formData.RegNo}
                        placeholder="Enter RegNo"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="SchoolName">School Name</label>
                    <input
                        type="text"
                        name="SchoolName"
                        onChange={handleChange}
                        value={formData.SchoolName}
                        placeholder="School Name"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Name">Name</label>
                    <input
                        type="text"
                        name="Name"
                        onChange={(e) => handleChange(e)}
                        value={formData.Name}
                        placeholder="Name"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="DOB">DOB</label>
                    <input
                        type="text"
                        name="DOB"
                        onChange={handleChange}
                        value={formData.DOB}
                        placeholder="Enter DOB"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Gender">Gender</label>
                    <input
                        type="text"
                        name="Gender"
                        onChange={handleChange}
                        value={formData.Gender}
                        placeholder="Enter Gender"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Year">Year</label>
                    <input
                        type="text"
                        name="Year"
                        onChange={handleChange}
                        value={formData.Year}
                        placeholder="Enter Year"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Class">Class</label>
                    <input
                        type="text"
                        name="Class"
                        onChange={handleChange}
                        value={formData.Class}
                        placeholder="Enter class"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="English">English</label>
                    <input
                        type="number"
                        name="English"
                        value={formData.English}
                        placeholder="Enter English Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Kannada">Kannada</label>
                    <input
                        type="number"
                        name="Kannada"
                        onChange={(e) => handleChange(e)}
                        value={formData.Kannada}
                        placeholder="Enter Kannada Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Maths">Maths</label>
                    <input
                        type="number"
                        name="Maths"
                        onChange={(e) => handleChange(e)}
                        value={formData.Maths}
                        placeholder="Enter Maths Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Social">Social</label>
                    <input
                        type="number"
                        name="Social"
                        onChange={(e) => handleChange(e)}
                        value={formData.Social}
                        placeholder="Enter Social Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Science">Science</label>
                    <input
                        type="number"
                        name="Science"
                        onChange={(e) => handleChange(e)}
                        value={formData.Science}
                        placeholder="Enter Science Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label htmlFor="Hindi">Hindi</label>
                    <input
                        type="number"
                        name="Hindi"
                        onChange={(e) => handleChange(e)}
                        value={formData.Hindi}
                        placeholder="Enter Hindi Marks"
                        style={{
                            marginBottom: "15px",
                            padding: "10px",
                            width: "300px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "20px",
                }}
            >
                <Button
                    style={{
                        backgroundColor: "#28a745",
                        color: "white",
                        marginRight: "10px",
                    }}
                    type="submit"
                    onClick={handleSubmit}
                >
                    Save Changes
                </Button>
                <Link to="/table">
                    <Button
                        style={{ backgroundColor: "#ffc107", color: "black" }}
                    >
                        View Tables
                    </Button>
                </Link>
            </div>
        </div>
    </div>
</div>

      
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "5px",
  marginTop: "10px",
};
