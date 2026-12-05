export const DAY = {
  date: 'Saturday 5 December 2026',
  shortDate: 'SAT 5 DECEMBER 2026',
  kicker: 'Dnipro dam struck - Hormuz tankers burn - Reko Diq hostages killed',
  badge: '38 DATED STORIES - 9 REGIONS - 25 FIELDS - ALL FROM SAT 5 DECEMBER 2026'
};

export const REGIONS = [
  { name: 'EUROPE', color: '#1657c2', count: 7 },
  { name: 'MIDDLE EAST', color: '#e17b00', count: 5 },
  { name: 'AFRICA', color: '#d92f25', count: 4 },
  { name: 'EAST ASIA', color: '#00843d', count: 5 },
  { name: 'S. & SE ASIA', color: '#00a5a8', count: 5 },
  { name: 'N. AMERICA', color: '#7b2fbe', count: 3 },
  { name: 'LATIN AMERICA', color: '#d61f78', count: 5 },
  { name: 'OCEANIA', color: '#35a4e8', count: 2 },
  { name: 'WORLD & SPACE', color: '#334155', count: 2 }
];

export const STATS = [
  { n: '12', label: 'reported killed in Russian attacks across Ukraine' },
  { n: '5', label: 'tankers Iran says exploded in the Strait of Hormuz' },
  { n: '8', label: 'hostages killed in the Reko Diq mine siege' },
  { n: '1st', label: 'US military execution since 1961' },
  { n: '-13.8%', label: 'bitcoin at 13:05 UTC' },
  { n: '$100bn', label: 'World Bank poorest-nations goal' }
];

export const TIMELINE = [
  { t: '06:57', text: 'Gambia votes' },
  { t: '10:27', text: 'Qatar LNG delay' },
  { t: '11:58', text: 'Plateau toll emerges' },
  { t: '13:05', text: 'Bitcoin -13.8%' },
  { t: '16:24', text: 'Ukraine toll reaches 12' },
  { t: '17:25', text: 'Water cannon off Luzon' },
  { t: '19:17', text: 'Hasan dead at Fort Hood' }
];

export const EXCLUDED = [
  'Fri 4: US F-16 crashes near Hormuz',
  'Fri 4: Bolton sentenced',
  'Fri 4: Nvidia misses 10-Q',
  'Fri 4: Mercosur rupture announced',
  'Thu 3: Gonzalez returns',
  'Tue 1: Buffett dies at 96',
  'Sun 30 Nov: Ebola vaccine enters trial'
];

export const STORIES = [
  {
    id: 1, city: 'KYIV / KANIV', region: 'EUROPE', field: 'WAR', icon: 'dam', lat: 50.45, lon: 30.52,
    verification: 'CONFIRMED', source: 'Reuters - Ukrainian officials',
    headline: 'Russian missiles hit Dnipro dam as 12 die across Ukraine',
    summary: 'Officials said attacks overnight and Saturday killed 12, including four in Zaporizhzhia. Russia used 123 drones, 25 cruise missiles and ballistic missiles; traffic stopped over Kaniv hydroelectric dam.',
    why: 'A dam strike raises the war\'s civilian-infrastructure stakes just as Ukraine says ballistic missiles are penetrating defences.'
  },
  {
    id: 2, city: 'STRAIT OF HORMUZ', region: 'MIDDLE EAST', field: 'ENERGY WAR', icon: 'tanker', lat: 26.57, lon: 56.25,
    verification: 'CLAIM', source: 'IRGC via AP - AFP - UKMTO',
    headline: 'Iran says five tankers explode during Hormuz oil transfer',
    summary: 'The Revolutionary Guards said five tankers burning in the eastern strait had switched off trackers and used an unauthorised southern route. Cause and casualties were unclear; UKMTO separately reported projectile strikes.',
    why: 'Hormuz normally carries about a fifth of global oil, so even unverified attacks can move freight, insurance and war risk.'
  },
  {
    id: 3, city: 'CHAGAI, PAKISTAN', region: 'S. & SE ASIA', field: 'SECURITY', icon: 'mine', lat: 28.9, lon: 62.4,
    verification: 'CONFIRMED', source: 'AP - Reuters - BBC',
    headline: 'Eight hostages killed in siege at Reko Diq copper-gold mine',
    summary: 'Pakistan said one Australian, two South Africans and five Pakistani civilians were killed after militants took hostages late Friday. Seven attackers and one soldier also died; more than 1,000 workers were evacuated.',
    why: 'The massacre strikes a flagship foreign-investment project in Balochistan and deepens the region\'s separatist conflict.'
  },
  {
    id: 4, city: 'FORT HOOD, TEXAS', region: 'N. AMERICA', field: 'JUSTICE', icon: 'execution', lat: 31.13, lon: -97.78,
    verification: 'OFFICIAL', source: 'US Army - AP - Reuters',
    headline: 'Hasan executed by firing squad',
    summary: 'Hasan, 56, died at 19:17 UTC after a 14-soldier firing squad acted. He killed 13 and wounded more than 30 in 2009; it was the first US military execution since 1961.',
    why: 'It tests the military death penalty after 65 dormant years.'
  },
  {
    id: 5, city: 'DOHA', region: 'MIDDLE EAST', field: 'ENERGY', icon: 'lng', lat: 25.29, lon: 51.53,
    verification: 'OFFICIAL', source: 'QatarEnergy - Reuters - CNBC',
    headline: 'Hormuz delays Qatar LNG expansion',
    summary: 'Al-Kaabi said specialised equipment cannot pass Hormuz, delaying North Field South and parts of West. The full expansion targets 142m tonnes of LNG a year.',
    why: 'Future LNG supply is now hostage to shipping risk.'
  },
  {
    id: 6, city: 'BARKIN LADI, NIGERIA', region: 'AFRICA', field: 'CONFLICT', icon: 'village', lat: 9.55, lon: 8.9,
    verification: 'CLAIM', source: 'Berom youth group - Reuters - Anadolu',
    headline: '30 reported killed in Plateau attacks',
    summary: 'A Berom youth association said Thursday-Friday attacks killed at least 30 and burned more than 1,000 homes and churches. Authorities confirmed attacks but gave no toll.',
    why: 'The reported scale raises stakes before January elections.'
  },
  {
    id: 7, city: 'BANJUL', region: 'AFRICA', field: 'ELECTION', icon: 'ballot', lat: 13.45, lon: -16.58,
    verification: 'CONFIRMED', source: 'AP - Reuters - AFP',
    headline: 'Gambia votes as Barrow seeks third term',
    summary: 'About 1.15m voters used marbles at 1,773 polling stations. Barrow faced six challengers in a single-round race shaped by prices, jobs and migration; results were due Sunday.',
    why: 'The vote tests term-limit promises in practice.'
  },
  {
    id: 8, city: 'FUJIAN, CHINA', region: 'EAST ASIA', field: 'DISASTER', icon: 'tunnel', lat: 26.1, lon: 119.3,
    verification: 'OFFICIAL', source: 'CCTV - Reuters - BBC',
    headline: 'Tunnel truck fire kills 26 in China',
    summary: 'State media said a truck caught fire inside a Fujian highway tunnel, killing 26. The driver was arrested as investigators examined evacuation and fire spread.',
    why: 'The toll puts tunnel evacuation design under scrutiny.'
  },
  {
    id: 9, city: 'OFF LUZON', region: 'S. & SE ASIA', field: 'MARITIME', icon: 'watercannon', lat: 18.6, lon: 120.7,
    verification: 'REPORTED', source: 'Philippine Coast Guard - Reuters - Inquirer',
    headline: 'China water-cannons Philippine ship twice',
    summary: "Manila said CCG-4304 crossed the Teresa Magbanua's bow 11 times and fired water cannon twice inside the Philippine EEZ. Beijing called its actions lawful.",
    why: 'The South China Sea dispute moves closer to Taiwan.'
  },
  {
    id: 10, city: 'NEW YORK', region: 'N. AMERICA', field: 'MARKETS', icon: 'bitcoin', lat: 40.71, lon: -74.0,
    verification: 'CONFIRMED', source: 'Reuters - CNBC - AP',
    headline: 'Bitcoin dives 13.8% on encryption fear',
    summary: 'Bitcoin traded at $41,399 at 13:05 UTC after falling as low as $40,906, about half its level a month earlier, as AI-cryptography fears spread.',
    why: 'Crypto must coordinate upgrades without a central authority.'
  },
  {
    id: 11, city: 'SAN FRANCISCO', region: 'WORLD & SPACE', field: 'TECH SECURITY', icon: 'crypto', lat: 37.77, lon: -122.42,
    verification: 'OFFICIAL', source: 'OpenAI - Anthropic - Reuters',
    headline: 'AI labs admit encryption weaknesses',
    summary: 'The labs said unreleased models found weaknesses in mathematics protecting parts of the internet. They restricted the work and moved post-quantum migration into H1 2027.',
    why: 'AI safety is now an internet-infrastructure problem.'
  },
  {
    id: 12, city: 'SIMI VALLEY / SPACE', region: 'EAST ASIA', field: 'SPACE DEFENCE', icon: 'satellite', lat: 34.27, lon: -118.78,
    verification: 'OFFICIAL', source: 'US Pacific Command - Reuters - Ars Technica',
    headline: 'US confirms China space interceptor',
    summary: 'Paparo said China employed a space-based payload for air and missile defence. Reports say Shiyan-33 fired at a missile in October; impact success is unclear.',
    why: 'It sharpens the US-China orbital weapons race.'
  },
  {
    id: 13, city: 'RIYADH / SANAA', region: 'MIDDLE EAST', field: 'WAR', icon: 'missile', lat: 24.64, lon: 46.72,
    verification: 'OFFICIAL', source: 'Saudi coalition - Reuters - Al Jazeera',
    headline: 'Saudi coalition answers Houthi strikes',
    summary: 'The coalition said it struck launchers in Sanaa and Dhamar after attacks on Farasan and Riyadh. Houthis threatened Aramco and most Saudi airspace.',
    why: 'A second front widens the Gulf shipping crisis.'
  },
  {
    id: 14, city: 'Beirut', region: 'MIDDLE EAST', field: 'politics',
    verification: 'REPORTED', source: 'Reuters - Al Jazeera',
    headline: 'Hezbollah opens protest campaign; 80 security personnel hurt since Tuesday',
    summary: 'Naim Qassem vowed political and popular action over an explosives case; roads around Beirut shut again.'
  },
  {
    id: 15, city: 'Dhahran', region: 'MIDDLE EAST', field: 'energy',
    verification: 'CONFIRMED', source: 'Reuters - Bloomberg',
    headline: 'Aramco cuts Arab Light for Asia by $1 to an $8 discount',
    summary: 'The January price is the lowest in Reuters records since at least 2003 as Gulf supply competition intensifies.'
  },
  {
    id: 16, city: 'Washington', region: 'WORLD & SPACE', field: 'development',
    verification: 'REPORTED', source: 'Reuters',
    headline: 'World Bank seeks to match record $100bn poorest-nations fund',
    summary: 'The target for the next IDA replenishment comes as debt, conflict and climate shocks squeeze low-income states.'
  },
  {
    id: 17, city: 'Stuttgart', region: 'EUROPE', field: 'labour',
    verification: 'OFFICIAL', source: 'Mercedes-Benz - IG Metall - Reuters',
    headline: 'Mercedes saves German plants with EUR7bn investment deal',
    summary: 'Workers would add 2.5 unpaid hours a week; all German production sites stay open under terms running to 2031.'
  },
  {
    id: 18, city: 'Brussels', region: 'EUROPE', field: 'climate policy',
    verification: 'REPORTED', source: 'Reuters',
    headline: 'Ireland proposes softer 90% EU car-CO2 target for 2035',
    summary: 'The draft lets eligible renewable-fuel vehicles reach 4% of fleets and broadens what counts as Made in Europe.'
  },
  {
    id: 19, city: 'Brussels', region: 'EUROPE', field: 'politics',
    verification: 'OFFICIAL', source: 'Belgian PM - Reuters',
    headline: 'Belgium recalls coalition for Monday budget crisis talks',
    summary: 'Bart De Wever seeks EUR10bn in savings by Dec. 31 as the deficit heads for 5.2% of GDP.'
  },
  {
    id: 20, city: 'Moscow', region: 'EUROPE', field: 'diplomacy',
    verification: 'REPORTED', source: 'TASS - Reuters',
    headline: 'Kremlin tells Europe to clarify its seat in Ukraine talks',
    summary: 'Peskov cited a purported UK-France transcript that London and Paris denounced as a crude forgery.'
  },
  {
    id: 21, city: 'Athens', region: 'EUROPE', field: 'cyber',
    verification: 'REPORTED', source: 'BBC',
    headline: 'Greece takes tax site offline after cyberattack',
    summary: 'Authorities temporarily suspended the service while investigating the intrusion.'
  },
  {
    id: 22, city: 'English Channel', region: 'EUROPE', field: 'migration',
    verification: 'REPORTED', source: 'BBC',
    headline: 'Two men die in Channel crossing after earlier death of girl',
    summary: 'The fatalities add to the year\'s toll on the small-boat route between France and Britain.'
  },
  {
    id: 23, city: 'Kinshasa', region: 'AFRICA', field: 'health',
    verification: 'OFFICIAL', source: 'Africa CDC',
    headline: 'Bundibugyo Ebola outbreak reaches 12,515 confirmed cases',
    summary: 'Africa CDC figures showed 6,166 deaths, a 49.3% case-fatality rate and 3,501 recoveries, with DRC the only active-transmission country.'
  },
  {
    id: 24, city: 'Guanare', region: 'LATIN AMERICA', field: 'politics',
    verification: 'CONFIRMED', source: 'Reuters witness - AP',
    headline: 'Machado convoy pelted before politically charged Mass',
    summary: 'Stones and bottles damaged vehicles without reported injuries; inside the basilica, the bishop called for free elections.'
  },
  {
    id: 25, city: 'Guatemala City', region: 'LATIN AMERICA', field: 'security',
    verification: 'OFFICIAL', source: 'US Embassy - AP',
    headline: 'US Embassy warns MS-13 plans attacks in four city zones',
    summary: 'The alert cited specific, credible information against bars and nightclubs in Zones 4, 9, 10 and 16.'
  },
  {
    id: 26, city: 'Havana', region: 'LATIN AMERICA', field: 'diplomacy',
    verification: 'OFFICIAL', source: 'Cuban government - Reuters - BBC',
    headline: 'Cuba condemns leaflet-drop flight over Havana',
    summary: 'A small plane scattered pro-independence pamphlets; Havana called the incursion a violation that cannot go unpunished.'
  },
  {
    id: 27, city: 'Caracas', region: 'LATIN AMERICA', field: 'energy',
    verification: 'REPORTED', source: 'Reuters',
    headline: 'Exxon inspects 200,000-bpd Petrosinovensa project',
    summary: 'The visit signals serious interest in Venezuela\'s Orinoco belt as Washington promotes a $100bn reconstruction plan.'
  },
  {
    id: 28, city: 'Latin America', region: 'LATIN AMERICA', field: 'food & soil',
    verification: 'OFFICIAL', source: 'FAO - UN News',
    headline: 'FAO warns cadmium limits could cost cacao producers $4.5bn',
    summary: 'Only 34% of regional soils are healthy although the region grows 80% of the world\'s fine aromatic cacao.'
  },
  {
    id: 29, city: 'Tokyo', region: 'EAST ASIA', field: 'economy',
    verification: 'REPORTED', source: 'Nikkei - Reuters',
    headline: 'Japan weighs up to JPY3tn a year in household support',
    summary: 'The 2029 plan would reach about 34m workers, with up to JPY100,000 per worker and JPY40,000 per child.'
  },
  {
    id: 30, city: 'Tokyo', region: 'EAST ASIA', field: 'business',
    verification: 'REPORTED', source: 'Kyodo - Nikkei',
    headline: 'Honda taps 49-year-old Mahito Shikama as next president',
    summary: 'The software and safety chief is due to take over April 1 after Honda\'s first annual net loss since listing.'
  },
  {
    id: 31, city: 'New Delhi', region: 'S. & SE ASIA', field: 'energy',
    verification: 'OFFICIAL', source: 'Indian Oil - Reuters',
    headline: 'Indian Oil approves $1.79bn green-ammonia and refinery projects',
    summary: 'The largest item is a 500,000-tonne-a-year green ammonia plant at Nagapattinam, Tamil Nadu.'
  },
  {
    id: 32, city: 'New Delhi', region: 'S. & SE ASIA', field: 'sport',
    verification: 'OFFICIAL', source: 'IOA - Reuters',
    headline: 'Gagan Narang becomes India\'s Olympic chief unopposed',
    summary: 'The London 2012 shooting bronze medallist is the first Olympic medallist to lead the IOA as India bids for 2036.'
  },
  {
    id: 33, city: 'New Delhi', region: 'S. & SE ASIA', field: 'economy',
    verification: 'OFFICIAL', source: 'Finance ministry - Reuters',
    headline: 'India insists 4.3% FY27 deficit target remains in reach',
    summary: 'Nirmala Sitharaman projected net tax revenue of Rs28.7tn and said no expenditure cuts would be needed.'
  },
  {
    id: 34, city: 'Sydney', region: 'OCEANIA', field: 'climate',
    verification: 'OFFICIAL', source: 'BOM - Reuters - ABC',
    headline: 'Heat dome keeps eastern Australia on high bushfire alert',
    summary: 'Sydney airport hit 41.7C Friday; interior heat continued Saturday and outback peaks near 47C are forecast.'
  },
  {
    id: 35, city: 'Melbourne', region: 'OCEANIA', field: 'sport',
    verification: 'CONFIRMED', source: 'AP - AFP',
    headline: 'Niemann leads Australian Open by four after third-round 66',
    summary: 'The Chilean reached 13-under 200 at Kingston Heath; Rory McIlroy shot 69 and fell nine strokes back.'
  },
  {
    id: 36, city: 'Beijing', region: 'EAST ASIA', field: 'sport',
    verification: 'CONFIRMED', source: 'World Aquatics - AP - AFP',
    headline: 'Douglass sets three world records in one day at short-course worlds',
    summary: 'She lowered the 50m freestyle mark to 22.65, then anchored a 3:24.88 mixed relay as the meet total reached 27 records.'
  },
  {
    id: 37, city: 'Rabat', region: 'AFRICA', field: 'sport',
    verification: 'OFFICIAL', source: 'FIFA - Reuters',
    headline: 'Ghana and South Africa sweep into final World Cup playoff round',
    summary: 'Ajegipina Zakaria scored five in Ghana\'s 7-0 win; South Africa beat Uzbekistan 3-0. Both finished on nine points.'
  },
  {
    id: 38, city: 'Dallas / Oklahoma City', region: 'N. AMERICA', field: 'climate',
    verification: 'OFFICIAL', source: 'US NWS - ABC News',
    headline: 'Tornado watch covers 71 counties in Texas, Oklahoma and Arkansas',
    summary: 'Forecasters warned of gusts up to 70mph, large hail, flash flooding and potentially strong evening tornadoes.'
  }
];

export const CARDS = STORIES.slice(0, 13);
export const BRIEFS = STORIES.slice(13);
