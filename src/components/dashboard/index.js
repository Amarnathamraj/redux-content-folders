import { Link, NavLink } from "react-router-dom";


export default function Dashboard(){
    return <>
    <p>Dashboard</p>
    <Link to='/submission'>submission</Link><br/>
    {/* <Link to='/mui'>Material ui</Link> */}
    <nav>
    <NavLink to='/mui' className="nav-link">Material Ui</NavLink>
    </nav>
    </>
}