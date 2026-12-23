
import {useParams,Link} from "react-router-dom";

const courses=[
    {id:1,name:"React Development",description:"Learn React components, hooks and routing."},
    {id:2,name:"Java Programming",description:"Learn Java programming and object-oriented concepts."},
    {id:3,name:"Database Management",description:"Learn SQL and database management."},
    {id:4,name:"Web Development",description:"Learn HTML, CSS and JavaScript."}
];

function CourseDetails(){
    const {courseId}=useParams();
    const course=courses.find((c)=>c.id===Number(courseId));

    if(!course){
        return <h2>Course not found</h2>;
    }

    return(
        <div>
            <h1>{course.name}</h1>
            <p>{course.description}</p>
            <Link to="/dashboard/courses">Back to Courses</Link>
        </div>
    );
}

export default CourseDetails;
