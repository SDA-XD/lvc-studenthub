
import {createContext,useContext,useState} from "react";

const AuthContext=createContext();

const DEMO_USERS=[
    {
        name:"Alex",
        email:"student@example.com",
        password:"123456",
        role:"student"
    },
    {
        name:"Admin",
        email:"admin@example.com",
        password:"admin123",
        role:"admin"
    }
];

export function AuthProvider({children}){

    const [user,setUser]=useState(()=>{
        const saved=localStorage.getItem("studenthub_user");
        return saved?JSON.parse(saved):null;
    });

    function login(email,password){

        const found=DEMO_USERS.find(
            (u)=>u.email===email && u.password===password
        );

        if(!found){
            throw new Error("Invalid email or password");
        }

        setUser(found);
        localStorage.setItem("studenthub_user",JSON.stringify(found));
    }

    function register(name,email,password){

        const exists=DEMO_USERS.find((u)=>u.email===email);

        if(exists){
            throw new Error("Email already registered");
        }

        const newUser={
            name,
            email,
            password,
            role:"student"
        };

        DEMO_USERS.push(newUser);
        setUser(newUser);
        localStorage.setItem("studenthub_user",JSON.stringify(newUser));
    }

    function logout(){
        setUser(null);
        localStorage.removeItem("studenthub_user");
    }

    return(
        <AuthContext.Provider value={{user,login,register,logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    return useContext(AuthContext);
}
