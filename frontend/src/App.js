import { BrowserRouter as Router, Routes, Route } from "react-router-dom";import Login from './pages/Login';
import Dashboard from './pages/Developer_Dashboard';
import Projects from './pages/Projects';
import Task from './pages/Task';
import Users from './pages/Users';
import DeveloperDashboard from "./pages/Developer_Dashboard";


function App(){
  return(
    <Router>
      <Routes>
        <Route path='/' element = {<Login/>}/>
        <Route path="/developer" element = {<DeveloperDashboard/>}/>
        <Route path='/projects' element = {<Projects/>}/>
        <Route path='tasks' element = {<Task/>}/>
        <Route path='/users' element = {<Users/>}/>
      </Routes>
    </Router>
  )
}

export default App;