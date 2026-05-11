import hondaTrio from "@/assets/honda-trio.jpeg";
import hondaWeeders from "@/assets/honda-weeders.jpeg";
import agrineerBanner from "@/assets/agrineer-reaper-banner.jpeg";
import kamaEngine from "@/assets/kama-engine.jpeg";
import singhWeeder from "@/assets/singh-power-weeder.jpeg";
import italyWeeder from "@/assets/italy-power-weeder.jpeg";
import rigaKpe1000 from "@/assets/riga-kpe1000.jpeg";
import rigaKpd1000 from "@/assets/riga-kpd1000.jpeg";
import rigaKpd1350e from "@/assets/riga-kpd1350e.jpeg";
import sp2500 from "@/assets/sp-2500.jpeg";
import sp2400 from "@/assets/sp-2400.jpeg";
import sp1100 from "@/assets/sp-1100-2200.jpeg";
import sp1500Bull from "@/assets/sp-1500-bull.jpeg";
import an200Headlight from "@/assets/an200-headlight.jpeg";
import vstShakti165 from "@/assets/vst-shakti-165dis.jpeg";
import rkGx270Premium from "@/assets/rk-gx270-premium.jpeg";
import ohv75hp from "@/assets/ohv-75hp.jpeg";

export type Product = {
  slug: string;
  name: string;
  hindi: string;
  image: string;
  tagline: string;
  features: string[];
  specs: { label: string; value: string }[];
  warranty: string;
  mrp?: number; // in INR
};

export const DISCOUNT_PERCENT = 10;

export function getDiscountedPrice(mrp: number) {
  return Math.round((mrp * (100 - DISCOUNT_PERCENT)) / 100);
}

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export const products: Product[] = [
  {
    slug: "honda-gx200",
    name: "Honda Power Weeder GX200",
    hindi: "होण्डा पॉवर विडर GX200",
    image: hondaTrio,
    tagline: "Premium 4-Stroke Honda engine for effortless tilling",
    features: ["212 CC Honda Engine", "4 KW / 3600 RPM", "32 Blades Dry Land", "Up/Down Handle"],
    specs: [
      { label: "Engine", value: "GX200 Honda" },
      { label: "Displacement", value: "212 CC / Petrol" },
      { label: "Max Power", value: "4 KW @ 3600 RPM" },
      { label: "Transmission", value: "Gear (R, 0, 1, 2)" },
      { label: "Tyre", value: "4.0 - 8" },
      { label: "Blades", value: "32 PCS" },
    ],
    warranty: "2 Years Engine & Gear Box Warranty",
    mrp: 60000,
  },
  {
    slug: "honda-gx270",
    name: "Honda Power Weeder GX270",
    hindi: "होण्डा पॉवर विडर GX270",
    image: hondaWeeders,
    tagline: "High-power Honda GX270 for serious farm productivity",
    features: ["270 CC Honda Engine", "5.1 KW / 3600 RPM", "40 Blades Dry Land", "4-Way Handle"],
    specs: [
      { label: "Engine", value: "GX270 Honda" },
      { label: "Displacement", value: "270 CC / Petrol" },
      { label: "Max Power", value: "5.1 KW @ 3600 RPM" },
      { label: "Transmission", value: "Gear (R, 0, 1, 2)" },
      { label: "Tyre", value: "5.0 - 12" },
      { label: "Blades", value: "40 PCS" },
    ],
    warranty: "2 Years Engine & Gear Box Warranty",
    mrp: 95000,
  },
  {
    slug: "riga-kpe-1000",
    name: "Riga-Italy KPE 1000 Power Weeder",
    hindi: "रिगा-इटली KPE 1000 पॉवर विडर",
    image: rigaKpe1000,
    tagline: "7 HP Petrol with Self Start & Radial Tyre — Easy Turn",
    features: ["170F Gasoline 4-Stroke", "7 HP / 4.2 KW", "Self + Manual Start", "Radial Tyre"],
    specs: [
      { label: "Engine", value: "170F Gasoline 4 Stroke" },
      { label: "Rated Power", value: "7 HP / 4.2 KW" },
      { label: "Displacement", value: "208 CC" },
      { label: "Fuel Tank", value: "3.6 L" },
      { label: "Start Mode", value: "Manual & Electric" },
      { label: "Gear Shifting", value: "1, 0, 2, -1" },
      { label: "Tilling Width", value: "1000 mm" },
      { label: "Tilling Depth", value: "100-150 mm" },
      { label: "Blades", value: "32 PCS (4-4)" },
      { label: "Tyre", value: "19 x 7.0 x 8 Radial" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 60000,
  },
  {
    slug: "riga-kpd-1000",
    name: "Riga-Italy KPD 1000 Diesel Power Weeder",
    hindi: "रिगा-इटली KPD 1000 डीज़ल पॉवर विडर",
    image: rigaKpd1000,
    tagline: "7 HP Diesel — Advanced Engine Technology",
    features: ["173F Diesel Engine", "7 HP / 4.5 KW", "Manual Start", "Solid Tyre"],
    specs: [
      { label: "Engine", value: "173F Diesel" },
      { label: "Rated Power", value: "7 HP / 4.5 KW" },
      { label: "Displacement", value: "247 CC" },
      { label: "Start Mode", value: "Manual" },
      { label: "Gear Shifting", value: "1, 0, 2, -1" },
      { label: "Tilling Width", value: "1000 mm" },
      { label: "Tilling Depth", value: "100-150 mm" },
      { label: "Blades", value: "32 PCS (4-4)" },
      { label: "Tyre", value: "4.0-8 Solid" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 60000,
  },
  {
    slug: "riga-kpd-1350e",
    name: "Riga-Italy KPD-1350 E Diesel Power Weeder",
    hindi: "रिगा-इटली KPD-1350 E डीज़ल पॉवर विडर",
    image: rigaKpd1350e,
    tagline: "10 HP Diesel with Self Start — Heavy duty tilling",
    features: ["186FA Diesel", "10 HP / 6.3 KW", "Self + Manual Start", "1350 mm Tilling Width"],
    specs: [
      { label: "Engine", value: "186FA Advanced Diesel" },
      { label: "Engine Power", value: "10 HP" },
      { label: "Rated Power", value: "6.3 KW/r/min" },
      { label: "Displacement", value: "406 CC" },
      { label: "Fuel Tank", value: "5.5 L" },
      { label: "Start Mode", value: "Manual & Electric" },
      { label: "Gear Shifting", value: "1, 0, 2, -1" },
      { label: "Tilling Width", value: "1350 mm" },
      { label: "Tilling Depth", value: "100-300 mm" },
      { label: "Blades", value: "40 PCS (4-5)" },
      { label: "Tyre", value: "5.0 x 12" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 85000,
  },
  {
    slug: "sp-2500",
    name: "Singh Power SP 2500 (10 HP)",
    hindi: "सिंह पॉवर SP 2500",
    image: sp2500,
    tagline: "10 HP heavy-duty weeder with Long Handlebar & Nano Gear",
    features: ["Singh Power 10 HP", "ATV 19*7.0*8 Tyre", "40 Blades", "Front Wheel with Stand"],
    specs: [
      { label: "Engine", value: "Singh Power" },
      { label: "Power", value: "10 HP" },
      { label: "Displacement", value: "290 CC" },
      { label: "Fuel Tank", value: "4.6 L" },
      { label: "Start Mode", value: "Manual" },
      { label: "Driving Mode", value: "Gear (3+1)" },
      { label: "Tilling Width", value: "4.5 FEET" },
      { label: "Tilling Depth", value: "8 INCH" },
      { label: "Blades", value: "40 PCS" },
      { label: "Tyre", value: "ATV 19*7.0*8" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 70000,
  },
  {
    slug: "sp-2400",
    name: "Singh Power SP 2400 (7.9 HP)",
    hindi: "सिंह पॉवर SP 2400",
    image: sp2400,
    tagline: "7.9 HP with Big Gearbox 2.75L & 32mm Shaft",
    features: ["Singh Power 7.9 HP", "Nano Gear", "32 Blades", "R1 Pattern Tyre"],
    specs: [
      { label: "Engine", value: "Singh Power" },
      { label: "Power", value: "7.9 HP" },
      { label: "Displacement", value: "232 CC" },
      { label: "Fuel Tank", value: "3.6 L" },
      { label: "Start Mode", value: "Manual" },
      { label: "Driving Mode", value: "Gear (2+1)" },
      { label: "Tilling Width", value: "3.75 FEET" },
      { label: "Tilling Depth", value: "8 INCH" },
      { label: "Blades", value: "32 PCS" },
      { label: "Weight", value: "120 Kg" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 55000,
  },
  {
    slug: "sp-2200-premium",
    name: "Singh Power SP 2200 Premium (7.5 HP)",
    hindi: "सिंह पॉवर SP 2200 प्रीमियम",
    image: sp1100,
    tagline: "7.5 HP Premium with New Handlebar & Nano Gear",
    features: ["Singh Power 7.5 HP", "Nano Gear", "32 Blades", "R1 Pattern Tyre"],
    specs: [
      { label: "Engine", value: "Singh Power" },
      { label: "Power", value: "7.5 HP" },
      { label: "Displacement", value: "220 CC" },
      { label: "Fuel Tank", value: "3.6 L" },
      { label: "Driving Mode", value: "Gear (2+1)" },
      { label: "Tilling Width", value: "3.5 FEET" },
      { label: "Tilling Depth", value: "8 INCH" },
      { label: "Blades", value: "32 PCS" },
      { label: "Weight", value: "110 Kg" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 50000,
  },
  {
    slug: "sp-1100-turbo",
    name: "Singh Power SP 1100 Turbo (7.8 HP)",
    hindi: "सिंह पॉवर SP 1100 टर्बो",
    image: sp1100,
    tagline: "Compact Turbo Series — best value for small farms",
    features: ["Turbo Series 7.8 HP", "Nano Gear", "24 Blades", "New Clutch Lever"],
    specs: [
      { label: "Engine", value: "Turbo Series" },
      { label: "Power", value: "7.8 HP" },
      { label: "Displacement", value: "230 CC" },
      { label: "Fuel Tank", value: "3.6 L" },
      { label: "Driving Mode", value: "Gear (2+1)" },
      { label: "Tilling Width", value: "3 FEET" },
      { label: "Tilling Depth", value: "7 INCH" },
      { label: "Blades", value: "24 PCS" },
      { label: "Weight", value: "90 Kg" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 38000,
  },
  {
    slug: "sp-1500-bull",
    name: "Singh Power SP 1500 BULL (9.5 HP)",
    hindi: "सिंह पॉवर SP 1500 बुल",
    image: sp1500Bull,
    tagline: "9.5 HP Bull series with New Handlebar & Clutch System",
    features: ["Singh Power 9.5 HP", "40 Blades", "ATV Tyre", "New Clutch Lever"],
    specs: [
      { label: "Engine", value: "Singh Power" },
      { label: "Power", value: "9.5 HP" },
      { label: "Displacement", value: "282 CC" },
      { label: "Fuel Tank", value: "4.6 L" },
      { label: "Driving Mode", value: "Gear (2+1)" },
      { label: "Tilling Width", value: "4.5 FEET" },
      { label: "Tilling Depth", value: "8 INCH" },
      { label: "Blades", value: "40 PCS" },
      { label: "Tyre", value: "ATV 19*7.0*8" },
      { label: "Weight", value: "140 Kg" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 65000,
  },
  {
    slug: "agrineer-reaper",
    name: "Agrineer Power Reaper ANR-120P",
    hindi: "ऐग्रिनीयर पॉवर रिपर",
    image: agrineerBanner,
    tagline: "नई तकनीक और नई पहचान — fast, clean wheat & paddy harvesting",
    features: ["5-Blade Cutter", "Petrol Engine", "Lightweight Frame", "Easy Operation"],
    specs: [
      { label: "Model", value: "ANR-120P" },
      { label: "Type", value: "Walking Power Reaper" },
      { label: "Cutting Width", value: "1200 mm" },
      { label: "Fuel", value: "Petrol" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 148000,
  },
  {
    slug: "kama-engine-weeder",
    name: "Kama Engine Power Weeder",
    hindi: "कामा इंजन पॉवर विडर (छोटा ट्रैक्टर)",
    image: kamaEngine,
    tagline: "Trusted Kama engine — affordable mini tractor for every farmer",
    features: ["Kama Diesel Engine", "Heavy Duty Build", "Multi-Gear System", "Long Lasting"],
    specs: [
      { label: "Engine", value: "Kama Diesel" },
      { label: "Type", value: "Mini Tractor / Power Weeder" },
      { label: "Transmission", value: "Gear" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 90000,
  },
  {
    slug: "singh-power-weeder",
    name: "Singh Power Weeder (Mini Tractor)",
    hindi: "सिंह पॉवर विडर (छोटा ट्रैक्टर)",
    image: singhWeeder,
    tagline: "Compact mini tractor with rugged Singh power",
    features: ["Heavy Duty Engine", "Multi-Crop Use", "Easy Steering", "Strong Tyres"],
    specs: [
      { label: "Type", value: "Mini Tractor / Power Weeder" },
      { label: "Engine", value: "Singh Power" },
      { label: "Transmission", value: "Gear" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 58000,
  },
  {
    slug: "italy-power-weeder",
    name: "Italy 10 HP Power Weeder",
    hindi: "इटली 10 HP पॉवर विडर",
    image: italyWeeder,
    tagline: "10 HP imported-grade weeder for tough terrain",
    features: ["10 HP Engine", "Heavy Tyres", "Strong Chassis", "High Output"],
    specs: [
      { label: "Engine", value: "Italy 10 HP" },
      { label: "Type", value: "Power Weeder" },
      { label: "Transmission", value: "Gear" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 60000,
  },
  {
    slug: "an200-headlight",
    name: "AN 200 Head Light Power Weeder",
    hindi: "AN 200 हेड लाइट पॉवर विडर",
    image: an200Headlight,
    tagline: "7.5 HP Petrol Power Weeder with built-in Head Light",
    features: ["4-Stroke Air Cooled Petrol", "7.5 HP / 3600 RPM", "Head Light System", "32 Dry Land Blades + Side Disc"],
    specs: [
      { label: "Model", value: "AN200 HL" },
      { label: "Engine Type", value: "4-Stroke Air Cooled Petrol" },
      { label: "Engine Power", value: "7.5 HP / 3600 RPM" },
      { label: "Displacement", value: "212 CC" },
      { label: "Transmission", value: "Gear Drive (2F + 1R)" },
      { label: "Light System", value: "With Head Light" },
      { label: "Wheels", value: "400-8 Tyre" },
      { label: "Working Width", value: "30-90 cm (Adjustable)" },
      { label: "Working Depth", value: "5-12 cm" },
      { label: "Blades", value: "32 PCS Dry Land + Side Disc" },
      { label: "Starting", value: "Recoil Start" },
      { label: "Weight", value: "70-95 Kg" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 30000,
  },
  {
    slug: "vst-shakti-165-di-s",
    name: "VST Shakti 165 DI-S Power Plus+",
    hindi: "VST शक्ति 165 DI-S पॉवर प्लस+",
    image: vstShakti165,
    tagline: "Heavy-duty diesel power tiller — trusted VST Shakti build",
    features: ["VST Diesel Engine", "Power Plus+ Series", "Rotary Tiller Attachment", "Operator Seat & Heavy Tyres"],
    specs: [
      { label: "Model", value: "Shakti 165 DI-S Power Plus+" },
      { label: "Type", value: "Power Tiller" },
      { label: "Engine", value: "VST Diesel" },
      { label: "Transmission", value: "Gear Drive" },
      { label: "Attachment", value: "Rotary Tiller" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 245000,
  },
  {
    slug: "rk-gx270-premium",
    name: "Power Weeder RK-GX-270 Honda Engine Premium",
    hindi: "पॉवर विडर RK-GX-270 होण्डा इंजन प्रीमियम",
    image: rkGx270Premium,
    tagline: "Premium Honda GX270 weeder with full accessory pack",
    features: ["Honda GX270 4-Stroke Petrol", "6.3 KW (8.4 HP) @ 3600 RPM", "40 Blades + Side Disc", "Tool Box with Torch Light"],
    specs: [
      { label: "Engine", value: "Honda GX270 4-Stroke Petrol" },
      { label: "Rated Power", value: "6.3 KW (8.4 HP)" },
      { label: "Displacement", value: "270 CC" },
      { label: "Speed", value: "3600 RPM" },
      { label: "Gears", value: "2 FWD, 1 REV" },
      { label: "Cultivation Width", value: "1000-1350 mm" },
      { label: "Cultivation Depth", value: "80-100 mm" },
      { label: "Fuel Tank", value: "5.3 L" },
      { label: "Fuel Consumption", value: "600-800 ml/hr" },
      { label: "Wheel Size", value: "5.0 x 12 Hollow Tyre" },
      { label: "Handle Bar", value: "Up/Down/Left/Right" },
      { label: "Weight", value: "159/149 Kg" },
      { label: "Accessories", value: "40 Blade, Side Disc, Easy Gear Shifter, Tool Box with Torch Light, Big Bumper, Front Wheel, 3 Pin Hitch" },
    ],
    warranty: "2 Years Engine & Gear Box Warranty",
    mrp: 90000,
  },
  {
    slug: "ohv-75hp-engine",
    name: "OHV 7.5 HP Engine Power Weeder",
    hindi: "OHV 7.5 HP इंजन पॉवर विडर",
    image: ohv75hp,
    tagline: "Compact 7.5 HP OHV petrol weeder — perfect for small farms",
    features: ["OHV 7.5 HP Petrol Engine", "Heavy Duty Tyres", "Easy Recoil Start", "Compact Frame"],
    specs: [
      { label: "Engine", value: "OHV 7.5 HP Petrol" },
      { label: "Type", value: "Power Weeder" },
      { label: "Starting", value: "Recoil Start" },
      { label: "Tyre", value: "4.00-8" },
    ],
    warranty: "1 Year Engine & Gear Box Warranty",
    mrp: 30000,
  },
];

export const WHATSAPP_NUMBER = "916202269605";
export const PHONE_PRIMARY = "6202269605";
export const PHONE_SECONDARY = "9471119683";
export const EMAIL = "sikandarverma378@gmail.com";

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
