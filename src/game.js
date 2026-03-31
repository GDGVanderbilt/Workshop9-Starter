export const TOTAL_ROUNDS = 5;

export const MAP_STYLES = [
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
];

export const DASH_ICON = {
  icon: { path: "M 0,-1 0,1", strokeOpacity: 1, strokeWeight: 2, scale: 4 },
  offset: "0",
  repeat: "16px",
};

export function calcScore(distanceKm) {
  return Math.round(5000 * Math.exp(-distanceKm / 2000));
}
