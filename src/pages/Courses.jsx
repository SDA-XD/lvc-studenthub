
import {Link} from "react-router-dom";

const courses=[
    {id:1,name:"React Development"},
    {id:2,name:"Java Programming"},
    {id:3,name:"Database Management"},
    {id:4,name:"Web Development"}
];

function Courses(){
    return(
        <div>
            <h1>Courses</h1>

            {courses.map((course)=>(
                <div key={course.id}>
                    <h3>{course.name}</h3>
                    <Link to={`/dashboard/courses/${course.id}`}>View Course</Link>
                </div>
            ))}
        </div>
    );
}

export default Courses;
