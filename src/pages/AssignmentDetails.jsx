
import {useState} from "react";
import {useParams,Link} from "react-router-dom";
import assignments from "../data/assignments";
import {useAuth} from "../context/AuthContext";
import {validateSubmission} from "../utils/validation";

function AssignmentDetails(){

    const {assignmentId}=useParams();
    const {user}=useAuth();

    const assignment=assignments.find(
        (a)=>a.id===Number(assignmentId)
    );

    const [submission,setSubmission]=useState("");
    const [message,setMessage]=useState("");

    if(!assignment){
        return <h2>Assignment not found</h2>;
    }

    function handleSubmit(e){
        e.preventDefault();

        if(!validateSubmission(submission)){
            setMessage("Please enter your submission.");
            return;
        }

        setMessage("Assignment submitted successfully!");
        setSubmission("");
    }

    return(
        <div>
            <h1>{assignment.title}</h1>

            <p>{assignment.description}</p>
            <p>Due Date: {assignment.dueDate}</p>
            <p>Status: {assignment.status}</p>

            {user?.role==="student" && (
                <form onSubmit={handleSubmit}>
                    <h3>Submit Assignment</h3>

                    <textarea
                        placeholder="Enter your submission"
                        value={submission}
                        onChange={(e)=>setSubmission(e.target.value)}
                        required
                    />

                    <button type="submit">Submit</button>
                </form>
            )}

            {message && <p>{message}</p>}

            <Link to="/dashboard/assignments">
                Back to Assignments
            </Link>
        </div>
    );
}

export default AssignmentDetails;
