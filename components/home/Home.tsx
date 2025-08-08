import DarkVeil from "@/background/DarkVeil/DarkVeil";
import FlightForm from "../FlightForm";

const Home = () => {
  return (
    <div className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden font-sans">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <DarkVeil warpAmount={1} speed={1} />
      </div>

      {/* Foreground Content */}
      <div className="z-10 text-center mx-auto">
        <h1 className="text-white text-5xl font-semibold tracking-[2px] mb-10">
          Flight{" "}
          <span className="ml-4 font-mono font-thin tracking-normal">
            Search
          </span>
        </h1>
        <div className="">
          <FlightForm />
        </div>
      </div>
    </div>
  );
};

export default Home;
