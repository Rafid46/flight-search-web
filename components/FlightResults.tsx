/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns/format";

type FlightResultsProps = {
  flights: any[];
};

export function FlightResults({ flights }: FlightResultsProps) {
  if (!flights || flights.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No flights found for your search criteria.
      </div>
    );
  }

  return (
    <Card className="bg-white/10 backdrop-blur-md border border-white/20 !text-white w-full">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl">Available Flights</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="hidden md:block">
          <div className="max-h-96 overflow-y-auto">
            <Table className="min-w-[800px] w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="text-left !text-white px-4 py-3">
                    Airline
                  </TableHead>
                  <TableHead className="text-left !text-white px-4 py-3">
                    Departure
                  </TableHead>
                  <TableHead className="text-left !text-white px-4 py-3">
                    Arrival
                  </TableHead>
                  <TableHead className="text-left !text-white px-4 py-3">
                    Stops
                  </TableHead>
                  <TableHead className="text-left !text-white px-4 py-3">
                    Duration
                  </TableHead>
                  <TableHead className="text-right !text-white px-4 py-3">
                    Price
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flights.map((flight, index) => (
                  <TableRow key={index} className="border-b border-white/10">
                    <TableCell className="font-medium text-left px-4 py-4">
                      {flight.validatingAirlineCodes &&
                      flight.validatingAirlineCodes.length > 0
                        ? flight.validatingAirlineCodes[0]
                        : "N/A"}
                    </TableCell>
                    <TableCell className="font-medium text-left px-4 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          {
                            flight.itineraries[0]?.segments[0]?.departure
                              ?.iataCode
                          }
                        </span>
                        <span className="text-sm text-white/70">
                          {format(
                            new Date(
                              flight.itineraries[0]?.segments[0]?.departure?.at
                            ),
                            "MMM dd, HH:mm"
                          )}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-left px-4 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          {
                            flight.itineraries[0]?.segments[
                              flight.itineraries[0]?.segments.length - 1
                            ]?.arrival?.iataCode
                          }
                        </span>
                        <span className="text-sm text-white/70">
                          {format(
                            new Date(
                              flight.itineraries[0]?.segments[
                                flight.itineraries[0]?.segments.length - 1
                              ]?.arrival?.at
                            ),
                            "MMM dd, HH:mm"
                          )}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-left px-4 py-4">
                      {flight.itineraries[0]?.segments.length - 1 === 0
                        ? "Direct"
                        : `${flight.itineraries[0]?.segments.length - 1} stop${
                            flight.itineraries[0]?.segments.length - 1 > 1
                              ? "s"
                              : ""
                          }`}
                    </TableCell>
                    <TableCell className="font-medium text-left px-4 py-4">
                      {flight.itineraries[0]?.duration
                        ? flight.itineraries[0].duration
                            .replace("PT", "")
                            .toLowerCase()
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-right font-semibold px-4 py-4">
                      <span className="text-lg">
                        ${flight.price?.grandTotal}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-4 p-4">
          {flights.map((flight, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-lg border border-white/10 p-4 space-y-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-semibold text-sm text-white/70">
                    Airline
                  </span>
                  <div className="font-medium">
                    {flight.validatingAirlineCodes &&
                    flight.validatingAirlineCodes.length > 0
                      ? flight.validatingAirlineCodes[0]
                      : "N/A"}
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-sm text-white/70">
                    Price
                  </span>
                  <div className="text-xl font-bold">
                    ${flight.price?.grandTotal}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold text-sm text-white/70">
                    Departure
                  </span>
                  <div className="font-medium">
                    {flight.itineraries[0]?.segments[0]?.departure?.iataCode}
                  </div>
                  <div className="text-sm text-white/70">
                    {format(
                      new Date(
                        flight.itineraries[0]?.segments[0]?.departure?.at
                      ),
                      "MMM dd, HH:mm"
                    )}
                  </div>
                </div>
                <div>
                  <span className="font-semibold text-sm text-white/70">
                    Arrival
                  </span>
                  <div className="font-medium">
                    {
                      flight.itineraries[0]?.segments[
                        flight.itineraries[0]?.segments.length - 1
                      ]?.arrival?.iataCode
                    }
                  </div>
                  <div className="text-sm text-white/70">
                    {format(
                      new Date(
                        flight.itineraries[0]?.segments[
                          flight.itineraries[0]?.segments.length - 1
                        ]?.arrival?.at
                      ),
                      "MMM dd, HH:mm"
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <span className="font-semibold text-sm text-white/70">
                    Stops
                  </span>
                  <div className="font-medium">
                    {flight.itineraries[0]?.segments.length - 1 === 0
                      ? "Direct"
                      : `${flight.itineraries[0]?.segments.length - 1} stop${
                          flight.itineraries[0]?.segments.length - 1 > 1
                            ? "s"
                            : ""
                        }`}
                  </div>
                </div>
                <div>
                  <span className="font-semibold text-sm text-white/70">
                    Duration
                  </span>
                  <div className="font-medium">
                    {flight.itineraries[0]?.duration
                      ? flight.itineraries[0].duration
                          .replace("PT", "")
                          .toLowerCase()
                      : "N/A"}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
