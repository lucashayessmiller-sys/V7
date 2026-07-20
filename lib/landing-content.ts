export interface LandingPageContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  subhead: string;
  problems: { title: string; copy: string }[];
  solutionIntro: string;
  solutionPoints: string[];
  features: { title: string; copy: string }[];
  workflowSteps: { title: string; copy: string }[];
  equipmentBenefits: { heading: string; copy: string };
  customerBenefits: { heading: string; copy: string };
  inventoryBenefits: { heading: string; copy: string };
  faqs: { q: string; a: string }[];
  relatedBlogSlugs: string[];
  relatedLandingSlugs: string[];
}

export const landingPages: LandingPageContent[] = [
  {
    slug: "ski-rental-software",
    metaTitle: "Ski Rental Software for Independent Shops",
    metaDescription:
      "Ski rental software built for independent shops: fast checkout, automatic DIN calculation, real-time inventory, and waivers that don't need a binder.",
    keyword: "ski rental software",
    eyebrow: "Ski rental software",
    h1: "Ski rental software built for the Saturday morning rush",
    subhead:
      "Fast checkout, automatic binding-release calculations, and real-time inventory built specifically for independent ski rental shops, not adapted from generic retail tools.",
    problems: [
      { title: "DIN calculations under pressure", copy: "Binding release settings done by hand, on a busy morning, are exactly the kind of task that goes wrong when staff are rushed." },
      { title: "Sizing repeated at the counter", copy: "Height, weight, boot size, and ability level get asked twice: once online, once again in person, slowing every checkout down." },
      { title: "Paper waivers nobody can find", copy: "A signed waiver from last season is only useful if someone can actually locate it when a question comes up." },
      { title: "No live view of what's on the wall", copy: "Staff promise a size that already went out an hour ago, because nothing updated the count in real time." },
    ],
    solutionIntro:
      "Basecrew handles the parts of a ski rental that actually slow shops down: sizing, safety calculations, and inventory that's the same on every screen in the building.",
    solutionPoints: [
      "Renter measurements (height, weight, age, boot sole length, ability level) feed a DIN calculation verified against ISO 11088, automatically",
      "Skier type and recommended ski length are calculated the same way every time, regardless of who's working the counter",
      "Every ski, boot, and pole shows a live status across every register: available, out, or flagged for a tune",
      "Digital waivers, signed once, searchable forever, with minors flagged automatically for guardian signature",
      "A shared queue so staff never duplicate a setup or promise gear that's already out",
    ],
    features: [
      { title: "Automatic DIN calculation", copy: "Binding release settings calculated from real renter measurements, verified against ISO 11088, in seconds instead of a manual chart." },
      { title: "Real-time inventory", copy: "Skis, boots, and poles tracked as a single rentable package with live status across every register in the shop." },
      { title: "Fast checkout", copy: "Sizing and waivers captured before the counter, so staff are confirming information, not collecting it from scratch." },
      { title: "Digital waivers with minor detection", copy: "Signed once, searchable forever, with guardian signature requirements flagged automatically for minors." },
      { title: "Damage and maintenance tracking", copy: "Condition logged at every return, attached to the specific unit, so tuning schedules and disputes both have a real record." },
      { title: "Real-time financial reporting", copy: "Revenue updates live as checkouts happen, broken down by category, so purchasing decisions for next season are based on data, not memory." },
    ],
    workflowSteps: [
      { title: "Book or check in", copy: "A customer books online or checks in at the counter; sizing and a signed waiver are captured once." },
      { title: "Equipment setup", copy: "DIN is calculated automatically from renter measurements; recommended ski length and skier type are shown alongside it." },
      { title: "Assign & checkout", copy: "Staff assign the specific ski, boot, and pole units and complete checkout in one workflow." },
      { title: "Return & inspect", copy: "Gear is scanned back in, condition is logged, and the unit returns to live inventory instantly." },
    ],
    equipmentBenefits: {
      heading: "Every ski, boot, and pole, tracked as one unit",
      copy: "Ski rental inventory isn't really a list of skis, it's a matrix of skis, boots, and poles that need to move together. Basecrew tracks the full package as a single rentable unit, with live status across every register, so staff always know what's actually available without walking the floor to check.",
    },
    customerBenefits: {
      heading: "Repeat renters check in, not check up",
      copy: "A returning customer's sizing, ability level, and waiver history stay on file. What used to be a five-minute intake becomes a thirty-second confirmation, which matters most on exactly the mornings when your line is longest.",
    },
    inventoryBenefits: {
      heading: "Know what's due for a tune before it's a problem",
      copy: "Damage and maintenance notes attach to the specific unit, not a sticky note or a memory. A shop can see, at a glance, which skis are flagged for edge work before they go back out to the next renter.",
    },
    faqs: [
      { q: "Does the DIN calculator replace a certified binding technician?", a: "No. It calculates the setting using the same ISO 11088 standard a manual chart is based on, consistently and quickly, but binding mounting and mechanical service should still be handled by a qualified technician." },
      { q: "Can it handle both adult and youth ski packages?", a: "Yes. Ability level, age, and skier type are all part of the calculation, and youth-specific sizing and packages are tracked the same way as adult inventory." },
      { q: "Does it work for shops that also rent snowboards?", a: "Yes. Snowboard, boot, and binding combinations are tracked the same way as ski packages, in the same system, with the same staff logins." },
      { q: "How long does it take to switch from our current system?", a: "Most independent ski shops are fully live within one week, including inventory import, configuration, and staff training." },
    ],
    relatedBlogSlugs: ["how-to-reduce-ski-rental-lineups", "complete-guide-running-ski-rental-shop"],
    relatedLandingSlugs: ["equipment-rental-software", "outdoor-rental-software"],
  },
  {
    slug: "bike-rental-software",
    metaTitle: "Bike Rental Software for Shops & Outfitters",
    metaDescription:
      "Bike rental software built for shops running standard and e-bike fleets: multi-day bookings, charge-status tracking, and inventory that doesn't reset every season.",
    keyword: "bike rental software",
    eyebrow: "Bike rental software",
    h1: "Bike rental software that handles e-bikes and multi-day trips",
    subhead:
      "Fleet tracking that accounts for charge status, bookings that extend without being cancelled and rebooked, and one system that works whether you're renting for an afternoon or a week.",
    problems: [
      { title: "E-bikes shown as available when they're not charged", copy: "A dead battery doesn't show up in most rental software until a customer is standing at pickup with a bike that won't turn on." },
      { title: "Multi-day bookings that don't extend cleanly", copy: "A customer wants three more days and staff end up cancelling and rebuilding the whole reservation from scratch." },
      { title: "Fit data that's more than a frame size", copy: "Seat height, riding style, and e-bike assist level all affect fit, but most systems only track frame size." },
      { title: "Two systems for two seasons", copy: "Shops running winter and summer fleets often train staff on separate software for each, and lose customer history between seasons." },
    ],
    solutionIntro:
      "Basecrew treats a bike fleet as what it actually is: a mix of standard and e-bikes, rented for anywhere from an afternoon to a week, by both locals and tourists.",
    solutionPoints: [
      "Charge status is part of a bike's live availability, not a separate manual checklist",
      "Rentals extend in place, with no need to cancel and rebuild a reservation for extra days",
      "Rider fit (seat height, riding style, e-bike assist level) is captured once and available at pickup",
      "Damage policies and deposit amounts can be tiered by equipment value, not a single shop-wide rule",
      "The same system runs a winter ski or snowboard fleet and a summer bike fleet, with shared customer history",
    ],
    features: [
      { title: "E-bike charge tracking", copy: "Charge state is part of availability, so a bike that isn't ready doesn't show up as rentable." },
      { title: "Multi-day and multi-week bookings", copy: "Extend an existing rental without cancelling it, built for tourism-driven bookings as much as single-day rentals." },
      { title: "Fit beyond frame size", copy: "Seat height, riding style, and assist level tracked alongside frame size, for a fit that's actually right." },
      { title: "Tiered damage and deposit policies", copy: "Set different deposit and damage terms for standard bikes versus higher-value e-bikes, without special-casing it at the counter." },
      { title: "Multi-channel booking visibility", copy: "Bookings from your website, walk-ins, and referral channels all reflect in one live inventory, so nothing gets double-booked." },
      { title: "Season crossover", copy: "Run a ski fleet in winter and a bike fleet in summer on the same system, with the same customer records." },
    ],
    workflowSteps: [
      { title: "Book", copy: "A customer books online or in person, choosing a date range that can later be extended without a new reservation." },
      { title: "Fit & prep", copy: "Rider fit is confirmed and a specific bike (charged and ready) is assigned from live inventory." },
      { title: "Pickup", copy: "Staff confirm identity and waiver, hand over the bike, and the rental is checked out in one step." },
      { title: "Return or extend", copy: "A customer can extend their rental in place, or return the bike for a condition check and instant availability update." },
    ],
    equipmentBenefits: {
      heading: "A fleet that knows the difference between parked and ready",
      copy: "Standard bikes and e-bikes aren't the same kind of inventory. Basecrew tracks charge status as part of availability for e-bikes, so a bike that's plugged in and half-charged doesn't get handed to the next customer by mistake.",
    },
    customerBenefits: {
      heading: "Built for tourists as much as locals",
      copy: "A meaningful share of bike rentals are multi-day tourism bookings, often arriving through different channels than a typical walk-in. Basecrew consolidates bookings from your website, walk-ins, and referrals into one live view, so nothing gets promised twice.",
    },
    inventoryBenefits: {
      heading: "One system, two seasons",
      copy: "Shops running a winter rental operation alongside a summer bike fleet don't need to reset customer history or retrain staff twice a year. The same platform, the same logins, the same records, carry across both seasons.",
    },
    faqs: [
      { q: "Does it track individual e-bike battery health over time, not just daily charge?", a: "Charge state (ready or not) is part of day-to-day availability tracking. Battery health over a full season is closer to a maintenance question and fits into the same condition-flagging workflow used for any equipment that wears with use." },
      { q: "Can a rental be extended if a customer wants to keep a bike longer?", a: "Yes. Existing rentals can be extended in place without cancelling and rebooking, which matters most for multi-day tourism bookings." },
      { q: "Does it handle tandem or cargo bikes as a specialty category?", a: "Yes. Any bike type can be tracked as its own inventory category with its own fit fields and pricing." },
      { q: "Can the same account run our ski rentals in winter and bikes in summer?", a: "Yes. One account, one set of staff logins, and shared customer records across both fleets and both seasons." },
    ],
    relatedBlogSlugs: ["bike-rental-software-guide", "outdoor-equipment-inventory-management"],
    relatedLandingSlugs: ["outdoor-rental-software", "equipment-rental-software"],
  },
  {
    slug: "outdoor-rental-software",
    metaTitle: "Outdoor Rental Software for Adventure & Equipment Businesses",
    metaDescription:
      "Outdoor rental software for kayaks, snowshoes, camping gear, and any serialized equipment: bundled rentals, damage tracking, and inventory built for seasonal businesses.",
    keyword: "outdoor rental software",
    eyebrow: "Outdoor rental software",
    h1: "Outdoor rental software for gear that doesn't rent alone",
    subhead:
      "Kayaks, snowshoes, camping equipment, paddleboards: any serialized outdoor gear, tracked as bundled rentals with damage history that follows the item, not a memory.",
    problems: [
      { title: "Multi-piece rentals that leave something behind", copy: "A kayak goes out without its paddle because the two were never linked in the system." },
      { title: "Category counts instead of individual tracking", copy: "Knowing you have '12 kayaks' doesn't tell you which one has the slow leak." },
      { title: "Damage disputes with no record", copy: "Without a timestamped condition log, a damage charge is one person's word against another's." },
      { title: "Off-season gaps in equipment history", copy: "Gear goes into storage with no documented condition and comes out the next season with an unknown history." },
    ],
    solutionIntro:
      "Basecrew treats every piece of outdoor equipment as its own trackable item, bundled correctly with the gear it's supposed to rent alongside.",
    solutionPoints: [
      "Multi-piece rentals (kayak, paddle, life jacket; tent, sleeping bag, stove) are linked as a single bundle, not separate line items",
      "Every item is tracked individually, not just by category count, so condition and maintenance history follow the specific unit",
      "Returns require a condition check as part of the workflow, not an optional extra step staff can skip",
      "Damage logs are timestamped and attached to a specific renter and item, ready for a dispute if one comes up",
      "End-of-season condition passes turn next year's setup into a checklist instead of a guessing game",
    ],
    features: [
      { title: "Serialized inventory tracking", copy: "Every item has its own identity and history, not just a category count, so specific problems are answerable." },
      { title: "Bundled equipment sets", copy: "Multi-piece rentals check out and return as one linked unit, so nothing gets left behind." },
      { title: "Mandatory condition checks", copy: "Return workflow requires a condition note, so damaged gear doesn't quietly re-enter the rentable pool." },
      { title: "Damage and incident logs", copy: "Timestamped records attached to a specific item and renter, for maintenance history and dispute resolution alike." },
      { title: "Utilization and damage reporting", copy: "See which categories are overbought, which are undersupplied, and which gear doesn't hold up to rental use." },
      { title: "Seasonal storage tracking", copy: "Log condition before storage and after, so equipment history doesn't have a blind spot every off-season." },
    ],
    workflowSteps: [
      { title: "Book & bundle", copy: "A rental (kayak, camping set, snowshoe package) is booked as a linked bundle, not separate items." },
      { title: "Checkout", copy: "Staff check out the full bundle in one step, with availability limited by the scarcest component automatically." },
      { title: "Return & inspect", copy: "Every item in the bundle is checked back in with a mandatory condition note." },
      { title: "Flag or release", copy: "Damaged items are flagged and held out of the rentable pool; clean returns go straight back to available." },
    ],
    equipmentBenefits: {
      heading: "Gear that rents together, tracks together",
      copy: "A kayak, its paddle, and its life jacket are one rental, not three inventory lines a staff member has to remember to bundle manually. Basecrew links multi-piece sets so availability, pricing, and checkout all follow the bundle as a single unit.",
    },
    customerBenefits: {
      heading: "A record that holds up if a question comes up later",
      copy: "Every rental, every condition note, and every damage report is tied to a specific customer and a specific item. If a dispute comes up weeks later, the record is already there, not dependent on someone's memory of a conversation.",
    },
    inventoryBenefits: {
      heading: "No blind spots between seasons",
      copy: "An end-of-season condition pass, logged for every item before storage, means next year's setup starts from real data instead of a guess about what shape the fleet is actually in.",
    },
    faqs: [
      { q: "Is individual item tracking worth it for a small fleet?", a: "It matters most once damage tracking, maintenance scheduling, or multi-piece bundles come into play, which tends to happen earlier than most owners expect, even at modest fleet sizes." },
      { q: "Can it handle equipment that rents by the hour as well as by the day?", a: "Yes. Rental duration is flexible and isn't limited to a single-day or multi-day pattern." },
      { q: "How does bundled pricing work if one component runs out before another?", a: "A bundle's availability is limited by its scarcest linked component automatically, so staff won't check out a bundle that's missing a piece." },
      { q: "Does it support seasonal or year-round outdoor rental operations?", a: "Both. The same inventory and booking system works whether your business runs a defined season or rents year-round." },
    ],
    relatedBlogSlugs: ["outdoor-equipment-inventory-management", "rental-software-cost"],
    relatedLandingSlugs: ["equipment-rental-software", "bike-rental-software"],
  },
  {
    slug: "equipment-rental-software",
    metaTitle: "Equipment Rental Software for Independent Operators",
    metaDescription:
      "Equipment rental software and rental shop POS for independent operators: real-time inventory, damage tracking, customer history, and flat pricing with no per-transaction fees.",
    keyword: "equipment rental software",
    eyebrow: "Equipment rental software",
    h1: "Equipment rental software built for independent operators",
    subhead:
      "One system for inventory, checkout, customer history, and reporting, whatever you rent: real-time availability, flat pricing, and no per-transaction fees.",
    problems: [
      { title: "Spreadsheets that fall out of sync", copy: "One person updates a sheet after the fact and it's fine. Three staff updating it live during a rush rarely stays accurate." },
      { title: "Per-transaction fees that punish busy days", copy: "Usage-based rental software can make your best, busiest weekends your most expensive ones." },
      { title: "No single source of truth", copy: "Inventory in one place, customer records in another, and staff piecing together the full picture from memory." },
      { title: "Reporting that doesn't exist", copy: "Purchasing and staffing decisions made on gut feel because nobody's pulling utilization or revenue data together." },
    ],
    solutionIntro:
      "Basecrew is general-purpose enough to run any serialized rental inventory, with the specific depth (sizing, damage tracking, bundling) that generic retail or POS tools don't have.",
    solutionPoints: [
      "Real-time inventory across every register and every staff device, for any equipment category",
      "Flat monthly pricing with unlimited checkouts, no per-transaction overage fees",
      "Customer history, sizing, and waivers on file, so repeat rentals take seconds, not minutes",
      "Damage and maintenance tracking attached to individual items, not category counts",
      "Reporting on utilization and revenue by category, so purchasing decisions are based on real data",
    ],
    features: [
      { title: "Real-time inventory", copy: "Every item's status is live across every register, so staff never promise equipment that's already out." },
      { title: "Flat pricing, no overage fees", copy: "One predictable monthly rate with unlimited checkouts, regardless of how busy your weekend gets." },
      { title: "Customer history & waivers", copy: "Sizing, past rentals, and signed waivers on file, so repeat customers check in fast." },
      { title: "Damage & maintenance tracking", copy: "Condition logged at every return, attached to a specific item, for a real maintenance and dispute record." },
      { title: "Real-time financial reporting", copy: "Revenue updated live and broken down by equipment type, with CSV and PDF exports ready for your accountant." },
      { title: "Fast, low-training checkout", copy: "A workflow simple enough that new seasonal staff can run a real checkout in a single shift." },
    ],
    workflowSteps: [
      { title: "Set up inventory", copy: "Import existing inventory and customer data, and configure categories and pricing." },
      { title: "Book or check in", copy: "Customers book online or check in on-site, with sizing and waivers captured once." },
      { title: "Checkout & assign", copy: "Staff assign specific equipment and complete checkout from a live, shared queue." },
      { title: "Return, inspect & report", copy: "Equipment is checked back in with a condition note, and the data feeds directly into your reporting." },
    ],
    equipmentBenefits: {
      heading: "One live view, whatever you rent",
      copy: "Whether it's skis, bikes, kayaks, or camping gear, every item's status is live across every register and staff device. Nobody has to walk the floor to confirm what's actually available.",
    },
    customerBenefits: {
      heading: "Repeat customers, recognized instantly",
      copy: "Sizing, rental history, and signed waivers stay on file. A returning customer's intake becomes a quick confirmation instead of a full re-collection of information you already had.",
    },
    inventoryBenefits: {
      heading: "Pricing that doesn't punish your best weekends",
      copy: "Flat monthly pricing means unlimited checkouts at no extra cost. Your busiest, most profitable weekend of the season is never the weekend your software bill spikes.",
    },
    faqs: [
      { q: "Is this only for ski, bike, and outdoor equipment, or does it work for other rental categories?", a: "The core system (real-time inventory, customer history, damage tracking, flat pricing) works for any serialized rental equipment. Ski- and bike-specific features like DIN calculation and e-bike charge tracking are additive, not required." },
      { q: "How is pricing different from usage-based rental platforms?", a: "Every plan includes unlimited checkouts at a flat monthly rate. There's no per-transaction fee, so a busier weekend never means a bigger bill." },
      { q: "Can multiple staff use it at the same time?", a: "Yes. Unlimited staff logins with a shared, live queue, so the whole floor works from the same information at once." },
      { q: "What does onboarding actually involve?", a: "Importing existing inventory and customer data, configuring categories and pricing, and training staff, typically completed within one week." },
    ],
    relatedBlogSlugs: ["rental-software-cost", "complete-guide-running-ski-rental-shop"],
    relatedLandingSlugs: ["ski-rental-software", "outdoor-rental-software"],
  },
];

export function getLandingPage(slug: string): LandingPageContent | undefined {
  return landingPages.find((p) => p.slug === slug);
}
