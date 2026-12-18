import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './Layout/MainLayout';
import HomePage from './presentation/pages/home/HomePage';
import NewStudentPage from './presentation/pages/news/NewStudentPage';
import ReturningPage from './presentation/pages/returning/ReturningPage';

function App() {

  return (

    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route path={"/home"} element={<HomePage />} />
            <Route path={"/newstudent"} element={<NewStudentPage />} />
            <Route path={"/return"} element={<ReturningPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
