import React, { useState } from "react";
import { 
  Building2, HardHat, ShieldCheck, HelpCircle, ArrowLeft, 
  Send, Package, Users, ClipboardCheck, ArrowRight,
  Layers, Ruler, Boxes, Paintbrush, Droplets, Zap, Wrench, Truck,
  CheckCircle2, Flame, UserCog, UserCheck, Cog, Hammer,
  Pipette, DoorOpen, Settings, Car,
  Container, HardDrive
} from "lucide-react";
import { Link } from "react-router-dom";

// Map of category names to lucide icons for section headings
const CATEGORY_ICONS = {
  // Products
  "Building Materials": Building2,
  "Pipes & Plumbing": Pipette,
  "Electrical": Zap,
  "Paint & Chemicals": Paintbrush,
  "Flooring & Finishing": Layers,
  "Doors & Windows": DoorOpen,
  "Hardware": Settings,
  "Power Tools": HardDrive,
  "Construction Machinery": Truck,
  "Construction Vehicles": Car,
  "Equipment": Container,
  // Manpower
  "Civil Construction": HardHat,
  "Electrical Workforce": Zap,
  "Plumbing & Piping": Pipette,
  "Finishing & Interior": Paintbrush,
  "Fabrication & Welding": Flame,
  "Machine Operators": Cog,
  "Drivers": Car,
  "Engineers & Technical Staff": HardDrive,
  "Project Management": ClipboardCheck,
  "Safety & Quality": ShieldCheck,
  "Survey & Design": Ruler,
  "Specialized Technicians": Settings,
};

// Standard Custom Scroll Reveal component (built locally)
function useReveal(threshold = 0.1) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ as: Tag = "div", children, className = "", delay = 0, style = {}, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 600ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 600ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export const PRODUCT_CATEGORIES = [
  {
    category: "Building Materials",
    items: [
      { name: "Cement", spec: "OPC 43/53, PPC, White Cement", count: "50+ Brands", icon: Layers },
      { name: "Bricks", spec: "Red Clay, Fly Ash, Solid Concrete Bricks", count: "Direct Kilns", icon: Boxes },
      { name: "Fly Ash Bricks", spec: "High Strength Cement-Fly Ash Blocks", count: "Eco Kilns", icon: Boxes },
      { name: "AAC Blocks", spec: "Lightweight Autoclaved Aerated Blocks", count: "Industrial Brands", icon: Boxes },
      { name: "Concrete Blocks", spec: "Hollow & Solid Load-Bearing Blocks", count: "Local Casting", icon: Boxes },
      { name: "TMT Steel Bars", spec: "Fe 500D, Fe 550D, CRS Grade Bars", count: "Primary & Secondary Mills", icon: Ruler },
      { name: "Structural Steel", spec: "MS Channels, Angles, I-Beams, Plates", count: "Direct Yard", icon: Ruler },
      { name: "M Sand", spec: "Manufactured Sand for Masonry & Plaster", count: "Crusher Direct", icon: Layers },
      { name: "River Sand", spec: "Fine River Bed Sand (Vetted Quarry)", count: "Permitted Stock", icon: Layers },
      { name: "Blue Metal Aggregate", spec: "12mm, 20mm, 40mm Concrete Metals", count: "Direct Quarry", icon: Layers },
      { name: "Ready Mix Concrete (RMC)", spec: "M20 to M50 Custom Mix Concrete", count: "RMC Plants", icon: Layers },
      { name: "Fly Ash", spec: "Bulk Dry Fly Ash for Construction Mix", count: "Power Station Direct", icon: Layers },
      { name: "Roofing Sheets", spec: "GI, Galvanized Color Coated Sheets", count: "Dealers", icon: Layers },
      { name: "Gypsum Boards", spec: "Standard, Moisture & Fire Resistant Boards", count: "Vetted Brands", icon: Layers },
      { name: "Timber", spec: "Teak, Neem, Sal Wood Planks & Beams", count: "Saw Mills", icon: Ruler },
      { name: "Plywood", spec: "Commercial, Marine Grade MR/BWP Plywood", count: "Bulk Importers", icon: Layers },
      { name: "Glass", spec: "Toughened, Float, Laminated Glass", count: "Distributors", icon: Layers }
    ]
  },
  {
    category: "Pipes & Plumbing",
    items: [
      { name: "PVC Pipes", spec: "Rigid Agricultural & SWR Piping", icon: Droplets, count: "ISI Marked" },
      { name: "CPVC Pipes", spec: "Hot & Cold Water CPVC Distribution", icon: Droplets, count: "Lead-Free" },
      { name: "UPVC Pipes", spec: "High Strength Cold Water Distribution", icon: Droplets, count: "Standard Schedules" },
      { name: "HDPE Pipes", spec: "High-Density Polyethylene Coil Pipes", icon: Droplets, count: "Trenchless Projects" },
      { name: "GI Pipes", spec: "Galvanized Iron Plumbing & Structure Pipes", icon: Droplets, count: "Class A, B, C" },
      { name: "Water Tanks", spec: "Vertical/Horizontal Triple Layer Tanks", icon: Droplets, count: "500L - 10,000L" },
      { name: "Water Pumps", spec: "Borewell Submersibles, Monoblocks, Jet", icon: Droplets, count: "Direct Distributors" },
      { name: "Valves", spec: "Gate, Ball, Butterfly, Non-Return Valves", icon: Wrench, count: "Brass & CI" },
      { name: "Faucets", spec: "Pillar Cocks, Wall Mixers, Angle Valves", icon: Droplets, count: "Premium Finishes" },
      { name: "Sanitary Ware", spec: "Water Closets, Wash Basins, Urinals", icon: Droplets, count: "Vitreous China" }
    ]
  },
  {
    category: "Electrical",
    items: [
      { name: "Electrical Wires", spec: "FR/FRLS House Wires (0.75sqmm to 6sqmm)", icon: Zap, count: "Copper Conductor" },
      { name: "Power Cables", spec: "Armoured Aluminium & Copper Underground", icon: Zap, count: "Industrial Grades" },
      { name: "Switches", spec: "Modular Switches & Plates (Aesthetic)", icon: Zap, count: "Fire Retardant" },
      { name: "Sockets", spec: "Power Sockets, Indicator Sockets, RJ45", icon: Zap, count: "Multi-Pin Safety" },
      { name: "MCB", spec: "Miniature Circuit Breakers (SP, DP, TP, YP)", icon: Zap, count: "B/C/D Curves" },
      { name: "Distribution Board", spec: "Single/Double Door MCB DB Cabinets", icon: Zap, count: "Metal Enclosure" },
      { name: "LED Lights", spec: "LED Panels, Batten, Downlights, Floodlights", icon: Zap, count: "Commercial Grade" },
      { name: "Ceiling Fans", spec: "High Speed & BLDC Energy Saver Fans", icon: Zap, count: "Top Brands" },
      { name: "Generators", spec: "Silent Diesel Generator Sets (5kVA - 500kVA)", icon: Zap, count: "Rental & Sale" },
      { name: "Solar Panels", spec: "Mono/Poly Crystalline Solar PV Modules", icon: Zap, count: "MNRE Approved" }
    ]
  },
  {
    category: "Paint & Chemicals",
    items: [
      { name: "Paint", spec: "Interior & Exterior Emulsions, Distemper", icon: Paintbrush, count: "Vetted Tinting" },
      { name: "Primer", spec: "Water & Solvent Based Wall Primers", icon: Paintbrush, count: "Direct Yard" },
      { name: "Wall Putty", spec: "White Cement & Acrylic Based Wall Putty", icon: Paintbrush, count: "Bulk Bags" },
      { name: "Waterproofing Chemicals", spec: "Dr. Fixit, Sika, Fosroc Coatings & Liquids", icon: Paintbrush, count: "Direct Dealers" },
      { name: "Tile Adhesive", spec: "Standard C1/C2 Type Polymer Adhesives", icon: Paintbrush, count: "Ceramic & Granite" },
      { name: "Grout", spec: "Cementitious & Epoxy Based Tile Joint Fillers", icon: Paintbrush, count: "Waterproof" },
      { name: "Epoxy", spec: "Epoxy Flooring, Grouts & Structural Adhesives", icon: Paintbrush, count: "Vetted Supply" },
      { name: "Construction Chemicals", spec: "Admixtures, Curing Compounds, Mould Oils", icon: Paintbrush, count: "Bulk Supply" }
    ]
  },
  {
    category: "Flooring & Finishing",
    items: [
      { name: "Floor Tiles", spec: "Vitrified, Glazed, Ceramic Parking Tiles", icon: Layers, count: "Sourced Direct" },
      { name: "Wall Tiles", spec: "High Gloss Ceramic & Mosaic Wall Tiles", icon: Layers, count: "Premium Design" },
      { name: "Marble", spec: "Indian & Italian Imported Polished Slabs", icon: Layers, count: "Direct Quarry Blocks" },
      { name: "Granite", spec: "Jet Black, Steel Grey, Multicolour Granites", icon: Layers, count: "Cut to Size" },
      { name: "False Ceiling", spec: "Gypsum Grid, Metal, Wooden Ceilings", icon: Layers, count: "IS Verified" }
    ]
  },
  {
    category: "Doors & Windows",
    items: [
      { name: "Wooden Doors", spec: "Solid Wood, Flush Doors, Moulded Skin", icon: Layers, count: "Premium Finish" },
      { name: "Steel Doors", spec: "Safety Steel Doors, Fire Rated Exit Doors", icon: Layers, count: "IS Certified" },
      { name: "UPVC Windows", spec: "Sliding, Casement, Arch UPVC Window Sets", icon: Layers, count: "Double Glazed" },
      { name: "Aluminium Windows", spec: "Anodized Powder Coated Aluminium Frames", icon: Layers, count: "Heavy Sections" },
      { name: "Door Hardware", spec: "Handles, Towers Bolts, Door Closers", icon: Wrench, count: "Brass & SS" }
    ]
  },
  {
    category: "Hardware",
    items: [
      { name: "Nuts & Bolts", spec: "HT Hex Bolts, Anchors, Threaded Rods", icon: Wrench, count: "Grade 8.8/10.9" },
      { name: "Screws", spec: "Drywall, Wood, Self-Tapping Screws", icon: Wrench, count: "Bulk Cartons" },
      { name: "Nails", spec: "Wire Nails, Concrete Nails, Coil Nails", icon: Wrench, count: "Direct Sourced" },
      { name: "Hinges", spec: "SS Butt, Brass Hinges, Concealed Cabinets", icon: Wrench, count: "Smooth Movement" },
      { name: "Door Locks", spec: "Mortise, Cylindrical Locks, Padlocks", icon: Wrench, count: "Vetted Brands" }
    ]
  },
  {
    category: "Power Tools",
    items: [
      { name: "Drill Machine", spec: "Variable Speed Rotary & Impact Drills", icon: Wrench, count: "Heavy Duty" },
      { name: "Hammer Drill", spec: "SDS Max/Plus Demolition Rotary Hammers", icon: Wrench, count: "Vetted Supply" },
      { name: "Angle Grinder", spec: "4-inch, 5-inch, 7-inch High Speed Grinders", icon: Wrench, count: "IS Certified" },
      { name: "Cutting Machine", spec: "Tile/Marble Cutters, Mitre Cutters", icon: Wrench, count: "Top Brands" },
      { name: "Welding Machine", spec: "Inverter Arc & TIG Welding Machinery", icon: Zap, count: "Single & 3-Phase" },
      { name: "Concrete Vibrator", spec: "Needle & Plate Vibrators (Petrol/Electric)", icon: Wrench, count: "Site Grade" }
    ]
  },
  {
    category: "Construction Machinery",
    items: [
      { name: "Excavator (JCB)", spec: "JCB 3DX, 4DX Backhoes, Crawler Excavators", icon: Truck, count: "Rental & Sale" },
      { name: "Backhoe Loader", spec: "Multi-Functional Loaders with Attachments", icon: Truck, count: "Direct Yard" },
      { name: "Bulldozer", spec: "Heavy Crawler Track Bulldozers & Rippers", icon: Truck, count: "Vetted Operator" },
      { name: "Wheel Loader", spec: "High Capacity Sand/Aggregate Loader Buckets", icon: Truck, count: "Rental Sourced" },
      { name: "Crane", spec: "Hydraulic Mobile Cranes (Farana 15T-25T)", icon: Truck, count: "IS Certified" },
      { name: "Tower Crane", spec: "High-Rise Fixed Tower Cranes & Jibs", icon: Truck, count: "Certified Erection" },
      { name: "Concrete Mixer", spec: "One-Bag Mixer Machines with Hydraulic Hoist", icon: Truck, count: "Rental Options" },
      { name: "Road Roller", spec: "Single/Double Drum Soil & Asphalt Rollers", icon: Truck, count: "Heavy Duty" },
      { name: "Paver Machine", spec: "Asphalt & Paver Block Laying Machinery", icon: Truck, count: "Project Contractors" },
      { name: "Forklift", spec: "Electric & Diesel Heavy Material Forklifts", icon: Truck, count: "Rental Available" }
    ]
  },
  {
    category: "Construction Vehicles",
    items: [
      { name: "Tipper Truck", spec: "6-Wheeler, 10-Wheeler Aggregate Dumpers", icon: Truck, count: "Bulk Haulage" },
      { name: "Dump Truck", spec: "Heavy Earthmoving Off-Road Dumpers", icon: Truck, count: "Quarry Duty" },
      { name: "Transit Mixer Truck", spec: "Ready Mix Concrete Delivery Agitators", icon: Truck, count: "RMC Fleet" },
      { name: "Water Tanker", spec: "5000L to 12000L Water Supply Fleet", icon: Truck, count: "Potable/Curing" },
      { name: "Trailer", spec: "Low-Bed Heavy Machinery Carrying Trailers", icon: Truck, count: "Nationwide Transit" },
      { name: "Pickup Truck", spec: "Bolero Pickup, Tata Yodha Crew Pickups", icon: Truck, count: "Intra-City Delivery" },
      { name: "Tractor", spec: "Construction Spec Tractors with Trailers", icon: Truck, count: "Local Sourcing" },
      { name: "Mini Truck", spec: "Tata Ace, Mahindra Supro Site Deliveries", icon: Truck, count: "Rapid Delivery" }
    ]
  },
  {
    category: "Equipment",
    items: [
      { name: "Scaffolding", spec: "H-Frames, Cuplock Systems, MS Pipes & Jacks", icon: Layers, count: "Rent & Buy" },
      { name: "Ladder", spec: "Aluminium Extension & A-Type Safety Ladders", icon: Layers, count: "Vetted Safety" },
      { name: "Air Compressor", spec: "Reciprocating & Screw Type Air Compressors", icon: Zap, count: "Pneumatic Tools" },
      { name: "Generator", spec: "Site Mobile Power Generator Units (3-Phase)", icon: Zap, count: "Rental Ready" },
      { name: "Earth Rammer", spec: "Soil Tamping Rammers (Petrol/Diesel Engine)", icon: Wrench, count: "Foundation Ready" },
      { name: "Wheelbarrow", spec: "Heavy Duty MS Steel Single Wheel Barrows", icon: Layers, count: "Direct Stock" }
    ]
  }
];

export const MANPOWER_CATEGORIES = [
  {
    category: "Civil Construction",
    items: [
      { name: "Mason", spec: "General masonry — brickwork, plastering, finishing", icon: Hammer, tag: "Skilled" },
      { name: "Brick Mason", spec: "Brick & block laying for walls and structures", icon: Hammer, tag: "Skilled" },
      { name: "Block Mason", spec: "AAC, hollow concrete block laying crews", icon: Hammer, tag: "Skilled" },
      { name: "Carpenter", spec: "General carpentry — doors, frames, site woodwork", icon: Wrench, tag: "Skilled" },
      { name: "Shuttering Carpenter", spec: "Formwork assembly & stripping for RCC works", icon: Wrench, tag: "Skilled" },
      { name: "Bar Bender", spec: "Steel bar cutting, bending & placement on site", icon: Wrench, tag: "Skilled" },
      { name: "Steel Fixer", spec: "Structural steel fixing & binding for slabs/columns", icon: Wrench, tag: "Skilled" },
      { name: "Concrete Worker", spec: "Mixing, pouring, vibrating & curing concrete", icon: Hammer, tag: "Skilled" },
      { name: "Scaffolder", spec: "Erection & dismantling of H-frame & cuplock scaffolding", icon: Boxes, tag: "Skilled" },
      { name: "Tile Mason", spec: "Floor & wall tiling — ceramic, vitrified, mosaic", icon: Layers, tag: "Skilled" },
      { name: "Helper / General Labour", spec: "Site loading, unloading, cleaning, material shifting", icon: UserCheck, tag: "Unskilled" },
      { name: "Demolition Worker", spec: "Controlled demolition of structures and partitions", icon: Hammer, tag: "Skilled" },
    ]
  },
  {
    category: "Electrical Workforce",
    items: [
      { name: "Electrician", spec: "General wiring, switchboard, fixtures installation", icon: Zap, tag: "Licensed" },
      { name: "Industrial Electrician", spec: "HT/LT panels, industrial machine wiring", icon: Zap, tag: "Licensed" },
      { name: "Wireman", spec: "Internal wiring — conduit, cable tray, wire pulling", icon: Zap, tag: "Skilled" },
      { name: "Cable Jointer", spec: "HV/LV underground & overhead cable jointing", icon: Zap, tag: "Certified" },
      { name: "Panel Technician", spec: "MCC, PCC, AMF panel assembly & commissioning", icon: Zap, tag: "Certified" },
      { name: "Electrical Supervisor", spec: "Supervising electrical works, QC checks, testing", icon: UserCog, tag: "Management" },
      { name: "Generator Technician", spec: "DG set installation, maintenance & servicing", icon: Zap, tag: "Certified" },
      { name: "Solar Technician", spec: "Solar PV panel mounting, wiring & commissioning", icon: Zap, tag: "Certified" },
      { name: "Street Light Technician", spec: "Poles, fixtures, SCADA-linked street lighting", icon: Zap, tag: "Skilled" },
    ]
  },
  {
    category: "Plumbing & Piping",
    items: [
      { name: "Plumber", spec: "General plumbing — water supply, drain lines, fixtures", icon: Droplets, tag: "Skilled" },
      { name: "Pipe Fitter", spec: "Industrial piping — MS, SS, HDPE, GI lines", icon: Droplets, tag: "Skilled" },
      { name: "Pipe Welder", spec: "TIG/Arc welding of MS & SS pressure piping", icon: Flame, tag: "Certified" },
      { name: "Sanitary Fitter", spec: "WC, wash basin, urinal, faucet installation", icon: Droplets, tag: "Skilled" },
      { name: "Drainage Technician", spec: "SWR, underground drainage, inspection chamber", icon: Droplets, tag: "Skilled" },
      { name: "Fire Fighting Technician", spec: "Sprinkler, hydrant, FM200 system installation", icon: Droplets, tag: "Certified" },
      { name: "HVAC Pipe Installer", spec: "Chiller lines, AHU piping, insulation wrapping", icon: Droplets, tag: "Skilled" },
    ]
  },
  {
    category: "Finishing & Interior",
    items: [
      { name: "Painter", spec: "Emulsion, enamel, texture coating, spray finish", icon: Paintbrush, tag: "Skilled" },
      { name: "Wall Putty Worker", spec: "Putty application, sanding & primer base preparation", icon: Paintbrush, tag: "Skilled" },
      { name: "POP Worker", spec: "Plaster of Paris mouldings, cornice, false ceiling base", icon: Layers, tag: "Skilled" },
      { name: "False Ceiling Installer", spec: "Gypsum grid, metal, wood false ceiling systems", icon: Layers, tag: "Skilled" },
      { name: "Gypsum Installer", spec: "Partition walls, shaft lining, drywall systems", icon: Layers, tag: "Skilled" },
      { name: "Wallpaper Installer", spec: "Vinyl, fabric & digital print wallpaper hanging", icon: Layers, tag: "Skilled" },
      { name: "Tile Layer", spec: "Floor & wall tile laying — vitrified, ceramic, mosaic", icon: Layers, tag: "Skilled" },
      { name: "Marble Worker", spec: "Marble slab installation, polishing, joint filling", icon: Layers, tag: "Skilled" },
      { name: "Granite Worker", spec: "Granite countertops, flooring, kitchen platforms", icon: Layers, tag: "Skilled" },
      { name: "Wooden Flooring Installer", spec: "Engineered, laminate & solid wood floor fitting", icon: Layers, tag: "Skilled" },
      { name: "Vinyl Flooring Installer", spec: "LVT, SPC, PVC roll & plank floor installation", icon: Layers, tag: "Skilled" },
      { name: "Glass Installer", spec: "Toughened, structural, partition glass fixing", icon: Layers, tag: "Skilled" },
      { name: "Aluminium Fabricator", spec: "Curtain walls, ACP cladding, fabricated sections", icon: Wrench, tag: "Skilled" },
      { name: "UPVC Window Installer", spec: "UPVC sliding, casement window fitting & sealing", icon: DoorOpen, tag: "Skilled" },
      { name: "Interior Carpenter", spec: "Modular furniture, wardrobes, kitchen cabinets", icon: Wrench, tag: "Skilled" },
    ]
  },
  {
    category: "Fabrication & Welding",
    items: [
      { name: "Steel Fabricator", spec: "Structural steel fabrication in workshop or on-site", icon: Flame, tag: "Skilled" },
      { name: "Structural Fabricator", spec: "Pre-engineered building & shed steel erection", icon: Flame, tag: "Skilled" },
      { name: "MIG Welder", spec: "MIG (GMAW) process welding — mild steel & SS", icon: Flame, tag: "Certified" },
      { name: "TIG Welder", spec: "TIG (GTAW) precision welding — SS, aluminium", icon: Flame, tag: "Certified" },
      { name: "Arc Welder", spec: "SMAW electrode arc welding for structural joints", icon: Flame, tag: "Certified" },
      { name: "Gas Cutter", spec: "Oxy-acetylene cutting & profile cutting of steel", icon: Flame, tag: "Skilled" },
      { name: "Sheet Metal Worker", spec: "HVAC ducting, cladding, metal sheet fabrication", icon: Wrench, tag: "Skilled" },
    ]
  },
  {
    category: "Machine Operators",
    items: [
      { name: "Excavator Operator", spec: "Crawler & wheeled excavator operation", icon: Cog, tag: "Certified" },
      { name: "JCB Operator", spec: "JCB 3DX/4DX backhoe loader operation", icon: Cog, tag: "Certified" },
      { name: "Backhoe Loader Operator", spec: "Multifunctional loader with various attachments", icon: Cog, tag: "Certified" },
      { name: "Bulldozer Operator", spec: "Heavy crawler track dozer for earthworks", icon: Cog, tag: "Certified" },
      { name: "Crane Operator", spec: "Mobile & hydraulic crane lifting operations", icon: Cog, tag: "Certified" },
      { name: "Tower Crane Operator", spec: "High-rise fixed tower crane jib & hook operation", icon: Cog, tag: "Certified" },
      { name: "Forklift Operator", spec: "Electric & diesel counterbalance forklift", icon: Cog, tag: "Certified" },
      { name: "Road Roller Operator", spec: "Single/double drum soil & asphalt compaction", icon: Cog, tag: "Certified" },
      { name: "Paver Machine Operator", spec: "Asphalt & paver block laying machine operation", icon: Cog, tag: "Certified" },
      { name: "Concrete Mixer Operator", spec: "Site mixer — loading, mixing, discharging concrete", icon: Cog, tag: "Certified" },
      { name: "Batching Plant Operator", spec: "RMC batching plant & transit mixer dispatch", icon: Cog, tag: "Certified" },
    ]
  },
  {
    category: "Drivers",
    items: [
      { name: "Tipper Truck Driver", spec: "6W/10W aggregate, soil & debris tipper", icon: Car, tag: "Licensed" },
      { name: "Transit Mixer Driver", spec: "RMC ready mix concrete transit agitator", icon: Car, tag: "Licensed" },
      { name: "Water Tanker Driver", spec: "5000–12000L potable & curing water supply", icon: Car, tag: "Licensed" },
      { name: "Trailer Driver", spec: "Low-bed heavy machinery transport trailer", icon: Car, tag: "Licensed" },
      { name: "Tractor Driver", spec: "Farm/construction tractor with trailer", icon: Car, tag: "Licensed" },
      { name: "Pickup Truck Driver", spec: "Bolero, Yodha, mini pickup delivery", icon: Car, tag: "Licensed" },
      { name: "Heavy Vehicle Driver", spec: "Multi-axle trucks, dumpers, all HV class", icon: Car, tag: "Licensed" },
    ]
  },
  {
    category: "Engineers & Technical Staff",
    items: [
      { name: "Civil Engineer", spec: "Structural, infrastructure, RCC design & site", icon: HardDrive, tag: "Technical" },
      { name: "Structural Engineer", spec: "RCC, steel, pre-engineered building design", icon: HardDrive, tag: "Technical" },
      { name: "Site Engineer", spec: "Daily site execution, QC & drawing reading", icon: HardDrive, tag: "Technical" },
      { name: "Electrical Engineer", spec: "HT/LT design, load scheduling, site supervision", icon: HardDrive, tag: "Technical" },
      { name: "Mechanical Engineer", spec: "HVAC, plumbing systems, MEP coordination", icon: HardDrive, tag: "Technical" },
      { name: "Plumbing Engineer", spec: "Plumbing design, drainage layout, material spec", icon: HardDrive, tag: "Technical" },
      { name: "QA/QC Engineer", spec: "Quality audits, material testing, IS code review", icon: HardDrive, tag: "Technical" },
      { name: "Billing Engineer", spec: "BOQ preparation, RA bills, quantity reconciliation", icon: HardDrive, tag: "Technical" },
      { name: "Planning Engineer", spec: "Project scheduling, Primavera/MS Project, S-curves", icon: HardDrive, tag: "Technical" },
      { name: "Quantity Surveyor", spec: "Cost estimation, tender preparation, valuation", icon: HardDrive, tag: "Technical" },
      { name: "CAD Draftsman", spec: "AutoCAD 2D drafting — architectural & structural", icon: HardDrive, tag: "Technical" },
      { name: "BIM Engineer", spec: "Revit, Navisworks, 3D BIM coordination", icon: HardDrive, tag: "Technical" },
    ]
  },
  {
    category: "Project Management",
    items: [
      { name: "Project Manager", spec: "End-to-end project delivery, budgets & stakeholders", icon: ClipboardCheck, tag: "Management" },
      { name: "Construction Manager", spec: "On-site operations, contractor coordination", icon: ClipboardCheck, tag: "Management" },
      { name: "Site Supervisor", spec: "Daily labour supervision, progress tracking", icon: UserCog, tag: "Management" },
      { name: "Foreman", spec: "Trade foreman for civil, MEP or finishing crews", icon: UserCog, tag: "Management" },
      { name: "Project Coordinator", spec: "Document control, meeting minutes, RFI tracking", icon: ClipboardCheck, tag: "Management" },
      { name: "Procurement Engineer", spec: "Material sourcing, vendor evaluation, PO management", icon: ClipboardCheck, tag: "Management" },
      { name: "Store Keeper", spec: "Material receipt, issue, inventory & GRN records", icon: Boxes, tag: "Management" },
    ]
  },
  {
    category: "Safety & Quality",
    items: [
      { name: "Safety Officer", spec: "Site safety inspections, toolbox talks, incident reports", icon: ShieldCheck, tag: "Safety" },
      { name: "HSE Engineer", spec: "Health, Safety & Environment management systems", icon: ShieldCheck, tag: "Safety" },
      { name: "Safety Supervisor", spec: "Daily safety walks, PPE compliance monitoring", icon: ShieldCheck, tag: "Safety" },
      { name: "Fire Safety Officer", spec: "Fire risk assessment, drills, extinguisher checks", icon: ShieldCheck, tag: "Safety" },
      { name: "QA Inspector", spec: "Incoming material QC, inspection & hold points", icon: ShieldCheck, tag: "Quality" },
      { name: "QC Inspector", spec: "Work quality checks, NCR reports, punch list", icon: ShieldCheck, tag: "Quality" },
    ]
  },
  {
    category: "Survey & Design",
    items: [
      { name: "Architect", spec: "Building design, drawings, approvals, site review", icon: Ruler, tag: "Technical" },
      { name: "Interior Designer", spec: "Space planning, 3D visualization, material finishes", icon: Ruler, tag: "Technical" },
      { name: "Landscape Designer", spec: "Outdoor design, planting plans, hardscape layouts", icon: Ruler, tag: "Technical" },
      { name: "Land Surveyor", spec: "Total station, DGPS, boundary & contour surveys", icon: Ruler, tag: "Technical" },
      { name: "GIS Surveyor", spec: "GIS mapping, drone survey, data processing", icon: Ruler, tag: "Technical" },
      { name: "AutoCAD Draftsman", spec: "2D plan drafting — layouts, sections, elevations", icon: Ruler, tag: "Technical" },
    ]
  },
  {
    category: "Specialized Technicians",
    items: [
      { name: "Solar Panel Installer", spec: "Rooftop & ground mount solar PV installation", icon: Settings, tag: "Certified" },
      { name: "Solar Technician", spec: "O&M, inverter checks, monitoring solar systems", icon: Settings, tag: "Certified" },
      { name: "CCTV Technician", spec: "IP/analog camera installation, NVR/DVR setup", icon: Settings, tag: "Certified" },
      { name: "Access Control Technician", spec: "Biometric, RFID, boom barrier installation", icon: Settings, tag: "Certified" },
      { name: "Lift Technician", spec: "Elevator installation, testing & maintenance", icon: Settings, tag: "Certified" },
      { name: "Escalator Technician", spec: "Escalator & moving walkway service & repair", icon: Settings, tag: "Certified" },
      { name: "Generator Service Technician", spec: "DG set AMC, fuel checks, battery & AVR service", icon: Settings, tag: "Certified" },
      { name: "Water Treatment Plant Operator", spec: "WTP dosing, filtration, chlorination monitoring", icon: Droplets, tag: "Certified" },
      { name: "STP Plant Operator", spec: "Sewage treatment plant — aeration, sludge disposal", icon: Droplets, tag: "Certified" },
    ]
  },
];

export default function CategoriesPage({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState("products");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All");

  // Reset category filter when changing directories (tabs)
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedCategoryFilter("All");
  };

  // Define Category Filter Options based on Active Directory Tab
  const categoryFilters = activeTab === "products" 
    ? [
        "All",
        "Building Materials",
        "Pipes & Plumbing",
        "Electrical",
        "Paint & Chemicals",
        "Flooring & Finishing",
        "Doors & Windows",
        "Hardware",
        "Power Tools",
        "Construction Machinery",
        "Construction Vehicles",
        "Equipment"
      ]
    : [
        "All",
        "Civil Construction",
        "Electrical Workforce",
        "Plumbing & Piping",
        "Finishing & Interior",
        "Fabrication & Welding",
        "Machine Operators",
        "Drivers",
        "Engineers & Technical Staff",
        "Project Management",
        "Safety & Quality",
        "Survey & Design",
        "Specialized Technicians",
      ];

  // Filters Categories and Items
  const getFilteredCategories = () => {
    const list = activeTab === "products" ? PRODUCT_CATEGORIES : MANPOWER_CATEGORIES;
    return list
      .map((catObj) => {
        // Normalize names for comparison (remove emojis, lowercase, strip extra whitespace)
        const cleanName = catObj.category
          .replace(/[^\w\s&]/g, "") // remove emojis and special chars, keep letters, spaces & ampersands
          .trim();
        
        // Filter by Category Quick Filter Tab
        if (
          selectedCategoryFilter !== "All" && 
          cleanName.toLowerCase().replace(/\s+/g, " ") !== selectedCategoryFilter.toLowerCase().replace(/\s+/g, " ")
        ) {
          return null;
        }

        // Filter items inside Category by search query
        const filteredItems = catObj.items.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.spec.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredItems.length === 0) return null;

        return {
          ...catObj,
          items: filteredItems
        };
      })
      .filter(Boolean);
  };

  const filteredCategories = getFilteredCategories();

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 text-center sm:text-left">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1 text-sm font-bold text-[#F1701A] hover:underline mb-4"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="text-3xl font-extrabold text-[#0E1F4B] sm:text-5xl">
            Construction Directory
          </h1>
          <p className="mt-2 text-base text-[#0E1F4B]/80 font-medium">
            Explore and procure the full spectrum of building products, tools, machinery, and technical crew categories.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-center sm:justify-start rounded-2xl bg-[#0E1F4B]/5 p-1.5 border border-[#0E1F4B]/15 w-full sm:w-max mb-8">
          <button
            onClick={() => handleTabChange("products")}
            className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all ${
              activeTab === "products" ? "bg-[#0E1F4B] text-white shadow-md" : "text-[#0E1F4B] hover:text-[#F1701A]"
            }`}
          >
            <Package size={18} />
            Products Directory
          </button>
          <button
            onClick={() => handleTabChange("manpower")}
            className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all ${
              activeTab === "manpower" ? "bg-[#0E1F4B] text-white shadow-md" : "text-[#0E1F4B] hover:text-[#F1701A]"
            }`}
          >
            <Users size={18} />
            Manpower Directory
          </button>
        </div>

        {/* 🔍 Search and Quick Filter Box */}
        <div className="bg-white rounded-3xl border border-[#0E1F4B]/10 p-6 sm:p-8 shadow-sm mb-10 space-y-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              
            </span>
            <input
              type="text"
              placeholder={`Search ${activeTab === "products" ? "products" : "workforce categories"}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#0E1F4B]/5 border border-[#0E1F4B]/10 rounded-2xl text-sm font-medium focus:border-[#F1701A] focus:outline-none text-[#0E1F4B]"
            />
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-3">
               Quick Category Filter
            </span>
            <div className="flex flex-wrap gap-2">
              {categoryFilters.map((filterName, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategoryFilter(filterName)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedCategoryFilter === filterName
                      ? "bg-[#0E1F4B] border-[#0E1F4B] text-white"
                      : "bg-[#0E1F4B]/5 border-[#0E1F4B]/10 text-[#0E1F4B] hover:border-[#F1701A] hover:bg-[#F1701A]/5"
                  }`}
                >
                  {filterName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Categories rendering */}
        <div className="space-y-16">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat, idx) => (
              <div key={idx} className="bg-white rounded-3xl border border-[#0E1F4B]/10 p-6 sm:p-8 shadow-sm">
                <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-black text-[#0E1F4B] border-b border-[#0E1F4B]/10 pb-4 mb-6">
                  {CATEGORY_ICONS[cat.category] && (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E1F4B] text-white">
                      {React.createElement(CATEGORY_ICONS[cat.category], { size: 18 })}
                    </span>
                  )}
                  {cat.category}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {cat.items.map((item, pIdx) => (
                    <div
                      key={pIdx}
                      className="group flex flex-col justify-between rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F1701A] hover:shadow-lg"
                    >
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EA] text-[#F1701A] transition-colors group-hover:bg-[#F1701A] group-hover:text-white">
                          {React.createElement(item.icon, { size: 18 })}
                        </div>
                        <h3 className="mt-4 text-base font-bold text-[#0E1F4B]">{item.name}</h3>
                        <p className="mt-1 text-xs text-[#0E1F4B]/70 font-medium leading-relaxed">{item.spec}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#0E1F4B]/10">
                        <span className="text-[10px] font-bold text-[#0E1F4B]/60">
                          {activeTab === "products" ? item.count : "Available Crews"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-[#0E1F4B]/10">
              <p className="text-sm font-semibold text-[#0E1F4B]/60">No matching categories or products found.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
