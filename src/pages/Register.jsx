
import {useState} from "react";
import {useNavigate,Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import {validateEmail,validatePassword,validateName} from "../utils/validation";

function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const {register}=useAuth();
    const navigate=useNavigate();

    function handleSubmit(e){
        e.preventDefault();

        if(!validateName(name)){
            setError("Enter a valid name");
            return;
        }

        if(!validateEmail(email)){
            setError("Enter a valid email");
            return;
        }

        if(!validatePassword(password)){
            setError("Password must contain at least 6 characters");
            return;
        }

        try{
            register(name,email,password);
            navigate("/dashboard");
        }
        catch(err){
            setError(err.message);
        }
    }

    return(
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name"
                    value={name} onChange={(e)=>setName(e.target.value)} required/>

                <input type="email" placeholder="Email"
                    value={email} onChange={(e)=>setEmail(e.target.value)} required/>

                <input type="password" placeholder="Password"
                    value={password} onChange={(e)=>setPassword(e.target.value)} required/>

                <button type="submit">Register</button>
            </form>

            {error && <p>{error}</p>}

            <p>Already registered? <Link to="/login">Login</Link></p>
        </div>
    );
}

export default Register;
