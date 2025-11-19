const packages = [
  {
    id: "kerala-3",
    title: "Kerala Backwaters - 3 Days",
    subtitle: "Houseboat stay & local experiences",
    price: 12000,
    nights: 2,
    img: "https://www.keralabackwater.com/images/destination/cochin.jpg",
    highlights: ["Houseboat", "Local food", "Village tour"],
    days: [
      { day: 1, text: "Arrive, houseboat check-in & relax" },
      { day: 2, text: "Village walk, spice market visit" },
      { day: 3, text: "Breakfast and checkout" },
    ]
  },
  {
    id: "goa-4",
    title: "Goa Beach Holiday - 4 Days",
    subtitle: "Beach resort + nightlife",
    price: 16000,
    nights: 3,
    img: "https://hldak.mmtcdn.com/prod-s3-hld-hpcmsadmin/holidays/images/cities/1328/Five%20Nights%20Goa%20Getaway-37059.png?downsize=414:200",
    highlights: ["Beach", "Water sports", "Sunset cruise"],
    days: [
      { day: 1, text: "Arrive & beach time" },
      { day: 2, text: "Water sports and local sightseeing" },
      { day: 3, text: "Day trip to Old Goa" },
      { day: 4, text: "Checkout" },
    ]
  },
  {
    id: "golden-5",
    title: "Golden Triangle - 5 Days",
    subtitle: "Delhi • Agra • Jaipur",
    price: 20000,
    nights: 4,
    img: "https://cdn.britannica.com/06/264006-050-CA1E0BA8/Golden-Buddha-Sop-Ruak-Golden-Triangle-Mekong-Ruak-River-Thailand-Laos-Myanmar.jpg?w=300",
    highlights: ["Taj Mahal", "City tours", "Heritage stays"],
    days: [
      { day: 1, text: "Delhi city tour" },
      { day: 2, text: "Travel to Agra & Taj Mahal" },
      { day: 3, text: "Jaipur - palaces & forts" },
      { day: 4, text: "Local markets" },
      { day: 5, text: "Checkout" },
    ]
  },
  {
  id: "goa-4",
  title: "Goa Beach Holiday - 4 Days",
  subtitle: "Beaches, water sports & nightlife",
  price: 16000,
  nights: 3,
  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  highlights: ["Beachfront resort", "Water sports", "Sunset cruise"],
  days: [
    { day: 1, text: "Arrive, check-in & relax on the beach" },
    { day: 2, text: "Water sports + local market visit" },
    { day: 3, text: "Day trip to Old Goa & Basilica" },
    { day: 4, text: "Free morning & checkout" }
  ]
},

{
  id: "golden-5",
  title: "Golden Triangle - 5 Days",
  subtitle: "Delhi • Agra • Jaipur — Culture & heritage",
  price: 20000,
  nights: 4,
  img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb",
  highlights: ["Taj Mahal", "Heritage hotels", "City tours"],
  days: [
    { day: 1, text: "Delhi city tour: monuments & markets" },
    { day: 2, text: "Drive to Agra — Taj Mahal at sunrise" },
    { day: 3, text: "Travel to Jaipur — evening bazaar" },
    { day: 4, text: "Jaipur forts & palaces" },
    { day: 5, text: "Return to Delhi / checkout" }
  ]
},

{
  id: "ladakh-6",
  title: "Ladakh Adventure - 6 Days",
  subtitle: "High-altitude lakes & monasteries",
  price: 32000,
  nights: 5,
  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  highlights: ["Pangong Lake", "Nubra Valley", "Monastery visits"],
  days: [
    { day: 1, text: "Arrive Leh — acclimatize & local walk" },
    { day: 2, text: "Leh city & monasteries" },
    { day: 3, text: "Drive to Nubra Valley via Khardung La" },
    { day: 4, text: "Explore sand dunes & local villages" },
    { day: 5, text: "Drive to Pangong Lake — sunset views" },
    { day: 6, text: "Return to Leh & depart" }
  ]
},

{
  id: "andaman-5",
  title: "Andaman Islands - 5 Days",
  subtitle: "Beaches, snorkeling & Radhanagar",
  price: 27000,
  nights: 4,
  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max",
  highlights: ["Snorkeling", "Radhanagar Beach", "Cellular Jail visit"],
  days: [
    { day: 1, text: "Arrive Port Blair — light city tour" },
    { day: 2, text: "Havelock Island — Radhanagar Beach" },
    { day: 3, text: "Snorkeling / water activities" },
    { day: 4, text: "Return to Port Blair & Cellular Jail" },
    { day: 5, text: "Checkout and depart" }
  ]
},

{
  id: "kerala-5",
  title: "Kerala Extended - 5 Days",
  subtitle: "Backwaters, tea gardens & hill stations",
  price: 18000,
  nights: 4,
  img: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  highlights: ["Houseboat", "Munnar tea gardens", "Spice village tour"],
  days: [
    { day: 1, text: "Cochin arrival & Fort Kochi walk" },
    { day: 2, text: "Drive to Munnar — tea garden visit" },
    { day: 3, text: "Munnar — Eravikulam national park / leisure" },
    { day: 4, text: "Drive to Alleppey — board houseboat" },
    { day: 5, text: "Houseboat checkout & depart" }
  ]
},

{
  id: "himachal-4",
  title: "Himachal Hills - 4 Days",
  subtitle: "Shimla • Kufri — Mountains & walks",
  price: 14000,
  nights: 3,
  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy&cs=tinysrgb&fit=max",
  highlights: ["Hill stations", "Scenic walks", "Local markets"],
  days: [
    { day: 1, text: "Arrive Shimla — Mall road & ridge walk" },
    { day: 2, text: "Excursion to Kufri & nature trails" },
    { day: 3, text: "Shimla heritage tour" },
    { day: 4, text: "Checkout" }
  ]
},

{
  id: "goa-budget-3",
  title: "Goa Budget Escape - 3 Days",
  subtitle: "Short beach break (budget friendly)",
  price: 8000,
  nights: 2,
  img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  highlights: ["Beach time", "Budget resort", "Local food tasting"],
  days: [
    { day: 1, text: "Arrive & evening at the beach" },
    { day: 2, text: "Leisure day / optional water sport (extra)" },
    { day: 3, text: "Checkout and depart" }
  ]
},

{
  id: "wildlife-4",
  title: "Wildlife Safari - 4 Days",
  subtitle: "Tiger reserve & jungle stay",
  price: 15000,
  nights: 3,
  img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?crop=entropy&cs=tinysrgb&fit=max",
  highlights: ["Safari drives", "Nature walks", "Forest lodge stay"],
  days: [
    { day: 1, text: "Arrive near reserve & evening nature walk" },
    { day: 2, text: "Morning & evening safari" },
    { day: 3, text: "Village visit & local experiences" },
    { day: 4, text: "Checkout & depart" }
  ]
}

];

export default packages;
