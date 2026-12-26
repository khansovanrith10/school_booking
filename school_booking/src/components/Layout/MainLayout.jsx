
import { Link, Outlet } from "react-router-dom";
import { Flex, Input } from 'antd';

const MainLayout = () => {
    return (
        <div className="min-h-svh flex-col flex">
            <header className="flex justify-around mt-2.5">
                <h2 className="text-2xl text-white ">Name Of Univrsity</h2>
                <Flex vertical gap={12} >
                    <Input.Search placeholder="Search" variant="search" className="bg-white rounded-sm" />
                </Flex>
            </header>
            <main className="flex-1">
                <br />
                <div className="bg-blue-600 w-full mx-2.5 h-20 mt-4 text-2xl">
                    <nav className="text-shadow-white text-center pt-6 justify-around">
                        <Link to="/home" className=" text-white mr-7.5">Home | </Link>
                        <Link to="/newstudent" className="text-white mr-7.5">New Student | </Link>
                        <Link to="/return" className="text-white mr-7.5">Returning  | </Link>
                        <Link to="/student" className="text-white mr-7.5">Student  | </Link>
                        <Link to="/academic" className="text-white mr-7.5">Academices  | </Link>
                        <Link to="/faculty" className="text-white mr-7.5">Faculty  | </Link>
                    </nav>
                </div>
                <Outlet />
                    
                
                

            </main>
            <footer className="w-full h-20.75 bg-amber-950 fix ">
                <nav className="mt-4 items-center">
                    <Link to="/about" className=" text-white mr-7.5">About</Link>
                        <Link to="/employee" className="text-white mr-7.5">Employment </Link>
                        <Link to="/contact" className="text-white mr-7.5">Contact Us</Link>
                </nav>
            </footer>
        </div>
    );
}
export default MainLayout;