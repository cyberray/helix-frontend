// Helix Travel v3.0 — with Country of Origin + Live Visa Check
import React, { useState } from 'react';
import { Loader, Plus, X } from 'lucide-react';

const countryToCities = {
  'Japan':['Tokyo','Kyoto','Osaka','Hiroshima','Nara','Yokohama'],
  'Thailand':['Bangkok','Chiang Mai','Phuket','Pattaya','Krabi'],
  'Vietnam':['Ho Chi Minh City','Hanoi','Da Nang','Hoi An','Nha Trang'],
  'South Korea':['Seoul','Busan','Jeju','Incheon','Gyeongju'],
  'Indonesia':['Bali','Jakarta','Yogyakarta','Bandung','Lombok'],
  'India':['Mumbai','Delhi','Bangalore','Goa','Jaipur','Agra'],
  'Malaysia':['Kuala Lumpur','Penang','Melaka','Johor Bahru'],
  'Singapore':['Singapore'],
  'Philippines':['Manila','Cebu','Palawan','Boracay'],
  'Cambodia':['Phnom Penh','Siem Reap','Sihanoukville'],
  'Laos':['Vientiane','Luang Prabang'],
  'China':['Beijing','Shanghai','Xian','Chengdu','Guilin'],
  'France':['Paris','Lyon','Marseille','Nice','Bordeaux'],
  'Italy':['Rome','Venice','Milan','Florence','Naples'],
  'Spain':['Barcelona','Madrid','Seville','Valencia','Granada'],
  'Germany':['Berlin','Munich','Hamburg','Cologne','Frankfurt'],
  'United Kingdom':['London','Manchester','Liverpool','Edinburgh','Oxford'],
  'Greece':['Athens','Mykonos','Santorini','Crete','Rhodes'],
  'Portugal':['Lisbon','Porto','Algarve','Sintra'],
  'Netherlands':['Amsterdam','Rotterdam','Utrecht','The Hague'],
  'Austria':['Vienna','Salzburg','Innsbruck'],
  'Switzerland':['Zurich','Geneva','Interlaken','Bern'],
  'USA':['New York','Los Angeles','Las Vegas','Miami','Chicago','San Francisco'],
  'Canada':['Toronto','Vancouver','Montreal','Calgary','Ottawa'],
  'Mexico':['Mexico City','Cancun','Puerto Vallarta','Playa del Carmen'],
  'Brazil':['Rio de Janeiro','Sao Paulo','Salvador','Manaus'],
  'Argentina':['Buenos Aires','Mendoza','Bariloche'],
  'Chile':['Santiago','Atacama','Valparaiso'],
  'Peru':['Lima','Cusco','Arequipa'],
  'Colombia':['Bogota','Cartagena','Medellin'],
  'UAE':['Dubai','Abu Dhabi','Sharjah'],
  'Turkey':['Istanbul','Cappadocia','Bodrum','Antalya'],
  'Egypt':['Cairo','Luxor','Aswan','Alexandria'],
  'Morocco':['Marrakech','Fez','Tangier','Agadir'],
  'Israel':['Jerusalem','Tel Aviv','Eilat'],
  'Jordan':['Amman','Petra','Aqaba'],
  'South Africa':['Cape Town','Johannesburg','Durban'],
  'Kenya':['Nairobi','Mombasa'],
  'Australia':['Sydney','Melbourne','Brisbane','Perth','Cairns'],
  'New Zealand':['Auckland','Wellington','Christchurch','Queenstown'],
  'Fiji':['Nadi','Suva'],
};

const emergencyNumbers = {
  'Japan':{police:'110',ambulance:'119',fire:'119',tourist:'03-3501-0110',notes:'English via tourist hotline'},
  'Thailand':{police:'191',ambulance:'1669',fire:'199',tourist:'1155',notes:'Tourist Police 24/7'},
  'Vietnam':{police:'113',ambulance:'115',fire:'114',tourist:'1800-599-920',notes:'Free tourist hotline'},
  'South Korea':{police:'112',ambulance:'119',fire:'119',tourist:'1330',notes:'1330 Travel Hotline 24/7'},
  'Indonesia':{police:'110',ambulance:'118',fire:'113',tourist:'021-570-4091',notes:'Bali tourist police: 0361-224-111'},
  'India':{police:'100',ambulance:'108',fire:'101',tourist:'1363',notes:'Tourist helpline major cities'},
  'Malaysia':{police:'999',ambulance:'999',fire:'994',tourist:'1-800-88-5050',notes:'Tourism Malaysia hotline'},
  'Singapore':{police:'999',ambulance:'995',fire:'995',tourist:'1800-736-2000',notes:'STB Tourism hotline'},
  'Philippines':{police:'911',ambulance:'911',fire:'911',tourist:'02-8523-8411',notes:'DOT tourist assistance'},
  'Cambodia':{police:'117',ambulance:'119',fire:'118',tourist:'012-969-264',notes:'Tourist police Phnom Penh & Siem Reap'},
  'China':{police:'110',ambulance:'120',fire:'119',tourist:'12301',notes:'National tourism hotline'},
  'France':{police:'17',ambulance:'15',fire:'18',tourist:'3975',notes:'EU emergency: 112'},
  'Italy':{police:'113',ambulance:'118',fire:'115',tourist:'039-039-039',notes:'EU emergency: 112'},
  'Spain':{police:'091',ambulance:'061',fire:'080',tourist:'902-102-112',notes:'EU emergency: 112'},
  'Germany':{police:'110',ambulance:'112',fire:'112',tourist:'030-25-00-23-33',notes:'EU emergency: 112'},
  'United Kingdom':{police:'999',ambulance:'999',fire:'999',tourist:'0800-789-030',notes:'Non-emergency: 101'},
  'Greece':{police:'100',ambulance:'166',fire:'199',tourist:'171',notes:'Tourist Police: 171'},
  'Portugal':{police:'112',ambulance:'112',fire:'112',tourist:'800-296-296',notes:'EU emergency: 112'},
  'USA':{police:'911',ambulance:'911',fire:'911',tourist:'1-800-723-4357',notes:'National tourist helpline'},
  'Canada':{police:'911',ambulance:'911',fire:'911',tourist:'1-800-267-6788',notes:'Varies by province'},
  'UAE':{police:'999',ambulance:'998',fire:'997',tourist:'800-4438',notes:'Dubai Tourism: 800-34448'},
  'Turkey':{police:'155',ambulance:'112',fire:'110',tourist:'0212-518-1802',notes:'Istanbul tourist police'},
  'Egypt':{police:'122',ambulance:'123',fire:'180',tourist:'126',notes:'Tourist police: 126'},
  'Australia':{police:'000',ambulance:'000',fire:'000',tourist:'1300-888-300',notes:'Non-emergency: 131-444'},
  'New Zealand':{police:'111',ambulance:'111',fire:'111',tourist:'0800-100-715',notes:'Non-emergency: *555'},
};

const phrasebook = {
  'Japan':{language:'Japanese',phrases:[{en:'Hello',local:'Konnichiwa',phonetic:'Kon-nee-chee-wah'},{en:'Thank you',local:'Arigatou',phonetic:'Ah-ree-gah-toh'},{en:'Excuse me',local:'Sumimasen',phonetic:'Soo-mee-mah-sen'},{en:'How much?',local:'Ikura desu ka?',phonetic:'Ee-koo-rah des-kah'},{en:'Help!',local:'Tasukete!',phonetic:'Tah-soo-keh-teh'},{en:'Hospital',local:'Byouin',phonetic:'Byoh-een'},{en:'Police',local:'Keisatsu',phonetic:'Kay-sah-tsoo'}]},
  'Thailand':{language:'Thai',phrases:[{en:'Hello',local:'Sawasdee',phonetic:'Sah-wah-dee'},{en:'Thank you',local:'Khob khun',phonetic:'Kohb-koon'},{en:'How much?',local:'Thao rai?',phonetic:'Tao-rye'},{en:'Help!',local:'Chuay duay!',phonetic:'Choo-ay-doo-ay'},{en:'Hospital',local:'Rong phayaban',phonetic:'Rong-pah-yah-ban'},{en:'Police',local:'Tamruat',phonetic:'Tam-roo-at'}]},
  'Vietnam':{language:'Vietnamese',phrases:[{en:'Hello',local:'Xin chào',phonetic:'Sin-chow'},{en:'Thank you',local:'Cảm ơn',phonetic:'Gam-un'},{en:'How much?',local:'Bao nhiêu?',phonetic:'Bow-nyew'},{en:'Help!',local:'Cứu tôi!',phonetic:'Cuu-toy'},{en:'Hospital',local:'Bệnh viện',phonetic:'Bayn-vyen'},{en:'Police',local:'Cảnh sát',phonetic:'Kahn-sat'}]},
  'South Korea':{language:'Korean',phrases:[{en:'Hello',local:'Annyeonghaseyo',phonetic:'An-nyong-ha-say-yo'},{en:'Thank you',local:'Gamsahamnida',phonetic:'Gam-sah-ham-nee-da'},{en:'How much?',local:'Eolmaeyo?',phonetic:'Ul-may-yo'},{en:'Help!',local:'Dowa juseyo!',phonetic:'Do-wah joo-say-yo'},{en:'Hospital',local:'Byeongwon',phonetic:'Byung-won'},{en:'Police',local:'Gyeongchal',phonetic:'Kyung-chal'}]},
  'France':{language:'French',phrases:[{en:'Hello',local:'Bonjour',phonetic:'Bon-zhoor'},{en:'Thank you',local:'Merci',phonetic:'Mehr-see'},{en:'How much?',local:'Combien?',phonetic:'Com-byeh'},{en:'Help!',local:'Au secours!',phonetic:'Oh-suh-koor'},{en:'Hospital',local:'Hôpital',phonetic:'Oh-pee-tal'},{en:'Police',local:'Police',phonetic:'Poh-lees'}]},
  'Italy':{language:'Italian',phrases:[{en:'Hello',local:'Ciao',phonetic:'Chow'},{en:'Thank you',local:'Grazie',phonetic:'Grah-tsyeh'},{en:'How much?',local:'Quanto costa?',phonetic:'Kwan-toh kos-tah'},{en:'Help!',local:'Aiuto!',phonetic:'Ah-yoo-toh'},{en:'Hospital',local:'Ospedale',phonetic:'Os-peh-dah-leh'},{en:'Police',local:'Polizia',phonetic:'Poh-lee-tsyah'}]},
  'Spain':{language:'Spanish',phrases:[{en:'Hello',local:'Hola',phonetic:'Oh-lah'},{en:'Thank you',local:'Gracias',phonetic:'Grah-syahs'},{en:'How much?',local:'¿Cuánto cuesta?',phonetic:'Kwan-toh kwes-tah'},{en:'Help!',local:'¡Ayuda!',phonetic:'Ah-yoo-dah'},{en:'Hospital',local:'Hospital',phonetic:'Os-pee-tal'},{en:'Police',local:'Policía',phonetic:'Poh-lee-see-ah'}]},
  'Germany':{language:'German',phrases:[{en:'Hello',local:'Guten Tag',phonetic:'Goo-ten tahk'},{en:'Thank you',local:'Danke',phonetic:'Dahn-keh'},{en:'How much?',local:'Wie viel?',phonetic:'Vee-feel'},{en:'Help!',local:'Hilfe!',phonetic:'Heel-feh'},{en:'Hospital',local:'Krankenhaus',phonetic:'Kran-ken-hows'},{en:'Police',local:'Polizei',phonetic:'Poh-lee-tsye'}]},
  'China':{language:'Mandarin',phrases:[{en:'Hello',local:'你好',phonetic:'Nǐ hǎo'},{en:'Thank you',local:'谢谢',phonetic:'Xiè xiè'},{en:'How much?',local:'多少钱?',phonetic:'Duō shǎo qián'},{en:'Help!',local:'救命!',phonetic:'Jiù mìng'},{en:'Hospital',local:'医院',phonetic:'Yī yuàn'},{en:'Police',local:'警察',phonetic:'Jǐng chá'}]},
  'UAE':{language:'Arabic',phrases:[{en:'Hello',local:'مرحبا',phonetic:'Mar-ha-ba'},{en:'Thank you',local:'شكراً',phonetic:'Shuk-ran'},{en:'How much?',local:'بكم هذا?',phonetic:'Bi-kam ha-tha'},{en:'Help!',local:'مساعدة!',phonetic:'Mu-sa-a-da'},{en:'Hospital',local:'مستشفى',phonetic:'Mus-tash-fa'},{en:'Police',local:'شرطة',phonetic:'Shur-ta'}]},
};

const plugData = {
  'Japan':{type:'A/B',voltage:'100V',frequency:'50/60Hz',notes:'Unique 100V. US plugs fit but check voltage.'},
  'Thailand':{type:'A/B/C',voltage:'220V',frequency:'50Hz',notes:'Universal adaptors work well.'},
  'Indonesia':{type:'C/F',voltage:'220V',frequency:'50Hz',notes:'European plug type. Bring adaptor.'},
  'France':{type:'C/E',voltage:'230V',frequency:'50Hz',notes:'Standard European plug.'},
  'United Kingdom':{type:'G',voltage:'230V',frequency:'50Hz',notes:'3-pin rectangular UK plug.'},
  'USA':{type:'A/B',voltage:'120V',frequency:'60Hz',notes:'110-120V standard.'},
  'Australia':{type:'I',voltage:'230V',frequency:'50Hz',notes:'Unique Type I plug.'},
  'UAE':{type:'G',voltage:'220V',frequency:'50Hz',notes:'Same as UK plug.'},
  'India':{type:'C/D/M',voltage:'230V',frequency:'50Hz',notes:'Bring universal adaptor.'},
  'Singapore':{type:'G',voltage:'230V',frequency:'50Hz',notes:'Same as UK plug.'},
};

const bestTimeData = {
  'Japan':{best:['March–May','Oct–Nov'],avoid:['Jul–Aug (hot/humid)'],events:['Cherry Blossom (Mar–Apr)','Autumn Foliage (Nov)'],climate:'Temperate, 4 seasons'},
  'Thailand':{best:['Nov–Feb'],avoid:['Jun–Oct (monsoon)'],events:['Songkran (Apr)','Loy Krathong (Nov)'],climate:'Tropical'},
  'Indonesia':{best:['Apr–Oct'],avoid:['Nov–Mar (wet season)'],events:['Nyepi Day (Mar)','Bali Arts Festival (Jun–Jul)'],climate:'Tropical'},
  'France':{best:['Apr–Jun','Sep–Oct'],avoid:['Jul–Aug (crowds)'],events:['Bastille Day (Jul 14)','Tour de France (Jul)'],climate:'Temperate'},
  'Italy':{best:['Apr–Jun','Sep–Oct'],avoid:['Jul–Aug (hot & crowded)'],events:['Venice Carnival (Feb)','Palio di Siena (Jul)'],climate:'Mediterranean'},
  'United Kingdom':{best:['May–Sep'],avoid:['Nov–Feb (cold & rainy)'],events:['Wimbledon (Jun–Jul)','Edinburgh Fringe (Aug)'],climate:'Temperate, rainy'},
  'USA':{best:['Apr–Jun','Sep–Oct'],avoid:['Varies by region'],events:['Thanksgiving (Nov)','4th of July','SXSW (Mar)'],climate:'Extremely varied'},
  'Australia':{best:['Sep–Nov','Mar–May'],avoid:['Dec–Feb (very hot inland)'],events:['Sydney NYE (Dec 31)','Melbourne Cup (Nov)'],climate:'Reverse seasons'},
  'UAE':{best:['Oct–Apr'],avoid:['Jun–Sep (40°C+)'],events:['Dubai Shopping Festival (Jan–Feb)','National Day (Dec 2)'],climate:'Desert'},
};

const exchangeRates = {'USD':1,'EUR':0.92,'GBP':0.79,'JPY':149,'THB':35,'KRW':1320,'SGD':1.34,'AUD':1.53,'CAD':1.36,'CHF':0.89,'CNY':7.24,'INR':83,'MYR':4.7,'PHP':56,'VND':24500,'IDR':15600,'AED':3.67,'TRY':32,'EGP':31,'MXN':17,'BRL':4.97,'ZAR':19,'NZD':1.63};

// Visa database: visaDB[passportCountry][destinationCountry]
const visaDB = {
  'Malaysia': {
    'Japan':'Visa Free — 30 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 30 days',
    'Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 30 days','South Korea':'Visa Free — 90 days',
    'Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30, 30 days','Laos':'Visa on Arrival — $30, 30 days',
    'China':'Visa Free — 15 days (2024 policy)','India':'e-Visa required — $25, apply 4 days ahead',
    'France':'Schengen Visa Required','Italy':'Schengen Visa Required','Spain':'Schengen Visa Required',
    'Germany':'Schengen Visa Required','United Kingdom':'Visa Required — apply at UK embassy',
    'Greece':'Schengen Visa Required','Portugal':'Schengen Visa Required','Netherlands':'Schengen Visa Required',
    'Austria':'Schengen Visa Required','Switzerland':'Schengen Visa Required',
    'USA':'Visa Required — B2 Tourist Visa, apply at US embassy','Canada':'eTA Required — CAD $7 online',
    'Australia':'ETA Required — AUD $20 online','New Zealand':'NZeTA Required — NZD $17 online',
    'UAE':'Visa on Arrival — Free, 30 days','Turkey':'e-Visa — $20 online','Egypt':'Visa on Arrival — $25',
    'Morocco':'Visa Free — 90 days','Jordan':'Visa on Arrival — $56','South Africa':'Visa Free — 30 days',
    'Brazil':'Visa Free — 90 days','Mexico':'Visa Free — 180 days','Peru':'Visa Free — 90 days',
  },
  'Singapore': {
    'Japan':'Visa Free — 90 days','Thailand':'Visa Free — 30 days','Malaysia':'Visa Free — 30 days',
    'Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 30 days','South Korea':'Visa Free — 90 days',
    'Philippines':'Visa Free — 30 days','Cambodia':'Visa Free — 30 days','China':'Visa Free — 15 days',
    'India':'e-Visa — $25 online','France':'Visa Free — 90 days (Schengen)','Italy':'Visa Free — 90 days (Schengen)',
    'Germany':'Visa Free — 90 days (Schengen)','United Kingdom':'Visa Free — 6 months',
    'USA':'Visa Free (ESTA) — $14 online','Canada':'eTA Required — CAD $7','Australia':'ETA — AUD $20 online',
    'UAE':'Visa Free — 90 days','Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25',
    'South Africa':'Visa Free — 30 days','Morocco':'Visa Free — 90 days',
  },
  'Indonesia': {
    'Japan':'Visa Free — 30 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 30 days',
    'Malaysia':'Visa Free — 30 days','Vietnam':'Visa Free — 30 days','South Korea':'Visa Free — 30 days',
    'Philippines':'Visa Free — 59 days','Cambodia':'Visa on Arrival — $30','Laos':'Visa on Arrival — $30',
    'China':'Visa Required','India':'e-Visa — $25','France':'Schengen Visa Required',
    'Germany':'Schengen Visa Required','United Kingdom':'Visa Required','USA':'Visa Required — B2 Visa',
    'Australia':'ETA Required — AUD $20','UAE':'Visa on Arrival — Free 30 days',
    'Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25','Saudi Arabia':'Visa on Arrival',
  },
  'Thailand': {
    'Japan':'Visa Free — 30 days','Malaysia':'Visa Free — 30 days','Singapore':'Visa Free — 30 days',
    'Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 30 days','South Korea':'Visa Free — 90 days',
    'Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30','Laos':'Visa on Arrival — $30',
    'China':'Visa Free — 15 days','India':'e-Visa — $25','France':'Schengen Visa Required',
    'United Kingdom':'Visa Required','USA':'Visa Required — B2 Visa','Australia':'ETA Required',
    'UAE':'Visa Free — 30 days','Turkey':'Visa Free — 30 days','Egypt':'Visa on Arrival — $25',
  },
  'India': {
    'Japan':'Visa Required — apply at Japanese embassy','Thailand':'Visa on Arrival — 15 days free',
    'Singapore':'Visa Required — apply online','Malaysia':'Visa Free — 30 days',
    'Indonesia':'Visa on Arrival — $35','Vietnam':'e-Visa — $25','South Korea':'Visa Required',
    'Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30','Laos':'Visa on Arrival — $30',
    'China':'Visa Required','France':'Schengen Visa Required','Italy':'Schengen Visa Required',
    'Germany':'Schengen Visa Required','United Kingdom':'Visa Required',
    'USA':'Visa Required — B1/B2 Visa','Canada':'Visa Required','Australia':'Visa Required — ETA not available',
    'UAE':'Visa on Arrival — Free 14 days','Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25',
    'South Africa':'Visa Required','Morocco':'Visa Required',
  },
  'Philippines': {
    'Japan':'Visa Required','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 30 days',
    'Malaysia':'Visa Free — 30 days','Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 21 days',
    'South Korea':'Visa Free — 59 days','Cambodia':'Visa on Arrival — $30','Laos':'Visa on Arrival — $30',
    'China':'Visa Required','India':'e-Visa — $25','France':'Schengen Visa Required',
    'United Kingdom':'Visa Required','USA':'Visa Required — B2 Visa','Australia':'Visa Required',
    'UAE':'Visa on Arrival — Free 30 days','Turkey':'e-Visa — $20',
  },
  'Vietnam': {
    'Japan':'Visa Required','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 30 days',
    'Malaysia':'Visa Free — 30 days','Indonesia':'Visa Free — 30 days','South Korea':'Visa Free — 45 days',
    'Philippines':'Visa Free — 21 days','Cambodia':'Visa Free — 30 days','Laos':'Visa Free — 30 days',
    'China':'Visa Required','France':'Schengen Visa Required','United Kingdom':'Visa Required',
    'USA':'Visa Required — B2 Visa','Australia':'Visa Required','UAE':'Visa Free — 30 days',
    'Turkey':'Visa Free — 30 days',
  },
  'USA': {
    'Japan':'Visa Free — 90 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 90 days',
    'Malaysia':'Visa Free — 90 days','Indonesia':'Visa Free — 30 days','Vietnam':'e-Visa — $25',
    'South Korea':'Visa Free — 90 days','Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30',
    'China':'Visa Required','India':'e-Visa — $25','France':'Visa Free — 90 days (Schengen)',
    'Italy':'Visa Free — 90 days (Schengen)','Germany':'Visa Free — 90 days (Schengen)',
    'United Kingdom':'Visa Free — 6 months','Australia':'ETA — AUD $20','New Zealand':'NZeTA — NZD $17',
    'UAE':'Visa Free — 90 days','Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25',
    'Morocco':'Visa Free — 90 days','South Africa':'Visa Free — 90 days','Brazil':'Visa Free — 90 days',
  },
  'United Kingdom': {
    'Japan':'Visa Free — 90 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 90 days',
    'Malaysia':'Visa Free — 90 days','Indonesia':'Visa Free — 30 days','Vietnam':'e-Visa — $25',
    'South Korea':'Visa Free — 90 days','Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30',
    'China':'Visa Required','India':'e-Visa — $25','France':'Visa Free — 90 days (Schengen)',
    'Italy':'Visa Free — 90 days (Schengen)','Germany':'Visa Free — 90 days (Schengen)',
    'Greece':'Visa Free — 90 days (Schengen)','Australia':'ETA — AUD $20','New Zealand':'Visa Free — 6 months',
    'UAE':'Visa Free — 90 days','Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25',
    'Morocco':'Visa Free — 90 days','South Africa':'Visa Free — 90 days',
  },
  'Australia': {
    'Japan':'Visa Free — 90 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 90 days',
    'Malaysia':'Visa Free — 90 days','Indonesia':'Visa Free — 30 days','Vietnam':'e-Visa — $25',
    'South Korea':'Visa Free — 90 days','Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30',
    'China':'Visa Required','India':'e-Visa — $25','France':'Visa Free — 90 days (Schengen)',
    'Italy':'Visa Free — 90 days (Schengen)','United Kingdom':'Visa Free — 6 months',
    'UAE':'Visa Free — 90 days','Turkey':'e-Visa — $20','Egypt':'Visa on Arrival — $25',
    'South Africa':'Visa Free — 90 days','New Zealand':'Visa Free — 90 days',
  },
  'China': {
    'Japan':'Visa Free — 15 days (2024)','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 96 hours transit',
    'Malaysia':'Visa Free — 30 days','Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 15 days',
    'South Korea':'Visa Free — 15 days (Jeju only)','Philippines':'Visa Free — 30 days',
    'Cambodia':'Visa on Arrival — $30','France':'Schengen Visa Required','Germany':'Schengen Visa Required',
    'United Kingdom':'Visa Required','USA':'Visa Required — B2 Visa','Australia':'Visa Required',
    'UAE':'Visa on Arrival — Free','Turkey':'e-Visa — $20',
  },
  'South Korea': {
    'Japan':'Visa Free — 90 days','Thailand':'Visa Free — 30 days','Singapore':'Visa Free — 90 days',
    'Malaysia':'Visa Free — 90 days','Indonesia':'Visa Free — 30 days','Vietnam':'Visa Free — 45 days',
    'Philippines':'Visa Free — 30 days','Cambodia':'Visa on Arrival — $30',
    'France':'Visa Free — 90 days (Schengen)','Germany':'Visa Free — 90 days (Schengen)',
    'United Kingdom':'Visa Free — 6 months','USA':'Visa Free (ESTA) — $14','Australia':'ETA — AUD $20',
    'UAE':'Visa Free — 90 days','Turkey':'Visa Free — 90 days',
  },
};

const allCountries = ['Afghanistan','Albania','Algeria','Argentina','Armenia','Australia','Austria','Azerbaijan','Bahrain','Bangladesh','Belgium','Bolivia','Brazil','Bulgaria','Cambodia','Canada','Chile','China','Colombia','Croatia','Cuba','Cyprus','Czech Republic','Denmark','Ecuador','Egypt','Estonia','Ethiopia','Fiji','Finland','France','Germany','Ghana','Greece','Guatemala','Hong Kong','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kuwait','Laos','Latvia','Lebanon','Lithuania','Luxembourg','Malaysia','Maldives','Malta','Mexico','Moldova','Mongolia','Morocco','Myanmar','Nepal','Netherlands','New Zealand','Nigeria','Norway','Oman','Pakistan','Panama','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia','Saudi Arabia','Senegal','Serbia','Singapore','Slovakia','Slovenia','South Africa','South Korea','Spain','Sri Lanka','Sweden','Switzerland','Taiwan','Tanzania','Thailand','Tunisia','Turkey','UAE','Uganda','Ukraine','United Kingdom','Uruguay','USA','Uzbekistan','Venezuela','Vietnam','Yemen','Zimbabwe'].sort();

const API_BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:3001').replace(/\/$/, '');
const ariaAvatarSrc = '/aria-avatar.svg';

export default function HelixTravel() {
  const [tab, setTab] = useState('plan');
  const [step, setStep] = useState('form');
  // Form state
  const [originCountry, setOriginCountry] = useState('');
  const [destCountry, setDestCountry] = useState('');
  const [destCity, setDestCity] = useState('');
  const [cities, setCities] = useState([]);
  const [duration, setDuration] = useState('');
  const [travelers, setTravelers] = useState('1');
  const [interests, setInterests] = useState([]);
  const [dietary, setDietary] = useState([]);
  // Result state
  const [itinerary, setItinerary] = useState(null);
  const [, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rawResp, setRawResp] = useState('');
  // Expanded sections
  const [expBudget, setExpBudget] = useState(true);
  const [expHotels, setExpHotels] = useState(true);
  const [expVisa, setExpVisa] = useState(true);
  const [expWeather, setExpWeather] = useState(false);
  const [expTransport, setExpTransport] = useState(false);
  const [expEmergency, setExpEmergency] = useState(false);
  const [expPacking, setExpPacking] = useState(false);
  const [expDays, setExpDays] = useState({0:true});
  const [notes, setNotes] = useState({});
  const [ratings, setRatings] = useState({});
  // Tab-specific
  const [emergencyFilter, setEmergencyFilter] = useState('');
  const [phraseCountry, setPhraseCountry] = useState('');
  const [plugCountry, setPlugCountry] = useState('');
  const [bestTimeCountry, setBestTimeCountry] = useState('');
  const [fromCcy, setFromCcy] = useState('USD');
  const [toCcy, setToCcy] = useState('JPY');
  const [amount, setAmount] = useState('100');
  const [visaPassport, setVisaPassport] = useState('');
  const [visaDestination, setVisaDestination] = useState('');

  const destCountries = Object.keys(countryToCities).sort();
  const cityOptions = destCountry ? countryToCities[destCountry] : [];
  const uniqueDestCountries = [...new Set(cities.map(c => c.country))];

  const interestOptions = ['Nature & Parks','Museums','Food Scene','Nightlife','Shopping','Historical Sites','Adventure Sports','Architecture','Religious Sites','Photography','Local Culture','Beaches'];
  const dietaryOptions = ['Vegetarian','Vegan','Gluten-Free','Halal','Kosher','Dairy-Free','Nut Allergy','Pescatarian'];

  const convert = () => {
    const r = (parseFloat(amount) / (exchangeRates[fromCcy]||1)) * (exchangeRates[toCcy]||1);
    return isNaN(r) ? '0.00' : r.toLocaleString('en-US',{maximumFractionDigits:2});
  };

  const addCity = () => {
    if (!destCountry || !destCity) return alert('Select country and city');
    if (cities.find(c => c.country===destCountry && c.city===destCity)) return alert('Already added');
    setCities([...cities, {country:destCountry, city:destCity}]);
    setDestCity('');
  };

  const removeCity = i => setCities(cities.filter((_,idx)=>idx!==i));

  const canGenerate = originCountry && cities.length > 0 && duration && interests.length > 0;

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const callAPI = async (body, retries = 3) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
      const res = await fetch(`${API_BASE_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (res.status === 429) {
        if (attempt < retries) {
          const waitSec = attempt * 15;
          setError(`Rate limited. Retrying in ${waitSec} seconds... (attempt ${attempt}/${retries})`);
          setStep('loading');
          await sleep(waitSec * 1000);
          setError('');
          continue;
        } else {
          throw new Error('Rate limit reached. Please wait 1 minute and try again.');
        }
      }

      if (!res.ok) {
        let message = `HTTP error: ${res.status}`;

        try {
          const errorData = await res.json();
          if (errorData?.error) {
            message = errorData.error;
          }
        } catch (_) {
          // Ignore JSON parse failures and keep the generic message.
        }

        throw new Error(message);
      }

      return res;
    }
  };

  const generate = async () => {
    if (!originCountry) return alert('Select your country of origin');
    if (!cities.length) return alert('Add at least one destination city');
    if (!duration) return alert('Select duration');
    if (!interests.length) return alert('Select at least one interest');

    setError(''); setRawResp(''); setLoading(true); setStep('loading');

    try {
      const res = await callAPI({
        originCountry,
        cities,
        duration,
        travelers,
        interests,
        dietary,
      });

      const json = await res.json();
      setRawResp(JSON.stringify(json, null, 2));

      if (!json.days || !Array.isArray(json.days) || json.days.length === 0) {
        throw new Error('Itinerary has no days. Please try again.');
      }

      setItinerary(json);
      setStep('result');

    } catch(err) {
      setError(err.message);
      setStep('error');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep('form'); setItinerary(null); setCities([]);
    setOriginCountry(''); setDestCountry(''); setDestCity('');
    setDuration(''); setTravelers('1'); setInterests([]); setDietary([]);
    setError(''); setRawResp('');
    setExpBudget(true); setExpHotels(true); setExpVisa(true);
    setExpWeather(false); setExpTransport(false); setExpEmergency(false);
    setExpPacking(false); setExpDays({0:true}); setNotes({}); setRatings({});
  };

  // Helix styles
  const S = {
    bg: {background:'linear-gradient(135deg,#050818 0%,#0d0a2e 50%,#0a0d1a 100%)'},
    card: {background:'rgba(13,10,46,0.85)', border:'1px solid rgba(124,58,237,0.25)'},
    cardPurple: {background:'rgba(124,58,237,0.1)', border:'1px solid rgba(124,58,237,0.35)'},
    btn: {background:'linear-gradient(135deg,#7c3aed,#4f46e5)', boxShadow:'0 0 20px rgba(124,58,237,0.45)', color:'white'},
    btnDim: {background:'rgba(51,65,85,0.6)', color:'rgba(148,163,184,0.5)'},
    select: {background:'rgba(20,15,60,0.9)', border:'1px solid rgba(124,58,237,0.4)', color:'white'},
    purple: {color:'#a78bfa'},
    glow: {boxShadow:'0 0 0 2px #7c3aed, 0 0 25px rgba(124,58,237,0.7)'},
  };

  const Card = ({children, style={}}) => (
    <div className="rounded-xl p-5" style={{...S.card, ...style}}>{children}</div>
  );

  const Accordion = ({title, expanded, onToggle, children}) => (
    <div className="rounded-xl overflow-hidden" style={S.card}>
      <button onClick={onToggle} className="w-full px-5 py-4 flex items-center justify-between hover:bg-purple-900/10 transition text-left">
        <span className="font-bold">{title}</span>
        <span style={S.purple}>{expanded?'▲':'▼'}</span>
      </button>
      {expanded && <div className="px-5 pb-5 pt-1 border-t" style={{borderColor:'rgba(124,58,237,0.2)'}}>{children}</div>}
    </div>
  );

  const SelectField = ({label, value, onChange, disabled, children}) => (
    <div>
      <label className="block text-xs mb-1" style={S.purple}>{label}</label>
      <select value={value} onChange={onChange} disabled={disabled}
        className="w-full rounded-lg px-4 py-3 disabled:opacity-40 focus:outline-none"
        style={S.select}>
        {children}
      </select>
    </div>
  );

  const tabs = [
    {id:'plan',label:'✈️ Plan'},
    {id:'visa',label:'🛂 Visa Check'},
    {id:'currency',label:'💱 Currency'},
    {id:'phrases',label:'🗣 Phrases'},
    {id:'plugs',label:'🔌 Plugs'},
    {id:'besttime',label:'📅 Best Time'},
    {id:'emergency',label:'🚨 SOS'},
  ];

  return (
    <div className="min-h-screen text-white" style={S.bg}>
      {/* Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full" style={{background:'radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 70%)',filter:'blur(60px)'}}/>
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full" style={{background:'radial-gradient(circle,rgba(79,70,229,0.15) 0%,transparent 70%)',filter:'blur(40px)'}}/>
      </div>

      {/* Header */}
      <div className="relative border-b px-5 py-4 flex items-center justify-between" style={{background:'rgba(5,8,24,0.92)',borderColor:'rgba(124,58,237,0.3)',backdropFilter:'blur(20px)'}}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)',boxShadow:'0 0 18px rgba(124,58,237,0.5)'}}>H</div>
          <div>
            <p className="text-lg font-bold" style={{background:'linear-gradient(90deg,#a78bfa,#818cf8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Helix</p>
            <p className="text-xs" style={{color:'rgba(167,139,250,0.6)'}}>AI Travel Intelligence</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs font-semibold" style={S.purple}>Aria</p>
            <p className="text-xs text-slate-500">AI Travel Guide</p>
          </div>
          <div className="w-11 h-11 rounded-full overflow-hidden" style={S.glow}>
            <img src={ariaAvatarSrc} alt="Aria" className="w-full h-full object-cover object-top"/>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-30 border-b overflow-x-auto" style={{background:'rgba(5,8,24,0.96)',borderColor:'rgba(124,58,237,0.2)',backdropFilter:'blur(20px)'}}>
        <div className="flex gap-1 px-4 py-2 min-w-max">
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              className="px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition"
              style={tab===t.id ? (t.id==='emergency'?{background:'linear-gradient(135deg,#dc2626,#991b1b)',color:'white'}:S.btn) : {color:'rgba(148,163,184,0.7)'}}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4 relative z-10">

        {/* ═══ VISA CHECK TAB ═══ */}
        {tab==='visa' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={S.purple}>🛂 Visa Requirement Checker</h2>
            <p className="text-sm text-slate-400">Check instantly if you need a visa based on your passport.</p>

            <SelectField label="Your Passport / Country of Origin" value={visaPassport} onChange={e=>setVisaPassport(e.target.value)}>
              <option value="">-- Select Your Country --</option>
              {allCountries.map(c=><option key={c} value={c}>{c}</option>)}
            </SelectField>

            <SelectField label="Destination Country" value={visaDestination} onChange={e=>setVisaDestination(e.target.value)}>
              <option value="">-- Select Destination --</option>
              {destCountries.map(c=><option key={c} value={c}>{c}</option>)}
            </SelectField>

            {visaPassport && visaDestination && (()=>{
              const result = visaDB[visaPassport]?.[visaDestination];
              const isFree = result?.toLowerCase().includes('free');
              const isArrival = result?.toLowerCase().includes('arrival') || result?.toLowerCase().includes('eta') || result?.toLowerCase().includes('evisa') || result?.toLowerCase().includes('e-visa');
              const isRequired = result?.toLowerCase().includes('required') && !isArrival;
              const color = isFree ? '#34d399' : isArrival ? '#fbbf24' : isRequired ? '#f87171' : '#a78bfa';
              const bg = isFree ? 'rgba(16,185,129,0.1)' : isArrival ? 'rgba(234,179,8,0.1)' : isRequired ? 'rgba(239,68,68,0.1)' : 'rgba(124,58,237,0.1)';
              const emoji = isFree ? '✅' : isArrival ? '🟡' : isRequired ? '❌' : '📋';
              return (
                <div className="rounded-2xl p-6 text-center" style={{background:bg, border:`2px solid ${color}40`}}>
                  <p className="text-4xl mb-3">{emoji}</p>
                  <p className="text-xs text-slate-400 mb-1">{visaPassport} → {visaDestination}</p>
                  <p className="text-xl font-bold mb-2" style={{color}}>{result || 'Check embassy — data not available'}</p>
                  {isFree && <p className="text-xs text-green-400">No visa needed! Just bring your passport.</p>}
                  {isArrival && <p className="text-xs text-yellow-400">Get visa at the airport on arrival. Bring cash.</p>}
                  {isRequired && <p className="text-xs text-red-400">Apply at the embassy before travelling. Allow processing time.</p>}
                  {!result && <p className="text-xs text-slate-400">Please verify with official embassy or iVisa.com</p>}
                </div>
              );
            })()}

            {visaPassport && visaDB[visaPassport] && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={S.purple}>All destinations for {visaPassport} passport</p>
                <div className="space-y-2">
                  {Object.entries(visaDB[visaPassport]).map(([dest, req])=>{
                    const isFree = req.toLowerCase().includes('free');
                    const isArrival = req.toLowerCase().includes('arrival') || req.toLowerCase().includes('eta') || req.toLowerCase().includes('evisa') || req.toLowerCase().includes('e-visa');
                    const color = isFree ? '#34d399' : isArrival ? '#fbbf24' : '#f87171';
                    const bg = isFree ? 'rgba(16,185,129,0.08)' : isArrival ? 'rgba(234,179,8,0.08)' : 'rgba(239,68,68,0.08)';
                    const emoji = isFree ? '✅' : isArrival ? '🟡' : '❌';
                    return (
                      <div key={dest} className="flex items-center justify-between rounded-lg px-4 py-3" style={{background:bg, border:`1px solid ${color}30`}}>
                        <div className="flex items-center gap-2">
                          <span>{emoji}</span>
                          <span className="text-sm font-semibold text-white">{dest}</span>
                        </div>
                        <span className="text-xs text-right max-w-48" style={{color}}>{req}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-500 text-center mt-3">⚠️ Verify with official embassy. Rules may change.</p>
              </div>
            )}
          </div>
        )}

        {/* ═══ CURRENCY ═══ */}
        {tab==='currency' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={S.purple}>💱 Currency Converter</h2>
            <Card>
              <label className="block text-xs mb-1 text-slate-400">Amount</label>
              <input type="number" value={amount} onChange={e=>setAmount(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-xl font-bold focus:outline-none mb-4" style={S.select}/>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <SelectField label="From" value={fromCcy} onChange={e=>setFromCcy(e.target.value)}>
                  {Object.keys(exchangeRates).map(c=><option key={c} value={c}>{c}</option>)}
                </SelectField>
                <SelectField label="To" value={toCcy} onChange={e=>setToCcy(e.target.value)}>
                  {Object.keys(exchangeRates).map(c=><option key={c} value={c}>{c}</option>)}
                </SelectField>
              </div>
              <div className="rounded-xl p-5 text-center" style={S.cardPurple}>
                <p className="text-slate-400 text-sm">{amount} {fromCcy} =</p>
                <p className="text-4xl font-bold my-1" style={S.purple}>{convert()}</p>
                <p className="text-slate-400">{toCcy}</p>
              </div>
              <p className="text-xs text-slate-500 text-center mt-3">* Approximate rates. Check live rates before travel.</p>
            </Card>
          </div>
        )}

        {/* ═══ PHRASES ═══ */}
        {tab==='phrases' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={S.purple}>🗣 Phrasebook</h2>
            <SelectField label="Select Country" value={phraseCountry} onChange={e=>setPhraseCountry(e.target.value)}>
              <option value="">-- Select Country --</option>
              {Object.keys(phrasebook).sort().map(c=><option key={c} value={c}>{c}</option>)}
            </SelectField>
            {phraseCountry && phrasebook[phraseCountry] && (
              <div className="rounded-xl overflow-hidden" style={S.card}>
                <div className="px-5 py-3 border-b" style={{borderColor:'rgba(124,58,237,0.2)',background:'rgba(124,58,237,0.1)'}}>
                  <p className="font-bold" style={S.purple}>Language: {phrasebook[phraseCountry].language}</p>
                </div>
                <div className="divide-y" style={{borderColor:'rgba(124,58,237,0.1)'}}>
                  {phrasebook[phraseCountry].phrases.map((p,i)=>(
                    <div key={i} className="px-5 py-3 flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-white">{p.en}</p>
                        <p className="text-lg" style={S.purple}>{p.local}</p>
                        <p className="text-xs italic text-slate-400">{p.phonetic}</p>
                      </div>
                      {(p.en.includes('Help')||p.en.includes('Hospital')||p.en.includes('Police')) &&
                        <span className="text-xs px-2 py-1 rounded" style={{background:'rgba(220,38,38,0.2)',color:'#f87171'}}>🚨 Emergency</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══ PLUGS ═══ */}
        {tab==='plugs' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={S.purple}>🔌 Power & Plug Guide</h2>
            <SelectField label="Select Country" value={plugCountry} onChange={e=>setPlugCountry(e.target.value)}>
              <option value="">-- Select Country --</option>
              {Object.keys(plugData).sort().map(c=><option key={c} value={c}>{c}</option>)}
            </SelectField>
            {plugCountry && plugData[plugCountry] && (
              <Card>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[['Plug Type',plugData[plugCountry].type],['Voltage',plugData[plugCountry].voltage],['Frequency',plugData[plugCountry].frequency]].map(([l,v])=>(
                    <div key={l} className="text-center rounded-lg p-3" style={S.cardPurple}>
                      <p className="text-xs text-slate-400 mb-1">{l}</p>
                      <p className="text-xl font-bold" style={S.purple}>{v}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-300">💡 {plugData[plugCountry].notes}</p>
              </Card>
            )}
          </div>
        )}

        {/* ═══ BEST TIME ═══ */}
        {tab==='besttime' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={S.purple}>📅 Best Time to Visit</h2>
            <SelectField label="Select Country" value={bestTimeCountry} onChange={e=>setBestTimeCountry(e.target.value)}>
              <option value="">-- Select Country --</option>
              {Object.keys(bestTimeData).sort().map(c=><option key={c} value={c}>{c}</option>)}
            </SelectField>
            {bestTimeCountry && bestTimeData[bestTimeCountry] && (() => {
              const b = bestTimeData[bestTimeCountry];
              return (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-4" style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.3)'}}>
                      <p className="text-xs text-green-400 mb-2">✅ Best Time</p>
                      {b.best.map((t,i)=><p key={i} className="text-sm text-green-300 font-semibold">{t}</p>)}
                    </div>
                    <div className="rounded-xl p-4" style={{background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.3)'}}>
                      <p className="text-xs text-red-400 mb-2">❌ Avoid</p>
                      {b.avoid.map((t,i)=><p key={i} className="text-sm text-red-300 font-semibold">{t}</p>)}
                    </div>
                  </div>
                  <Card>
                    <p className="text-xs text-slate-400 mb-1">🌤 Climate</p>
                    <p className="text-sm text-white">{b.climate}</p>
                  </Card>
                  <Card>
                    <p className="text-xs mb-3" style={S.purple}>🎉 Festivals & Events</p>
                    {b.events.map((e,i)=>(
                      <p key={i} className="text-sm text-slate-300 flex gap-2 mb-1"><span style={S.purple}>•</span>{e}</p>
                    ))}
                  </Card>
                </div>
              );
            })()}
          </div>
        )}

        {/* ═══ SOS ═══ */}
        {tab==='emergency' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold" style={{color:'#f87171'}}>🚨 Emergency Numbers</h2>
            <input type="text" placeholder="🔍 Search country..." value={emergencyFilter}
              onChange={e=>setEmergencyFilter(e.target.value)}
              className="w-full rounded-lg px-4 py-3 focus:outline-none" style={S.select}/>
            {Object.entries(emergencyNumbers)
              .filter(([c])=>c.toLowerCase().includes(emergencyFilter.toLowerCase()))
              .sort(([a],[b])=>a.localeCompare(b))
              .map(([country,e])=>(
                <div key={country} className="rounded-xl p-5" style={{background:'rgba(30,10,10,0.8)',border:'1px solid rgba(220,38,38,0.3)'}}>
                  <p className="font-bold text-red-300 mb-3">🏳️ {country}</p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {[['🚔 Police',e.police],['🚑 Ambulance',e.ambulance],['🚒 Fire',e.fire],['ℹ️ Tourist',e.tourist]].map(([l,n])=>(
                      <div key={l} className="rounded-lg p-3 text-center" style={{background:'rgba(220,38,38,0.15)'}}>
                        <p className="text-xs text-red-400">{l}</p>
                        <p className="text-2xl font-bold text-white">{n}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 rounded px-3 py-2" style={{background:'rgba(0,0,0,0.3)'}}>💡 {e.notes}</p>
                </div>
              ))
            }
          </div>
        )}

        {/* ═══ PLAN TAB ═══ */}
        {tab==='plan' && (
          <>
            {/* ── FORM ── */}
            {step==='form' && (
              <div className="space-y-4">

                {/* Aria greeting */}
                <div className="rounded-2xl p-4 flex items-center gap-4" style={S.cardPurple}>
                  <div className="w-14 h-14 rounded-full overflow-hidden shrink-0" style={S.glow}>
                    <img src={ariaAvatarSrc} alt="Aria" className="w-full h-full object-cover object-top"/>
                  </div>
                  <div>
                    <p className="font-bold" style={S.purple}>Hi! I'm Aria 👋</p>
                    <p className="text-sm text-slate-300 mt-0.5">Tell me where you're from and where you want to go — I'll plan everything for you!</p>
                  </div>
                </div>

                {/* Origin */}
                <div className="rounded-xl p-4 space-y-3" style={{background:'rgba(124,58,237,0.08)',border:'1px solid rgba(124,58,237,0.3)'}}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={S.purple}>🏠 Your Origin</p>
                  <SelectField label="Country of Origin / Passport Country *" value={originCountry} onChange={e=>setOriginCountry(e.target.value)}>
                    <option value="">-- Select Your Country --</option>
                    {allCountries.map(c=><option key={c} value={c}>{c}</option>)}
                  </SelectField>
                  {originCountry && (
                    <p className="text-xs rounded px-3 py-2" style={{background:'rgba(124,58,237,0.1)',color:'rgba(167,139,250,0.8)'}}>
                      ✈️ Visa requirements will be personalised for your <strong>{originCountry}</strong> passport
                    </p>
                  )}
                </div>

                {/* Destination */}
                <div className="rounded-xl p-4 space-y-3" style={{background:'rgba(79,70,229,0.06)',border:'1px solid rgba(124,58,237,0.2)'}}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={S.purple}>🌍 Your Destination(s)</p>
                  <SelectField label="Country" value={destCountry} onChange={e=>{setDestCountry(e.target.value);setDestCity('');}}>
                    <option value="">-- Select Country --</option>
                    {destCountries.map(c=><option key={c} value={c}>{c}</option>)}
                  </SelectField>
                  <SelectField label="City" value={destCity} onChange={e=>setDestCity(e.target.value)} disabled={!destCountry}>
                    <option value="">-- Select City --</option>
                    {cityOptions.map(c=><option key={c} value={c}>{c}</option>)}
                  </SelectField>
                  <button onClick={addCity}
                    className="w-full flex items-center justify-center gap-2 font-semibold py-2 rounded-lg transition"
                    style={S.btn}>
                    <Plus className="w-4 h-4"/> Add City to Route
                  </button>
                  {cities.length>0 && (
                    <div className="space-y-2 pt-1">
                      <p className="text-xs uppercase tracking-wide" style={S.purple}>Route — {cities.length} {cities.length===1?'city':'cities'}</p>
                      {cities.map((c,i)=>(
                        <div key={i} className="flex items-center justify-between rounded-lg px-4 py-2" style={{background:'rgba(124,58,237,0.15)',border:'1px solid rgba(124,58,237,0.25)'}}>
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>{i+1}</span>
                            <div><p className="font-semibold text-sm">{c.city}</p><p className="text-xs" style={S.purple}>{c.country}</p></div>
                          </div>
                          <button onClick={()=>removeCity(i)} className="text-red-400"><X className="w-4 h-4"/></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Live Visa Preview */}
                {originCountry && cities.length > 0 && (
                  <div className="rounded-xl p-4 space-y-2" style={{background:'rgba(13,10,46,0.9)', border:'1px solid rgba(124,58,237,0.3)'}}>
                    <p className="text-xs font-bold uppercase tracking-wider mb-3" style={S.purple}>🛂 Visa Requirements for {originCountry} Passport</p>
                    {[...new Set(cities.map(c=>c.country))].map(country => {
                      const req = visaDB[originCountry]?.[country];
                      const isFree = req?.toLowerCase().includes('free');
                      const isArrival = req?.toLowerCase().includes('arrival') || req?.toLowerCase().includes('eta') || req?.toLowerCase().includes('e-visa') || req?.toLowerCase().includes('evisa');
                      const isRequired = req && !isFree && !isArrival;
                      const color = isFree ? '#34d399' : isArrival ? '#fbbf24' : isRequired ? '#f87171' : '#a78bfa';
                      const bg = isFree ? 'rgba(16,185,129,0.1)' : isArrival ? 'rgba(234,179,8,0.1)' : isRequired ? 'rgba(239,68,68,0.1)' : 'rgba(124,58,237,0.1)';
                      const emoji = isFree ? '✅' : isArrival ? '🟡' : isRequired ? '❌' : '❓';
                      return (
                        <div key={country} className="rounded-lg px-4 py-3" style={{background:bg, border:`1px solid ${color}30`}}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{emoji}</span>
                              <p className="font-semibold text-white">{country}</p>
                            </div>
                          </div>
                          <p className="text-sm mt-1 font-medium" style={{color}}>{req || 'Check embassy — data not available'}</p>
                        </div>
                      );
                    })}
                    <p className="text-xs text-slate-500 pt-1">⚠️ Always verify with official embassy before travel</p>
                  </div>
                )}

                {/* Trip details */}
                <div className="rounded-xl p-4 space-y-3" style={S.card}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={S.purple}>📋 Trip Details</p>
                  <SelectField label="Duration *" value={duration} onChange={e=>setDuration(e.target.value)}>
                    <option value="">-- Select Days --</option>
                    {[1,2,3,4,5,6,7,10,14,21,30].map(d=><option key={d} value={d}>{d} {d===1?'day':'days'}</option>)}
                  </SelectField>
                  <SelectField label="Travelers" value={travelers} onChange={e=>setTravelers(e.target.value)}>
                    {[1,2,3,4,5,6,8,10].map(n=><option key={n} value={n}>{n} {n===1?'person':'people'}</option>)}
                  </SelectField>
                </div>

                {/* Interests */}
                <div className="rounded-xl p-4" style={S.card}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-3" style={S.purple}>🎯 Interests *</p>
                  <div className="grid grid-cols-2 gap-1">
                    {interestOptions.map(item=>(
                      <label key={item} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-purple-900/10">
                        <input type="checkbox" checked={interests.includes(item)}
                          onChange={e=>setInterests(e.target.checked?[...interests,item]:interests.filter(i=>i!==item))}
                          className="w-4 h-4 accent-violet-500"/>
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dietary */}
                <div className="rounded-xl p-4" style={S.card}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-3" style={S.purple}>🍽 Dietary (Optional)</p>
                  <div className="grid grid-cols-2 gap-1">
                    {dietaryOptions.map(item=>(
                      <label key={item} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-purple-900/10">
                        <input type="checkbox" checked={dietary.includes(item)}
                          onChange={e=>setDietary(e.target.checked?[...dietary,item]:dietary.filter(d=>d!==item))}
                          className="w-4 h-4 accent-purple-500"/>
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button onClick={generate}
                  className="w-full font-bold py-4 rounded-xl text-lg transition"
                  style={S.btn}>
                  ✈️ Generate My Itinerary with Aria
                </button>
                {!canGenerate && <p className="text-xs text-center text-slate-500">Fill all required (*) fields to generate</p>}
              </div>
            )}

            {/* ── LOADING ── */}
            {step==='loading' && (
              <div className="flex flex-col items-center justify-center gap-6 py-20">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full overflow-hidden" style={{boxShadow:'0 0 0 3px #7c3aed,0 0 40px rgba(124,58,237,0.8)'}}>
                    <img src={ariaAvatarSrc} alt="Aria" className="w-full h-full object-cover object-top"/>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                    <Loader className="w-4 h-4 animate-spin text-white"/>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold" style={S.purple}>
                    {error ? error : 'Aria is planning your trip...'}
                  </p>
                  {!error && <p className="text-sm text-slate-400 mt-1">Optimising route across {cities.length} {cities.length===1?'city':'cities'}</p>}
                  {!error && <p className="text-xs text-slate-500 mt-1">This may take 15–30 seconds</p>}
                  {error && <p className="text-xs text-slate-500 mt-1">Please wait...</p>}
                </div>
                <div className="flex gap-2">{[0,1,2].map(i=><div key={i} className="w-2 h-2 rounded-full animate-pulse" style={{background:'#7c3aed',animationDelay:`${i*0.2}s`}}/>)}</div>
              </div>
            )}

            {/* ── ERROR ── */}
            {step==='error' && (
              <div className="space-y-4">
                <div className="rounded-xl p-5" style={{background:'rgba(30,5,5,0.8)',border:'1px solid rgba(220,38,38,0.4)'}}>
                  <p className="font-bold text-red-300 mb-2">❌ Error Generating Itinerary</p>
                  <p className="text-sm text-red-200">{error}</p>
                  {rawResp && <div className="mt-3 rounded p-3" style={{background:'rgba(0,0,0,0.4)'}}><p className="text-xs text-slate-400 mb-1">API Response:</p><p className="text-xs text-slate-300 font-mono break-all max-h-36 overflow-y-auto">{rawResp}</p></div>}
                </div>
                <button onClick={reset} className="w-full font-bold py-3 rounded-xl" style={S.btn}>Try Again</button>
              </div>
            )}

            {/* ── RESULTS ── */}
            {step==='result' && itinerary && (
              <div className="space-y-4">

                {/* Hero */}
                <div className="rounded-2xl p-5" style={{background:'linear-gradient(135deg,rgba(124,58,237,0.2),rgba(79,70,229,0.1))',border:'1px solid rgba(124,58,237,0.4)'}}>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{boxShadow:'0 0 0 2px #7c3aed,0 0 12px rgba(124,58,237,0.6)'}}>
                      <img src={ariaAvatarSrc} alt="Aria" className="w-full h-full object-cover object-top"/>
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={S.purple}>Aria's Recommendation</p>
                      <h2 className="text-xl font-bold">{itinerary.title}</h2>
                      <p className="text-sm text-slate-300 mt-1">{itinerary.overview}</p>
                      {itinerary.route && <p className="text-xs mt-2" style={{color:'rgba(167,139,250,0.6)'}}>📍 {itinerary.route}</p>}
                    </div>
                  </div>
                  <button onClick={()=>window.print()} className="w-full py-2 rounded-lg text-sm font-semibold" style={{background:'rgba(124,58,237,0.2)',border:'1px solid rgba(124,58,237,0.4)',color:'#a78bfa'}}>
                    🖨️ Print / Save as PDF
                  </button>
                </div>

                {/* Budget */}
                {itinerary.budget && (
                  <Accordion title="💰 Budget Estimate" expanded={expBudget} onToggle={()=>setExpBudget(!expBudget)}>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {[['Total Estimate',itinerary.budget.totalEstimate],['Per Person/Day',itinerary.budget.perPersonPerDay]].map(([l,v])=>(
                        <div key={l} className="rounded-xl p-4 text-center" style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.25)'}}>
                          <p className="text-xs text-green-400 mb-1">{l}</p>
                          <p className="text-2xl font-bold text-green-300">{v}</p>
                        </div>
                      ))}
                    </div>
                    {itinerary.budget.breakdown && (
                      <div className="space-y-2 mb-3">
                        {[['🏨 Accommodation','accommodation','#fbbf24'],['🍽 Food','food','#f97316'],['🚌 Transport','transport','#60a5fa'],['🎭 Activities','activities','#a78bfa'],['🔧 Misc','misc','#94a3b8']].map(([l,k,c])=>
                          itinerary.budget.breakdown[k] ? (
                            <div key={k} className="flex justify-between items-center rounded-lg px-4 py-2" style={{background:'rgba(255,255,255,0.04)'}}>
                              <div className="flex items-center gap-3"><div className="w-2 h-6 rounded-full" style={{background:c}}/><span className="text-sm text-slate-300">{l}</span></div>
                              <span className="text-sm font-bold text-green-300">{itinerary.budget.breakdown[k]}</span>
                            </div>
                          ):null
                        )}
                      </div>
                    )}
                    {itinerary.budget.tips?.map((t,i)=><p key={i} className="text-xs text-slate-300 flex gap-2 mb-1"><span className="text-green-400">💡</span>{t}</p>)}
                  </Accordion>
                )}

                {/* Hotels */}
                {itinerary.hotels?.length>0 && (
                  <Accordion title="🏨 Hotel Recommendations" expanded={expHotels} onToggle={()=>setExpHotels(!expHotels)}>
                    <div className="space-y-4">
                      {itinerary.hotels.map((h,i)=>(
                        <div key={i} className="rounded-xl p-4" style={{background:'rgba(234,179,8,0.06)',border:'1px solid rgba(234,179,8,0.2)'}}>
                          <div className="flex justify-between mb-2">
                            <div><p className="font-bold text-yellow-300">{h.name}</p><p className="text-xs text-slate-400">📍 {h.city}</p></div>
                            <div className="text-right"><p className="text-yellow-400">{'⭐'.repeat(h.stars||4)}</p>{h.pricePerNight&&<p className="text-xs text-green-300">{h.pricePerNight}/night</p>}</div>
                          </div>
                          {h.address&&<p className="text-xs rounded px-2 py-1 mb-2" style={{background:'rgba(234,179,8,0.1)',color:'#fcd34d'}}>🏠 {h.address}</p>}
                          {h.highlights&&<p className="text-sm text-slate-300 mb-2">✨ {h.highlights}</p>}
                          <div className="flex gap-2 flex-wrap">
                            {h.phone&&<span className="text-xs px-2 py-1 rounded text-slate-300" style={{background:'rgba(255,255,255,0.06)'}}>📞 {h.phone}</span>}
                            {h.website&&<span className="text-xs px-2 py-1 rounded text-blue-300" style={{background:'rgba(255,255,255,0.06)'}}>🌐 {h.website}</span>}
                          </div>
                        </div>
                      ))}
                      <p className="text-xs text-slate-500 text-center">💡 Book in advance for best rates</p>
                    </div>
                  </Accordion>
                )}

                {/* Visa — passport specific */}
                {itinerary.visaInfo?.length>0 && (
                  <Accordion title="🛂 Visa Requirements" expanded={expVisa} onToggle={()=>setExpVisa(!expVisa)}>
                    <div className="space-y-3">
                      <div className="rounded-lg px-4 py-2" style={{background:'rgba(124,58,237,0.1)',border:'1px solid rgba(124,58,237,0.25)'}}>
                        <p className="text-xs" style={S.purple}>🏠 Based on your <strong>{originCountry}</strong> passport</p>
                      </div>
                      {itinerary.visaInfo.map((v,i)=>{
                        const isFree = v.requirement?.toLowerCase().includes('free');
                        const isArrival = v.requirement?.toLowerCase().includes('arrival');
                        const color = isFree ? '#34d399' : isArrival ? '#fbbf24' : '#f87171';
                        const bg = isFree ? 'rgba(16,185,129,0.1)' : isArrival ? 'rgba(234,179,8,0.1)' : 'rgba(239,68,68,0.1)';
                        return (
                          <div key={i} className="rounded-xl p-4" style={{background:bg,border:`1px solid ${color}40`}}>
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-bold text-white">{v.destinationCountry}</p>
                              <span className="text-xs px-3 py-1 rounded-full font-bold" style={{background:`${color}20`,color,border:`1px solid ${color}50`}}>{v.requirement}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                              {v.duration&&<div><span className="text-slate-500">Duration: </span><span className="text-white">{v.duration}</span></div>}
                              {v.cost&&<div><span className="text-slate-500">Cost: </span><span className="text-green-300">{v.cost}</span></div>}
                              {v.processingTime&&<div><span className="text-slate-500">Processing: </span><span className="text-white">{v.processingTime}</span></div>}
                            </div>
                            {v.notes&&<p className="text-xs text-slate-400 rounded px-2 py-1" style={{background:'rgba(0,0,0,0.2)'}}>💡 {v.notes}</p>}
                          </div>
                        );
                      })}
                      <p className="text-xs text-slate-500 text-center">⚠️ Always verify with official embassy before travel</p>
                    </div>
                  </Accordion>
                )}

                {/* Weather */}
                {itinerary.weather?.length>0 && (
                  <Accordion title="🌤 Weather" expanded={expWeather} onToggle={()=>setExpWeather(!expWeather)}>
                    <div className="space-y-3">
                      {itinerary.weather.map((w,i)=>(
                        <div key={i} className="rounded-lg p-4" style={{background:'rgba(96,165,250,0.08)',border:'1px solid rgba(96,165,250,0.2)'}}>
                          <p className="font-semibold text-blue-300 mb-2">{w.city}</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div><span className="text-slate-400">Temp: </span><span className="text-blue-300">{w.temp}</span></div>
                            <div><span className="text-slate-400">Condition: </span><span className="text-blue-300">{w.condition}</span></div>
                          </div>
                          {w.tip&&<p className="text-xs text-slate-400 mt-2">💡 {w.tip}</p>}
                        </div>
                      ))}
                    </div>
                  </Accordion>
                )}

                {/* Transport */}
                {itinerary.transport?.length>0 && (
                  <Accordion title="🚌 Transport Between Cities" expanded={expTransport} onToggle={()=>setExpTransport(!expTransport)}>
                    <div className="space-y-3">
                      {itinerary.transport.map((t,i)=>(
                        <div key={i} className="rounded-lg p-4" style={{background:'rgba(96,165,250,0.06)',border:'1px solid rgba(96,165,250,0.2)'}}>
                          <p className="font-semibold text-blue-300 mb-2">{t.from} → {t.to}</p>
                          <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                            <div><span className="text-slate-400">Method: </span><span className="text-blue-200">{t.method}</span></div>
                            <div><span className="text-slate-400">Duration: </span><span className="text-blue-200">{t.duration}</span></div>
                            <div><span className="text-slate-400">Cost: </span><span className="text-green-300">{t.cost}</span></div>
                          </div>
                          {t.tip&&<p className="text-xs text-slate-400">💡 {t.tip}</p>}
                        </div>
                      ))}
                    </div>
                  </Accordion>
                )}

                {/* Emergency in results */}
                <Accordion title="🚨 Emergency Numbers" expanded={expEmergency} onToggle={()=>setExpEmergency(!expEmergency)}>
                  <div className="space-y-3">
                    {uniqueDestCountries.map(country=>{
                      const e = emergencyNumbers[country];
                      return e ? (
                        <div key={country} className="rounded-lg p-4" style={{background:'rgba(220,38,38,0.08)',border:'1px solid rgba(220,38,38,0.25)'}}>
                          <p className="font-bold text-red-300 mb-2">🏳️ {country}</p>
                          <div className="grid grid-cols-2 gap-2 mb-2">
                            {[['🚔 Police',e.police],['🚑 Ambulance',e.ambulance],['🚒 Fire',e.fire],['ℹ️ Tourist',e.tourist]].map(([l,n])=>(
                              <div key={l} className="rounded p-2 text-center" style={{background:'rgba(220,38,38,0.15)'}}>
                                <p className="text-xs text-red-400">{l}</p>
                                <p className="text-xl font-bold">{n}</p>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-slate-400">💡 {e.notes}</p>
                        </div>
                      ) : null;
                    })}
                  </div>
                </Accordion>

                {/* Packing */}
                <Accordion title="🎒 Packing List" expanded={expPacking} onToggle={()=>setExpPacking(!expPacking)}>
                  <div className="grid grid-cols-2 gap-1">
                    {['Passport & Documents','Travel Insurance','Medications','Phone & Charger','Power Adapter','Sunscreen','Comfortable Shoes','Light Jacket','Toiletries','Camera','Local Currency','Emergency Contacts','First Aid Kit','Reusable Water Bottle'].map((item,i)=>(
                      <label key={i} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-purple-900/10">
                        <input type="checkbox" className="w-4 h-4 accent-violet-500"/>
                        <span className="text-sm text-amber-200">{item}</span>
                      </label>
                    ))}
                  </div>
                </Accordion>

                {/* Days */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold" style={S.purple}>📅 Day-by-Day Itinerary</h3>
                  {itinerary.days.map((day,i)=>(
                    <div key={i} className="rounded-xl overflow-hidden" style={S.card}>
                      <button onClick={()=>setExpDays(prev=>({...prev,[i]:!prev[i]}))}
                        className="w-full px-5 py-4 flex items-center justify-between hover:bg-purple-900/10 transition">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>{day.day}</div>
                          <div className="text-left">
                            <p className="font-bold text-sm">{day.theme}</p>
                            {day.city&&<p className="text-xs" style={S.purple}>📍 {day.city}</p>}
                          </div>
                        </div>
                        <span style={S.purple}>{expDays[i]?'▲':'▼'}</span>
                      </button>
                      {expDays[i] && (
                        <div className="px-5 pb-5 pt-1 border-t space-y-3" style={{borderColor:'rgba(124,58,237,0.2)'}}>
                          {day.activities?.map((a,j)=>{
                            const key=`${i}-${j}`;
                            return (
                              <div key={j} className="rounded-lg p-4" style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(124,58,237,0.15)'}}>
                                <div className="flex justify-between items-start mb-1">
                                  <p className="font-semibold text-sm" style={S.purple}>{a.time} — {a.activity}</p>
                                  {a.estimatedCost&&<span className="text-xs text-green-300 rounded px-2 py-0.5" style={{background:'rgba(16,185,129,0.15)'}}>{a.estimatedCost}</span>}
                                </div>
                                <p className="text-sm text-slate-300">📍 {a.location}</p>
                                {a.address&&<p className="text-xs rounded px-2 py-1 mt-1" style={{background:'rgba(124,58,237,0.1)',color:'#a78bfa'}}>🏠 {a.address}</p>}
                                {a.travelTime&&<p className="text-xs text-slate-400 mt-1">🚶 {a.travelTime}</p>}
                                {a.description&&<p className="text-sm text-slate-400 mt-1">{a.description}</p>}
                                <div className="flex items-center gap-1 mt-3 pt-2 border-t" style={{borderColor:'rgba(124,58,237,0.15)'}}>
                                  <span className="text-xs text-slate-500 mr-1">Rate:</span>
                                  {[1,2,3,4,5].map(s=>(
                                    <button key={s} onClick={()=>setRatings(prev=>({...prev,[key]:s}))} className="text-base transition" style={{color:ratings[key]>=s?'#fbbf24':'rgba(100,116,139,0.5)'}}>★</button>
                                  ))}
                                </div>
                                <textarea placeholder="Add a note..." value={notes[key]||''} onChange={e=>setNotes(prev=>({...prev,[key]:e.target.value}))}
                                  className="w-full mt-2 rounded px-3 py-2 text-xs text-slate-300 placeholder-slate-600 resize-none focus:outline-none"
                                  style={{background:'rgba(0,0,0,0.2)',border:'1px solid rgba(124,58,237,0.15)'}} rows={2}/>
                              </div>
                            );
                          })}
                          {day.meals?.length>0 && (
                            <div>
                              <p className="text-xs uppercase tracking-wide mb-2" style={S.purple}>🍽 Dining</p>
                              {day.meals.map((m,j)=>(
                                <div key={j} className="rounded-lg p-3 mb-2" style={{background:'rgba(124,58,237,0.08)',border:'1px solid rgba(124,58,237,0.15)'}}>
                                  <div className="flex justify-between">
                                    <p className="font-semibold text-sm capitalize" style={S.purple}>{m.type} — {m.restaurant}</p>
                                    {m.estimatedCost&&<span className="text-xs text-green-300">{m.estimatedCost}</span>}
                                  </div>
                                  {m.address&&<p className="text-xs mt-1 rounded px-2 py-0.5" style={{background:'rgba(124,58,237,0.1)',color:'#a78bfa'}}>🏠 {m.address}</p>}
                                  <p className="text-sm text-slate-300 mt-1">{m.cuisine}</p>
                                  {m.dietaryNotes&&<p className="text-xs text-slate-400 mt-0.5">{m.dietaryNotes}</p>}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Tips */}
                {itinerary.tips?.length>0 && (
                  <Card>
                    <p className="font-bold mb-3" style={S.purple}>💡 Travel Tips</p>
                    {itinerary.tips.map((t,i)=>(
                      <p key={i} className="text-sm text-slate-300 flex gap-2 mb-2"><span style={S.purple}>•</span>{t}</p>
                    ))}
                  </Card>
                )}

                <button onClick={reset} className="w-full font-bold py-3 rounded-xl transition"
                  style={{background:'rgba(124,58,237,0.15)',border:'1px solid rgba(124,58,237,0.35)',color:'#a78bfa'}}>
                  Plan Another Trip with Aria
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
