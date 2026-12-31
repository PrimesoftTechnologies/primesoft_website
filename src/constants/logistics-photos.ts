// src/constants/logistics-photos.ts
// Transport photography taken in Tanzania, sourced from Wikimedia Commons.
// Every image is Creative Commons BY-SA licensed: keep the credit visible wherever it is used.

export type PhotoCredit = {
  author: string;
  license: "CC BY-SA 3.0" | "CC BY-SA 4.0";
  licenseUrl: string;
  sourceUrl: string;
};

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: PhotoCredit;
};

const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const logisticsPhotos = {
  tankerConvoy: {
    src: "/images/logistics/tanker-convoy-mbeya.webp",
    width: 1920,
    height: 1080,
    alt: "A convoy of fuel tanker trucks on the highway near Mbeya, Tanzania, at sunset",
    credit: {
      author: "That mbeya guy",
      license: "CC BY-SA 4.0",
      licenseUrl: BY_SA_4,
      sourceUrl: commons("Petro_Tank_Mbeya_68817216515540_20200102_144346443.jpg"),
    },
  },
  fuelTanker: {
    src: "/images/logistics/fuel-tanker-tanzania.webp",
    width: 1920,
    height: 1080,
    alt: "A Scania fuel tanker truck with a three-axle trailer on a road in Tanzania",
    credit: {
      author: "Gardenofedenlea",
      license: "CC BY-SA 4.0",
      licenseUrl: BY_SA_4,
      sourceUrl: commons("Fuel_truck_tanzania.jpg"),
    },
  },
  truckFleet: {
    src: "/images/logistics/truck-fleet-tanzania.webp",
    width: 1920,
    height: 1282,
    alt: "Three long-haul Scania trucks parked side by side in a yard in Tanzania",
    credit: {
      author: "Jan Hoffmann",
      license: "CC BY-SA 3.0",
      licenseUrl: BY_SA_3,
      sourceUrl: commons("Trucks_in_Tanzania.JPG"),
    },
  },
  weighbridge: {
    src: "/images/logistics/weighbridge-tanzania.webp",
    width: 1920,
    height: 1281,
    alt: "Trucks queuing at a roadside weighbridge station in Tanzania",
    credit: {
      author: "Jan Hoffmann",
      license: "CC BY-SA 3.0",
      licenseUrl: BY_SA_3,
      sourceUrl: commons("Truck_scale_in_Tanzania.JPG"),
    },
  },
  roadsideRepair: {
    src: "/images/logistics/roadside-repair.webp",
    width: 1920,
    height: 1280,
    alt: "A loaded truck stopped by the road in Tanzania while a mechanic works under it",
    credit: {
      author: "Fredynjeje",
      license: "CC BY-SA 4.0",
      licenseUrl: BY_SA_4,
      sourceUrl: commons("Having_Problem_During_Transit.jpg"),
    },
  },
  semiTrailer: {
    src: "/images/logistics/semi-trailer-highway.webp",
    width: 1920,
    height: 1280,
    alt: "A truck with a covered semi-trailer driving along a Tanzanian highway",
    credit: {
      author: "RahimMngwaya",
      license: "CC BY-SA 4.0",
      licenseUrl: BY_SA_4,
      sourceUrl: commons("Tractor_and_semi_trailer.jpg"),
    },
  },
  darPort: {
    src: "/images/logistics/dar-port-aerial.webp",
    width: 1920,
    height: 1240,
    alt: "Aerial view of the port of Dar es Salaam with container yards, quays and ships",
    credit: {
      author: "Prof. Chen Hualin",
      license: "CC BY-SA 4.0",
      licenseUrl: BY_SA_4,
      sourceUrl: commons("The_detailed_view_of_Dar_es_Salaam_Port.jpg"),
    },
  },
} satisfies Record<string, Photo>;
