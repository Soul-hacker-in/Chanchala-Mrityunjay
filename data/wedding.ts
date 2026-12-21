export const wedding = {
  invocation: "|| Shri Ganeshaya Namah ||",
  shlokVishnu: [
    "Mangalam Bhagwan Vishnu, Mangalam Garudadhwajah,",
    "Mangalam Pundarikakshah, Mangalaya Tano Harih.",
  ],
  shlokGanesh: [
    "Vakratunda Mahakaya, Suryakoti Samaprabha,",
    "Nirvighnam Kuru Me Deva, Sarva Karyeshu Sarvada.",
  ],
  greeting: "Dear Family and Friends,",
  blessing:
    "By the boundless grace of the Almighty and the blessings of our ancestors, a moment of joy has arrived in our family.",

  bride: {
    name: "Sou. Chanchala",
    displayName: "Chanchala",
    intro: "Our beloved daughter",
    grandparents:
      "Granddaughter of Late Smt. Girija Devi and Late Shri Kameshwar Kamat",
    parents: "Daughter of Smt. Usha Kamat and Shri Ashok Kamat",
    address: "A. P. Singh University Quarter No. H-29, Rewa (M.P.)",
  },
  groom: {
    name: "Chi. Mrityunjay",
    displayName: "Mrityunjay",
    parents: "Son of Smt. Laxmi Devi and Shri Diwakar Kamti",
    address: "Resident of Faridabad, Haryana",
  },

  message:
    "We request the honour of your presence at their wedding celebrations. Please join us and shower the couple with your love and blessings. Your presence will be our great good fortune. We eagerly look forward to welcoming you.",

  weddingAt: "2027-01-28T18:00:00+05:30",
  weddingDate: {
    day: "28",
    weekday: "Thursday",
    month: "January",
    year: "2027",
    time: "6:00 PM IST",
  },

  events: [
    {
      date: "25 January 2027",
      day: "Monday",
      name: "Matimangar",
      icon: "/art/icons/matimangar.svg",
    },
    {
      date: "26 January 2027",
      day: "Tuesday",
      name: "Haldi",
      icon: "/art/icons/haldi.svg",
    },
    {
      date: "27 January 2027",
      day: "Wednesday",
      name: "Mehndi & Sangeet",
      icon: "/art/icons/mehndi.svg",
    },
    {
      date: "28 January 2027",
      day: "Thursday",
      name: "Wedding Ceremony",
      icon: "/art/icons/wedding.svg",
    },
  ],

  venue: {
    name: "Rewa Riyasat Marriage Garden, Bypass, Rewa (M.P.)",
    time: "6:00 PM onwards",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Rewa Riyasat Marriage Garden, Bypass, Rewa"),
  },

  family: [
    { relation: "Uncle & Aunt", names: "Renu Kamat, Vijay Kamat" },
    { relation: "Sister & Brother-in-law", names: "Payal Kamat, Rajeev Kamat" },
    {
      relation: "Brothers & Sisters",
      names: "Sanjay Kamat, Roshan Kamat, Ajay Kamat, Vagish Kamat",
    },
    { relation: "", names: "Lavika, Rutva, Lakshita" },
  ],

  host: {
    label: "With warm regards",
    name: "Shri Ashok Kamat",
    address: "A. P. Singh University, H-29, Rewa (M.P.)",
  },

  calendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent("Chanchala & Mrityunjay Wedding") +
    "&dates=20270128T123000Z/20270128T173000Z" +
    "&location=" +
    encodeURIComponent("Rewa Riyasat Marriage Garden, Bypass, Rewa (M.P.)") +
    "&details=" +
    encodeURIComponent(
      "Wedding ceremony of Sou. Chanchala & Chi. Mrityunjay. 6:00 PM onwards."
    ),
} as const;
