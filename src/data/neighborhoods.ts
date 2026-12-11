export interface NeighborhoodData {
  name: string;
  slug: string;
  description: string;
  paragraphs: [string, string, string];
  image: string;
  imageAlt: string;
  zipCodes: string[];
  geo: { lat: number; lng: number };
  priceRange: string;
  schools: string;
  commute: string;
  faqs: { question: string; answer: string }[];
  isComingSoon: boolean;
  nearbyNeighborhoods: string[];
}

export const neighborhoods: Record<string, NeighborhoodData> = {
  everett: {
    name: 'Everett',
    slug: 'everett',
    description: "Compare the places you’d actually go.",
    paragraphs: ["I wouldn’t describe all of Everett from one street. If the waterfront is what got you interested, go there. If the train is part of the plan, look at Everett Station and the current schedule, then work out how you’d get there from the house.", "I’d also visit the street at another time of day. The route to the places you use each week can tell you more than a commute estimate in a listing.", "Test the transit trip or drive you’d actually use. Check flood or slope information where it’s relevant to the property."],
    image: '/images/neighborhood-01-everett-marina.jpg',
    imageAlt: 'Everett marina and Port Gardner Bay, Snohomish County WA',
    zipCodes: ['98201', '98203', '98204', '98207', '98208'],
    geo: { lat: 47.979, lng: -122.2021 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Everett?", "answer": "Test the transit trip or drive you’d actually use. Check flood or slope information where it’s relevant to the property."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['marysville', 'mill-creek', 'snohomish'],
  },

  bothell: {
    name: 'Bothell',
    slug: 'bothell',
    description: "Start with the address, not the ZIP code.",
    paragraphs: ["If I were comparing two Bothell homes, I’d first see where each address falls, what services go with it and what the drive feels like when you’d actually make it. Bothell spans King and Snohomish counties, so a ZIP isn’t a substitute for an address lookup.", "I’d also stop at Bothell Landing. It gives you a look at the river and the trail before you decide how often you’d get there.", "Check the property’s jurisdiction, utilities and district boundaries. Compare the drive or transit trip from the property at the time you normally travel."],
    image: '/images/property-03-lake-stevens-waterfront.jpg',
    imageAlt: 'Bothell Old Town Main Street along the Sammamish River',
    zipCodes: ['98011', '98021'],
    geo: { lat: 47.7623, lng: -122.2054 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Bothell?", "answer": "Check the property’s jurisdiction, utilities and district boundaries. Compare the drive or transit trip from the property at the time you normally travel."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['mill-creek', 'snohomish', 'everett'],
  },

  snohomish: {
    name: 'Snohomish',
    slug: 'snohomish',
    description: "Downtown and outside town feel different.",
    paragraphs: ["I’d take a walk through historic downtown, then drive out to the properties you’re considering. If you fall for an older house, ask what’s already been updated and what might take more work.", "If the house is outside town, the questions may be about the well, septic or road instead. The county’s Centennial Trail map is more useful than a listing’s guess about how far away it is.", "Check jurisdiction, utilities, access and any permits or records for past work. Look up parcel-level flood information for homes near water."],
    image: '/images/neighborhood-03-snohomish-historic.jpg',
    imageAlt: 'Historic First Street in downtown Snohomish, WA',
    zipCodes: ['98290', '98296'],
    geo: { lat: 47.9132, lng: -122.0985 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Snohomish?", "answer": "Check jurisdiction, utilities, access and any permits or records for past work. Look up parcel-level flood information for homes near water."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['everett', 'monroe', 'lake-stevens'],
  },

  'mill-creek': {
    name: 'Mill Creek',
    slug: 'mill-creek',
    description: "Walk what you think you’ll use.",
    paragraphs: ["If a listing says it’s close to a trail or Town Center, try the walk from the front door. I’d look at where you cross the road and how you’d use the route on a regular Tuesday.", "Check the city’s parks and trails map against the address. A path might look continuous from a listing map without being a route you can actually take.", "Verify which paths are public and how you’d reach them. Check any dues, rules and maintenance responsibilities for the home itself."],
    image: '/images/property-02-mill-creek-home.jpg',
    imageAlt: 'Mill Creek WA home with tree-lined planned community street',
    zipCodes: ['98012', '98082'],
    geo: { lat: 47.8595, lng: -122.2038 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Mill Creek?", "answer": "Verify which paths are public and how you’d reach them. Check any dues, rules and maintenance responsibilities for the home itself."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['bothell', 'everett', 'marysville'],
  },

  'lake-stevens': {
    name: 'Lake Stevens',
    slug: 'lake-stevens',
    description: "Decide how you’d use the water.",
    paragraphs: ["Do you want to see the lake from the kitchen, walk to a park or get a boat onto the water? Those are three different things to shop for. I’d start at Lundeen Park, then look at how you’d get there from a house you like.", "A photograph can show water without telling you how to get to it. For a waterfront listing, ask what access actually comes with the deed.", "Ask what’s public or private and what rights transfer with the property. Ask about shoreline rules, the condition of any dock and insurance before making assumptions."],
    image: '/images/property-03-lake-stevens-waterfront.jpg',
    imageAlt: 'Lake Stevens waterfront homes on Stevens Lake, Snohomish County WA',
    zipCodes: ['98258'],
    geo: { lat: 48.0165, lng: -122.0637 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Lake Stevens?", "answer": "Ask what’s public or private and what rights transfer with the property. Ask about shoreline rules, the condition of any dock and insurance before making assumptions."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['snohomish', 'everett', 'marysville'],
  },

  marysville: {
    name: 'Marysville',
    slug: 'marysville',
    description: "Drive the route and walk the lot.",
    paragraphs: ["I’d spend time downtown, take a look at the Ebey Waterfront Trail and drive from the house to the places you go every week. At the house, look at where water goes in a hard rain and whether the yard works for what you have in mind.", "Around Tulalip, a Marysville mailing address doesn’t tell you all you need to know about the property. If the listing has unusual ownership or access language, ask your broker and title company to explain it.", "Verify your route, property services and parcel information. Ask which ownership and access rights come with the address."],
    image: '/images/neighborhood-03-snohomish-historic.jpg',
    imageAlt: 'Marysville WA neighborhood with community character, Snohomish County',
    zipCodes: ['98270', '98271'],
    geo: { lat: 48.0512, lng: -122.1771 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Marysville?", "answer": "Verify your route, property services and parcel information. Ask which ownership and access rights come with the address."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: false,
    nearbyNeighborhoods: ['everett', 'lake-stevens', 'arlington'],
  },

  monroe: {
    name: 'Monroe',
    slug: 'monroe',
    description: "Compare downtown routes, river access and parcel conditions.",
    paragraphs: ["Compare downtown routes, river access and parcel conditions.", "I’d visit at the times you’d usually travel and compare the route to the places you go most often.", "At the property, look up local services, access and any parcel restrictions before relying on the listing."],
    image: '/images/neighborhood-03-snohomish-historic.jpg',
    imageAlt: 'Monroe WA with Skykomish Valley farmland and Cascade foothills',
    zipCodes: ['98272'],
    geo: { lat: 47.8559, lng: -121.9718 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Monroe?", "answer": "At the property, look up local services, access and any parcel restrictions before relying on the listing."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: true,
    nearbyNeighborhoods: ['snohomish', 'lake-stevens', 'everett'],
  },

  edmonds: {
    name: 'Edmonds',
    slug: 'edmonds',
    description: "Compare downtown, waterfront access and the route to the ferry.",
    paragraphs: ["Compare downtown, waterfront access and the route to the ferry.", "I’d visit at the times you’d usually travel and compare the route to the places you go most often.", "At the property, look up local services, access and any parcel restrictions before relying on the listing."],
    image: '/images/neighborhood-01-everett-marina.jpg',
    imageAlt: 'Edmonds WA waterfront with ferry terminal and Puget Sound views',
    zipCodes: ['98020'],
    geo: { lat: 47.8107, lng: -122.3776 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Edmonds?", "answer": "At the property, look up local services, access and any parcel restrictions before relying on the listing."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: true,
    nearbyNeighborhoods: ['everett', 'bothell', 'mill-creek'],
  },

  arlington: {
    name: 'Arlington',
    slug: 'arlington',
    description: "Compare downtown, Stillaguamish River access and your regular drive.",
    paragraphs: ["Compare downtown, Stillaguamish River access and your regular drive.", "I’d visit at the times you’d usually travel and compare the route to the places you go most often.", "At the property, look up local services, access and any parcel restrictions before relying on the listing."],
    image: '/images/neighborhood-03-snohomish-historic.jpg',
    imageAlt: 'Arlington WA with Cascade foothills and Stillaguamish River access',
    zipCodes: ['98223'],
    geo: { lat: 48.1998, lng: -122.1249 },
    priceRange: "Compare recent sales",
    schools: "Verify by street address",
    commute: "Test your actual route",
    faqs: [{"question": "What should I check before touring a home in Arlington?", "answer": "At the property, look up local services, access and any parcel restrictions before relying on the listing."}, {"question": "Where can I confirm school assignment?", "answer": "Use the applicable district’s address lookup and ask the district to confirm current boundaries."}],
    isComingSoon: true,
    nearbyNeighborhoods: ['marysville', 'everett', 'snohomish'],
  },
};

export const neighborhoodSlugs = Object.keys(neighborhoods);
