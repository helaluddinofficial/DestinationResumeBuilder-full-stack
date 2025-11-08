import HERO_IMG from "../assets/img-1.png";
import HERO_IMG2 from "../assets/img-2.png";
import HERO_IMG3 from "../assets/img-3.png";

const Hero = ({handleCTA}) => {
  return (
 <div className="container items-center relative z-10 flex flex-col justify-between md:flex-row gap-8 overflow-hidden ">
        {/* Left Text Section */}
        <div className="w-full md:w-1/2 text-center mr-4  md:text-left md:px-4">
          <h1 className="text-5xl font-bold mb-6">
            Build Your{" "}
            <span className="text-transparent bg-clip-text bg-[radial-gradient(circle,_blue_0%,_yellow_100%)] animate-pulse">
              Resume Effortlessly
            </span>
          </h1>
          <p className="text-base max-w-7xl md:text-lg mb-8 text-gray-700">
            Create your professional resume in minutes using our modern
            templates.
          </p>
          <button
            className="rounded-lg px-8 py-3 text-lg text-white bg-blue-500 hover:bg-blue-700 transition"
            onClick={handleCTA}
          >
            Get Started
          </button>
        </div>

        {/* Right Image Section */}
        <div className="w-full md:w-1/2 ">
        <div className=" grid grid-cols-1 md:grid-cols-2 justify-center overflow-hidden">
          {[HERO_IMG, HERO_IMG3].map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Hero ${index + 1}`}
              className="rounded-lg border-2 h-100 w-200"
              
            />
          ))}
        </div>
         </div>
      </div>
  )
}

export default Hero
