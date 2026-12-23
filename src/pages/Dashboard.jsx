
import {useAuth} from "../context/AuthContext";

function Dashboard(){
    const {user}=useAuth();

    return(
        <div>
            <h1>Dashboard</h1>
            <h3>Hello, {user?.name}</h3>
            <p>Role: {user?.role}</p>
            <p>Welcome to your StudentHub dashboard.</p>
        </div>
    );
}

export default Dashboard;
