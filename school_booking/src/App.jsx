import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './components/Layout/MainLayout';
import HomePage from './presentation/pages/home/HomePage';
import NewStudentPage from './presentation/pages/news/NewStudentPage';
import ReturningPage from './presentation/pages/returning/ReturningPage';
import StudentPage from './presentation/pages/Student/StudentPage';
import AcademicPage from './presentation/pages/academices/AcademicPage';
import FacultyPage from './presentation/pages/faculty/FacultyPage';
import AboutPage from './presentation/pages/about/AboutPage';
import EmployeePage from './presentation/pages/employee/EmployeePage';
import ContactPage from './presentation/pages/contact/ContactPage';

function App() {

  return (

    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route path={"/home"} element={<HomePage />} />
            <Route path={"/newstudent"} element={<NewStudentPage />} />
            <Route path={"/return"} element={<ReturningPage />} />
            <Route path={"/student"} element={<StudentPage />} />
            <Route path={"/academic"} element={<AcademicPage />} />
            <Route path={"/faculty"} element={<FacultyPage />} />
            <Route path={"/about"} element={< AboutPage/>} />
            <Route path={"/employee"} element={<EmployeePage />} />
            <Route path={"/contact"} element={<ContactPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
