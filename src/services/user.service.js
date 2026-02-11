
const fetchPostDetails=async(url)=>{
   try{
  const res=await fetch(url)
  const data=await res.json()
  return data
   }
   catch(err){
throw err
   }
}

export const userService={
   fetchPostDetails
}