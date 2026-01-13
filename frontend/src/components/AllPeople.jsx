import {useState} from 'react';
import { useEffect} from 'react';
import axios from 'axios';
export default function AllPeople(){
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
    return(
        <>
        <h1>All People List are this</h1>
        {
            data.map((all,index)=>(
                <div key={index}>
                    <p>{all.name}</p>
                    <p>{all?.gmail}</p>
                    <button>Chat With User</button>
                </div>
            ))
        }
        </>
    );
}