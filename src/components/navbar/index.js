import { NavLink } from "react-router-dom"
import './nav.css'
export const Navbar=()=>{
    return <>
 
     <nav className="navbar">
        <NavLink to='/' className='nav-link'>Home</NavLink>
        <NavLink to='/mui' className='nav-link'>Material Ui</NavLink>
     </nav>
    </>
}