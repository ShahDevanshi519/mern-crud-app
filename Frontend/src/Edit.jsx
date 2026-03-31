import React,{useEffect,useState} from 'react';
import axios from 'axios';
import {useParams,useNavigate} from 'react-router-dom';


function Edit(){
    const {id} = useParams();
    const [data,setData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://127.0.0.1:3000/display/record/${id}`)
        .then((res) => {
            setData(res.data)
            console.log(res.data)
        })
        .catch((err) => console.log(err))
    },[])

    const handelSubmit = (e) => {
        e.preventDefault();

        axios.post(`http://127.0.0.1:3000/edit/${id}`,data)
        .then((res) => {
            if(res.data.flag === 1){
                alert(res.data.msg)
                navigate('/display');
            }else{
                alert(res.data.msg);
            }
        }).catch((err) => console.log(err))
    }
    return(<>
        <div className="container">
        <h1>Edit Page!</h1>
        <form onSubmit={handelSubmit}>
            Name:<input type="name" name="name" value={data.name || ""} onChange={(e) => {setData({...data,name:e.target.value})}}/><br/><br/>
            Email:<input type="email" name="email" value={data.email || ""} onChange={(e) => {setData({...data,email:e.target.value})}}/><br/><br/>
            Password:<input type="password" name="password" value={data.password || ""} onChange={(e) => setData({...data,password:e.target.value})}/><br/><br/>
            Mobile:<input type="number" name="mobile" value={data.mobile || ""} onChange={(e) => {setData({...data,mobile:e.target.value})}}/><br/><br/>
            <button type="submit">Edit Form</button>
        </form>
        </div>
    </>)
}

export default Edit