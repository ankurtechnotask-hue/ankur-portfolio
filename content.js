/* ALL THE TEXT ON THE SITE LIVES HERE.
   Change the words between the quote marks, save, and refresh the page.
   - The order of "projects" is the order on the site. The ones with featured: true are shown large.
   - focus: which part of the first image shows on the home page when it is cropped.
   - year, result and link can be left empty (""): the site hides them until you add something.
   - Images are in the images folder. Each one has a full version (01.jpg) and a 900px version (01-small.jpg).
     w and h are the size of the full version in pixels.
   - resume: put a file name here, for example "resume.pdf", and a Resume link appears in the menu. */

window.SITE = {
  name: "Ankur Deshmukh",
  role: "Lead graphic designer",
  place: "Bhopal, India",
  email: "ankurdeshmukh62@gmail.com",
  phone: "+91 88392 74017",
  resume: "",
  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ankur-deshmukh-b2b845215"
    },
    {
      label: "Behance",
      url: "https://www.behance.net/ankurdeshmukh2"
    }
  ],
  home: {
    statement: "I lead design from the phone screen to the office wall",
    intro: "Lead graphic designer in Bhopal, India. I work on brands, social media, print, packaging, events and office spaces.",
    hint: "Move over my photo",
    scaleTitle: "From 1080 pixels to 22 feet",
    scaleText: "A post has to work in a hand. A wall has to work from across the room. Keep scrolling to see four real designs side by side, in true proportion.",
    scale: [
      {
        file: "scale/01.jpg",
        label: "Social media post",
        size: "1080 pixels wide",
        inches: [2.7, 2.7],
        phone: true
      },
      {
        file: "scale/02.jpg",
        label: "A1 poster",
        size: "59 centimetres wide",
        inches: [23.4, 33.1]
      },
      {
        file: "scale/03.jpg",
        label: "Office wall",
        size: "12 feet wide",
        inches: [144, 48]
      },
      {
        file: "scale/04.jpg",
        label: "Office wall",
        size: "22 feet wide",
        inches: [264, 48]
      }
    ],
    workTitle: "Selected work",
    uiTitle: "UI and UX design",
    uiText: "App and web screens, designed in Figma. More case studies are coming soon.",
    uiWork: [
      // alt: what the mockup shows. view: the screens shown when someone presses the button.
      { file: "ui/01.jpg", w: 2400, h: 1500, title: "JustTawk UAE website", text: "The home page for JustTawk's launch in the UAE, designed in Figma for laptop, tablet and phone.",
        alt: "JustTawk UAE website on a laptop, a tablet and a phone",
        view: { label: "See the screens", images: [
          { file: "ui/justtawk-desktop.jpg", w: 1440, h: 810, alt: "JustTawk UAE home page, desktop" },
          { file: "ui/justtawk-tablet.jpg", w: 1440, h: 900, alt: "JustTawk UAE home page, tablet" },
          { file: "ui/justtawk-mobile.jpg", w: 700, h: 1558, alt: "JustTawk UAE home page, phone" }
        ] } },
      { file: "ui/02.jpg", w: 2400, h: 1500, title: "Technotask logistics page", text: "An industry page for Technotask's logistics services, from the first screen to the FAQ, designed in Figma.",
        alt: "Technotask logistics page on a laptop, with the full page beside it",
        view: { label: "See the full page", images: [
          { file: "ui/technotask-page.jpg", w: 1440, h: 7696, alt: "The full Technotask logistics page" }
        ] } },
      // hover: a second state of the same screen, as in the Figma prototype. note: a line under the screen.
      { file: "ui/03.jpg", w: 2400, h: 1500, title: "Technotask home page", text: "The home page for Technotask's AI and human customer experience services, designed in Figma with a working prototype.",
        alt: "Technotask home page on a desktop monitor, a laptop and a tablet",
        view: { label: "See the prototype and full page", images: [
          { file: "ui/technotask-hero.jpg", hover: "ui/technotask-hero-hover.jpg", w: 1440, h: 810, alt: "Technotask home page, first screen",
            note: "Prototype: hover over the first screen, or tap it, to see the cards open up." },
          { file: "ui/technotask-home.jpg", w: 1440, h: 5123, alt: "The full Technotask home page" }
        ] } }
    ],
    ui: [
      "Mobile app",
      "Dashboard"
    ],
    videoTitle: "Video and motion",
    videoText: "Ads, product films and reels for social media, with motion graphics, moving type and AI-assisted footage. Made in Premiere Pro and After Effects.",
    // name: the files in the videos folder (name.mp4 and the still name.jpg). wide: true for 16:9 films.
    films: [
      { name: "convoze-film", w: 1280, h: 720, title: "Convoze product film", text: "The launch film for speech analytics software, built from screens of the product and moving type." },
      { name: "justtawk-explainer", w: 1280, h: 720, title: "JustTawk explainer", text: "How a cloud call centre works, told in under two minutes with subtitles." },
      { name: "xeny-gitex", w: 1280, h: 720, title: "XENY at GITEX Dubai", text: "A booth film for an AI voice agent that talks to visitors in English and Arabic." }
    ],
    // Rows of vertical videos, each scrolls sideways.
    rows: [
      { title: "Ads", items: [
        { name: "justtawk-ac", w: 720, h: 1280, title: "The AC breaks down", text: "JustTawk ad: real agents answer after hours" },
        { name: "justtawk-pipe", w: 720, h: 1280, title: "2:47 AM", text: "JustTawk ad: a missed call is a missed job" },
        { name: "justtawk-snow", w: 720, h: 1280, title: "A 5°F night", text: "JustTawk ad: the heater breaks in the snow" },
        { name: "justtawk-friday", w: 720, h: 1280, title: "Friday, 7:30 PM", text: "JustTawk ad: the phone is still ringing" },
        { name: "justtawk-247", w: 720, h: 1280, title: "Never miss a call", text: "JustTawk ad: 24/7 call answering" },
        { name: "justtawk-uae", w: 720, h: 1280, title: "AED 7,000 or AED 1,499", text: "JustTawk ad for the UAE" },
        { name: "justtawk-myth", w: 720, h: 1280, title: "The myth", text: "JustTawk ad for GITEX Dubai" },
        { name: "justtawk-eid", w: 720, h: 1280, title: "Eid Al Etihad", text: "JustTawk film for UAE National Day" },
        { name: "technotask-handover", w: 720, h: 1280, title: "Human + AI", text: "Technotask: AI passes the call to a person" },
        { name: "technotask-agents", w: 720, h: 1280, title: "12 agents, half their day", text: "Technotask: AI takes the repeat calls" }
      ] },
      { title: "Reels", items: [
      { name: "convoze-reel", w: 720, h: 1280, title: "Convoze launch reel", text: "Presenting Convoze" },
      { name: "justtawk-1499", w: 720, h: 1280, title: "JustTawk, 1499 a month", text: "Price and features in 30 seconds" },
      { name: "jashn-invite", w: 720, h: 1280, title: "Jashn invitation", text: "Animated invite for the company celebration" },
      { name: "christmas", w: 720, h: 1302, title: "Christmas reel", text: "Technotask's Christmas story" },
      { name: "customer-story", w: 720, h: 1200, title: "A customer's story", text: "Customer service, told by a customer" },
      { name: "justtawk-web", w: 720, h: 1280, title: "JustTawk web promo", text: "The website in motion" },
      { name: "justtawk-demo", w: 720, h: 1280, title: "JustTawk free demo", text: "Kinetic type for a demo offer" }
      ] }
    ],
    moreTitle: "More projects",
    singlesTitle: "Single pieces",
    singles: [
      { file: "singles/01.jpg", w: 2000, h: 2000, text: "Company meet in Goa" },
      { file: "singles/02.jpg", w: 2000, h: 2000, text: "Podcast launch" },
      { file: "singles/03.jpg", w: 1080, h: 1350, text: "Saira, New Year greeting" },
      { file: "singles/04.jpg", w: 1200, h: 2000, text: "The Spark poster" },
      { file: "singles/05.jpg", w: 600, h: 300, text: "Email header" },
      { file: "singles/06.jpg", w: 1414, h: 2000, text: "QR code poster" }
    ],
    leadTitle: "How I lead",
    lead: [
      {
        title: "I set the brand rules",
        text: "At Technotask I directed the brand refresh and redesigned the brand guides, pitch decks, social media vision boards and office branding."
      },
      {
        title: "I make the team faster",
        text: "I simplified how the design team works, which improved turnaround and productivity by 30%."
      },
      {
        title: "I mentor junior designers",
        text: "I want the team to share ideas early and help each other, so I make time for both."
      },
      {
        title: "I work directly with founders",
        text: "I design with founders and teams across the company, so the work fits what the business is trying to do."
      }
    ],
    servicesTitle: "What I take on",
    services: [
      "Social media and ad design",
      "Logos and brand identity",
      "Packaging",
      "Print and newsletters",
      "Event and office graphics",
      "Video editing and motion",
      "UI and UX design"
    ]
  },
  about: {
    title: "I design for screens, shelves, stages and walls",
    bio: [
      "I'm Ankur Deshmukh, a lead graphic designer based in Bhopal, India, with more than five years of experience.",
      "I started out freelancing in 2020 and learned the craft alongside senior designers at Awesomus Creations. Today I lead design work at Technotask Business Solutions, across social media, print, internal communications, newsletters, UI/UX and international marketing campaigns.",
      "I also use generative AI to make images and video, then combine them with my own image manipulation until they belong in the design."
    ],
    experienceTitle: "Experience",
    experience: [
      {
        role: "Graphic Designer",
        place: "Technotask Business Solutions",
        years: "May 2023 to now",
        text: "Leading design for social media, print, internal communications and campaigns. I directed the brand refresh, mentor junior designers and raised audience engagement by 20%."
      },
      {
        role: "Graphic Designer",
        place: "TheKabadiwala",
        years: "2023",
        text: "Logos, digital ads, videos, GIFs and print for a brand built on sustainability. I also worked with stakeholders on its rebrand."
      },
      {
        role: "Graphic Designer",
        place: "APT",
        years: "October 2022 to January 2023",
        text: "Social media graphics, internal posters, and presentations that explained complex educational content."
      },
      {
        role: "Graphic Designer",
        place: "Awesomus Creations",
        years: "2021 to 2022",
        text: "Social media, print and merchandise for clients in several industries."
      },
      {
        role: "Freelance designer",
        place: "Bhopal",
        years: "2020 to now",
        text: "Design work for independent clients."
      }
    ],
    educationTitle: "Education",
    education: [
      "Master of Computer Applications, Amity University (in progress)",
      "Bachelor of Computer Applications, Barkatullah University"
    ],
    toolsTitle: "Tools and languages",
    tools: [
      "Photoshop, Illustrator, Premiere Pro, After Effects, Figma, CorelDRAW, Canva, Filmora and WordPress",
      "English and Hindi"
    ]
  },
  contact: {
    title: "Tell me what you're working on",
    text: "Send a few lines about the project, the deadline and who it's for. A rough idea is enough to start."
  },
  projects: [
    {
      slug: "convoze",
      featured: true,
      title: "Convoze",
      summary: "A visual identity for speech analytics software, written down so every team can use it.",
      role: "Brand identity guidelines",
      client: "Convoze, a Technotask product",
      year: "2025",
      brief: "Convoze listens to customer calls and shows companies what is happening in them. It needed one look that would hold together across its product, pitch decks, signs and social posts.",
      did: "I designed the identity guidelines: 35 pages on the logo, colour, type, photography, icons and pattern, with examples of each in use. I also designed the launch posts.",
      design: "The idea comes from sound. A wave runs through the logo, then grows into the ribbed purple shape that fills the covers, posters and signs. People wear reflective jackets and clear visors, which makes the photos recognisable before you read the name.",
      result: "",
      link: "",
      colors: {
        bg: "#2a1160",
        ink: "#f1eaff"
      },
      images: [
        { file: "convoze/01.jpg", w: 2000, h: 1125, text: "Billboard" },
        { file: "convoze/02.jpg", w: 2000, h: 1125, text: "Building sign" },
        { file: "convoze/03.jpg", w: 2000, h: 1125, text: "Brochure covers" },
        { file: "convoze/04.jpg", w: 2000, h: 1125, text: "Posters" },
        { file: "convoze/05.jpg", w: 2000, h: 1125, text: "Logo versions" },
        { file: "convoze/06.jpg", w: 2000, h: 1125, text: "Symbol and pattern" },
        { file: "convoze/07.jpg", w: 2000, h: 1125, text: "Clothing and packaging" },
        { file: "convoze/08.jpg", w: 2000, h: 1125, text: "Website on phone and laptop" },
        { file: "convoze/09.jpg", w: 1080, h: 1350, text: "Launch poster" },
        { file: "convoze/10.jpg", w: 1584, h: 396, text: "LinkedIn header" }
      ]
    },
    {
      slug: "walls",
      featured: true,
      title: "Office walls",
      summary: "Wall graphics and posters that give each room of a busy contact centre its own character.",
      role: "Design lead",
      client: "Technotask",
      year: "",
      brief: "Technotask wanted offices with more energy than plain white walls, and graphics that suited each room, from the entrance to the work floor.",
      did: "I designed the artwork for each space and set it up for large-format printing, from framed A1 posters to walls more than 25 feet wide.",
      design: "Every wall has one line and one picture. At the entrance, a man in blue stands out from a grey crowd. On the work floor, a glowing loop spells out how a call is handled. The framed posters share dark backgrounds and italic type, so they read as a set.",
      result: "",
      link: "https://www.behance.net/gallery/221446227/Custom-Wall-DesignsWall-Papers-for-Vibrant-Offices",
      colors: {
        bg: "#c9b8f3",
        ink: "#2b1450"
      },
      images: [
        { file: "walls/01.jpg", w: 1920, h: 1080, text: "Green wall, installed" },
        { file: "walls/02.jpg", w: 1920, h: 1080, text: "Illustrated panels on the work floor" },
        { file: "walls/03.jpg", w: 1920, h: 1080, text: "Corridor wall" },
        { file: "walls/04.jpg", w: 2000, h: 1778, text: "Entrance" },
        { file: "walls/05.jpg", w: 2000, h: 472, text: "Operations floor" },
        { file: "walls/06.jpg", w: 1468, h: 2000, text: "HR cabin" },
        { file: "walls/07.jpg", w: 2000, h: 562, text: "Operations floor, front wall" },
        { file: "walls/08.jpg", w: 1920, h: 1080, text: "Work floor, installed" },
        { file: "walls/09.jpg", w: 1920, h: 1080, text: "Work floor, installed" },
        { file: "walls/10.jpg", w: 2000, h: 895, text: "Operations floor" },
        { file: "walls/11.jpg", w: 2000, h: 1210, text: "Conference room glass" },
        { file: "walls/12.jpg", w: 2000, h: 785, text: "Inside the conference room" },
        { file: "walls/13.jpg", w: 2000, h: 1756, text: "Typographic wall" },
        { file: "walls/14.jpg", w: 2000, h: 610, text: "Long wall" },
        { file: "walls/15.jpg", w: 1414, h: 2000, text: "A1 poster" },
        { file: "walls/16.jpg", w: 1414, h: 2000, text: "A1 poster" },
        { file: "walls/17.jpg", w: 1412, h: 2000, text: "A1 poster" },
        { file: "walls/18.jpg", w: 1200, h: 1801, text: "Framed poster" },
        { file: "walls/19.jpg", w: 1415, h: 2000, text: "Poster" }
      ]
    },
    {
      slug: "triotech",
      featured: true,
      title: "Triotech",
      summary: "A logo and brand guidelines for a technology company, built around one folded ribbon.",
      role: "Logo and brand guidelines",
      client: "Triotech",
      year: "2026",
      brief: "Triotech wanted people to recognise it at once, whether they were looking at an ID card, a slide, a website or a printed page. Its teams needed one set of rules they could follow without asking.",
      did: "I designed the logo, from the first pencil sketches to the final ribbon. Then I set out the rules for the logo, colour, type, photography and icons in 26 pages of guidelines. They also show the brand in use on ID cards, lanyards, stationery, slides, a website and social posts.",
      design: "The symbol starts with the letter T. Three of them turn around one centre and close into a triangle, then become a ribbon with no beginning and no end. Its colour runs from cyan to pink. Enlarged until it leaves the page, the same ribbon becomes the background for cards, slides and screens.",
      result: "",
      link: "",
      colors: {
        bg: "#560ff3",
        ink: "#ffffff"
      },
      images: [
        { file: "triotech/01.jpg", w: 2000, h: 1414, text: "Guidelines cover" },
        { file: "triotech/02.jpg", w: 1500, h: 1468, text: "Drawing the symbol" },
        { file: "triotech/03.jpg", w: 1100, h: 1407, text: "From T to triangle" },
        { file: "triotech/04.jpg", w: 2000, h: 1414, text: "First sketches" },
        { file: "triotech/05.jpg", w: 2000, h: 1414, text: "The idea behind the logo" },
        { file: "triotech/06.jpg", w: 2000, h: 1414, text: "Primary and stacked logo" },
        { file: "triotech/07.jpg", w: 2000, h: 1414, text: "Symbol and app icon" },
        { file: "triotech/08.jpg", w: 2000, h: 1414, text: "Colour versions" },
        { file: "triotech/09.jpg", w: 2000, h: 1414, text: "Colour palette" },
        { file: "triotech/10.jpg", w: 2000, h: 1414, text: "Gradient" },
        { file: "triotech/11.jpg", w: 2000, h: 1414, text: "Typeface" },
        { file: "triotech/12.jpg", w: 2000, h: 1414, text: "Ribbon and glow" },
        { file: "triotech/13.jpg", w: 2000, h: 1414, text: "ID card" },
        { file: "triotech/14.jpg", w: 2000, h: 424, text: "Lanyard" },
        { file: "triotech/15.jpg", w: 2000, h: 1414, text: "Letterhead, business card and email signature" },
        { file: "triotech/16.jpg", w: 2000, h: 1414, text: "Presentation slides" },
        { file: "triotech/17.jpg", w: 2000, h: 1414, text: "Website, app icon and social post" }
      ]
    },
    {
      slug: "jashn",
      featured: true,
      title: "Jashn",
      summary: "A company celebration turned into a carnival, from the entrance arch to the popcorn stall.",
      role: "Event design",
      client: "Technotask",
      year: "2025",
      brief: "Technotask was holding Jashn, its company celebration, with the theme “A carnival of celebration”. The venue had to feel like a carnival from the moment people arrived.",
      did: "I designed the graphics for the whole venue: the entrance, banners, food stalls, activity stations and a long wall telling the story of the company.",
      design: "A striped big-top arch frames the door, and the same purple and gold return on the ticket booth and stalls. Gold lettering ties the activity stations to the main banners, so every corner belongs to one event.",
      result: "",
      link: "https://www.behance.net/gallery/221434299/Jashn-2025-(Carnival-themed-celebration)",
      colors: {
        bg: "#5a2a9b",
        ink: "#fff0d6"
      },
      images: [
        { file: "jashn/01.jpg", w: 2000, h: 1333, text: "Entrance arch and banners" },
        { file: "jashn/02.jpg", w: 2000, h: 1125, text: "Ticket booth and activity stations" },
        { file: "jashn/03.jpg", w: 2000, h: 1085, text: "Food stall and state map cut-outs" },
        { file: "jashn/04.jpg", w: 2000, h: 1125, text: "Company timeline wall" },
        { file: "jashn/05.jpg", w: 2000, h: 1500, text: "Face painting and tattoo station" },
        { file: "jashn/06.jpg", w: 1483, h: 2000, text: "Popcorn stall artwork" }
      ]
    },
    {
      slug: "gitex",
      featured: true,
      title: "GITEX 2026",
      summary: "A booth banner and three brochures for a technology show in Dubai.",
      role: "Exhibition and print design",
      client: "Technotask, Ringingo and Xeny",
      year: "2026",
      brief: "Technotask was taking three brands to GITEX: the company itself, its Ringingo dialer and its Xeny voice agent. Visitors had to tell them apart, and still see that one company stood behind them.",
      did: "I designed the booth banner, a brochure for Technotask, and trifolds for Ringingo and Xeny with Arabic alongside English.",
      design: "Each brand keeps its own colour: green for Technotask, bright blocks for Ringingo, black and violet for Xeny. The brochures follow the same order, with the promise on the front and the proof inside.",
      result: "",
      link: "",
      colors: {
        bg: "#0f3b3a",
        ink: "#d9ffe9"
      },
      images: [
        { file: "gitex/01.jpg", w: 2000, h: 1125, text: "Three front covers" },
        { file: "gitex/02.jpg", w: 1400, h: 2000, text: "Booth banner" },
        { file: "gitex/03.jpg", w: 2000, h: 1414, text: "Ringingo trifold, inside" },
        { file: "gitex/04.jpg", w: 2000, h: 1415, text: "Xeny trifold, inside" },
        { file: "gitex/05.jpg", w: 2000, h: 1414, text: "Technotask brochure, inside" }
      ]
    },
    {
      slug: "hiring",
      featured: true,
      title: "Hiring campaign",
      summary: "Recruitment design that runs from a phone screen to a banner several floors high.",
      role: "Design lead",
      client: "Technotask",
      year: "",
      brief: "Technotask hires for many roles in several cities. Each advert had to make the jobs, the location and the next step clear, both online and on the street.",
      did: "I designed the social posts and outdoor banners, including a job fair banner hung down the front of a building in Raipur and the set for the Mega Job Fair 2025.",
      design: "The headline always comes first and the open roles sit in one clear panel, so people can check quickly whether there is a job for them. The layout changes from post to post, but the logo and the order of information stay put.",
      result: "",
      link: "https://www.behance.net/gallery/221458837/Hiring-Campaign-Designs-for-Social-Media-Print-Media",
      colors: {
        bg: "#f7bd3f",
        ink: "#3a1230"
      },
      images: [
        { file: "hiring/01.jpg", w: 1280, h: 710, text: "Job fair banner in Raipur" },
        { file: "hiring/02.jpg", w: 2000, h: 312, text: "Mega Job Fair 2025, top banner" },
        { file: "hiring/03.jpg", w: 555, h: 2000, text: "Left banner" },
        { file: "hiring/04.jpg", w: 555, h: 2000, text: "Right banner" },
        { file: "hiring/05.jpg", w: 1080, h: 1080, text: "Social post" },
        { file: "hiring/06.jpg", w: 1080, h: 1080, text: "Social post" },
        { file: "hiring/07.jpg", w: 1080, h: 1080, text: "Social post" },
        { file: "hiring/08.jpg", w: 1080, h: 1080, text: "Social post" }
      ]
    },
    {
      slug: "terrabloom",
      featured: true,
      title: "Terra Bloom",
      summary: "A logo, packaging and uniforms for a fruit and vegetable trader in Dubai.",
      role: "Logo and packaging design",
      client: "Terra Bloom, Dubai",
      year: "2025",
      brief: "Terra Bloom, a new fruit and vegetable trading company, needed a logo and packaging that would look fresh on a small punnet and on a stack of delivery boxes.",
      did: "I designed the logo, a produce pattern, the packaging and the T-shirts, then built mockups to show how each piece would look in use.",
      design: "The round badge holds fruit and leaves, with a ribbon for the founding year. A hand-drawn pattern of fruit and vegetables covers the boxes and leaves the badge clear. It works on plain cardboard and on black.",
      result: "",
      link: "https://www.behance.net/gallery/221492749/Logo-Product-Packaging-Mockups-TERRA-BLOOM-(Dubai)",
      colors: {
        bg: "#56642a",
        ink: "#fff6e0"
      },
      images: [
        { file: "terrabloom/01.jpg", w: 2000, h: 1333, text: "Delivery box" },
        { file: "terrabloom/02.jpg", w: 737, h: 588, text: "Logo" },
        { file: "terrabloom/03.jpg", w: 2000, h: 2000, text: "Punnet label" },
        { file: "terrabloom/04.jpg", w: 1333, h: 2000, text: "Stacked boxes in black" },
        { file: "terrabloom/05.jpg", w: 2000, h: 1334, text: "Fruit salad sleeve" },
        { file: "terrabloom/06.jpg", w: 2000, h: 1600, text: "T-shirt" },
        { file: "terrabloom/07.jpg", w: 2000, h: 2000, text: "Punnet sleeve" }
      ]
    },
    {
      slug: "ringingo",
      featured: false,
      title: "Ringingo",
      summary: "A friendly face for call centre software.",
      role: "Brand sheet and pitch deck",
      client: "Ringingo, a Technotask product",
      year: "",
      brief: "Ringingo is a dialer for call centres, a product most people never see. It needed to look warm and be easy to remember.",
      did: "I designed the brand sheet, covering the logo, colour and type, and the pitch deck that presents the product.",
      design: "The name becomes a face: two round eyes looking up, with a smile underneath. Warm yellow, orange, red and pink lead, and cool blues are kept for charts and details. Rounded blocks of colour carry through the deck.",
      result: "",
      link: "",
      colors: {
        bg: "#b81f52",
        ink: "#ffffff"
      },
      images: [
        { file: "ringingo/01.jpg", w: 2000, h: 1125, text: "Pitch deck cover" },
        { file: "ringingo/02.jpg", w: 2000, h: 1125, text: "Logo" },
        { file: "ringingo/03.jpg", w: 2000, h: 1125, text: "Colour palette" },
        { file: "ringingo/04.jpg", w: 2000, h: 1125, text: "Deck: wow factor" },
        { file: "ringingo/05.jpg", w: 2000, h: 1125, text: "Deck: key features" },
        { file: "ringingo/06.jpg", w: 2000, h: 1125, text: "Deck: why Ringingo" },
        { file: "ringingo/07.jpg", w: 2000, h: 1125, text: "Deck: results" }
      ]
    },
    {
      slug: "iplan",
      featured: false,
      title: "IPLAN Wealth",
      summary: "Black and gold design for a wealth management firm.",
      focus: "50% 100%",
      role: "Print and social design",
      client: "IPLAN Wealth Management",
      year: "",
      brief: "IPLAN looks after people's investments. Its posters and posts had to feel established and calm.",
      did: "I designed A3 posters, a desk calendar, a New Year greeting and the announcement for its iPhone app.",
      design: "Gold is the one constant, usually on black, with one strong picture each time: an eagle, a ring of light, a clock hand passing into 2026.",
      result: "",
      link: "",
      colors: {
        bg: "#14110c",
        ink: "#f0cf86"
      },
      images: [
        { file: "iplan/01.jpg", w: 1415, h: 2000, text: "A3 poster" },
        { file: "iplan/02.jpg", w: 1415, h: 2000, text: "A3 poster" },
        { file: "iplan/03.jpg", w: 1080, h: 1350, text: "App launch post" },
        { file: "iplan/04.jpg", w: 1080, h: 1350, text: "New Year greeting" },
        { file: "iplan/05.jpg", w: 1241, h: 828, text: "Desk calendar" },
        { file: "iplan/06.jpg", w: 1241, h: 828, text: "Desk calendar cover" }
      ]
    },
    {
      slug: "justtawk",
      featured: false,
      title: "JustTawk",
      summary: "Adverts that make call centre software easy to understand, in India and the UAE.",
      focus: "50% 0%",
      role: "Ad design",
      client: "JustTawk",
      year: "",
      brief: "JustTawk sells a contact centre as a subscription. Its adverts had to explain an unfamiliar product to business owners in a few words.",
      did: "I designed social adverts, an Eid greeting, a Facebook cover and a price sheet for two markets.",
      design: "The adverts make one promise and show it with one object. An hourglass stands for going live in five minutes. A phone full of missed calls stands for lost sales. Blue and orange from the logo run through the series.",
      result: "",
      link: "https://www.behance.net/gallery/221440391/Ad-Creatives-for-a-SaaS-company",
      colors: {
        bg: "#22409a",
        ink: "#ffffff"
      },
      images: [
        { file: "justtawk/01.jpg", w: 1080, h: 1350, text: "Eid greeting, UAE" },
        { file: "justtawk/02.jpg", w: 2000, h: 2000, text: "Every missed call" },
        { file: "justtawk/03.jpg", w: 2000, h: 2000, text: "Live in five minutes" },
        { file: "justtawk/04.jpg", w: 1080, h: 1080, text: "Any language" },
        { file: "justtawk/05.jpg", w: 1080, h: 1080, text: "Not a techie?" },
        { file: "justtawk/06.jpg", w: 851, h: 315, text: "Facebook cover" },
        { file: "justtawk/07.jpg", w: 2000, h: 1414, text: "Price sheet" },
        { file: "justtawk/08.jpg", w: 1414, h: 2000, text: "Industries poster" }
      ]
    },
    {
      slug: "clarityglow",
      featured: false,
      title: "Clarity Glow",
      summary: "Posts for a beauty salon that comes to your home.",
      role: "Social media design",
      client: "Clarity Glow, Dubai",
      year: "",
      brief: "Clarity Glow offers massage, manicure and pedicure at home for women in Dubai, Sharjah and Ajman. The posts had to feel like a spa and still make booking simple.",
      did: "I designed single posts and a four-part series for its Eid offer.",
      design: "Warm browns and soft light set the mood. Thin lettering sits beside heavy type, so the offer is easy to find. The series asks a question first, then shows the service, then gives the price.",
      result: "",
      link: "",
      colors: {
        bg: "#6b2f1c",
        ink: "#ffeade"
      },
      images: [
        { file: "clarityglow/01.jpg", w: 2000, h: 2000, text: "Spa day post" },
        { file: "clarityglow/02.jpg", w: 1200, h: 1200, text: "Massage at home" },
        { file: "clarityglow/03.jpg", w: 2000, h: 2000, text: "Massage offer" },
        { file: "clarityglow/04.jpg", w: 1080, h: 1080, text: "Manicure and pedicure" },
        { file: "clarityglow/05.jpg", w: 1080, h: 1080, text: "Eid series 1" },
        { file: "clarityglow/06.jpg", w: 1080, h: 1080, text: "Eid series 2" },
        { file: "clarityglow/07.jpg", w: 1080, h: 1080, text: "Eid series 3" },
        { file: "clarityglow/08.jpg", w: 1080, h: 1080, text: "Eid series 4" }
      ]
    },
    {
      slug: "happyfruits",
      featured: false,
      title: "Happy Fruits",
      summary: "An apple that turns out to be a person, arms up.",
      role: "Logo and brand guide",
      client: "Happy Fruits Foodstuff Trading",
      year: "",
      brief: "Happy Fruits trades in food. It needed a logo that said both words in its name and still worked as a small sticker.",
      did: "I designed the logo, its versions, the colour palettes and a set of posters, and put them in a short brand guide.",
      design: "The white space inside the apple forms a figure with raised arms. Greens carry the freshness and orange adds energy. The posters use short, cheerful lines and almost nothing else.",
      result: "",
      link: "",
      colors: {
        bg: "#175c12",
        ink: "#f3ffdc"
      },
      images: [
        { file: "happyfruits/01.jpg", w: 1010, h: 1125, text: "Poster set" },
        { file: "happyfruits/02.jpg", w: 2000, h: 1125, text: "Brand guide cover" },
        { file: "happyfruits/03.jpg", w: 2000, h: 1125, text: "Logo versions" },
        { file: "happyfruits/04.jpg", w: 2000, h: 1125, text: "Colour palettes" },
        { file: "happyfruits/05.jpg", w: 2000, h: 1125, text: "Why the logo works" }
      ]
    },
    {
      slug: "social",
      featured: false,
      title: "Social media posts",
      summary: "Posts that explain customer service with collage, characters and a bit of humour.",
      role: "Design lead",
      client: "Technotask and others",
      year: "",
      brief: "Technotask writes about customer experience and outsourcing. These are dry subjects for a social feed, so the posts needed an image that makes people stop and read.",
      did: "I designed the posts, choosing the type, colour and images for each one within the brand's style.",
      design: "Each post starts with one odd picture: a man with a brain for a head, or a giant megaphone. Cut-out photos, paper textures and the brand's purple hold many of them together.",
      result: "My work at Technotask raised audience engagement by 20%.",
      link: "https://www.behance.net/gallery/221452951/Social-Media-Posts-Turning-Ideas-Into-Reality",
      colors: {
        bg: "#ffc6dd",
        ink: "#3a1230"
      },
      images: [
        { file: "social/01.jpg", w: 1080, h: 1080, text: "The psychology of satisfaction" },
        { file: "social/02.jpg", w: 1080, h: 1080, text: "Five tips" },
        { file: "social/03.jpg", w: 1080, h: 1080, text: "Did you know?" },
        { file: "social/04.jpg", w: 1080, h: 1080, text: "Strong industries" },
        { file: "social/05.jpg", w: 1080, h: 1080, text: "Celebrating diversity" },
        { file: "social/06.jpg", w: 1080, h: 1078, text: "Financial modelling" },
        { file: "social/07.jpg", w: 1080, h: 1080, text: "Speech analytics" },
        { file: "social/08.jpg", w: 1080, h: 1080, text: "Stock market" },
        { file: "social/09.jpg", w: 1080, h: 1080, text: "Employee well-being" },
        { file: "social/10.jpg", w: 1080, h: 1080, text: "Generative AI" },
        { file: "social/11.jpg", w: 1080, h: 1080, text: "Run Bhopal Run" },
        { file: "social/12.jpg", w: 1080, h: 1080, text: "Honey, for Dosecart" }
      ]
    }
  ]
};
