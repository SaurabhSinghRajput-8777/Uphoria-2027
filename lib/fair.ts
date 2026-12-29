/* The festival layout on the Cricket Ground, from the organisers' plan: food stalls along the road, other stalls
   at the Gate 2 end, rides on the far side. x and z are metres on the campus plan, as in lib/tour/campus.ts.
   Stalls are 10 x 10 feet; the rides have the sizes written on the plan, also read as feet. */
export const FIELD = { west: 44, east: 157, road: -36, far: -107 };
export const ENTRY = { x: 134, z: FIELD.road }; // where the way from the campus road comes in
export const STALL = 3.05;
export const FOOD = Array.from({ length: 15 }, (_, i) => ({ x: 58.3 + i * 4.67, z: -41.6 }));
export const BRANDS = Array.from({ length: 10 }, (_, i) => ({ x: 49, z: -47.4 - i * 5.19 }));
export const ACTIVATION = { x: 98.4, z: -71.2, side: 13 };
export const RIDES = {
  columbus: { name: 'Columbus', x: 67, z: -97.4, w: 12.2, d: 19.8 },
  breakDance: { name: 'Break Dance', x: 84, z: -95, w: 15.2, d: 13.7 },
  crossSwing: { name: 'Cross Swing', x: 102.5, z: -95.6, w: 15.2, d: 15.2 },
};
