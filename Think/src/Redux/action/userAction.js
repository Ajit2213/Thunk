import axios from "axios";
import { GET_USER_FAIL,GET_USER_SUCCESS,GET_USER_REQUEST } from "../constant/userConstant"

export const userAction=()=>async (dispatch)=>{

    try{
     dispatch({type:GET_USER_REQUEST})
     const data=await axios.get("https://jsonplaceholder.typicode.com/users");
     dispatch({type:GET_USER_SUCCESS,payload:data.data})
    }catch(error){
dispatch({type:GET_USER_FAIL,payload:error.data })
    }
}