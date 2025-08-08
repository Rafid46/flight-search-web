/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import DarkVeil from "@/background/DarkVeil/DarkVeil";
import FlightForm from "../FlightForm";
import { useState } from "react";
import { FlightResults } from "../FlightResults";

const Home = () => {
  const [flights, setFlights] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const handleSearch = async (data: any) => {
  //   setLoading(true);
  //   setFlights([]);
  //   try {
  //     const res = await fetch("/api/flight-search", {
  //       method: "POST",
  //       headers: {
  //         "content-type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         originLocationCode: data.originLocationCode,
  //         destinationLocationCode: data.destinationLocationCode,
  //         departureDate: data.departureDate.toISOString().split("T")[0],
  //         adults: data.adults,
  //       }),
  //     });
  //     if (!res) throw new Error("error");
  //     const results = await res.json();
  //     setFlights(results.data || []);
  //   } catch (error) {
  //     console.error(error, "failed to search");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSearch = async (data: {
    originLocationCode: string;
    destinationLocationCode: string;
    departureDate: Date;
    adults: number;
  }) => {
    setLoading(true);
    setError(null);
    setFlights([]); // Clear previous results

    try {
      const response = await fetch("/api/flight-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originLocationCode: data.originLocationCode.toUpperCase(),
          destinationLocationCode: data.destinationLocationCode.toUpperCase(),
          departureDate: data.departureDate.toISOString().split("T")[0],
          adults: data.adults,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch flights");
      }

      const result = await response.json();
      setFlights(result.data || []);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      console.error("Flight search error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden font-sans">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <DarkVeil warpAmount={0.8} speed={1} />
      </div>

      {/* Foreground Content */}
      <div className="z-10 text-center mx-auto mt-32">
        <h1 className="text-white text-5xl font-semibold tracking-[2px] mb-10">
          Flight{" "}
          <span className="ml-4 font-mono font-thin tracking-normal">
            Search
          </span>
        </h1>
        <div className="">
          <FlightForm onSubmit={handleSearch} loading={loading} />
        </div>
        <div className="mt-16">
          {!loading && flights.length > 0 && (
            <FlightResults flights={flights} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
