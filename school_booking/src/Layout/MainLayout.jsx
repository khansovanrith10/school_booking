
import {Link, Outlet} from "react-router-dom";

const MainLayout = ()=>{
    return (
        <div>
            <header>
            <h2 className="text-2xl text-black absolute left-5.5 top-5 ">Name Of Univrsity</h2>
        </header>
        <main>
            <br />
            <div className="bg-blue-600 w-full mx-2.5 h-20 mt-14 text-2xl">
                <nav className="text-shadow-white text-center pt-6 justify-start">
                    <Link to="/home" className=" text-white">Home | </Link>
                    <Link to="/newstudent" className="text-white">New Student | </Link>
                    <Link to="/return" className="text-white">Returning  | </Link>
                </nav>
            </div>
            <Outlet />
        </main>
        </div>
    );
}
export default MainLayout;