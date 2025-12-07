import { Input } from '@mui/material'
import React, { useState,useEffect } from 'react'
import { Button } from 'react-bootstrap'

import { Link, useNavigate } from 'react-router-dom'


export default function Form() {

    const navigate=useNavigate()

    const [form,setForm]=useState()
    const Name=(e)=>{
        console.log({[e.target.name]:e.target.value  })
        setForm({...form,[e.target.name]:e.target.value})
    }

    let initialValue;
    if(localStorage.getItem("Result")===null){
        initialValue=[];
    }else{
        initialValue=JSON.parse(localStorage.getItem("Result"))
    }
    
    const [value,setValue]=useState(initialValue)

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const newId = value.length===0 ? 1:value[value.length-1].id+1
        let user={
            id:newId,
            ...form
        }
        const newValue=[...value,user]
        setValue(newValue)

        localStorage.setItem("Result",JSON.stringify(newValue))
        console.log(newValue)

        navigate('/table')        
        console.log(form)

   

    }

    
  return (
    <div>
 <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center',justifyContent: 'center', height: '100vh', backgroundColor: 'white' ,marginLeft:'0px'}}>
  <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.1)' }}>
    <h1 style={{ color: '#007BFF', marginBottom: '20px', textAlign: 'center' ,marginLeft:'80px'}}><b>INPUT FORM</b></h1>
    <div style={{marginLeft:'0px',display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'20px', }}>
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='RegNo' onChange={(e) => Name(e)} placeholder='Enter RegNo' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='SchoolName' onChange={(e) => Name(e)} placeholder='School Name' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='Name' onChange={(e) => Name(e)} placeholder='Name' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='DOB' onChange={(e) => Name(e)} placeholder='DOB' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='Gender' onChange={(e) => Name(e)} placeholder='Gender' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='Year' onChange={(e) => Name(e)} placeholder='year' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" name='Class' onChange={(e) => Name(e)} placeholder='Class' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='English' onChange={(e) => Name(e)} placeholder='Enter English Marks' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='Kannada' onChange={(e) => Name(e)} placeholder='Enter Kannada Marks' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='Maths' onChange={(e) => Name(e)} placeholder='Enter Maths Marks' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='Social' onChange={(e) => Name(e)} placeholder='Enter Social Marks' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='Science' onChange={(e) => Name(e)} placeholder='Enter Science Marks' />
    <input style={{ marginBottom: '15px', padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }} type="number" name='Hindi' onChange={(e) => Name(e)} placeholder='Enter Hindi Marks' />
    </div>


    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <Button style={{ backgroundColor: '#28a745', color: 'white', marginRight: '10px' }} type='submit' onClick={handleSubmit}>Submit</Button>
      <Link to='/table'><Button style={{ backgroundColor: '#ffc107', color: 'black' }}>View Tables</Button></Link>
    </div>
  </div>
</div>


    </div>
  )
}
