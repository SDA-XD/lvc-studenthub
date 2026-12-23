
import {useState,useCallback} from "react";
import {Link} from "react-router-dom";
import assignmentsData from "../data/assignments";
import {useAuth} from "../context/AuthContext";
import useDebounce from "../hooks/useDebounce";
import useThrottle from "../hooks/useThrottle";

function Assignments(){
    const [search,setSearch]=useState("");
    const [assignments,setAssignments]=useState(assignmentsData);
    const [scrollCount,setScrollCount]=useState(0);
    const {user}=useAuth();

    const handleScroll=useCallback(()=>{
        setScrollCount((count)=>count+1);
    },[]);

    useThrottle(handleScroll,500);

    const debouncedSearch=useDebounce(search,300);

    const filteredAssignments=assignments.filter((assignment)=>
        assignment.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    function deleteAssignment(id){
        setAssignments(assignments.filter((a)=>a.id!==id));
    }

    return(
        <div>
            <h1>Assignments</h1>

            <input
                type="text"
                placeholder="Search assignments"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />

            <p>Scroll events tracked: {scrollCount}</p>

            {filteredAssignments.map((assignment)=>(
                <div key={assignment.id}>
                    <h3>{assignment.title}</h3>
                    <p>Due: {assignment.dueDate}</p>
                    <p>Status: {assignment.status}</p>

                    <Link to={`/dashboard/assignments/${assignment.id}`}>
                        View Details
                    </Link>

                    {user?.role==="admin" && (
                        <button onClick={()=>deleteAssignment(assignment.id)}>
                            Delete
                        </button>
                    )}
                </div>
            ))}

            {filteredAssignments.length===0 && <p>No assignments found.</p>}
        </div>
    );
}

export default Assignments;
