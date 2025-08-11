import{GET_USER_FAIL,GET_USER_REQUEST, GET_USER_SUCCESS} from "../constant/userConstant"

export const userReducer=(state={users:[],loading:false,errors:null},action)=>{

    switch(action.type){
        case GET_USER_REQUEST:
            return {loading:true,users:[]};

            case GET_USER_SUCCESS:
                return {loading:false,users:action.payload};

                case GET_USER_FAIL:
                    return {loading:false,users:[],errors:action.payload};

                    default:
                        return state;
    }

}