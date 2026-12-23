
import {useState} from "react";
import {useNavigate,Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const {login}=useAuth();
    const navigate=useNavigate();

    function handleSubmit(e){
        e.preventDefault();

        try{
            login(email,password);
            navigate("/dashboard");
        }
        catch(err){
            setError(err.message);
        }
    }

    return(
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email"
                    value={email} onChange={(e)=>setEmail(e.target.value)} required/>

                <input type="password" placeholder="Password"
                    value={password} onChange={(e)=>setPassword(e.target.value)} required/>

                <button type="submit">Login</button>
            </form>

            {error && <p>{error}</p>}

            <p>Don't have an account? <Link to="/register">Register</Link></p>
        </div>
    );
}

export default Login;
