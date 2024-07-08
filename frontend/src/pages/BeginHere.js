/** @format */

import BottomBar from "../components/BottomBar.jsx";
import "./BeginHere.css";

const titles = [
  "Webflow Case Study",
  "Crest Marketting Campaigns",
  "Salad Bonuses",
  "Butt Fingers",
  "Plastic Surgery Ideas",
  "Taylor Swift ghostwriting",
];
const dates = ["1/1/1", "2/2/2", "3/3/3", "4/4/4", "5/5/5", "6/6/6"];
let mockdata = [];
for (let i = 0; i < titles.length; i++) {
  mockdata.push({ title: titles[i], date: dates[i] });
}

const GridItem = ({ title, date, index }) => {
  let opacityClass = index % 2 === 0 ? `bg-bwblue/50` : `bg-bwblue/10`;
  console.log(opacityClass);
  return (
    <div
      className={`flex-shrink-0 flex-col h-[40vw] ${opacityClass} rounded-lg w-[56vw] mx-2 text-left shadow-custom-1 p-[4vw]`}
    >
      <div className="flex flex-col h-full justify-between mx-[2vw]">
        <div className="text-bwdblue font-semibold">{title}</div>
        <div className="text-bwdblue mb-[6vw]">{date}</div>
      </div>
    </div>
  );
};

const LandingPage = () => {
  return (
    <div className=" h-[full] w-full font-poppins">
      <div className="flex flex-col w-full h-[100vh]">
        <div className="flex flex-col justify-center items-center">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg"
            alt="Brainwrite Logo"
            className="w-[80px] sm:w-[80px] mt-[32vw] mb-[6vw] sm:mt-[15vw] sm:mb-[4vw] md:mt-[15vw] md:mb-[3vw] lg:w-[90px] lg:mt-[10vw] lg:mb-[3vw]  xl:mt-[10vw] xl:mb-[3vw]"
          ></img>
        </div>
        <div className="text-bwdblue font-semibold text-[1.5rem]">
          Begin here!
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-center mt-[8vw] gap-[5vw] mb-[10vw]">
          <div className="border-bwdblue text-bwdblue font-semibold  border-[2px]  py-2 w-[40vw] text-[1rem] rounded-xl cursor-pointer">
            Create Session
          </div>
          <div className="border-bwblue text-bwblue font-semibold  border-[2px]  py-2 w-[40vw] text-[1rem] rounded-xl cursor-pointer">
            Join Session
          </div>
        </div>
        <hr className="mx-[5vw] border-[#CDCDCD] border-[1.2px]"></hr>
        <div className="font-semibold text-[1.5rem] text-left mt-[10vw] mx-[6vw]">
          Saved session boards
        </div>
        <div className="overflow-x-auto pb-[10vw] pt-[5vw]">
          <div className="flex space-x-4 px-4">
            {mockdata.map((item, index) => (
              <GridItem
                key={index}
                title={item.title}
                date={item.date}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
      <BottomBar className="h-1000vw" />
    </div>
  );
};

export default LandingPage;
