
import {NavLink,Outlet} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function DashboardLayout(){
    const {user,logout}=useAuth();

    return(
        <div>
            <nav>
                <NavLink to="/dashboard">Dashboard</NavLink>{" | "}
                <NavLink to="/dashboard/profile">Profile</NavLink>{" | "}
                <NavLink to="/dashboard/courses">Courses</NavLink>{" | "}
                <NavLink to="/dashboard/assignments">Assignments</NavLink>{" | "}
                <NavLink to="/dashboard/settings">Settings</NavLink>
                {user?.role==="admin" && (
                    <>{" | "}<NavLink to="/admin">Admin</NavLink></>
                )}
                {" | "}
                <button onClick={logout}>Logout</button>
            </nav>

            <h3>Welcome, {user?.name}</h3>

            <Outlet/>
        </div>
    );
}

export default DashboardLayout;
