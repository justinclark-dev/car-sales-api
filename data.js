/*
  Credit: ChatGPT
*/

// data.js

export const YEARS = Array.from({ length: 11 }, (_, i) => 2015 + i);

/**
 * carsData schema:
 * [
 *   {
 *     make: "Toyota",
 *     models: [
 *       {
 *         name: "Camry",
 *         trims: ["LE", "XSE"],
 *         colors: ["White", "Black", "Silver", "Blue"]
 *       },
 *       ...
 *     ]
 *   },
 *   ...
 * ]
 */
export const carsData = [
  {
    make: "Toyota",
    models: [
      { name: "Camry", trims: ["LE", "XSE"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Corolla", trims: ["LE", "SE"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "RAV4", trims: ["LE", "XLE"], colors: ["White", "Black", "Silver", "Green"] },
      { name: "Highlander", trims: ["XLE", "Limited"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Ford",
    models: [
      { name: "F-150", trims: ["XL", "Lariat"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Explorer", trims: ["XLT", "Limited"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Escape", trims: ["SE", "Titanium"], colors: ["White", "Black", "Red", "Silver"] },
      { name: "Bronco", trims: ["Big Bend", "Badlands"], colors: ["White", "Black", "Green", "Blue"] },
    ],
  },
  {
    make: "Chevrolet",
    models: [
      { name: "Silverado 1500", trims: ["WT", "LTZ"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Equinox", trims: ["LS", "LT"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Tahoe", trims: ["LT", "Premier"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Malibu", trims: ["LS", "RS"], colors: ["White", "Black", "Silver", "Red"] },
    ],
  },
  {
    make: "Honda",
    models: [
      { name: "Civic", trims: ["Sport", "Touring"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Accord", trims: ["EX", "Touring"], colors: ["White", "Black", "Silver", "Gray"] },
      { name: "CR-V", trims: ["EX", "Sport"], colors: ["White", "Black", "Blue", "Gray"] },
      { name: "Pilot", trims: ["EX-L", "Touring"], colors: ["White", "Black", "Silver", "Blue"] },
    ],
  },
  {
    make: "Nissan",
    models: [
      { name: "Rogue", trims: ["SV", "Platinum"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Altima", trims: ["SV", "SR"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Sentra", trims: ["SV", "SR"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Frontier", trims: ["SV", "PRO-4X"], colors: ["White", "Black", "Silver", "Blue"] },
    ],
  },
  {
    make: "Hyundai",
    models: [
      { name: "Elantra", trims: ["SEL", "Limited"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Tucson", trims: ["SEL", "Limited"], colors: ["White", "Black", "Silver", "Gray"] },
      { name: "Santa Fe", trims: ["SEL", "Calligraphy"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Sonata", trims: ["SEL", "Limited"], colors: ["White", "Black", "Silver", "Red"] },
    ],
  },
  {
    make: "Kia",
    models: [
      { name: "Sorento", trims: ["S", "EX"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Sportage", trims: ["LX", "EX"], colors: ["White", "Black", "Silver", "Green"] },
      { name: "Telluride", trims: ["EX", "SX"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Forte", trims: ["LXS", "GT-Line"], colors: ["White", "Black", "Silver", "Red"] },
    ],
  },
  {
    make: "Subaru",
    models: [
      { name: "Outback", trims: ["Premium", "Limited"], colors: ["White", "Black", "Gray", "Green"] },
      { name: "Forester", trims: ["Premium", "Sport"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Crosstrek", trims: ["Premium", "Limited"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Ascent", trims: ["Premium", "Limited"], colors: ["White", "Black", "Silver", "Blue"] },
    ],
  },
  {
    make: "GMC",
    models: [
      { name: "Sierra 1500", trims: ["SLE", "Denali"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Acadia", trims: ["SLT", "Denali"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Terrain", trims: ["SLE", "SLT"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Yukon", trims: ["SLT", "Denali"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Jeep",
    models: [
      { name: "Wrangler", trims: ["Sport", "Rubicon"], colors: ["White", "Black", "Green", "Blue"] },
      { name: "Grand Cherokee", trims: ["Limited", "Overland"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Cherokee", trims: ["Latitude", "Limited"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Compass", trims: ["Sport", "Limited"], colors: ["White", "Black", "Gray", "Red"] },
    ],
  },
  {
    make: "Ram",
    models: [
      { name: "1500", trims: ["Tradesman", "Laramie"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "2500", trims: ["Big Horn", "Laramie"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "3500", trims: ["Big Horn", "Limited"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "ProMaster", trims: ["1500", "2500"], colors: ["White", "Black", "Silver"] },
    ],
  },
  {
    make: "Mazda",
    models: [
      { name: "CX-5", trims: ["Touring", "Grand Touring"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "CX-30", trims: ["Select", "Premium"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Mazda3", trims: ["Select", "Preferred"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "CX-50", trims: ["Preferred", "Premium"], colors: ["White", "Black", "Silver", "Green"] },
    ],
  },
  {
    make: "Volkswagen",
    models: [
      { name: "Tiguan", trims: ["SE", "SEL R-Line"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Atlas", trims: ["SE", "SEL"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Jetta", trims: ["S", "SEL"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "Golf GTI", trims: ["S", "SE"], colors: ["White", "Black", "Blue", "Red"] },
    ],
  },
  {
    make: "BMW",
    models: [
      { name: "3 Series", trims: ["330i", "M340i"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "X3", trims: ["xDrive30i", "M40i"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "5 Series", trims: ["530i", "540i"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "X5", trims: ["xDrive40i", "M60i"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Lexus",
    models: [
      { name: "RX", trims: ["350", "450h"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "NX", trims: ["250", "350h"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "ES", trims: ["350", "300h"], colors: ["White", "Black", "Gray", "Silver"] },
      { name: "GX", trims: ["550", "Overtrail"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Mercedes-Benz",
    models: [
      { name: "C-Class", trims: ["C 300", "AMG C 43"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "GLC", trims: ["GLC 300", "AMG GLC 43"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "E-Class", trims: ["E 350", "E 450"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "GLE", trims: ["GLE 350", "GLE 450"], colors: ["White", "Black", "Silver", "Gray"] },
    ],
  },
  {
    make: "Audi",
    models: [
      { name: "A4", trims: ["Premium", "Prestige"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Q5", trims: ["Premium", "Prestige"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "A6", trims: ["Premium", "Prestige"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Q7", trims: ["Premium", "Prestige"], colors: ["White", "Black", "Silver", "Gray"] },
    ],
  },
  {
    make: "Acura",
    models: [
      { name: "RDX", trims: ["Technology", "A-Spec"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "MDX", trims: ["Technology", "A-Spec"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Integra", trims: ["A-Spec", "Type S"], colors: ["White", "Black", "Blue", "Red"] },
      { name: "TLX", trims: ["Technology", "A-Spec"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Buick",
    models: [
      { name: "Encore GX", trims: ["Preferred", "Avenir"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Enclave", trims: ["Essence", "Avenir"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Envision", trims: ["Preferred", "Avenir"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "Envista", trims: ["Preferred", "Avenir"], colors: ["White", "Black", "Blue", "Red"] },
    ],
  },
  {
    make: "Cadillac",
    models: [
      { name: "Escalade", trims: ["Luxury", "Sport"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "XT5", trims: ["Luxury", "Sport"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "XT4", trims: ["Luxury", "Sport"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "Lyriq", trims: ["Tech", "Sport"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Infiniti",
    models: [
      { name: "QX60", trims: ["Pure", "Autograph"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "QX50", trims: ["Pure", "Sensory"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Q50", trims: ["Luxe", "Red Sport 400"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "QX80", trims: ["Luxe", "Sensory"], colors: ["White", "Black", "Silver", "Blue"] },
    ],
  },
  {
    make: "Mitsubishi",
    models: [
      { name: "Outlander", trims: ["SE", "SEL"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Eclipse Cross", trims: ["SE", "SEL"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Outlander Sport", trims: ["SE", "GT"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Mirage", trims: ["ES", "SE"], colors: ["White", "Black", "Silver", "Blue"] },
    ],
  },
  {
    make: "Tesla",
    models: [
      { name: "Model 3", trims: ["RWD", "Performance"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Model Y", trims: ["Long Range", "Performance"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Model S", trims: ["Dual Motor", "Plaid"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "Model X", trims: ["Dual Motor", "Plaid"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Lincoln",
    models: [
      { name: "Corsair", trims: ["Standard", "Reserve"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Nautilus", trims: ["Reserve", "Black Label"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Aviator", trims: ["Reserve", "Black Label"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Navigator", trims: ["Reserve", "Black Label"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Volvo",
    models: [
      { name: "XC60", trims: ["Core", "Ultimate"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "XC90", trims: ["Plus", "Ultimate"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "XC40", trims: ["Core", "Ultimate"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "S60", trims: ["Plus", "Ultimate"], colors: ["White", "Black", "Gray", "Red"] },
    ],
  },
  {
    make: "Porsche",
    models: [
      { name: "Macan", trims: ["Base", "GTS"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Cayenne", trims: ["Base", "S"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "Taycan", trims: ["4S", "Turbo"], colors: ["White", "Black", "Gray", "Blue"] },
    ],
  },
  {
    make: "Chrysler",
    models: [
      { name: "Pacifica", trims: ["Touring", "Limited"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "300", trims: ["Touring", "S"], colors: ["White", "Black", "Silver", "Red"] },
      { name: "Voyager", trims: ["LX", "LS"], colors: ["White", "Black", "Gray"] },
    ],
  },
  {
    make: "Dodge",
    models: [
      { name: "Durango", trims: ["SXT", "R/T"], colors: ["White", "Black", "Gray", "Red"] },
      { name: "Charger", trims: ["SXT", "Scat Pack"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Hornet", trims: ["GT", "R/T"], colors: ["White", "Black", "Gray", "Red"] },
    ],
  },
  {
    make: "Mini",
    models: [
      { name: "Hardtop 2 Door", trims: ["Cooper", "Cooper S"], colors: ["White", "Black", "Blue", "Red"] },
      { name: "Hardtop 4 Door", trims: ["Cooper", "Cooper S"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "Countryman", trims: ["Cooper", "Cooper S"], colors: ["White", "Black", "Green", "Blue"] },
    ],
  },
  {
    make: "Genesis",
    models: [
      { name: "GV70", trims: ["2.5T", "3.5T"], colors: ["White", "Black", "Gray", "Blue"] },
      { name: "GV80", trims: ["2.5T", "3.5T"], colors: ["White", "Black", "Silver", "Blue"] },
      { name: "G70", trims: ["2.0T", "3.3T"], colors: ["White", "Black", "Gray", "Red"] },
    ],
  },
];

/**
 * Expand the structured data into a flat array of car docs:
 * [
 *   { make, model, year, trim, color }
 * ]
 */
export function expandCars(years = YEARS) {
  const docs = [];
  for (const brand of carsData) {
    for (const model of brand.models) {
      for (const year of years) {
        for (const trim of model.trims) {
          for (const color of model.colors) {
            docs.push({
              make: brand.make,
              model: model.name,
              year,
              trim,
              color,
            });
          }
        }
      }
    }
  }
  return docs;
}
