import { userConstants } from "../constants/user.constants"
import { userService } from "../services/user.service"


const fetchPostDetails=(url)=>{
   return (dispatch,getState)=>{
    dispatch(request())
    userService.fetchPostDetails(url)
    .then((res)=>{
        dispatch(success(res))
    })
    .catch((err)=>{
        dispatch(failure(err.toString()))
    })
   }
   function request(){
    return {type:userConstants.POSTDETAILS_REQUEST}
   }
   function success(res){
    return {type:userConstants.POSTDETAILS_SUCCESS,res}
   }
   function failure(){
    return {type:userConstants.POSTDETAILS_FAILURE}
   }
}

export const userActions={
    fetchPostDetails
}