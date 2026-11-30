// ADDED: tools.ts imports these from "./lib/tool-impls", never shown. Stand-ins with
// fixed fake data in the shapes the Code-tab renderers read (tool-rendering/page.tsx).
export interface Flight {
  airline?: string;
  airlineLogo?: string;
  flightNumber?: string;
  origin?: string;
  destination?: string;
  date?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  status?: string;
  statusColor?: string;
  price?: string;
  currency?: string;
  [key: string]: unknown;
}

export function getWeatherImpl(location: string) {
  return { city: location, temperature: 68, humidity: 55, wind_speed: 10, conditions: "Sunny" };
}

export function queryDataImpl(_query: string) {
  return [
    { category: "Engineering", value: 42000, quarter: "Q1" },
    { category: "Marketing", value: 28000, quarter: "Q1" },
    { category: "Sales", value: 35000, quarter: "Q1" },
    { category: "Support", value: 15000, quarter: "Q1" },
  ];
}

export function rollDiceImpl(sides: number) {
  return { sides, result: 1 + Math.floor(Math.random() * sides) };
}

export function scheduleMeetingImpl(reason: string) {
  return { status: "pending_approval", reason };
}

export function searchFlightsImpl(flights: Flight[]) {
  return { flights };
}
