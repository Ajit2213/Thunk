import React from 'react'
import {useDispatch,useSelector} from "react-redux";
import {useState,useEffect} from "react"
import { userAction } from '../Redux/action/userAction';
import {Show}from "../Component/Show";
export const Data = () => {
    const dispatch=useDispatch();

    const userList=useSelector(state=>state.userList);
    console.log(userList);
const{loading,errors,users}=userList;
console.log({loading,errors,users});
    useEffect(()=>{
        dispatch(userAction())
    },[dispatch])

    return(
    <div>
        <h1>{
            loading?"loading":
            <div>
                {
                    users?.map((data,index)=>{
                        return(
                            <div key={index}>
                                <Show data={data}/>
                            </div>
                        )
                    })
                }
            </div>
            
            }</h1>
    </div>
    )
}
