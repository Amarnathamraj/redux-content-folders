export const IncrementReducer=(state={count:10},action)=>{
    switch(action.type){
    case 'inc_count':
        return {count:state.count+1}
    default:
    return state
    }

   
}