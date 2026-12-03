import { contentHeroes } from '../content/loadHeroes'
import type { Operation, RegionStoryIndex, Service, TimelineEvent } from '../models'

const officialSource = (title: string, url: string, publisher = 'Government of India') => ({
  title,
  url,
  publisher,
  sourceType: 'official' as const,
  verifiedOn: '2026-11-29',
})

export const services: Service[] = [
  { id: 'indian-army', name: 'Indian Army', strapline: 'Guardians of the land.', description: 'Operational service across terrain and borders.' },
  { id: 'indian-navy', name: 'Indian Navy', strapline: 'Watchers of the seas.', description: 'Maritime security and strategic presence.' },
  { id: 'indian-air-force', name: 'Indian Air Force', strapline: 'Defenders of the skies.', description: 'Air defence, strike and support missions.' },
  { id: 'indian-coast-guard', name: 'Indian Coast Guard', strapline: 'Protectors of our maritime frontiers.', description: 'Coastal security and rescue response.' },
  { id: 'capf', name: 'Central Armed Police Forces', strapline: 'Guardians of internal security and the borders.', description: 'Border and internal security services.' },
  { id: 'other', name: 'Other Defence Contributors', strapline: 'The people behind the mission.', description: 'Medical, logistics and rescue support roles.' },
]

export const operations: Operation[] = [
  { id: 'op-1947-48', name: '1947-48 Indo-Pak War', yearStart: 1947, yearEnd: 1948 },
  { id: 'op-1962', name: '1962 Sino-Indian War', yearStart: 1962 },
  { id: 'op-1965', name: '1965 Indo-Pak War', yearStart: 1965 },
  { id: 'op-1971', name: '1971 Indo-Pak War', yearStart: 1971 },
  { id: 'op-goa', name: 'Liberation of Goa', yearStart: 1961 },
  { id: 'op-ipkf', name: 'IPKF Operations', yearStart: 1987 },
  { id: 'op-vijay', name: 'Operation Vijay', yearStart: 1999 },
]

export const heroes = contentHeroes

export const featuredHeroSlugs = [
  'somnath-sharma',
  'vikram-batra',
  'njs-sekhon',
  'mn-mulla',
]

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'timeline-1947',
    eraLabel: '1947-48',
    yearStart: 1947,
    yearEnd: 1948,
    title: 'Jammu & Kashmir Operations',
    theatre: 'Kashmir Valley & Nowshera Sector',
    serviceIds: ['indian-army', 'indian-air-force'],
    summary: 'Immediately after Independence, soldiers and air warriors fought against overwhelming odds to defend Srinagar airfield, Nowshera, and high mountain passes.',
    context:
      'In October–November 1947 and into 1948, newly raised formations of the Indian Army and Royal Indian Air Force defended vital approaches into Jammu and Kashmir. Stands at Badgam, Taindhar, and Zoji La secured Srinagar and laid the earliest traditions of independent India’s gallantry.',
    highlights: [
      '3 Nov 1947: Major Somnath Sharma held Badgam for over six hours, saving Srinagar airfield and earning independent India’s first Param Vir Chakra.',
      '6 Feb 1948: Naik Jadunath Singh’s nine-man post at Taindhar repulsed successive waves to safeguard Nowshera.',
      '1948: Squadron Leader Hrushikesh Moolgavkar flew key Kashmir and Zoji La support missions, earning the Maha Vir Chakra.',
    ],
    relatedHeroSlugs: ['somnath-sharma', 'jadunath-singh', 'h-moolgavkar'],
    sources: [
      officialSource('National War Memorial – Param Yoddhas', 'https://nationalwarmemorial.gov.in/param-yoddhas'),
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
    ],
  },
  {
    id: 'timeline-1958-62',
    eraLabel: '1958-62',
    yearStart: 1958,
    yearEnd: 1962,
    title: 'Naval Indigenisation & Liberation of Goa',
    theatre: 'Arabian Sea & Western Coast',
    serviceIds: ['indian-navy'],
    summary: 'India’s Navy transitioned to Indian command, commissioned its first aircraft carrier INS Vikrant, and executed naval operations during the 1961 Liberation of Goa.',
    context:
      'On 22 April 1958, Vice Admiral Ram Dass Katari became the first Indian Chief of the Naval Staff. Under his leadership the service expanded blue-water training, inducted INS Vikrant in 1961, and supported Operation Vijay for the liberation of Goa, Daman, and Diu.',
    highlights: [
      '22 Apr 1958: Admiral R. D. Katari assumed command as the first Indian Chief of the Naval Staff.',
      '1961: Commissioning of India’s first aircraft carrier, INS Vikrant, and naval support during the Liberation of Goa.',
    ],
    relatedHeroSlugs: ['rd-katari'],
    sources: [
      officialSource('24th Admiral RD Katari Memorial Lecture', 'https://indiannavy.nic.in/content/24th-admiral-rd-katari-memorial-lecture', 'Indian Navy'),
    ],
  },
  {
    id: 'timeline-1962',
    eraLabel: '1962',
    yearStart: 1962,
    title: 'Sino-Indian War & The Stand at Rezang La',
    theatre: 'Ladakh — Chushul Sector (17,000 ft)',
    serviceIds: ['indian-army'],
    summary: 'In extreme sub-zero high-altitude conditions in Ladakh, outnumbered Indian troops fought iconic defensive stands along the Himalayan frontier.',
    context:
      'During the November 1962 offensive in Ladakh, C Company of 13 Kumaon held the isolated ridge at Rezang La at roughly 17,000 feet, defending the approaches to Chushul airfield against massive artillery and infantry waves.',
    highlights: [
      '18 Nov 1962: Major Shaitan Singh led five isolated platoon posts at Rezang La, refusing evacuation when gravely wounded and fighting to his last breath.',
    ],
    relatedHeroSlugs: ['shaitan-singh'],
    sources: [
      officialSource('National War Memorial – Param Yoddhas', 'https://nationalwarmemorial.gov.in/param-yoddhas'),
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
    ],
  },
  {
    id: 'timeline-1965',
    eraLabel: '1965',
    yearStart: 1965,
    title: '1965 War — Asal Uttar & Sialkot Tank Battles',
    theatre: 'Khem Karan (Punjab) & Sialkot Sector',
    serviceIds: ['indian-army'],
    summary: 'Fierce armoured and anti-tank battles along the western front blunted major enemy offensives at Khem Karan and Phillora–Chawinda.',
    context:
      'September 1965 witnessed some of the largest tank engagements since World War II. While infantry anti-tank teams shattered the Patton offensive at Asal Uttar, Indian armoured regiments spearheaded counter-offensives across the Sialkot sector.',
    highlights: [
      '10 Sep 1965: CQMH Abdul Hamid destroyed multiple Patton tanks with a jeep-mounted recoilless gun near Chima before falling to direct tank fire.',
      '11–16 Sep 1965: Lt Col A. B. Tarapore led Poona Horse through Phillora, Wazirwali, and Jassoran for six days, refusing evacuation until his tank was hit.',
    ],
    relatedHeroSlugs: ['abdul-hamid', 'ab-tarapore'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
      officialSource('PIB – Param Vir Dirgha Feature', 'https://www.pib.gov.in/FeaturesDeatils.aspx?ModuleId=2&NoteId=156609&id=156609&lang=1&reg=3', 'Press Information Bureau'),
    ],
  },
  {
    id: 'timeline-1971',
    eraLabel: '1971',
    yearStart: 1971,
    title: '1971 War & Joint Operations Across Land, Air, Sea & Borders',
    theatre: 'Eastern Front, Punjab Borders, Srinagar & North Arabian Sea',
    serviceIds: ['indian-army', 'indian-air-force', 'indian-navy', 'capf'],
    summary: 'Coordinated operations by the Army, Navy, Air Force, and BSF shaped decisive outcomes across both fronts and led to the liberation of Bangladesh.',
    context:
      'In December 1971, India’s defence and border-guarding forces fought simultaneously on land, in the skies, and at sea—from eastern riverine strongholds and western border outposts to high-altitude air defence over Srinagar and submarine-hunting patrols in the Arabian Sea.',
    highlights: [
      '3 Dec 1971: Lance Naik Albert Ekka silenced fortified enemy machine-gun positions at Gangasagar despite severe wounds.',
      '6–11 Dec 1971: Asst. Commandant R. K. Wadhwa (BSF) recaptured Raja Mohtam outpost and fell defending it—the only BSF Maha Vir Chakra.',
      '9 Dec 1971: Captain M. N. Mulla gave his lifejacket to a sailor and went down with INS Khukri after directing rescue efforts.',
      '14 Dec 1971: Flying Officer N. J. S. Sekhon scrambled under bombing to engage six Sabres over Srinagar, the IAF’s sole Param Vir Chakra.',
    ],
    relatedHeroSlugs: ['albert-ekka', 'rk-wadhwa', 'mn-mulla', 'njs-sekhon'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
      officialSource('PIB – Tribute to INS Khukri', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1898466', 'Press Information Bureau'),
    ],
  },
  {
    id: 'timeline-1978',
    eraLabel: '1978-80',
    yearStart: 1977,
    yearEnd: 1980,
    title: 'Founding of the Indian Coast Guard',
    theatre: 'Indian Coastline & Exclusive Economic Zone',
    serviceIds: ['indian-coast-guard', 'indian-navy'],
    summary: 'India established a dedicated armed force to protect its maritime frontiers, fishing communities, marine environment, and offshore assets.',
    context:
      'Created in interim form on 1 February 1977 and formally inaugurated on 19 August 1978 under the Coast Guard Act, 1978, the Indian Coast Guard took shape under founding Director General Vice Admiral V. A. Kamath.',
    highlights: [
      '19 Aug 1978: Vice Admiral V. A. Kamath assumed charge as the founding Director General of the Indian Coast Guard.',
      'Built the statutory foundation for maritime search-and-rescue, anti-smuggling, and EEZ protection.',
    ],
    relatedHeroSlugs: ['va-kamath'],
    sources: [
      officialSource('History of the Indian Coast Guard', 'https://indiancoastguard.gov.in/history', 'Indian Coast Guard'),
    ],
  },
  {
    id: 'timeline-1987',
    eraLabel: '1987',
    yearStart: 1987,
    title: 'Operation Pawan — IPKF Operations',
    theatre: 'Northern Sri Lanka',
    serviceIds: ['indian-army'],
    summary: 'Indian Peace Keeping Force formations operated in complex, high-risk counter-insurgency and night-ambush environments.',
    context:
      'Deployed under the 1987 Indo-Sri Lanka Accord, Indian battalions navigated dense urban and jungle ambushes during Operation Pawan, demanding close-quarter courage from unit leaders.',
    highlights: [
      '25 Nov 1987: Major Ramaswamy Parameswaran outflanked a night ambush and, despite being shot in the chest, disarmed an assailant and directed his troops until his last breath.',
    ],
    relatedHeroSlugs: ['r-parameswaran'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
    ],
  },
  {
    id: 'timeline-1999',
    eraLabel: '1999',
    yearStart: 1999,
    title: 'Operation Vijay — The Kargil War',
    theatre: 'Dras, Batalik & Mushkoh Valley (Ladakh)',
    serviceIds: ['indian-army'],
    summary: 'High-altitude vertical assaults along icy ridges between 15,000 and 18,000 feet reclaimed occupied peaks in the Kargil sector.',
    context:
      'Between May and July 1999, Indian infantry units scaled sheer rock faces under direct enemy observation and artillery fire to evict entrenched intruders across Tololing, Tiger Hill, Khalubar, Point 5140, and Point 4875.',
    highlights: [
      '3 Jul 1999: Lieutenant Manoj Kumar Pandey cleared four bunkers at Khalubar Ridge despite severe wounds before falling at the final bunker.',
      '4 Jul 1999: Rifleman Sanjay Kumar captured Area Flat Top on Point 4875, clearing two bunkers despite serious injuries.',
      '7 Jul 1999: Captain Vikram Batra captured Point 5140 and fell at Point 4875 while rescuing a critically wounded fellow officer.',
    ],
    relatedHeroSlugs: ['manoj-pandey', 'sanjay-kumar', 'vikram-batra'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
      officialSource('National War Memorial – Param Yoddhas', 'https://nationalwarmemorial.gov.in/param-yoddhas'),
    ],
  },
  {
    id: 'timeline-2001',
    eraLabel: '2001',
    yearStart: 2001,
    title: 'Defence of the Indian Parliament',
    theatre: 'Parliament House Complex, New Delhi',
    serviceIds: ['capf'],
    summary: 'Frontline CAPF vigilance foiled an armed terrorist breach at the heart of India’s democracy.',
    context:
      'On 13 December 2001, heavily armed terrorists breached the Parliament perimeter in an explosive-laden vehicle with forged passes. Alert unarmed and armed watch personnel challenged them at the gates before they could enter the main chamber.',
    highlights: [
      '13 Dec 2001: CRPF Constable Kamlesh Kumari spotted and challenged the attackers at Iron Gate No. 1, raising the alarm before falling to gunfire—becoming the first woman police personnel awarded the Ashoka Chakra.',
    ],
    relatedHeroSlugs: ['kamlesh-kumari'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
      officialSource('Central Reserve Police Force', 'https://crpf.gov.in/', 'CRPF'),
    ],
  },
  {
    id: 'timeline-2008',
    eraLabel: '2008',
    yearStart: 2008,
    title: 'Counter-Terror & Himalayan Lifelines',
    theatre: 'Mumbai & Tawaghat–Ghatiabagarh (Uttarakhand)',
    serviceIds: ['other'],
    summary: 'From urban hostage-rescue commandos in Mumbai to road-clearing engineers in the Himalayas, specialised security and defence-support personnel risked everything to save lives.',
    context:
      'In 2008, India witnessed extraordinary acts of selfless sacrifice both during counter-terrorist rescue operations in Mumbai (Operation Black Tornado) and during high-altitude disaster response along vital Himalayan border corridors.',
    highlights: [
      '2 Jul 2008: BRO Superintendent M. Sundaram evacuated his crew from a Himalayan landslide on the Kailash Mansarovar route before being swept into the Kali River gorge (Shaurya Chakra).',
      '27–28 Nov 2008: NSG Major Sandeep Unnikrishnan rescued 14 hostages at the Taj Mahal Palace Hotel and shielded a wounded comrade until his last breath (Ashoka Chakra).',
    ],
    relatedHeroSlugs: ['m-sundaram', 'sandeep-unnikrishnan'],
    sources: [
      officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards', 'Ministry of Defence'),
      officialSource('National Security Guard', 'https://nsg.gov.in/', 'NSG'),
      officialSource('Border Roads Organisation', 'https://bro.gov.in/', 'BRO'),
    ],
  },
  {
    id: 'timeline-2024',
    eraLabel: '2024',
    yearStart: 2024,
    title: 'Maritime Search & Rescue Sacrifice',
    theatre: 'Arabian Sea off Porbandar, Gujarat',
    serviceIds: ['indian-coast-guard'],
    summary: 'Indian Coast Guard aviators flew into treacherous night conditions to evacuate an injured mariner at sea.',
    context:
      'True to the motto Vayam Rakshamah (We Protect), Indian Coast Guard helicopter crews routinely launch day and night medical evacuations far off India’s coast to save mariners and fishers in distress.',
    highlights: [
      '2 Sep 2024: Commandant Rakesh Kumar Rana piloted an ALH Mk-III medevac sortie off Porbandar and made the supreme sacrifice after an emergency sea ditching, receiving the Tatrakshak Medal (Gallantry) posthumously.',
    ],
    relatedHeroSlugs: ['rakesh-kumar-rana'],
    sources: [
      officialSource('Indian Coast Guard – Medals', 'https://indiancoastguard.gov.in/medals', 'Indian Coast Guard'),
    ],
  },
]

export const regionIndex: RegionStoryIndex[] = [
  { state: 'Himachal Pradesh', heroSlugs: ['somnath-sharma', 'vikram-batra', 'sanjay-kumar'] },
  { state: 'Punjab', heroSlugs: ['njs-sekhon', 'rk-wadhwa'] },
  { state: 'Uttar Pradesh', heroSlugs: ['abdul-hamid', 'manoj-pandey', 'jadunath-singh', 'mn-mulla', 'kamlesh-kumari'] },
  { state: 'Rajasthan', heroSlugs: ['shaitan-singh'] },
  { state: 'Maharashtra', heroSlugs: ['ab-tarapore', 'h-moolgavkar'] },
  { state: 'Jharkhand', heroSlugs: ['albert-ekka'] },
  { state: 'Tamil Nadu', heroSlugs: ['r-parameswaran', 'rd-katari'] },
  { state: 'Kerala', heroSlugs: ['sandeep-unnikrishnan'] },
]
