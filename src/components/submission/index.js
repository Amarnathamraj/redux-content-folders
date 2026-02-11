import { useDispatch, useSelector } from "react-redux"
import { userActions } from "../../actions/user.actions"

export const Submission=()=>{
    const dispatch=useDispatch()
    const fullStore=useSelector((store)=>store)
    console.log('fullStore',fullStore)
   const url='https://jsonplaceholder.typicode.com/posts'
const handleFetch=()=>{
    // dispatch(functions)
    dispatch(userActions.fetchPostDetails(url))
}

    const asyncIncrement=()=>{
 return (dispatch,getState)=>{
    setTimeout(()=>{
dispatch({type:'inc_count'})
    },3000)
 }
    }
    return <>
    <p>submiison</p>
    <button onClick={()=>dispatch(asyncIncrement())}>increment</button>
<button onClick={handleFetch}>Fetch Post Details</button>
    </>
}