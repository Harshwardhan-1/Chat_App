import {useState} from 'react';
import { useEffect} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AllPeople.css';
export default function AllPeople(){
    const navigate=useNavigate();
    const [data,setData]=useState([]);
    useEffect(()=>{
        const fetch=async()=>{
            try{
    const response=await axios.get('http://localhost:3000/api/all/allUser',{withCredentials:true});
    setData(response.data.data);
    }catch(err){
        console.log('this is the error:',err);
    }
};
        fetch();
    },[])


    const handleChat=(all)=>{
        navigate('/ChatPage',{state:{user:all}})
    }
    
    return(
        <>
          <div className="all-people-container">
        <h1>All People List are this</h1>
        {
            data.map((all,index)=>(
                <div className="user-card" key={index}>
                    <p>{all.name}</p>
                    <p>{all?.gmail}</p>
                    <button onClick={()=>handleChat(all)}>Chat With User</button>
                </div>
            ))
        }
        </div>
        </>
    );
}