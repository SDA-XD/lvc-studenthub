
import {Link} from "react-router-dom";

function Home(){
    return(
        <div>
            <h1>Welcome to StudentHub</h1>
            <p>Your student learning and assignment management platform.</p>
            <Link to="/login">Get Started</Link>
        </div>
    );
}

export default Home;
