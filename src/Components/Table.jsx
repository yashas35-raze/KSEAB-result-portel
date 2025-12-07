// import React, { useEffect, useState } from "react";
// import { Button, Modal, Navbar, Nav, Form } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { MDBBtn } from "mdb-react-ui-kit";

// export default function App() {
//   const [data, setData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     const storedData = JSON.parse(localStorage.getItem("Result"));
//     if (storedData) {
//       setData(storedData);
//     }
//   }, []);
//   const handleSearch = () => {
//     const query = searchQuery.toLowerCase();
//     console.log(query);

//     const filteredResults = data.filter((user) => user.Name.toLowerCase().includes(query) || user.RegNo.toLowerCase().includes(query));
      
//       // const isPassFailMatch =
//       //   (query === "pass" && user.resultStatus === "Pass") ||
//       //   (query === "fail" && user.resultStatus === "Fail");
//       // return isNameMatch || isRegNoMatch || isPassFailMatch;

//     // Log filtered results to check if they are correct
//     console.log("Filtered Results: ", filteredResults);

//     // Update the state with filtered data
//     setFilteredData(filteredResults);
//   };

//   const handleDelete = (item) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete this RegNo ${item.RegNo}`
//     );
//     if (confirmed) {
//       const updatedData = data.filter((user) => user.RegNo !== item.RegNo);
//       setData(updatedData);
//       localStorage.setItem("Result", JSON.stringify(updatedData));
//     }
//   };

//   const handleView = (item) => {
//     setSelectedUser(item);
//     setOpen(true);
//   };

//   const tableRows = filteredData?.map((i) => {
//     const { Hindi, English, Kannada, Maths, Science, Social } = i;
//     const totalMarks =
//       Number(Hindi) +
//       Number(English) +
//       Number(Kannada) +
//       Number(Maths) +
//       Number(Science) +
//       Number(Social);

//     // Check if any subject mark is less than 35
//     const isFail =
//       Hindi < 35 ||
//       English < 35 ||
//       Kannada < 35 ||
//       Maths < 35 ||
//       Science < 35 ||
//       Social < 35;

//     // If any subject mark is less than 35, mark as Fail; otherwise, mark as Pass
//     const resultStatus = isFail ? (
//       <span style={{ color: "red" }}>Fail</span>
//     ) : (
//       <span style={{ color: "green" }}>Pass</span>
//     );

//     return (
//       <tr key={i.RegNo}>
//         <td>{i.RegNo}</td>
//         <td>{i.SchoolName}</td>
//         <td>{i.Name}</td>
//         <td>{i.DOB}</td>
//         <td>{i.Gender}</td>
//         <td>{i.Class}</td>
//         <td>{i.Year}</td>
//         <td>{i.English}</td>
//         <td>{i.Kannada}</td>
//         <td>{i.Maths}</td>
//         <td>{i.Science}</td>
//         <td>{i.Social}</td>
//         <td>{i.Hindi}</td>
//         <td>{totalMarks}</td>
//         <td>{resultStatus}</td>

//         <td style={{ display: "flex", gap: "5px" }}>
//           <Button variant="danger" onClick={() => handleDelete(i)}>
//             Delete
//           </Button>
//           <Button variant="success" onClick={() => handleView(i)}>
//             View
//           </Button>
//           <Link to={`/edit/${i.RegNo}`}>
//             <Button>Edit</Button>
//           </Link>
//         </td>
//         <td></td>
//       </tr>
//     );
//   });

//   return (
//     <div>
//       <Navbar bg="primary" variant="dark">
//         <Navbar.Brand style={{ color: "white", marginLeft: "10px" }}>
//           Admin
//         </Navbar.Brand>
//         <Nav className="mr-auto">
//           <Link to="/insert" className="nav-link" style={{ color: "white" }}>
//             INSERT
//           </Link>
//           <Link to="/" className="nav-link" style={{ color: "white" }}>
//             HOME
//           </Link>
//         </Nav>

//         {/* Search form */}
//         <Button
//           // variant="outline-light"
//           onClick={handleSearch}
//           style={{ marginRight: "50px" }}
//         >
//           Search
//         </Button>
//         <Form.Control
//           type="text"
//           placeholder="Search"
//           className="mr-sm-0"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           inline={true.toString()} // Convert boolean to string
//           style={{ marginRight: "900px", marginLeft: "-40px" }}
//         />
//       </Navbar>

//       <div>
//         <table className="table align-middle mb-0 bg-white">
//           <thead className="bg-light">
//             <tr>
//               <th>RegNo</th>
//               <th>School-Name</th>
//               <th>Name</th>
//               <th>DOB</th>
//               <th>Gender</th>
//               <th>Class</th>
//               <th>Year</th>
//               <th>English</th>
//               <th>Kannada</th>
//               <th>Maths</th>
//               <th>Science</th>
//               <th>Social</th>
//               <th>Hindi</th>
//               <th>Total</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>{tableRows}</tbody>
//         </table>
//       </div>

//       <Modal
//         show={open}
//         onHide={() => setOpen(false)}
//         style={{
//           borderRadius: "15px",
//           boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
//         }}
//       >
//         <Modal.Header
//           closeButton
//           style={{
//             backgroundColor: "#007bff",
//             color: "#ffffff",
//             borderBottom: "none",
//             borderTopLeftRadius: "15px",
//             borderTopRightRadius: "15px",
//           }}
//         >
//           <Modal.Title>User Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body style={{ padding: "20px" }}>
//           {selectedUser && (
//             <div>
//               <center>
//                 <table
//                   border="2"
//                   cellPadding="5"
//                   cellSpacing="0"
//                   className="result-table"
//                 >
//                   <tr className="horizontal-line">
//                     <td className="vertical-line oo">Name</td>
//                     <td className="oo" colSpan="3">
//                       {selectedUser.Name}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="oo">DOB</td>
//                     <td className="oo" colSpan="3">
//                       {selectedUser.DOB}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="oo">Class</td>
//                     <td className="oo" colSpan="3">
//                       {selectedUser.Class}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="oo">School Name</td>
//                     <td className="oo" colSpan="3">
//                       {selectedUser.SchoolName}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="oo">Year</td>
//                     <td className="oo" colSpan="2">
//                       {selectedUser.Year}
//                     </td>
//                     {/* <td className="oo">{selectedUser.Gender}</td> */}
//                   </tr>
//                   <tr>
//                     <td className="oo">Register No</td>
//                     <td className="oo" colSpan="2">
//                       {selectedUser.RegNo}
//                     </td>
//                     {/* <td className="oo">{selectedUser.Gender}</td> */}
//                   </tr>
//                   <tr>
//                     <th className="hii">Subject</th>
//                     <th className="hii">Marks</th>
//                     {/* <th className="hii">Grade</th>
//               <th className="hii">Percentage</th> */}
//                   </tr>
//                   <tr>
//                     <td className="hi">Hindi</td>
//                     <th className="lll">{selectedUser.Hindi}</th>
//                     {/* <th className="mm">{selectedUser.Hindi}</th> */}
//                   </tr>
//                   <tr>
//                     <td className="hi">English</td>
//                     <th className="lll">{selectedUser.English}</th>
//                     {/* <th className="mm">{(searchResult.English}</th> */}
//                   </tr>
//                   <tr>
//                     <td className="hi">Kannada</td>
//                     <th className="lll">{selectedUser.Kannada}</th>
//                   </tr>
//                   <tr>
//                     <td className="hi">Maths</td>
//                     <th className="lll">{selectedUser.Maths}</th>
//                   </tr>
//                   <tr>
//                     <td className="hi">Science</td>
//                     <th className="lll">{selectedUser.Science}</th>
//                   </tr>
//                   <tr>
//                     <td className="hi">Social</td>
//                     <th className="lll">{selectedUser.Social}</th>
//                   </tr>
//                 </table>
//               </center>
//             </div>
//           )}
//         </Modal.Body>
//         <Modal.Footer
//           style={{
//             borderTop: "none",
//             borderBottomLeftRadius: "15px",
//             borderBottomRightRadius: "15px",
//             backgroundColor: "#f8f9fa",
//           }}
//         >
//           <Button variant="secondary" onClick={() => setOpen(false)}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }
// const styles = {
//   info: {
//     fontSize: "18px",
//     margin: "5px 0",
//   },
//   subject: {
//     fontSize: "16px",
//     margin: "5px 0",
//   },
// };


import React, { useEffect, useState } from "react";
import { Button, Modal, Navbar, Nav, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { MDBBtn } from "mdb-react-ui-kit";

export default function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("Result"));
    if (storedData) {
      setData(storedData);
    }
  }, []);
  const handleSearch = () => {
    const query = searchQuery.toLowerCase();
    const filteredResults = data.filter((user) => {
      const isNameMatch = user.Name.toLowerCase().includes(query);
      const isRegNoMatch = user.RegNo.toString().includes(query);
      const isPassFailMatch =
        (query === "pass" && user.resultStatus === "Pass") ||
        (query === "fail" && user.resultStatus === "Fail");
      return isNameMatch || isRegNoMatch || isPassFailMatch;
    });

    // Log filtered results to check if they are correct
    console.log("Filtered Results: ", filteredResults);

    // Update the state with filtered data
    setFilteredData(filteredResults);
  };

  const handleDelete = (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this RegNo ${item.RegNo}`
    );
    if (confirmed) {
      const updatedData = data.filter((user) => user.RegNo !== item.RegNo);
      setData(updatedData);
      localStorage.setItem("Result", JSON.stringify(updatedData));
    }
  };

  const handleView = (item) => {
    setSelectedUser(item);
    setOpen(true);
  };
const [Search ,setSearch]= useState("")
console.log(Search);

 

const filteredRows = data
  .filter((i) => {
    return searchQuery.toLowerCase() === '' || i.RegNo.toString().toLowerCase().includes(searchQuery.toLowerCase());
  })
  .map((i) => {
    const totalMarks =
      Number(i.Hindi) +
      Number(i.English) +
      Number(i.Kannada) +
      Number(i.Maths) +
      Number(i.Science) +
      Number(i.Social);

    const isFail =
      i.Hindi < 35 ||
      i.English < 35 ||
      i.Kannada < 35 ||
      i.Maths < 35 ||
      i.Science < 35 ||
      i.Social < 35;

    const resultStatus = isFail ? (
      <span style={{ color: 'red' }}>Fail</span>
    ) : (
      <span style={{ color: 'green' }}>Pass</span>
    );

    return (
      
      <tr key={i.RegNo}>
        <td>{i.RegNo}</td>
        <td>{i.SchoolName}</td>
        <td>{i.Name}</td>
        <td>{i.DOB}</td>
        <td>{i.Gender}</td>
        <td>{i.Class}</td>
        <td>{i.Year}</td>
        <td>{i.English}</td>
        <td>{i.Kannada}</td>
        <td>{i.Maths}</td>
        <td>{i.Science}</td>
        <td>{i.Social}</td>
        <td>{i.Hindi}</td>
        <td>{totalMarks}</td>
        <td>{resultStatus}</td>
        <td style={{ display: 'flex', gap: '5px' }}>
          <Button variant='danger' onClick={() => handleDelete(i)}>
            Delete
          </Button>
          <Button variant='success' onClick={() => handleView(i)}>
            View
          </Button>
          <Link to={`/edit/${i.RegNo}`}>
            <Button>Edit</Button>
          </Link>
        </td>
        <td></td>
      </tr>
    );
  });

// Now you can use filteredRows in your component JSX.

  return (
    <div>
      <Navbar bg="primary" variant="dark">
        <Navbar.Brand style={{ color: "white", marginLeft: "10px" }}>
          Admin
        </Navbar.Brand>
        <Nav className="mr-auto">
          <Link to="/insert" className="nav-link" style={{ color: "white" }}>
            INSERT
          </Link>
          <Link to="/" className="nav-link" style={{ color: "white" }}>
            HOME
          </Link>
        </Nav>

        {/* Search form */}
        <Button
          // variant="outline-light"
          onClick={handleSearch}
          style={{ marginRight: "50px" }}
        >
          Search
        </Button>
        <Form.Control
          type="text"
          placeholder="Search"
          className="mr-sm-0"
          value={searchQuery}
          onChange={(e) => setSearch(e.target.value)}
          inline={true.toString()} // Convert boolean to string
          style={{ marginRight: "900px", marginLeft: "-40px" }}
        />
      </Navbar>

      <div>
        <table className="table align-middle mb-0 bg-white">
          <thead className="bg-light">
            <tr>
              <th>RegNo</th>
              <th>School-Name</th>
              <th>Name</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Class</th>
              <th>Year</th>
              <th>English</th>
              <th>Kannada</th>
              <th>Maths</th>
              <th>Science</th>
              <th>Social</th>
              <th>Hindi</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{filteredRows}</tbody>
        </table>
      </div>

      <Modal
        show={open}
        onHide={() => setOpen(false)}
        style={{
          borderRadius: "15px",
          boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
        }}
      >
        <Modal.Header
          closeButton
          style={{
            backgroundColor: "#007bff",
            color: "#ffffff",
            borderBottom: "none",
            borderTopLeftRadius: "15px",
            borderTopRightRadius: "15px",
          }}
        >
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: "20px" }}>
          {selectedUser && (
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
                      {selectedUser.Name}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">DOB</td>
                    <td className="oo" colSpan="3">
                      {selectedUser.DOB}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">Class</td>
                    <td className="oo" colSpan="3">
                      {selectedUser.Class}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">School Name</td>
                    <td className="oo" colSpan="3">
                      {selectedUser.SchoolName}
                    </td>
                  </tr>
                  <tr>
                    <td className="oo">Year</td>
                    <td className="oo" colSpan="2">
                      {selectedUser.Year}
                    </td>
                    {/* <td className="oo">{selectedUser.Gender}</td> */}
                  </tr>
                  <tr>
                    <td className="oo">Register No</td>
                    <td className="oo" colSpan="2">
                      {selectedUser.RegNo}
                    </td>
                    {/* <td className="oo">{selectedUser.Gender}</td> */}
                  </tr>
                  <tr>
                    <th className="hii">Subject</th>
                    <th className="hii">Marks</th>
                    {/* <th className="hii">Grade</th>
              <th className="hii">Percentage</th> */}
                  </tr>
                  <tr>
                    <td className="hi">Hindi</td>
                    <th className="lll">{selectedUser.Hindi}</th>
                    {/* <th className="mm">{selectedUser.Hindi}</th> */}
                  </tr>
                  <tr>
                    <td className="hi">English</td>
                    <th className="lll">{selectedUser.English}</th>
                    {/* <th className="mm">{(searchResult.English}</th> */}
                  </tr>
                  <tr>
                    <td className="hi">Kannada</td>
                    <th className="lll">{selectedUser.Kannada}</th>
                  </tr>
                  <tr>
                    <td className="hi">Maths</td>
                    <th className="lll">{selectedUser.Maths}</th>
                  </tr>
                  <tr>
                    <td className="hi">Science</td>
                    <th className="lll">{selectedUser.Science}</th>
                  </tr>
                  <tr>
                    <td className="hi">Social</td>
                    <th className="lll">{selectedUser.Social}</th>
                  </tr>
                </table>
              </center>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer
          style={{
            borderTop: "none",
            borderBottomLeftRadius: "15px",
            borderBottomRightRadius: "15px",
            backgroundColor: "#f8f9fa",
          }}
        >
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
const styles = {
  info: {
    fontSize: "18px",
    margin: "5px 0",
  },
  subject: {
    fontSize: "16px",
    margin: "5px 0",
  },
};
