import { NextResponse } from "next/server";

const AMADEUS_TOKEN_URL =
  "https://test.api.amadeus.com/v1/security/oauth2/token";
const AMADEUS_FLIGHT_OFFERS_URL =
  "https://test.api.amadeus.com/v2/shopping/flight-offers";

export async function POST(req: Request) {
  const { originLocationCode, destinationLocationCode, departureDate, adults } =
    await req.json();

  if (
    !originLocationCode ||
    !destinationLocationCode ||
    !departureDate ||
    !adults
  ) {
    return NextResponse.json(
      { error: "Missing required parameters" },
      { status: 400 }
    );
  }

  const clientId = process.env.AMADEUS_CLIENT_ID;
  const clientSecret = process.env.AMADEUS_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json(
      { error: "Amadeus API credentials not set" },
      { status: 500 }
    );
  }

  try {
    const tokenResponse = await fetch(AMADEUS_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
      }).toString(),
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Amadeus Token Error:", errorText);
      return NextResponse.json(
        { error: "Failed to get Amadeus access token" },
        { status: tokenResponse.status }
      );
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    const flightOffersResponse = await fetch(
      `${AMADEUS_FLIGHT_OFFERS_URL}?originLocationCode=${originLocationCode}&destinationLocationCode=${destinationLocationCode}&departureDate=${departureDate}&adults=${adults}&currencyCode=USD&max=10`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!flightOffersResponse.ok) {
      const errorText = await flightOffersResponse.text();
      console.error("Amadeus Flight Offers Error:", errorText);
      return NextResponse.json(
        { error: "Failed to fetch flight offers from Amadeus" },
        { status: flightOffersResponse.status }
      );
    }

    const flightData = await flightOffersResponse.json();
    return NextResponse.json(flightData);
  } catch (error) {
    console.error("Server error during flight search:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
