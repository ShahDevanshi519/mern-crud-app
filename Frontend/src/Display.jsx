import axios from 'axios';
import React,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
function Display(){
    const [data,setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://127.0.0.1:3000/display")
        .then((res) => {setData(res.data)
            console.log(res.data)
        })
        .catch((err) => console.log(err))
    },[])

    const setEdit = (id) => {
        navigate(`/edit/${id}`);
    }

    const setDelete = (id) => {
        const answer = window.confirm("Are You Sure You Want To Delete This??");

        if(!answer){
            return;
        }

        axios.delete(`http://127.0.0.1:3000/deleterecord/${id}`)
        .then((res) => {
            if(res.data.flag === 1){
                alert(res.data.msg);
                setData(data.filter((item) => item._id !== id))
            }else{
                alert(res.data.msg);
            }  
        }).catch((err) => console.log(err))
    }
    return(<>
        <div className="container">
        <h1>Display!</h1>
        <table border={1}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Password</th>
                    <th>Mobile</th>
                    <th colSpan={2}>Action</th>
                </tr>
            </thead>
            <tbody>
        {data.map((val,key) => {
            return(<tr key={key}>
                <td>{key+1}</td>
                <td>{val.name}</td>
                <td>{val.email}</td>
                <td>{val.password}</td>
                <td>{val.mobile}</td>
                <td><button type="button" onClick={() => {setEdit(val._id)}}>Edit</button></td>
                <td><button type="button" onClick={() => {setDelete(val._id)}}>Delete</button></td>
            </tr>)
        })}
        </tbody>
        </table>
        </div>
    </>)
}

export default Display