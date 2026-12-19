export type ZoneId = 'surface' | 'shallow' | 'mid' | 'deep' | 'floor';

export interface DepthZone {
  id: ZoneId;
  navLabel: string;
  depthMeters: number;
  zoneName: string;
  scientificName: string;
  pressureAtm: number;
  rgbTop: [number, number, number];
  rgbMid: [number, number, number];
  rgbBottom: [number, number, number];
  accentHex: string;
  accentRgb: string;
  description: string;
}

export const DEPTH_ZONES: DepthZone[] = [
  {
    id: 'surface',
    navLabel: 'Surface',
    depthMeters: 0,
    zoneName: 'Sunlight Zone',
    scientificName: 'Epipelagic Surface',
    pressureAtm: 1.0,
    rgbTop: [11, 79, 108],
    rgbMid: [7, 58, 84],
    rgbBottom: [5, 40, 62],
    accentHex: '#FBBF24',
    accentRgb: '251, 191, 36',
    description: 'Surface entry, engineering identity, and primary navigation telemetry.',
  },
  {
    id: 'shallow',
    navLabel: 'Skills',
    depthMeters: 50,
    zoneName: 'Shallow Water',
    scientificName: 'Epipelagic Reef',
    pressureAtm: 6.0,
    rgbTop: [6, 53, 76],
    rgbMid: [4, 39, 61],
    rgbBottom: [3, 28, 48],
    accentHex: '#2DD4BF',
    accentRgb: '45, 212, 191',
    description: 'Engineering foundation and skill-to-project ecosystem.',
  },
  {
    id: 'mid',
    navLabel: 'Projects',
    depthMeters: 200,
    zoneName: 'Mid-Ocean',
    scientificName: 'Mesopelagic Twilight',
    pressureAtm: 21.0,
    rgbTop: [4, 30, 54],
    rgbMid: [3, 20, 40],
    rgbBottom: [2, 15, 31],
    accentHex: '#FB923C',
    accentRgb: '251, 146, 60',
    description: 'Underwater research stations and secondary field expeditions.',
  },
  {
    id: 'deep',
    navLabel: 'Deep Lab',
    depthMeters: 1000,
    zoneName: 'Deep Ocean',
    scientificName: 'Bathypelagic Midnight',
    pressureAtm: 101.0,
    rgbTop: [2, 14, 29],
    rgbMid: [1, 8, 18],
    rgbBottom: [1, 5, 13],
    accentHex: '#34D399',
    accentRgb: '52, 211, 153',
    description: 'Cybersecurity lab, GitHub & LeetCode telemetry, and command terminal.',
  },
  {
    id: 'floor',
    navLabel: 'Floor',
    depthMeters: 3000,
    zoneName: 'Ocean Floor',
    scientificName: 'Abyssal Trench',
    pressureAtm: 301.0,
    rgbTop: [1, 5, 12],
    rgbMid: [2, 7, 16],
    rgbBottom: [1, 4, 9],
    accentHex: '#2DD4BF',
    accentRgb: '45, 212, 191',
    description: 'Experience timeline, learning tracks, resume, and contact station.',
  },
];
