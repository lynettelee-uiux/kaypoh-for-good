/* =====================================================================
   EVENTS LIST: the only file you need to edit to add, change or remove events.

   How to update the live site:
   1. Edit this file (any text editor works, e.g. TextEdit in plain-text mode).
   2. On GitHub, open site/assets/js/events.js (or assets/js/events.js), click the
      pencil icon, paste the new version in, and click "Commit changes".
      The site updates within a couple of minutes.

   To ADD an event:    copy the template below, paste it between the [ ] brackets,
                       and fill it in. Separate events with a comma.
   To EDIT an event:   change its details and upload the file again.
   To REMOVE an event: delete its whole { ... } block, or set  hidden: true
                       to hide it without deleting.

   Dates are YYYY-MM-DD, times are 24-hour HH:MM, Singapore time.

   Causes (use the id on the left):
     environment, heritage, mental-health, seniors, animals,
     migrant-workers, food-rescue, civic, youth, arts,
     tech, inclusion, education, health, families
   If none fit, use  cause: 'other', causeLabel: 'Road safety'  (any short name).
   MRT lines: EW, NS, CC, DT, NE, TE
   Types: Talk, Walk, Clean-up, Workshop, Volunteering, Dialogue, Circle, Social

   TEMPLATE (copy everything from { to }, then remove the // at the start of each line):

   // {
   //   id: 'beach-cleanup-oct',              // short, unique, no spaces. Used in the event's web link.
   //   title: 'East Coast beach clean-up',
   //   organiser: 'Clear Air Kakis',
   //   organiserType: 'Ground-up',           // Ground-up, Non-profit, Charity or Social enterprise
   //   cause: 'environment',
   //   format: 'Clean-up',
   //   date: '2026-10-18',
   //   start: '08:00',
   //   end: '10:30',
   //   venue: 'East Coast Park, Area D',
   //   address: 'Meet at carpark D2',
   //   mrt: 'Bedok',
   //   lines: ['EW'],
   //   slots: 50,
   //   signupLink: 'https://forms.gle/xxxxxxxx',   // the organiser's sign-up form (Google Forms etc.).
   //                                         // Without it, the event shows "Sign-ups opening soon".
   //   registerBy: '2026-10-16 23:59',      // optional. Defaults to the day before, 11:59pm.
   //   description: 'Two hours on the sand picking up what the tide brings in.',
   //   takeaways: ['See which plastics wash up most', 'Kopi with the crew after'],
   //   goodToKnow: 'Bring a hat and water bottle.',   // optional
   //   photo: 'assets/images/beach.jpg',     // optional. Upload the photo to assets/images first.
   //                                         // Leave it out to use the artwork for the cause.
   //   photoFocus: [50, 50],                 // optional. Which part of the photo to keep in view,
   //                                         // as [left-right %, top-bottom %]. [50, 30] shows more of the top.
   //   registrationOpen: true,               // set to false to close sign-ups early
   //   hidden: false,                        // set to true to hide the event without deleting it
   // },
   ===================================================================== */
window.KFG = window.KFG || {};
window.KFG.EVENTS = [
  {
    "title": "Haze Talks 1: Where It Comes From, and What We Can Actually Do",
    "organiser": "PM.Haze",
    "organiserType": "Charity",
    "cause": "environment",
    "format": "Workshop",
    "date": "2026-10-02",
    "start": "19:00",
    "end": "20:00",
    "venue": "230 Victoria Street, #04-09/10 Bugis Junction Towers",
    "mrt": "Bugis",
    "lines": [
      "EW"
    ],
    "slots": 30,
    "signupLink": "https://docs.google.com/forms/d/e/1FAIpQLSeEdwRURJIpzeVdST4H2aaXKOaAyeEb-Kar_RLeAcyIz6kM6A/viewform",
    "description": "Haze is a transboundary issue that affects us in Singapore - but how much do you really know about it? From palm oil, pulp and paper industries that causes land use change that makes the forests more susceptible to fires, to the stories of farming communities who live near these fires, haze is a story of how we are connected to environmental disaster in other countries.",
    "takeaways": [
      "The causes of the haze",
      "Conversations on the haze and firefighting",
      "SG Climate Rally's sharing on regional impacts",
      "PM.Haze's ongoing projects and steps we can take to prevent haze"
    ],
    "registerBy": "2026-10-01 23:59",
    "id": "haze-talks-1-where-it-comes-from-and-what-we-can-actually-do-2026-10-02",
    "photo": "assets/images/haze-talks-1-where-it-comes-from-and-what-we-can-actually-do-2026-10-02-mumy3ug9.jpg",
    "photoFocus": [
      49,
      44
    ],
    "photoZoom": 1.18
  },
  {
    "title": "Tech World: Conversations",
    "organiser": "Bit by Bit Coding",
    "organiserType": "Ground-up",
    "cause": "tech",
    "format": "Talk",
    "date": "2026-10-10",
    "start": "10:00",
    "end": "12:00",
    "venue": "25 Lorong 33 Geylang, Level 3 Putian Building, Singapore 387985",
    "address": "Ismaili CIVIC Community Space",
    "mrt": "Aljunied",
    "lines": [
      "EW"
    ],
    "slots": 30,
    "signupLink": "https://tally.so/r/81OqGo",
    "description": "Conversations 2026 is Bit by Bit Coding's second fireside chat involving industry-leading experts in various fields of tech, ranging from data science to AI and software engineering. Participants will have the opportunity to ask the experts questions and learn more about day-to-day life in their interested fields of tech. We welcome all passionate and interested youths to attend the session. 💻🚀",
    "registerBy": "2026-10-09 23:59",
    "id": "tech-world-conversations-2026-10-10",
    "photo": "assets/images/tech-world-conversations-2026-10-10-mumy8okm.jpg",
    "photoFocus": [
      50,
      47
    ]
  },
  {
    "title": "Connecting Narratives for Change Festival 2026",
    "organiser": "Common Ground Civic Centre",
    "organiserType": "Non-profit",
    "cause": "other",
    "format": "Workshop",
    "date": "2026-10-25",
    "start": "08:30",
    "end": "18:30",
    "venue": "Common Ground Civic Centre",
    "address": "21 Bedok North Street 1, Singapore 469659",
    "mrt": "Bedok",
    "lines": [
      "EW"
    ],
    "slots": 30,
    "signupLink": "https://ourcommonground.com.sg/cnfc26-festival#programme-overview",
    "description": "Connecting Narratives for Change Festival 2026 is a one-day public event on 17 Oct 2026 at Common Ground Civic Centre, exploring the question: What do we need third spaces for?\n\nConversations, interactive workshops and shared experiences, each led by organisations and practitioners working across different social concerns in Singapore.\n\nCome for a session, or stay for the whole day. Either way, there's something here for you!",
    "registerBy": "2026-10-16 23:59",
    "causeLabel": "Community",
    "id": "connecting-narratives-for-change-festival-2026-2026-10-25",
    "photo": "assets/images/connecting-narratives-for-change-festival-2026-2026-10-25-mv3npysb.jpg",
    "photoFocus": [
      50,
      13
    ]
  },
  {
    "title": "CNFC Circle #3 - Third Spaces Need Hub & Spokes",
    "organiser": "Common Ground",
    "organiserType": "Ground-up",
    "cause": "civic",
    "format": "Talk",
    "date": "2026-11-13",
    "start": "16:00",
    "end": "18:30",
    "venue": "Temasek Shophouse, Living Room",
    "mrt": "Dhoby Ghaut",
    "lines": [
      "NE",
      "CC",
      "NS"
    ],
    "slots": 30,
    "signupLink": "https://ourcommonground.com.sg/cnfc26-circles",
    "description": "TEMASEK SHOPHOUSE, THE FOUNDRY, COMMON GROUND CIVIC CENTRE and NATIONAL YOUTH COUNCIL SINGAPORE are different kinds of impact hubs in Singapore.  All of them bring people together to work on social concerns, whether that’s everyday citizens, impact practitioners or socially-oriented organisations. But the ways each of them started, operate and sustain themselves are fundamentally different.\n\nAnd those differences shape how each one balances two roles: being a hub, and being a spoke. A hub brings people in: it convenes, connects, and shares its space and networks. A spoke reaches out: it draws on partners, funders, communities and other hubs for what it can’t do alone. Every hub needs to be both. Too much hub, and you stop learning from others. Too much spoke, and you lose what others count on you for.\n\nIn this Circle, we hear from Shawn Wong (Deputy Director, Partnership Lab) Marlene Rothschild (Director, The Foundry), Hazel See (Placemaking and Community, Temasek Shophouse), Shiao-yin Kuik (Executive Director, Common Ground) on how the hubs that they lead and manage came about and what it’s taken to sustain them, including finding the balance between being a hub and a spoke.",
    "takeaways": [
      "- Hear how NYC’s Partnership Lab, The Foundry, Temasek Shophouse and Common Ground started, operate and sustain their hubs, as practitioners, with their funders, and with their community.",
      "- Unpack “Hubs and Spokes” as a tension to navigate, not a problem to solve.",
      "- Reflect on how the principles and practices that emerge may apply to our own work.",
      "- Meet and connect with other practitioners through small and large group conversations."
    ],
    "registerBy": "2026-11-11 23:59",
    "id": "cnfc-circle-3-third-spaces-need-hub-spokes-2026-11-13",
    "photo": "assets/images/cnfc-circle-3-third-spaces-need-hub-spokes-2026-11-13-mvwir4iv.jpg",
    "photoFocus": [
      50,
      65
    ]
  },
  {
    "id": "woodlands-christmas-carnival-volunteers-2026-12-05",
    "title": "Woodlands Christmas Carnival: volunteer crew",
    "organiser": "Care Corner Singapore",
    "organiserType": "Non-profit",
    "cause": "families",
    "format": "Volunteering",
    "date": "2026-12-05",
    "start": "15:30",
    "end": "21:00",
    "venue": "Woodlands Sports Pavilion",
    "address": "31 Woodlands Avenue 6, Singapore 738991",
    "mrt": "Woodlands",
    "lines": [
      "NS",
      "TE"
    ],
    "slots": 50,
    "signupLink": "https://www.carecorner.org.sg/volunteer/register/?id=a0GIW000008SDVb2AO",
    "registerBy": "2026-12-01 23:59",
    "description": "Care Corner is throwing a Christmas carnival for families living in rental flats in Woodlands, and needs a crew to run it. Volunteers help with ushering, handing out food, managing the crowd and running the carnival activities.",
    "takeaways": [
      "Help families in rental flats enjoy a festive evening",
      "See how a big community event runs behind the scenes",
      "Meet other volunteers in the north"
    ],
    "goodToKnow": "Ages 15 and up. You must join an online briefing on Wed 2 Dec, 7pm to 8pm. Expect to be on your feet for most of the shift."
  },
  {
    "id": "mangrove-guided-walk-pasir-ris-2026-12-05",
    "title": "Mangrove guided walk at Pasir Ris Park",
    "organiser": "National Parks Board (NParks)",
    "organiserType": "Government agency",
    "cause": "environment",
    "format": "Walk",
    "date": "2026-12-05",
    "start": "09:30",
    "end": "11:00",
    "venue": "Pasir Ris Park, Area 2",
    "address": "Meet near Toilet C1 and Carpark C",
    "mrt": "Pasir Ris",
    "lines": [
      "EW"
    ],
    "signupLink": "https://www.nparks.gov.sg/visit/events/event-detail/PRP_0512/4260_Mangrove-Guided-Walk-Pasir-Ris-Park",
    "description": "A free guided walk along the boardwalk through Pasir Ris Park's mangroves, one of the few mangrove forests left in Singapore. An NParks guide points out the animals that live between land and sea, and explains how the trees survive in salty mud.",
    "takeaways": [
      "Spot mudskippers, crabs and herons up close",
      "Learn how mangrove roots breathe and hold the coast together",
      "An easy morning walk on the boardwalk"
    ],
    "goodToKnow": "Free, but places are limited, so register early. Children can join with an adult."
  },
  {
    "id": "care-corner-45th-anniversary-volunteers-2026-12-12",
    "title": "Care Corner's 45th anniversary: volunteer for the day",
    "organiser": "Care Corner Singapore",
    "organiserType": "Non-profit",
    "cause": "families",
    "format": "Volunteering",
    "date": "2026-12-12",
    "start": "09:00",
    "end": "16:00",
    "venue": "Singapore American School",
    "mrt": "Woodlands",
    "lines": [
      "NS",
      "TE"
    ],
    "slots": 65,
    "signupLink": "https://www.carecorner.org.sg/volunteer/register/?id=a0GIW000009xenS2AQ",
    "registerBy": "2026-12-07 23:59",
    "description": "Care Corner is marking 45 years with a day to thank its volunteers, and needs extra hands to run it. The sign-up button is for event support (registration, ushering, set-up and clean-up). Care Corner is also looking for booth facilitators, photographers and first aiders; pick those roles at carecorner.org.sg/volunteer.",
    "takeaways": [
      "Help celebrate the people who keep a community service going",
      "Choose a role that suits you: hosting, photography or first aid",
      "Lunch and a volunteer T-shirt for booth and event support roles"
    ],
    "goodToKnow": "Ages 18 and up. Every role needs an online onboarding session on 8 or 10 Dec, 7pm to 8pm. Booth and event support volunteers should be comfortable in English and a mother tongue. Photographers bring their own camera; first aiders need valid First Aid and CPR/AED certification."
  },
  {
    "id": "heritage-on-the-hill-fort-canning-2026-12-12",
    "title": "Heritage on the Hill: guided tour of Fort Canning",
    "organiser": "National Parks Board (NParks)",
    "organiserType": "Government agency",
    "cause": "heritage",
    "format": "Walk",
    "date": "2026-12-12",
    "start": "10:00",
    "end": "12:00",
    "venue": "Fort Canning Park",
    "address": "Between Hill Street, Canning Rise, Clemenceau Avenue and River Valley Road",
    "mrt": "Fort Canning",
    "lines": [
      "DT"
    ],
    "signupLink": "https://www.nparks.gov.sg/visit/events/event-detail/FCP_HT16/4172_Heritage-on-the-Hill-Guided-Tour",
    "description": "A free walk up Fort Canning with a volunteer guide, tracing 700 years of the hill's history: from a 14th-century royal settlement, through the colonial years, to the park it is today.",
    "takeaways": [
      "Hear the story of the hill from the 1300s onwards",
      "See where archaeologists found ancient artefacts",
      "Learn how one hill changed use again and again"
    ],
    "goodToKnow": "Children aged 12 and below must come with an adult. The park is wheelchair accessible from the drop-off point at the Cox Terrace roundabout."
  },
  {
    "id": "rifle-range-guided-walk-2026-12-19",
    "title": "Guided walk at Rifle Range Nature Park",
    "organiser": "National Parks Board (NParks)",
    "organiserType": "Government agency",
    "cause": "environment",
    "format": "Walk",
    "date": "2026-12-19",
    "start": "09:30",
    "end": "10:30",
    "venue": "Visitor Pavilion, Rifle Range Nature Park",
    "address": "126 Rifle Range Road",
    "mrt": "Beauty World",
    "lines": [
      "DT"
    ],
    "description": "A free one-hour walk with an NParks guide through one of Singapore's newer nature parks, from the forest edge towards the Quarry Wetland. Registration is required and there are no walk-ins.",
    "takeaways": [
      "Meet the wildlife living in the park's forest and wetland",
      "Learn how an old quarry became a home for nature",
      "A gentle morning walk close to Beauty World"
    ],
    "goodToKnow": "No pets or bicycles in the park. A 700m barrier-free route links the Visitor Pavilion and the Quarry Wetland.",
    "hidden": true
  },
  {
    "id": "invasive-species-removal-dairy-farm-2026-12-19",
    "title": "Forest restoration: remove invasive plants at Dairy Farm",
    "organiser": "Friends of Bukit Timah Forest",
    "organiserType": "Ground-up",
    "cause": "environment",
    "format": "Volunteering",
    "date": "2026-12-19",
    "start": "09:00",
    "venue": "Wallace Education Centre, Dairy Farm Nature Park",
    "address": "50 Dairy Farm Road, Singapore 679059",
    "mrt": "Hillview",
    "lines": [
      "DT"
    ],
    "signupLink": "https://www.eventbrite.sg/e/invasive-species-management-dairy-farm-nature-park-oct-dec-2026-tickets-2002377346546",
    "description": "Join a community group helping the forest recover by pulling out an invasive climbing yam that smothers native trees at Dairy Farm Nature Park. No experience needed; the team shows you what to look for and how to remove it.",
    "takeaways": [
      "Hands-on work that helps native trees grow back",
      "Learn why invasive plants are a threat to our forests",
      "Meet people who look after Bukit Timah’s forests"
    ],
    "goodToKnow": "Each person must register. Covered shoes are a must, and long sleeves and long pants are recommended. Bring at least 1 litre of water, gloves if you have them, and a change of clothes. Children under 12 must come with an adult."
  },
  {
    "id": "urban-biodiversity-walk-2026-12-26",
    "title": "Urban Biodiversity Walk at Gardens by the Bay",
    "organiser": "Gardens by the Bay",
    "organiserType": "Government agency",
    "cause": "environment",
    "format": "Walk",
    "date": "2026-12-26",
    "start": "08:00",
    "end": "09:30",
    "venue": "Sustainability Gallery, Gardens by the Bay",
    "address": "Right outside Gardens by the Bay MRT, Exit 1",
    "mrt": "Gardens by the Bay",
    "lines": [
      "TE"
    ],
    "signupLink": "https://www.eventbrite.sg/e/nature-sustainability-tour-urban-biodiversity-walk-dec26-tickets-2005111462360",
    "description": "A free early-morning walk looking for the wildlife that lives in and around the Gardens. You use binoculars to spot and identify birds and other animals, and your sightings go into the Gardens’ biodiversity records. No experience needed.",
    "takeaways": [
      "Spot and identify local birds and wildlife with a guide",
      "Add your sightings to real biodiversity monitoring",
      "See how a city garden is designed to support nature"
    ],
    "goodToKnow": "Ages 10 and up. No pets except guide dogs. Arrive on time; the walk may be shortened or cancelled in bad weather."
  },
  {
    "id": "invasive-species-removal-rifle-range-2026-12-12",
    "title": "Forest restoration: remove invasive plants at Rifle Range",
    "organiser": "Friends of Bukit Timah Forest",
    "organiserType": "Ground-up",
    "cause": "environment",
    "format": "Volunteering",
    "date": "2026-12-12",
    "start": "09:00",
    "end": "12:00",
    "venue": "Rifle Range Nature Park",
    "address": "Rifle Range Road, Singapore 589322",
    "mrt": "Beauty World",
    "lines": [
      "DT"
    ],
    "signupLink": "https://www.eventbrite.sg/e/invasive-species-management-rifle-range-nature-park-12-december-2026-tickets-2005563030011",
    "description": "A morning with a community group clearing the Zanzibar yam, a fast-growing invasive climber that smothers native trees, from Rifle Range Nature Park. You help remove the bulbils, young plants and the heavy tubers underground. No experience needed.",
    "takeaways": [
      "Hands-on work that gives native saplings room to grow",
      "Learn to spot an invasive plant that threatens our forests",
      "Meet the people who look after Bukit Timah's forests"
    ],
    "goodToKnow": "Each person must register. Covered shoes are a must, and long sleeves and long pants are recommended. Bring at least 1 litre of water, gloves if you have them, and a change of clothes. Children under 12 must come with an adult. Details are emailed 2 days before."
  },
  {
    "id": "rail-corridor-sapling-protection-2026-12-12",
    "title": "Sapling care along the Rail Corridor",
    "organiser": "Rail Corridor Custodians",
    "organiserType": "Ground-up",
    "cause": "environment",
    "format": "Volunteering",
    "date": "2026-12-12",
    "start": "08:00",
    "end": "10:00",
    "venue": "Rail Corridor South",
    "address": "Access near Jelita Mall, Holland Road, Singapore 278628",
    "mrt": "Holland Village",
    "lines": [
      "CC"
    ],
    "signupLink": "https://www.eventbrite.sg/e/sapling-protection-action-with-rail-corridor-custodians-dec26-tickets-2005558237677",
    "description": "Community volunteers help young trees along the Rail Corridor grow into a continuous forest canopy. You clear back competing plants, free up the base of each sapling and top up the mulch around it.",
    "takeaways": [
      "Help grow a green corridor across the island",
      "Simple outdoor work, no experience needed",
      "An early start with other nature lovers"
    ],
    "goodToKnow": "Open to all ages; children must be supervised by an adult. Tools and gloves are provided, but bring your own if you have them. The exact meeting point is sent before the day. Rescheduled if there is lightning, heavy rain or haze."
  },
  {
    "id": "rail-corridor-sapling-protection-2027-01-12",
    "title": "Sapling care along the Rail Corridor",
    "organiser": "Rail Corridor Custodians",
    "organiserType": "Ground-up",
    "cause": "environment",
    "format": "Volunteering",
    "date": "2027-01-12",
    "start": "08:00",
    "end": "10:00",
    "venue": "Rail Corridor South",
    "address": "Access near Jelita Mall, Holland Road, Singapore 278628",
    "mrt": "Holland Village",
    "lines": [
      "CC"
    ],
    "signupLink": "https://www.eventbrite.com/e/sapling-protection-action-with-rail-corridor-custodians-jan26-tickets-2005559202563",
    "description": "Community volunteers help young trees along the Rail Corridor grow into a continuous forest canopy. You clear back competing plants, free up the base of each sapling and top up the mulch around it.",
    "takeaways": [
      "Help grow a green corridor across the island",
      "Simple outdoor work, no experience needed",
      "An early start with other nature lovers"
    ],
    "goodToKnow": "Open to all ages; children must be supervised by an adult. Tools and gloves are provided, but bring your own if you have them. The exact meeting point is sent before the day. Rescheduled if there is lightning, heavy rain or haze."
  },
  {
    "id": "lakeside-garden-south-tour-2026-12-12",
    "title": "Guided tour of Lakeside Garden (South), Jurong Lake Gardens",
    "organiser": "National Parks Board (NParks)",
    "organiserType": "Government agency",
    "cause": "environment",
    "format": "Walk",
    "date": "2026-12-12",
    "start": "17:00",
    "end": "19:00",
    "venue": "ActiveSG Park, South Carpark, Jurong Lake Gardens",
    "address": "Meet next to the table tennis area",
    "mrt": "Lakeside",
    "lines": [
      "EW"
    ],
    "signupLink": "https://www.nparks.gov.sg/visit/events/event-detail/JLG_130/4203_Lakeside-Garden-South-Guided-Tour-Session-2",
    "registerBy": "2026-12-09 23:59",
    "description": "A free evening tour of the southern part of Lakeside Garden, looking at the wildlife that lives there and how the garden was designed to be sustainable and family-friendly.",
    "takeaways": [
      "Discover the biodiversity of Jurong Lake Gardens",
      "See how a park is designed for both people and nature",
      "A relaxed evening walk in the west"
    ],
    "goodToKnow": "Everyone must register. Registration closes 3 days before or when full. Wear walking shoes and bring a hat, water and an umbrella. The tour goes ahead in light rain but not heavy rain."
  },
  {
    "id": "cashin-house-heritage-walk-2026-12-18",
    "title": "Heritage walk at Lim Chu Kang: Cashin House",
    "organiser": "National Parks Board (NParks)",
    "organiserType": "Government agency",
    "cause": "heritage",
    "format": "Walk",
    "date": "2026-12-18",
    "start": "09:30",
    "end": "11:30",
    "venue": "Sungei Buloh Wetland Reserve",
    "address": "Meet at the bus bay drop-off, Visitor Centre Carpark",
    "mrt": "Kranji",
    "lines": [
      "NS"
    ],
    "signupLink": "https://www.nparks.gov.sg/visit/events/event-detail/SBWRHW2/4209_Heritage-Walk-at-Lim-Chu-Kang-Cashin-House",
    "description": "Heritage guide Jerome Lim leads a walk around Cashin House, telling stories of Lim Chu Kang's past and how the landscape here has changed.",
    "takeaways": [
      "Hear the history of Singapore's rural north-west",
      "Visit a heritage house by the sea",
      "Learn from a well-known local heritage storyteller"
    ],
    "goodToKnow": "Registration opens on Fri 11 Dec at 8am, and each person can register up to 6 people. The walk may be cancelled in bad weather. Sungei Buloh is a bus ride from Kranji MRT."
  },
  {
    "id": "stride-with-marcel-cleanup-2026-12-19",
    "title": "Litter-picking walk at Geylang Bahru",
    "organiser": "Stridy",
    "organiserType": "Non-profit",
    "cause": "environment",
    "format": "Clean-up",
    "date": "2026-12-19",
    "start": "09:00",
    "end": "10:30",
    "venue": "Geylang Bahru MRT Station",
    "address": "541 Kallang Bahru, Singapore 339355",
    "mrt": "Geylang Bahru",
    "lines": [
      "DT"
    ],
    "signupLink": "https://www.eventbrite.sg/e/stride-with-marcel-clean-up-tickets-2004642823649",
    "description": "An hour-long neighbourhood walk picking up litter, with chats along the way about how waste is handled in Singapore and around the world. Equipment is provided.",
    "takeaways": [
      "Get some exercise while tidying the neighbourhood",
      "Learn about waste and recycling challenges",
      "Meet friendly people on a Saturday morning"
    ],
    "goodToKnow": "Litter pickers are provided. After signing up, join the WhatsApp group linked at the bottom of the confirmation email; if it rains you are told an hour before. Held on other Saturdays too."
  },
  {
    "id": "iash-open-door-evening-2026-12-16",
    "title": "Open Door Evening: talking circle, crafts and board games",
    "organiser": "IASH.SG",
    "cause": "mental-health",
    "format": "Circle",
    "date": "2026-12-16",
    "start": "19:00",
    "end": "21:00",
    "venue": "IASH Bishan",
    "address": "226 Bishan Street 23, Singapore 570226",
    "mrt": "Bishan",
    "lines": [
      "NS",
      "CC"
    ],
    "signupLink": "https://www.eventbrite.com/e/open-door-evenings-iashsg-every-wednesday-fortnight-tickets-1992534408052",
    "description": "A relaxed drop-in evening for anyone who wants some company. Join a talking circle, sit in the quiet corner with some crochet or journalling, or play board games. Stay for the full two hours or just part of it.",
    "takeaways": [
      "A low-pressure way to meet people and talk",
      "Space to slow down after work",
      "Come alone or bring a kaki"
    ],
    "goodToKnow": "Ages 16 and up. Walk-ins are welcome, but registering helps the hosts plan. Held every other Wednesday."
  },
  {
    "id": "brahm-centre-joy-resilience-workshop-2026-12-17",
    "title": "Cultivating joy, peace and resilience: a mindfulness workshop",
    "organiser": "Brahm Centre",
    "organiserType": "Charity",
    "cause": "mental-health",
    "format": "Workshop",
    "date": "2026-12-17",
    "start": "14:00",
    "end": "15:30",
    "venue": "Brahm Centre @ Labrador",
    "address": "2 Telok Blangah Street 31, #02-00, Singapore 108942",
    "mrt": "Telok Blangah",
    "lines": [
      "CC"
    ],
    "signupLink": "https://www.eventbrite.sg/e/hw-cultivating-joy-peace-and-resilience-workshop-by-aprof-angie-chew-tickets-2003346421074",
    "description": "Adj. A/Prof Angie Chew introduces four mindfulness attitudes: beginner's mind, acceptance, gratitude and kindness. You learn what each means day to day, and how to lean on them when life changes or things don't go your way.",
    "takeaways": [
      "Four simple attitudes for handling setbacks",
      "Practical ways to build them into daily habits",
      "Learn from an experienced mindfulness teacher"
    ],
    "goodToKnow": "The venue is on level 2 with no lift access."
  },
  {
    "id": "twc2-heartbeat-volunteer-briefing-2027-01-12",
    "title": "TWC2 Heartbeat: find out how to volunteer with migrant workers",
    "organiser": "Transient Workers Count Too (TWC2)",
    "organiserType": "Charity",
    "cause": "migrant-workers",
    "format": "Talk",
    "date": "2027-01-12",
    "start": "19:30",
    "end": "21:00",
    "venue": "TWC2 Dayspace",
    "address": "1C Rowell Road, #02-01, Singapore 207958",
    "mrt": "Jalan Besar",
    "lines": [
      "DT"
    ],
    "signupLink": "https://www.eventbrite.sg/e/twc2-heartbeat-tuesday-12-january-2027-tickets-2005852146767",
    "description": "An introductory evening for people thinking about volunteering with TWC2, which supports migrant workers in Singapore. A senior volunteer explains the organisation's work and the volunteer roles on offer, and answers your questions. You can sign up at the end, with no obligation.",
    "takeaways": [
      "Understand the issues migrant workers face here",
      "See which volunteer role could suit you",
      "The first step to volunteering with TWC2"
    ],
    "goodToKnow": "Everyone who wants to volunteer with TWC2 attends a Heartbeat first. The entrance is the stairway beside Banglar Shad Restaurant."
  },
  {
    "id": "temasek-shophouse-heritage-tour-2027-01-30",
    "title": "Guided tour of Temasek Shophouse",
    "organiser": "Temasek Shophouse",
    "cause": "heritage",
    "format": "Walk",
    "date": "2027-01-30",
    "start": "10:30",
    "end": "12:00",
    "venue": "Temasek Shophouse",
    "address": "28 Orchard Road, Singapore 238832",
    "mrt": "Dhoby Ghaut",
    "lines": [
      "NS",
      "NE",
      "CC"
    ],
    "signupLink": "https://www.eventbrite.sg/e/lets-explore-temasek-shophouse-tickets-1997836448598",
    "description": "Volunteer docents lead you through four heritage shophouses on Orchard Road, now a hub for social impact groups. Hear the buildings' past lives, from plantations and early cinema to motorcars, and see how old spaces were restored with sustainability in mind.",
    "takeaways": [
      "Stories of a corner of Orchard Road you walk past every day",
      "Spot hidden architectural details",
      "See a space built for changemakers"
    ],
    "goodToKnow": "About 90 minutes, with some walking and stairs. Also on Wed 13 and Wed 27 Jan at 10:30am; pick your date on the sign-up page."
  }
];
