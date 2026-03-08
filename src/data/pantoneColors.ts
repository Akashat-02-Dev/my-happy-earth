export interface PantoneColor {
  name: string;
  code: string;
  hex: string;
  category: string;
}

export const PANTONE_COLORS: PantoneColor[] = [
  // Yellows
  { name: "Pantone Yellow", code: "Yellow", hex: "#FEDF00", category: "Yellow" },
  { name: "Pantone Yellow 012", code: "012", hex: "#FFD700", category: "Yellow" },
  { name: "Pantone Orange 021", code: "021", hex: "#FE5000", category: "Orange" },
  { name: "Pantone Warm Red", code: "Warm Red", hex: "#F54029", category: "Orange" },
  { name: "Pantone Red 032", code: "032", hex: "#EF3340", category: "Red" },
  { name: "Pantone Rubine Red", code: "Rubine Red", hex: "#CE0058", category: "Red" },
  { name: "Pantone Rhodamine Red", code: "Rhodamine Red", hex: "#E10098", category: "Red" },
  { name: "Pantone Purple", code: "Purple", hex: "#BB29BB", category: "Purple" },
  { name: "Pantone Violet", code: "Violet", hex: "#440099", category: "Purple" },
  { name: "Pantone Blue 072", code: "072", hex: "#10069F", category: "Blue" },
  { name: "Pantone Reflex Blue", code: "Reflex Blue", hex: "#001489", category: "Blue" },
  { name: "Pantone Process Blue", code: "Process Blue", hex: "#0085CA", category: "Blue" },
  { name: "Pantone Green", code: "Green", hex: "#00AB84", category: "Green" },
  { name: "Pantone Black", code: "Black", hex: "#2D2926", category: "Black" },
  { name: "Pantone Process Yellow", code: "Process Yellow", hex: "#FDE01A", category: "Yellow" },
  { name: "Pantone Process Magenta", code: "Process Magenta", hex: "#EC008C", category: "Red" },
  { name: "Pantone Process Cyan", code: "Process Cyan", hex: "#00AEEF", category: "Blue" },
  { name: "Pantone Process Black", code: "Process Black", hex: "#2E2925", category: "Black" },
  
  // Extended Palette (Common Pantone Colors)
  { name: "Pantone 100", code: "100", hex: "#F6E04D", category: "Yellow" },
  { name: "Pantone 101", code: "101", hex: "#F7E043", category: "Yellow" },
  { name: "Pantone 102", code: "102", hex: "#FCE300", category: "Yellow" },
  { name: "Pantone 103", code: "103", hex: "#C5B215", category: "Yellow" },
  { name: "Pantone 104", code: "104", hex: "#AF9F21", category: "Yellow" },
  { name: "Pantone 105", code: "105", hex: "#887D28", category: "Yellow" },
  { name: "Pantone 106", code: "106", hex: "#FDD925", category: "Yellow" },
  { name: "Pantone 107", code: "107", hex: "#FDE22B", category: "Yellow" },
  { name: "Pantone 108", code: "108", hex: "#FEDB00", category: "Yellow" },
  { name: "Pantone 109", code: "109", hex: "#FFD100", category: "Yellow" },
  { name: "Pantone 110", code: "110", hex: "#DAAA00", category: "Yellow" },
  { name: "Pantone 111", code: "111", hex: "#AA8A00", category: "Yellow" },
  { name: "Pantone 112", code: "112", hex: "#977C05", category: "Yellow" },
  { name: "Pantone 113", code: "113", hex: "#FBDD40", category: "Yellow" },
  { name: "Pantone 114", code: "114", hex: "#FBD748", category: "Yellow" },
  { name: "Pantone 115", code: "115", hex: "#FCD856", category: "Yellow" },
  { name: "Pantone 116", code: "116", hex: "#FFCD00", category: "Yellow" },
  { name: "Pantone 117", code: "117", hex: "#C99700", category: "Yellow" },
  { name: "Pantone 118", code: "118", hex: "#AC8400", category: "Yellow" },
  { name: "Pantone 119", code: "119", hex: "#8A7109", category: "Yellow" },
  { name: "Pantone 120", code: "120", hex: "#FBD670", category: "Yellow" },
  { name: "Pantone 121", code: "121", hex: "#FDD35D", category: "Yellow" },
  { name: "Pantone 122", code: "122", hex: "#FED141", category: "Yellow" },
  { name: "Pantone 123", code: "123", hex: "#FFC72C", category: "Yellow" },
  { name: "Pantone 124", code: "124", hex: "#EAAA00", category: "Yellow" },
  { name: "Pantone 125", code: "125", hex: "#B58500", category: "Yellow" },
  { name: "Pantone 126", code: "126", hex: "#957106", category: "Yellow" },
  
  // Oranges & Reds
  { name: "Pantone 130", code: "130", hex: "#F2A900", category: "Orange" },
  { name: "Pantone 137", code: "137", hex: "#FFA300", category: "Orange" },
  { name: "Pantone 144", code: "144", hex: "#ED8B00", category: "Orange" },
  { name: "Pantone 151", code: "151", hex: "#FF8200", category: "Orange" },
  { name: "Pantone 158", code: "158", hex: "#E87722", category: "Orange" },
  { name: "Pantone 165", code: "165", hex: "#FF671F", category: "Orange" },
  { name: "Pantone 172", code: "172", hex: "#FA4616", category: "Red" },
  { name: "Pantone 179", code: "179", hex: "#E03C31", category: "Red" },
  { name: "Pantone 185", code: "185", hex: "#E4002B", category: "Red" },
  { name: "Pantone 186", code: "186", hex: "#C8102E", category: "Red" },
  { name: "Pantone 192", code: "192", hex: "#E40046", category: "Red" },
  { name: "Pantone 199", code: "199", hex: "#D50032", category: "Red" },
  { name: "Pantone 206", code: "206", hex: "#CE0056", category: "Red" },
  
  // Pinks & Purples
  { name: "Pantone 213", code: "213", hex: "#E31C79", category: "Pink" },
  { name: "Pantone 219", code: "219", hex: "#DA1884", category: "Pink" },
  { name: "Pantone 226", code: "226", hex: "#D70073", category: "Pink" },
  { name: "Pantone 233", code: "233", hex: "#CE007C", category: "Pink" },
  { name: "Pantone 240", code: "240", hex: "#C50083", category: "Pink" },
  { name: "Pantone 247", code: "247", hex: "#C30091", category: "Pink" },
  { name: "Pantone 254", code: "254", hex: "#9F2087", category: "Purple" },
  { name: "Pantone 260", code: "260", hex: "#6F0067", category: "Purple" },
  { name: "Pantone 266", code: "266", hex: "#753BBD", category: "Purple" },
  { name: "Pantone 273", code: "273", hex: "#340069", category: "Purple" },
  
  // Blues
  { name: "Pantone 280", code: "280", hex: "#012169", category: "Blue" },
  { name: "Pantone 286", code: "286", hex: "#0033A0", category: "Blue" },
  { name: "Pantone 293", code: "293", hex: "#003DA5", category: "Blue" },
  { name: "Pantone 300", code: "300", hex: "#005EB8", category: "Blue" },
  { name: "Pantone 307", code: "307", hex: "#0067A5", category: "Blue" },
  { name: "Pantone 313", code: "313", hex: "#0087B6", category: "Blue" },
  { name: "Pantone 320", code: "320", hex: "#009CA6", category: "Blue" },
  
  // Greens
  { name: "Pantone 327", code: "327", hex: "#008577", category: "Green" },
  { name: "Pantone 334", code: "334", hex: "#00965E", category: "Green" },
  { name: "Pantone 341", code: "341", hex: "#007A53", category: "Green" },
  { name: "Pantone 348", code: "348", hex: "#00843D", category: "Green" },
  { name: "Pantone 355", code: "355", hex: "#009639", category: "Green" },
  { name: "Pantone 362", code: "362", hex: "#509E2F", category: "Green" },
  { name: "Pantone 369", code: "369", hex: "#64A70B", category: "Green" },
  { name: "Pantone 376", code: "376", hex: "#84BD00", category: "Green" },
  
  // Earth Tones & Grays
  { name: "Pantone 403", code: "403", hex: "#887E6D", category: "Gray" },
  { name: "Pantone 410", code: "410", hex: "#726D68", category: "Gray" },
  { name: "Pantone 417", code: "417", hex: "#656565", category: "Gray" },
  { name: "Pantone 424", code: "424", hex: "#707372", category: "Gray" },
  { name: "Pantone 431", code: "431", hex: "#5B6770", category: "Gray" },
  { name: "Pantone 445", code: "445", hex: "#52575C", category: "Gray" },
  { name: "Pantone 464", code: "464", hex: "#7F5C34", category: "Brown" },
  { name: "Pantone 471", code: "471", hex: "#C76527", category: "Brown" },
  
  // Metallics (Simulated)
  { name: "Pantone 871", code: "871", hex: "#84754E", category: "Metallic" }, // Gold
  { name: "Pantone 872", code: "872", hex: "#85714D", category: "Metallic" }, // Gold
  { name: "Pantone 873", code: "873", hex: "#866D4B", category: "Metallic" }, // Gold
  { name: "Pantone 874", code: "874", hex: "#8E6E52", category: "Metallic" }, // Gold
  { name: "Pantone 875", code: "875", hex: "#895C48", category: "Metallic" }, // Copper
  { name: "Pantone 876", code: "876", hex: "#8A5847", category: "Metallic" }, // Copper
  { name: "Pantone 877", code: "877", hex: "#8A8D8F", category: "Metallic" }, // Silver
];
