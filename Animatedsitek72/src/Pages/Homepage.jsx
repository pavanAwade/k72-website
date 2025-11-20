// import Herosection from "../Components/Homepage/Herosection"

import HomeBottomText from "../Components/Homepage/HomeBottomText";
import HomeHeroText from "../Components/Homepage/HomeHeroText";
import Video from "../Components/Homepage/Video";

const Homepage = () => {
  return (
    <div className="text-white">
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Homepage;
