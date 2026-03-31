import React,{useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
function Add(){
    const [data,setData] = useState({});
    const [error,setError] = useState({});
    const navigate = useNavigate();

    const handelValidation = () => {
        let err = {};
        let isValid = true

        if(!data.name){
            err.name = "Name Is Required";
            isValid = false;
        }

        if(!data.email){
            err.email = "Email Is Required";
            isValid = false;
        }

        if(!data.password){
            err.password = "Password Is Required";
            isValid = false;
        }

        if(!data.mobile){
            err.mobile = "Mobile Is Required";
            isValid = false;
        }

        setError(err);
        return isValid;
    }



    const handelSubmit = (e) => {
        e.preventDefault();

        const validation = handelValidation();
        if(!validation){
            return;
        }

        axios.post("http://127.0.0.1:3000/addrecord",data)
        .then((res) => {
            alert(res.data.msg);
            setData({});
            navigate('/display');
        }).catch((err) => alert(err))
    }
    return(<>
        <div className="container">
        <h1>Add Record Form!</h1>
        <form onSubmit={handelSubmit}>
            Name:<input type="text" name="name" placeholder="Enter Name" value={data.name || ""} onChange={(e) => {setData({...data,name:e.target.value})}}/>
            <p style={{color:'red'}}>{error.name}</p><br/><br/>
            Email:<input type="email" name="email" placeholder="Enter Email" value={data.email || ""} onChange={(e) => {setData({...data,email:e.target.value})}}/>
            <p style={{color:'red'}}>{error.email}</p><br/><br/>
            Password:<input type="password" name="password" placeholder="Enter Password" value={data.password || ""} onChange={(e) => {setData({...data,password:e.target.value})}}/>
            <p style={{color:'red'}}>{error.password}</p><br/><br/>
            Mobile:<input type="number" name="mobile" placeholder="Enter Mobile" value={data.mobile || ""} onChange={(e) => {setData({...data,mobile:e.target.value})}}/>
            <p style={{color:'red'}}>{error.mobile}</p><br/><br/>
            <button type="submit">Add Record</button>
        </form>
        </div>
    </>)
}

export default Add