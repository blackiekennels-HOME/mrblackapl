export type ResourceBlock = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
};

export type ResourceArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlugs: string[];
  date: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  blocks: ResourceBlock[];
  related: string[];
  cta: { label: string; href: string };
};

export const resourceCategories = [
  { slug: "adoption", title: "Adoption & Responsible Pet Ownership", description: "Thoughtful guidance for welcoming an animal into your home and caring for them well.", image: "/images/resources/apl-puppy-adoption.svg", alt: "A Black caregiver gently holds a small black-and-white puppy; an archive photo from Mr. Black APL.", icon: "heart" },
  { slug: "volunteer-academy", title: "Volunteer Academy", description: "Practical learning paths for people supporting animal welfare in their communities.", image: "/images/resources/apl-team-walking-dogs.jpg", alt: "A Mr. Black APL handler walks with several dogs in an outdoor yard in Kenya.", icon: "users" },
  { slug: "animal-welfare", title: "Animal Welfare & Education", description: "Clear, compassionate information to help animals and the people who care for them.", image: "/images/resources/veterinary-care-editorial.jpg", alt: "A Black veterinary professional examines a dog with a colleague in an editorial photograph.", icon: "paw" },
  { slug: "league-resources", title: "League Resources", description: "Learn how Mr. Black APL connects animals, caregivers, volunteers and professionals.", image: "/images/resources/kenya-dog-editorial.jpg", alt: "A small white dog sits outdoors in Nairobi in an editorial photograph.", icon: "book" },
  { slug: "our-story", title: "Our Story & History", description: "The values and personal story that continue to shape the League.", image: "", alt: "", icon: "legacy" },
  { slug: "impact-stories", title: "Impact Stories & Community", description: "Ways local connections, shared knowledge and community care can make a difference.", image: "/images/resources/apl-community-cats.svg", alt: "Mr. Black APL archive photograph of a litter of kittens; a past photo, not an adoption listing.", icon: "community" },
] as const;

export const articles: ResourceArticle[] = [
  {
    slug: "our-history",
    title: "The Story of Mr. Black: Where Every Life Deserves a Second Chance",
    excerpt: "The personal story of Blackie, the family he shared, and the memorial that continues to inspire Mr. Black APL.",
    category: "Our Story & History",
    categorySlugs: ["our-story", "impact-stories"],
    date: "2026-12-14",
    image: "",
    imageAlt: "",
    featured: true,
    blocks: [
      { heading: "How it began", paragraphs: ["Mr. Black Animal Protection League grew from a personal commitment to care for animals and the belief that every life deserves a safe place to call home. At the heart of this journey was a cat named Blackie, whose companionship inspired a mission reaching beyond one home."] },
      { heading: "Blackie's family", paragraphs: ["Blackie was a foster dad to Snowie, Nice and Cherry, and a great dad to Fibo, Fido, Blue, Berry and Leo. He shared his life with his brother, Munchkin Black, and welcomed many other animals through his fostering journey.", "Blackie passed away on 16 January 2025. His memorial continues to inspire the League's mission. We remember him with love and carry forward the compassion his life represented."] },
      { heading: "A community-led way to help", paragraphs: ["Mr. Black APL connects animals needing help with potential adopters, foster homes, animal owners, volunteers and veterinary professionals. The League does not currently operate a permanent physical shelter; this connector model helps people find one another and coordinate support.", "The work continues through people who choose to foster, adopt responsibly, volunteer, share knowledge or support animal welfare in their communities."] , note: "Editorial note: this page honours Blackie's verified history. Any photographs elsewhere in this Knowledge Centre are illustrative stock images and do not depict Blackie or a Mr. Black APL rescue case." },
      { heading: "His legacy lives on", paragraphs: ["Blackie's story began with care and companionship. His memorial remains part of the League's purpose: helping vulnerable animals find a second chance through compassionate connections.", "This is our history, our purpose, and the legacy we continue to honour."] },
    ],
    related: ["ready-to-adopt", "volunteer-guide", "foster-programme"],
    cta: { label: "Explore ways to help", href: "/volunteer" },
  },
  {
    slug: "ready-to-adopt",
    title: "Are You Really Ready to Adopt a Pet?",
    excerpt: "A practical reflection on time, household readiness, costs and the long-term commitment behind adoption.",
    category: "Adoption & Responsible Pet Ownership",
    categorySlugs: ["adoption", "animal-welfare"],
    date: "2026-12-14",
    image: "/images/resources/apl-ready-to-adopt.svg",
    imageAlt: "A Mr. Black APL archive photograph of a cat beside a young dog; an editorial image, not a current adoption listing.",
    featured: true,
    blocks: [
      { heading: "Start with the commitment", paragraphs: ["Adoption is a relationship that can last for many years. Before you begin, think about the daily care an animal needs and the changes your household may experience over time. Choose with care rather than urgency."] },
      { heading: "Questions to discuss at home", paragraphs: ["A good match considers the animal's needs alongside the people and routines already in the home. Talk openly with everyone who will share responsibility."], bullets: ["Can our household provide daily time, attention, exercise and companionship?", "Have we discussed who will handle routine care and what happens during travel or a change in circumstances?", "Can we plan for food, supplies, preventive care and unexpected veterinary costs?", "Are our home, landlord or family arrangements suitable for an animal?", "Are we ready to be patient while an animal adjusts to a new environment?"] },
      { heading: "Meet the individual animal", paragraphs: ["Animals have different histories, temperaments and support needs. Ask the current caregiver what they have observed, take time to meet where possible, and ask a qualified veterinary professional about health questions. A photograph alone cannot tell you whether an animal is available or the right match."] },
      { heading: "Take the next step thoughtfully", paragraphs: ["Mr. Black APL helps connect potential adopters with animals and their caregivers. To explore current options, use the adoption page and contact the League for guidance. Availability and arrangements are confirmed directly with the caregiver.", "Adoption is not a purchase made on impulse. It is a promise to offer care, safety and patience through the animal's life."] },
    ],
    related: ["adoption-process", "responsible-pet-ownership", "foster-programme"],
    cta: { label: "Explore adoption", href: "/adoption" },
  },
  {
    slug: "adoption-process",
    title: "Understanding the Mr. Black APL Adoption Process",
    excerpt: "What to expect when the League helps connect an adopter with an animal and their current caregiver.",
    category: "League Resources",
    categorySlugs: ["league-resources", "adoption"],
    date: "2026-12-14",
    image: "/images/resources/apl-adoption-process.svg",
    imageAlt: "Mr. Black APL archive photograph of a puppy with a cat; not a current adoption listing.",
    blocks: [
      { heading: "A connector, not a shelter", paragraphs: ["Mr. Black APL currently works as a connector between animals needing help, potential adopters, foster homes, animal owners, volunteers and veterinary professionals. The League does not currently operate a permanent physical shelter. An animal pictured in an editorial photograph is not an adoption listing."] },
      { heading: "Begin with a conversation", paragraphs: ["Contact the League through the adoption page to ask about animals and current arrangements. Share enough about your household and experience to help the people involved consider whether a match may be suitable."] },
      { heading: "Ask, meet and plan", paragraphs: ["Where an animal is being considered for rehoming, speak with the current caregiver about the animal's known routine, needs and history. Arrange a meeting when appropriate, involve the household, and discuss the transition and ongoing care before making a decision.", "Health questions should be discussed with a qualified veterinary professional. Do not rely on a website or photograph for a diagnosis."] },
      { heading: "A thoughtful transition", paragraphs: ["A calm transition gives the animal time to settle. Confirm practical arrangements directly with the caregiver and ask what support or follow-up is available. Each animal and rehoming situation is different, so specific steps are agreed case by case."] },
    ],
    related: ["ready-to-adopt", "responsible-pet-ownership", "foster-programme"],
    cta: { label: "Visit the adoption page", href: "/adoption" },
  },
  {
    slug: "county-coordinator-guide",
    title: "How to Become a Successful County Rescue Coordinator",
    excerpt: "A grounded guide to listening, sharing information responsibly and connecting local people who can help.",
    category: "Volunteer Academy",
    categorySlugs: ["volunteer-academy", "impact-stories"],
    date: "2026-12-14",
    image: "/images/resources/apl-county-coordinator.svg",
    imageAlt: "Mr. Black APL archive photograph of several young dogs together; illustrative, not a current adoption listing.",
    featured: true,
    blocks: [
      { heading: "Be a reliable connector", paragraphs: ["A county coordinator helps people find the right next contact. The role is built on calm communication, accurate information and realistic expectations; it does not require one person to solve every situation alone."] },
      { heading: "A practical response", paragraphs: ["When someone reports an animal needing help, first understand what is happening and where. Keep the animal's immediate safety and the reporter's safety in mind. Connect with a qualified veterinary professional or suitable local support when the situation requires it.", "Never put yourself or another person in danger to approach an injured, frightened or aggressive animal."] },
      { heading: "Coordinate with care", bullets: ["Record the essential details and the agreed next step.", "Ask permission before sharing a person's contact details, photos or location.", "Be clear about what support is confirmed and what is still being explored.", "Follow up with the people involved and pass on relevant information accurately.", "Escalate urgent health, safety or welfare concerns to qualified professionals and the League contact."] },
      { heading: "Build local relationships", paragraphs: ["Over time, a coordinator can map willing foster homes, responsible adopters, community contacts and veterinary professionals. Introduce people respectfully, maintain clear boundaries and remember that each partner makes their own decisions.", "County coordination is a learning path, not a promise of funding, transport, shelter space or veterinary treatment. Confirm resources before making commitments."] },
    ],
    related: ["volunteer-guide", "abandoned-animal-guide", "our-history"],
    cta: { label: "Visit the Volunteer Hub", href: "/volunteer" },
  },
  {
    slug: "abandoned-animal-guide",
    title: "What to Do When You Find an Abandoned or Vulnerable Animal",
    excerpt: "Simple, safety-first steps for documenting a concern and finding appropriate local help.",
    category: "Animal Welfare & Education",
    categorySlugs: ["animal-welfare", "impact-stories"],
    date: "2026-12-14",
    image: "/images/resources/apl-abandoned-animal-guide.svg",
    imageAlt: "Mr. Black APL archive photograph of a black puppy; illustrative, not a rescue case or adoption listing.",
    blocks: [
      { heading: "Pause and assess safety", paragraphs: ["Take a moment to look for immediate risks such as traffic, nearby hazards or signs the animal may be frightened or unwell. Keep yourself and others at a safe distance. Do not chase, corner or handle an animal you cannot approach safely."] },
      { heading: "Contact appropriate help", paragraphs: ["If the animal appears injured or seriously ill, contact a nearby veterinary professional or local animal welfare support for advice as soon as you can. Describe what you can see and where the animal is. This guide cannot assess an animal's condition or replace veterinary advice."] },
      { heading: "Share useful information", bullets: ["Give a clear location and a safe way for someone to contact you.", "Describe the animal and the situation without guessing about its history.", "Take a photo only if it is safe and does not delay urgent help.", "Ask before posting a person's address, phone number or identifiable details publicly.", "If you know the owner, approach the conversation calmly and respectfully."] },
      { heading: "Follow through responsibly", paragraphs: ["If you can safely remain nearby, do so while contacting help; do not promise a rescue or medical treatment until it is confirmed. Mr. Black APL can help connect people and resources, but it does not operate a permanent physical shelter."] },
    ],
    related: ["county-coordinator-guide", "responsible-pet-ownership", "volunteer-guide"],
    cta: { label: "Contact Mr. Black APL", href: "/contact" },
  },
  {
    slug: "responsible-pet-ownership",
    title: "A Guide to Responsible Pet Ownership in Kenya",
    excerpt: "Everyday care starts with safety, time, veterinary guidance and a plan for the life of the animal.",
    category: "Adoption & Responsible Pet Ownership",
    categorySlugs: ["adoption", "animal-welfare"],
    date: "2026-12-14",
    image: "/images/resources/veterinary-care-editorial.jpg",
    imageAlt: "A Black veterinary professional and colleague examine a dog; an illustrative stock photograph.",
    blocks: [
      { heading: "Meet daily needs", paragraphs: ["Animals need dependable food, clean water, shelter from heat and weather, safe movement, companionship and patient attention. Their needs vary by species, age, health and temperament."] },
      { heading: "Plan preventive care with a vet", paragraphs: ["Build a relationship with a qualified veterinary professional. Ask about vaccinations, parasite prevention, nutrition, sterilisation and routine check-ups for the animal in your care. The right schedule depends on the individual animal and professional advice."] },
      { heading: "Keep animals and communities safe", bullets: ["Use secure doors, enclosures or leads appropriate for the animal and setting.", "Provide identification and keep your contact information current where possible.", "Introduce children and other animals gradually with adult supervision.", "Clean up after pets and be considerate of neighbours and shared spaces.", "Make a plan for care during travel, illness or a change in household circumstances."] },
      { heading: "Commit for the long term", paragraphs: ["Responsible ownership includes seeking help early when you are worried. If circumstances change, ask trusted people or an animal welfare organisation about safe rehoming options; do not abandon an animal."] },
    ],
    related: ["ready-to-adopt", "adoption-process", "abandoned-animal-guide"],
    cta: { label: "Explore adoption", href: "/adoption" },
  },
  {
    slug: "foster-programme",
    title: "Understanding the Mr. Black APL Foster Programme",
    excerpt: "How a temporary home can help, and what to discuss before welcoming an animal into your care.",
    category: "League Resources",
    categorySlugs: ["league-resources", "adoption", "volunteer-academy"],
    date: "2026-12-14",
    image: "/images/resources/apl-puppy-care.svg",
    imageAlt: "A Kenyan caregiver gently holds a young black-and-white puppy; archive photography from Mr. Black APL.",
    blocks: [
      { heading: "What fostering means", paragraphs: ["Fostering offers an animal temporary care in a home while the people involved consider longer-term arrangements. It can provide a calm place to rest and help the caregiver understand the animal's routine and needs."] },
      { heading: "The League's connector model", paragraphs: ["Mr. Black APL helps connect animals and caregivers with potential foster homes, adopters, volunteers and veterinary professionals. It does not currently operate a permanent physical shelter. A foster placement is coordinated directly with the people responsible for that animal."] },
      { heading: "Discuss the plan first", paragraphs: ["Before agreeing to a placement, make sure responsibilities, support and next steps are clear to everyone involved."], bullets: ["Who is the animal's primary caregiver and emergency contact?", "What food, routine, equipment or behaviour information is known?", "Who should be contacted for veterinary concerns, and how will costs be handled?", "What is the expected check-in date and what happens if the placement cannot continue?", "How will photos and personal information be shared respectfully?"] },
      { heading: "Foster within your capacity", paragraphs: ["Only accept a placement you can manage safely. Keep resident animals separate at first when advised, follow veterinary guidance and contact the coordinator if the animal's needs change. Do not assume expenses or medical care will be covered unless that arrangement has been confirmed in advance."] },
    ],
    related: ["ready-to-adopt", "volunteer-guide", "adoption-process"],
    cta: { label: "Learn about fostering", href: "/foster" },
  },
  {
    slug: "volunteer-guide",
    title: "How to Volunteer, Contribute and Make a Difference",
    excerpt: "Find a role that fits your time and skills, from community coordination to communications and partnerships.",
    category: "Volunteer Academy",
    categorySlugs: ["volunteer-academy", "league-resources", "impact-stories"],
    date: "2026-12-14",
    image: "/images/resources/apl-volunteer-guide.svg",
    imageAlt: "Mr. Black APL archive photograph of two young dogs together; illustrative, not a current adoption listing.",
    blocks: [
      { heading: "There are many ways to contribute", paragraphs: ["Animal welfare depends on people sharing their time, skills and local knowledge. Mr. Black APL's connector model brings together volunteers, caregivers, adopters and professionals; roles are coordinated around current needs and individual capacity."] },
      { heading: "Explore possible roles", bullets: ["County Rescue Coordinator: listen, document and connect local people.", "Rescue and Rehabilitation Coordinator: coordinate next steps with caregivers and veterinary professionals.", "Rehoming Coordinator: support clear conversations between current caregivers and potential adopters.", "Foster Coordinator: connect suitable temporary homes and keep communication moving.", "Communications and Community Support: share accurate information and support respectful outreach.", "Partnerships and Fundraising: help identify and approach aligned community partners."] },
      { heading: "Work responsibly", paragraphs: ["Be honest about your availability and experience. Protect personal information, ask consent before sharing images or contact details, and avoid promising help that has not been confirmed. Follow safety guidance and refer medical or legal questions to qualified professionals."] },
      { heading: "Take a first step", paragraphs: ["Contact the Volunteer Hub to describe your interests, location and availability. The League can discuss what kind of support may be useful and what next steps are appropriate. Participation and assignments are confirmed individually."] },
    ],
    related: ["county-coordinator-guide", "foster-programme", "our-history"],
    cta: { label: "Visit the Volunteer Hub", href: "/volunteer" },
  },
];

export const academyPaths = [
  { slug: "getting-started", title: "Getting Started", description: "Learn the League's mission, connector model and volunteer expectations.", topics: ["Our mission and values", "How Mr. Black APL connects people and animals", "Setting realistic expectations and boundaries"] },
  { slug: "understanding-your-role", title: "Understanding Your Role", description: "Explore the responsibilities and communication needs across volunteer roles.", topics: ["County Rescue Coordinator", "Rescue and Rehabilitation Coordinator", "Rehoming and Foster Coordinator", "Communications, Community Support, Partnerships and Fundraising"] },
  { slug: "practical-skills", title: "Practical Skills", description: "Build everyday skills for coordinating help and communicating clearly.", topics: ["Animal rescue coordination", "Community engagement and adopter communication", "Responsible rehoming", "Reporting, documentation and partnership development"] },
  { slug: "policies-and-safeguarding", title: "Policies & Safeguarding", description: "Keep people and animals safer through thoughtful information handling and escalation.", topics: ["Animal welfare and volunteer safety", "Responsible information handling", "Ethical communication", "Escalating urgent concerns to qualified professionals"] },
  { slug: "growing-your-impact", title: "Growing Your Impact", description: "Strengthen the local relationships that support sustainable animal welfare.", topics: ["Building county networks", "Developing local partnerships", "Supporting sustainable community initiatives"] },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
export const getCategory = (slug: string) => resourceCategories.find((category) => category.slug === slug);

