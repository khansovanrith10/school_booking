import OptionPage from "../../../components/OptionPage";
import SlideShow from "./SlideShow";


const HomePage = () => {
    return (
        <div>
            <h2 className="text-xl text-red-500 ">Welome to home page </h2>
            <SlideShow />
            <OptionPage title={"School Check "} />
            <OptionPage title={"School Payment"} />
            <OptionPage title={"School Information"} />
            <OptionPage title={"School Check "} />
            <OptionPage title={"School Payment"} />
            <OptionPage title={"School Information"} />
        </div>
    );
}

export default HomePage;