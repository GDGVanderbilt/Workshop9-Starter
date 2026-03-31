// Weight approximates street view coverage
const REGIONS = [
  { lat: [25, 49], lng: [-125, -66], weight: 20 }, // USA
  { lat: [36, 58], lng: [-10, 25], weight: 18 }, // Western Europe
  { lat: [30, 45], lng: [129, 146], weight: 15 }, // Japan
  { lat: [-44, -10], lng: [113, 154], weight: 9 }, // Australia
  { lat: [45, 60], lng: [-140, -52], weight: 8 }, // Canada
  { lat: [-34, 5], lng: [-74, -34], weight: 9 }, // Brazil
  { lat: [14, 33], lng: [-118, -86], weight: 7 }, // Mexico
  { lat: [34, 38], lng: [126, 130], weight: 7 }, // South Korea
  { lat: [-56, -20], lng: [-76, -52], weight: 6 }, // Argentina / Chile
  { lat: [-35, -22], lng: [16, 33], weight: 6 }, // South Africa
  { lat: [-47, -34], lng: [166, 178], weight: 5 }, // New Zealand
  { lat: [55, 71], lng: [5, 32], weight: 6 }, // Scandinavia
  { lat: [42, 55], lng: [14, 40], weight: 7 }, // Eastern Europe
  { lat: [8, 35], lng: [68, 97], weight: 4 }, // India
  { lat: [5, 22], lng: [97, 130], weight: 4 }, // Southeast Asia
  { lat: [50, 60], lng: [35, 80], weight: 4 }, // Russia
  { lat: [36, 42], lng: [26, 45], weight: 4 }, // Turkey
  { lat: [-5, 15], lng: [-18, 42], weight: 3 }, // West / East Africa
];

const TOTAL_WEIGHT = REGIONS.reduce((s, r) => s + r.weight, 0);

function pickRegion() {
  let r = Math.random() * TOTAL_WEIGHT;
  for (const region of REGIONS) {
    r -= region.weight;
    if (r <= 0) return region;
  }
  return REGIONS[REGIONS.length - 1];
}

function randomPoint({ lat: [minLat, maxLat], lng: [minLng, maxLng] }) {
  return {
    lat: minLat + Math.random() * (maxLat - minLat),
    lng: minLng + Math.random() * (maxLng - minLng),
  };
}

export async function getRandomLocation({
  radius = 10000,
  maxAttempts = 15,
} = {}) {
  for (let i = 0; i < maxAttempts; i++) {
    const point = randomPoint(pickRegion());
    try {
      // Find an actual Street View panorama near the random point
    } catch {
      await new Promise((r) => setTimeout(r, 300 * 2 ** i));
    }
  }
  throw new Error(
    `Failed to find a Street View location after ${maxAttempts} attempts`,
  );
}

export async function generateLocations(count, options) {
  const locations = [];
  for (let i = 0; i < count; i++) {
    locations.push(await getRandomLocation(options));
  }
  return locations;
}
