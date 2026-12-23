
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import ErrorBoundary from "./components/ErrorBoundary";

import DashboardLayout from "./layouts/DashboardLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";
import Assignments from "./pages/Assignments";
import AssignmentDetails from "./pages/AssignmentDetails";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import About from "./pages/About";

function App(){

    return(
        <BrowserRouter>
            <ErrorBoundary>
                <Navbar/>

                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/unauthorized" element={<Unauthorized/>}/>

                    <Route element={<ProtectedRoute/>}>
                        <Route path="/dashboard" element={<DashboardLayout/>}>
                            <Route index element={<Dashboard/>}/>
                            <Route path="profile" element={<Profile/>}/>
                            <Route path="courses" element={<Courses/>}/>
                            <Route path="courses/:courseId" element={<CourseDetails/>}/>
                            <Route path="settings" element={<Settings/>}/>
                            <Route path="assignments" element={<Assignments/>}/>
                            <Route path="assignments/:assignmentId" element={<AssignmentDetails/>}/>
                        </Route>
                    </Route>

                    <Route element={<RoleRoute allowedRoles={["admin"]}/>}>
                        <Route path="/admin" element={<AdminDashboard/>}/>
                    </Route>

                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </ErrorBoundary>
        </BrowserRouter>
    );
}

export default App;
