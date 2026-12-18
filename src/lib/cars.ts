// Content for the Cars & Tech page.
// Facts about the 2026 rules come from formula1.com, the FIA and team explainers.

export interface CarPart {
  id: string;
  name: string;
  what: string; // what the part does
  change2026: string; // what's different under the 2026 rules
}

export const PARTS: CarPart[] = [
  {
    id: "front-wing",
    name: "Front wing",
    what: "The first surface the air hits. It creates downforce at the front and steers the airflow around the front tyres and down the rest of the car.",
    change2026: "Simplified and 100 mm narrower. Its flaps can now move as part of the active aero system.",
  },
  {
    id: "tyres",
    name: "Tyres",
    what: "The only contact with the track. Grip, wear and temperature decide race strategy: when to stop, and which compound to use.",
    change2026: "Narrower tyres, and the wheel covers and 'eyebrow' arches over the front wheels are gone.",
  },
  {
    id: "halo",
    name: "Cockpit & halo",
    what: "The titanium halo above the cockpit protects the driver's head from debris and impacts. It can hold the weight of a double-decker bus.",
    change2026: "Safety demands go up: crash tests are stricter even though the car is lighter.",
  },
  {
    id: "sidepods",
    name: "Sidepods",
    what: "House the radiators that cool the engine and battery, and shape the air flowing to the back of the car.",
    change2026: "A bigger battery and electric motor mean more heat to manage from the electrical side.",
  },
  {
    id: "power-unit",
    name: "Power unit",
    what: "A 1.6-litre turbocharged V6 plus a hybrid system that harvests energy under braking and deploys it as extra power.",
    change2026: "The MGU-H is removed, the electric motor rises from 120 kW to 350 kW, and power is now split roughly 50/50 between fuel and electricity, running on fully sustainable fuel.",
  },
  {
    id: "floor",
    name: "Floor & diffuser",
    what: "The biggest source of downforce. Air sped up under the car creates low pressure that sucks it onto the track.",
    change2026: "Less overall downforce and drag, so the cars are more efficient on the straights.",
  },
  {
    id: "rear-wing",
    name: "Rear wing",
    what: "Creates downforce at the back for cornering grip. Opening it on straights cuts drag for higher top speed.",
    change2026: "DRS is replaced by active aero: every driver can open the wing on designated straights, not only when within one second of another car.",
  },
];

export const NUMBERS_2026 = [
  { value: "768", unit: "kg", label: "Minimum weight", was: "800 kg in 2025" },
  { value: "350", unit: "kW", label: "Electric motor power", was: "120 kW before" },
  { value: "~400", unit: "kW", label: "Combustion engine power", was: "≈550 kW before" },
  { value: "3.4", unit: "m", label: "Maximum wheelbase", was: "3.6 m before" },
  { value: "50/50", unit: "", label: "Fuel vs electric power", was: "Mostly combustion before" },
  { value: "100", unit: "%", label: "Sustainable fuel", was: "No fossil fuel allowed" },
];

export const EXPLAINERS = [
  {
    tag: "Power",
    title: "Half petrol, half electric",
    body: "The V6 turbo stays, but it makes less power on its own. The electric motor nearly triples in strength, so drivers now manage a battery as carefully as their tyres. Run it flat on a straight and the car slows down.",
  },
  {
    tag: "Aero",
    title: "Active aero replaces DRS",
    body: "Front and rear wings switch between a high-downforce mode for corners and a low-drag mode for straights. It isn't an overtaking gimmick any more: it's mainly there to save energy, and every car uses it every lap.",
  },
  {
    tag: "Racing",
    title: "Overtake Mode",
    body: "The new overtaking aid is electric. A driver close behind another car gets extra electrical power for longer, giving them a chance to pass.",
  },
];
