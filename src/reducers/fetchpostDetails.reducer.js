
import { userConstants } from "../constants/user.constants";

export function FetchPostDetails(state={isLoading:false,data:null,error:null},action){
  switch(action.type){
    case userConstants.POSTDETAILS_REQUEST:
        return {...state,isLoading:true}
    case userConstants.POSTDETAILS_SUCCESS:
        return {...state,isLoading:false,data:action.res}
    case userConstants.POSTDETAILS_FAILURE:
        return {...state,isLoading:false}
    default:
        return state
  }
}