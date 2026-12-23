
import {Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function Navbar(){
    const {user}=useAuth();

    return(
        <nav>
            <Link to="/">Home</Link>{" | "}
            {!user && <Link to="/login">Login</Link>}{" "}
            {!user && <Link to="/register">Register</Link>}
            {user && <Link to="/dashboard">Dashboard</Link>}
        </nav>
    );
}

export default Navbar;
