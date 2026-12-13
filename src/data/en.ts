// English content. `key` is the slug of the Turkish counterpart in site.ts
// and is used to build hreflang pairs.
import { bolgeler as trBolgeler, type Hizmet, type Bolge } from './site';

const places = (key: string) => trBolgeler.find((b) => b.slug === key)!.mahalleler;

export const services: Hizmet[] = [
  {
    key: 'klima-montaji',
    slug: 'air-conditioner-installation',
    ad: 'Air Conditioner Installation',
    baslik: 'Air Conditioner Installation in North Cyprus',
    aciklama:
      'Split, floor-standing and multi-split air conditioner installation across North Cyprus, with vacuuming and leak testing on every job.',
    ozet: 'Split, floor-standing and multi-split systems, vacuumed and leak-tested.',
    giris: [
      'How efficiently an air conditioner runs, and how long it lasts, is largely decided on installation day. An indoor unit in the wrong spot cools the room unevenly; a system started up without being vacuumed keeps moisture inside its pipework and tends to lose its compressor within a few years.',
      'We start by looking at the size of the room, how much sun it gets and where the outdoor unit can sit. Then we run the copper pipework, pull a vacuum on the system, pressure-test it for leaks and only then start the unit and hand it over.',
    ],
    kapsam: [
      'Wall-mounted (split) installation',
      'Floor-standing and cassette units',
      'Multi-split systems',
      'Copper pipework, insulation and condensate drain',
      'Vacuuming and leak testing',
      'Outdoor unit brackets and anti-vibration mounts',
    ],
    surec: [
      { adim: 'Survey', detay: 'We agree the unit positions, the pipe route and the power supply with you.' },
      { adim: 'Installation', detay: 'Units are fixed; pipework, drain and wiring are connected.' },
      { adim: 'Vacuum and test', detay: 'The system is vacuumed and checked for leaks under pressure.' },
      { adim: 'Start-up', detay: 'We run the unit, measure the supply air temperature and show you the controls.' },
    ],
    sss: [
      {
        soru: 'How long does installation take?',
        cevap:
          'A standard split unit with a short pipe run usually takes a few hours. Long pipe runs or an outdoor unit that is hard to reach can add time.',
      },
      {
        soru: 'Why does the system need vacuuming?',
        cevap:
          'Vacuuming removes air and moisture from the pipework. Moisture left inside reacts with the refrigerant, lowers efficiency and shortens the life of the compressor.',
      },
      {
        soru: 'I bought the unit myself. Can you just install it?',
        cevap: 'Yes. We install units regardless of where you bought them.',
      },
    ],
    ek: [
      {
        baslik: 'Choosing the right capacity (BTU)',
        paragraflar: [
          'As a rough starting point: 9,000 BTU for a 12–15 m² room, 12,000 BTU for 20–25 m², 18,000 BTU for 30–35 m² and 24,000 BTU for living rooms over 40 m². In Cyprus, floor area alone is not enough. West-facing rooms, top floors under a flat roof and rooms with large glazing often need the next size up.',
          'An undersized unit never reaches temperature and runs flat out all day. An oversized one cools the room too quickly, cycles on and off and fails to remove humidity, leaving the room cold but clammy. That is why we prefer to size the unit after seeing the room.',
        ],
      },
    ],
  },
  {
    key: 'klima-bakimi',
    slug: 'air-conditioner-servicing',
    ad: 'Air Conditioner Servicing and Cleaning',
    baslik: 'Air Conditioner Servicing and Cleaning in North Cyprus',
    aciklama:
      'Annual air conditioner servicing in North Cyprus: filter and coil cleaning, drain clearing and refrigerant pressure check. Fixes smells, leaks and weak cooling.',
    ozet: 'Filter, coil and drain cleaning, plus refrigerant pressure and electrical checks.',
    giris: [
      'In Cyprus an air conditioner works most of the year: cooling through the long summer, heating in winter. Filters and coils collect dust, moisture and mould quickly. The result is a bad smell, weak airflow, water dripping indoors and a higher electricity bill.',
      'A service covers the indoor filters and evaporator coil, the fan, the drain tray and drain line, the outdoor condenser coil, and a check of refrigerant pressure and electrical connections. The aim is to bring the unit back as close as possible to its original airflow and cooling performance.',
    ],
    kapsam: [
      'Indoor filter and evaporator coil cleaning',
      'Fan and air outlet cleaning',
      'Drain tray and drain line clearing',
      'Outdoor (condenser) coil wash',
      'Refrigerant pressure and supply air temperature check',
      'Electrical connections and remote control check',
    ],
    surec: [
      { adim: 'Initial check', detay: 'We run the unit and note airflow, noise and any smell.' },
      { adim: 'Indoor unit', detay: 'Filters, coil, fan and drain tray are cleaned.' },
      { adim: 'Outdoor unit', detay: 'The condenser coil is washed; fan and connections are checked.' },
      { adim: 'Measurements', detay: 'Pressure and air temperature are measured and explained to you.' },
    ],
    sss: [
      {
        soru: 'How often should an air conditioner be serviced?',
        cevap:
          'At least once a year for home use, ideally in spring before the summer season. Units near the sea, in dusty locations or in business premises do better with two services a year.',
      },
      {
        soru: 'My air conditioner smells. Will a service fix it?',
        cevap:
          'The usual cause is mould and bacteria on the coil and in the drain tray. Cleaning both removes the smell in most cases.',
      },
      {
        soru: 'Is washing the filters myself enough?',
        cevap:
          'It helps, but it is not enough. The coil behind the filters, the fan and the drain line can only be cleaned with the unit opened up.',
      },
    ],
    ek: [
      {
        baslik: 'Does servicing affect the electricity bill?',
        paragraflar: [
          'Yes. An air conditioner moves heat from indoors to outdoors, and that exchange happens on the surface of its coils. When coils and filters are coated in dust, less air passes through, heat transfer suffers and the compressor has to run longer and at higher pressure for the same cooling.',
          'A clean unit reaches the set temperature sooner, and on inverter models the compressor drops to low speed earlier. On a unit that runs for hours every day through the summer, that difference shows up directly on the bill.',
        ],
      },
    ],
  },
  {
    key: 'klima-tamiri',
    slug: 'air-conditioner-repair',
    ad: 'Air Conditioner Repair',
    baslik: 'Air Conditioner Repair in North Cyprus',
    aciklama:
      'On-site fault finding and repair in North Cyprus for air conditioners that are not cooling, leaking water, noisy or showing an error code.',
    ozet: 'On-site diagnosis and repair: no cooling, water leaks, noise and error codes.',
    giris: [
      'Most faults show up in a handful of ways: the unit runs but does not cool, water drips from the indoor unit, the outdoor unit does not start, or an error code flashes on the display. The same symptom can come from a simple blockage or from a failed board or compressor.',
      'So we measure first: refrigerant pressure, current draw, sensors and board outputs. Once we know the cause, we explain what needs doing and what it will cost before starting the repair.',
    ],
    kapsam: [
      'Not cooling or not heating',
      'Water leaking from the indoor unit',
      'Outdoor unit not running; compressor and capacitor faults',
      'Control board and sensor faults',
      'Fan motor faults and unusual noise',
      'Inverter units showing error codes',
    ],
    surec: [
      { adim: 'Symptoms', detay: 'On the phone we take the brand and what you are seeing.' },
      { adim: 'Diagnosis', detay: 'We measure on site and find the source of the fault.' },
      { adim: 'Quote', detay: 'You are told the work and the cost before anything is repaired.' },
      { adim: 'Repair', detay: 'With your approval we repair the unit and test it running.' },
    ],
    sss: [
      {
        soru: 'My air conditioner runs but does not cool. Why?',
        cevap:
          'The most common causes are low refrigerant from a leak, dirty filters and coils, an outdoor fan or compressor that is not starting, and sensor faults. The exact cause is found by measurement.',
      },
      {
        soru: 'Water is dripping from the indoor unit. What should I do?',
        cevap:
          'Usually the drain line is blocked or the unit is not level. Switch the unit off to avoid water damage and call for service.',
      },
      {
        soru: 'Which brands do you repair?',
        cevap: 'We diagnose and repair split and inverter air conditioners of all brands.',
      },
    ],
    ek: [
      {
        baslik: 'Things to check before calling',
        paragraflar: [
          'Some problems are not faults. Check that the remote is in COOL mode and that its batteries are good; a remote left in heat or fan-only mode is one of the most common reasons for “not cooling”. Then look at the fuse box to see whether the air conditioner’s breaker has tripped.',
          'Take the filters out and look at them; a fully blocked filter can almost stop the airflow. Finally make sure nothing is covering the front of the outdoor unit. If none of this helps, switch the unit off rather than forcing it. That keeps a small fault from becoming a large one.',
        ],
      },
    ],
  },
  {
    key: 'klima-gaz-dolumu',
    slug: 'air-conditioner-regas',
    ad: 'Air Conditioner Regas',
    baslik: 'Air Conditioner Regas (R32 / R410A) in North Cyprus',
    aciklama:
      'R32 and R410A air conditioner regas in North Cyprus. Leak detection and repair first, then vacuum and a weighed refrigerant charge.',
    ozet: 'Leak detection, vacuum and a weighed R32 / R410A refrigerant charge.',
    giris: [
      'Refrigerant is not used up in normal operation; it circulates in a sealed circuit. If the charge is low, there is a leak. Topping up without finding and repairing the leak means facing the same problem again a few months later.',
      'That is why a regas starts with a leak check. Once the leak is repaired we vacuum the system and charge the quantity printed on the unit’s rating plate, weighed on a scale.',
    ],
    kapsam: [
      'Refrigerant pressure measurement',
      'Leak detection and repair',
      'System vacuuming',
      'R32 and R410A charging',
      'Weighed charge',
      'Performance test after charging',
    ],
    surec: [
      { adim: 'Measure', detay: 'Current pressure and supply air temperature are measured.' },
      { adim: 'Find the leak', detay: 'Joints and pipework are checked for leaks.' },
      { adim: 'Vacuum', detay: 'After the repair, air and moisture are removed by vacuum.' },
      { adim: 'Charge', detay: 'The correct refrigerant is weighed in to the manufacturer’s figure.' },
    ],
    sss: [
      {
        soru: 'Does an air conditioner need regassing every year?',
        cevap:
          'No. A healthy system does not lose refrigerant. If it needs gas every year, it has a leak, and the leak should be fixed first.',
      },
      {
        soru: 'How can I tell the gas is low?',
        cevap:
          'Weaker cooling, ice on the indoor coil or on the outdoor pipe connections, and a unit that runs constantly without cooling the room are typical signs.',
      },
      {
        soru: 'Which refrigerant does my unit use?',
        cevap:
          'It is printed on the outdoor unit’s rating plate. Most current inverter units use R32; the previous generation mostly used R410A. The two are not interchangeable.',
      },
    ],
    ek: [
      {
        baslik: 'What too little or too much refrigerant does',
        paragraflar: [
          'A unit running short of refrigerant ices up its indoor coil, loses airflow and overheats its compressor, because the compressor relies on returning refrigerant for cooling. Run like that for long enough, the compressor fails.',
          'Too much is just as harmful: system pressure rises, power consumption goes up and liquid refrigerant returning to the compressor can cause mechanical damage. So we do not charge by eye or by pressure alone; we weigh in the amount the manufacturer specifies.',
        ],
      },
    ],
  },
  {
    key: 'klima-sokme-takma',
    slug: 'air-conditioner-relocation',
    ad: 'Air Conditioner Removal and Relocation',
    baslik: 'Air Conditioner Removal and Relocation in North Cyprus',
    aciklama:
      'Moving home or renovating? Air conditioner removal and refitting in North Cyprus, with pump-down, safe removal and vacuumed re-installation.',
    ozet: 'Pump-down and safe removal, then vacuumed re-installation at the new address.',
    giris: [
      'You can take your air conditioner with you when you move, as long as it is removed properly. A unit disconnected without first collecting the refrigerant in the outdoor unit loses its charge, and open pipe ends let moisture and dust in.',
      'We pump the refrigerant down into the outdoor unit, then disconnect the units and pipework and cap the ends. At the new address the unit is installed like a new one, with a vacuum and a leak test.',
    ],
    kapsam: [
      'Pump-down of refrigerant into the outdoor unit',
      'Removal of indoor and outdoor units',
      'Capping and protecting pipe ends',
      'Re-installation at the new address',
      'Extending or renewing pipework where needed',
      'Vacuum, leak test and start-up',
    ],
    surec: [
      { adim: 'Pump-down', detay: 'Refrigerant is collected in the outdoor unit and the valves are closed.' },
      { adim: 'Removal', detay: 'Units and pipework are taken down and the ends are capped.' },
      { adim: 'Refitting', detay: 'Units are fixed and connected in the new location.' },
      { adim: 'Test', detay: 'The system is vacuumed, leak-tested and started.' },
    ],
    sss: [
      {
        soru: 'Will the unit need regassing after it is moved?',
        cevap:
          'If the pump-down was done properly and the new pipe run is a similar length, usually not. If the pipe run is longer, refrigerant is added to the manufacturer’s figure.',
      },
      {
        soru: 'Can the old copper pipes be reused?',
        cevap:
          'Yes, if they are not kinked or crushed, the insulation is intact and the length suits the new location. Otherwise it is safer to replace them.',
      },
      {
        soru: 'Can I book removal only?',
        cevap: 'Yes. We also do removal only or refitting only.',
      },
    ],
    ek: [
      {
        baslik: 'Before you move',
        paragraflar: [
          'Booking the removal for the day before the movers arrive is the easiest arrangement. The outdoor unit must stay upright in transit. Laid on its side, compressor oil drains into the pipe circuit and the unit can be damaged when it is next started.',
          'At the new address two things need to be ready: a suitable power supply and a suitable position for the outdoor unit. If you are renting, get the landlord’s agreement for the pipe hole through the wall; in a complex, check with the management where outdoor units are allowed.',
        ],
      },
    ],
  },
];

export const regions: Bolge[] = [
  {
    key: 'lefkosa',
    slug: 'nicosia',
    ad: 'Nicosia (Lefkoşa)',
    ekli: 'in Nicosia',
    aciklama:
      'Air conditioning service in Nicosia (Lefkoşa): installation, servicing, repair and regas in Gönyeli, Hamitköy, Küçük Kaymaklı, Ortaköy and nearby.',
    giris: [
      'Nicosia sits on an inland plain, away from the sea, and has the hottest summers on the island; in July and August the afternoon temperature regularly passes 40 °C. Air conditioners run almost without a break, and any loss of performance is felt straight away.',
      'We install, service, repair and regas air conditioners in homes, offices and shops across Nicosia.',
    ],
    yerelNot: {
      baslik: 'Why air conditioners work harder in Nicosia',
      metin:
        'The dry heat and dust of the Mesaoria plain clog outdoor coils quickly. A dirty condenser cannot reject heat, so the compressor runs at high pressure, uses more electricity and may trip out during the hottest hours. Washing the outdoor unit before the season matters more here than anywhere else on the island.',
    },
    mahalleler: places('lefkosa'),
    sorunlar: [
      {
        baslik: 'Units cutting out at midday',
        metin:
          'Above 40 °C, an outdoor unit with a dirty coil or in direct sun cannot shed heat. Pressure rises and the unit protects itself by stopping. If it starts again in the evening, this is the usual cause.',
      },
      {
        baslik: 'Dust-blocked filters',
        metin:
          'In dry, windy spells, dust from the plain coats filters within weeks. Washing them every two to three weeks in summer keeps the airflow up.',
      },
      {
        baslik: 'Outdoor units on enclosed balconies',
        metin:
          'In apartments the outdoor unit often ends up on a glazed-in balcony, where it breathes its own hot air. Keep the balcony windows open while it runs, or move the unit to the outside wall.',
      },
    ],
  },
  {
    key: 'girne',
    slug: 'kyrenia',
    ad: 'Kyrenia (Girne)',
    ekli: 'in Kyrenia',
    aciklama:
      'Air conditioning service in Kyrenia (Girne): installation, servicing, repair and regas in Alsancak, Lapta, Çatalköy, Karaoğlanoğlu and Esentepe.',
    giris: [
      'Summer on the Kyrenia coast comes with high humidity. Humidity adds to the load: the unit has to condense water out of the air as well as cool it. An air conditioner with a partly blocked drain usually announces it on the first humid day, by dripping indoors.',
      'We install, service, repair and regas air conditioners in villas, apartments, hotels and businesses in Kyrenia town and along the coast.',
    ],
    yerelNot: {
      baslik: 'Salt and corrosion near the sea',
      metin:
        'Outdoor units close to the shore sit in salty air all year. Salt eats away at aluminium condenser fins and at copper pipe joints, and a large share of refrigerant leaks start at these corroded points. Rinsing the coil with fresh water and checking the joints regularly makes a clear difference to how long a unit lasts in a seaside home.',
    },
    mahalleler: places('girne'),
    sorunlar: [
      {
        baslik: 'Dripping on humid days',
        metin:
          'When humidity rises, the amount of water condensing in the indoor unit multiplies. A partly blocked drain that copes in dry weather overflows, and water runs down the wall.',
      },
      {
        baslik: 'Crumbling condenser fins',
        metin:
          'On sea-facing walls the aluminium fins turn white, become brittle and fall away within a few years. Without its fins the coil cannot reject heat; the unit runs, but cools less each season.',
      },
      {
        baslik: 'Long pipe runs in hillside villas',
        metin:
          'In multi-storey villas around Bellapais, Karmi and the foothills, the distance and height difference between indoor and outdoor units can be large. Correct pipe size and additional refrigerant for the extra length decide how well the unit performs.',
      },
    ],
  },
  {
    key: 'gazimagusa',
    slug: 'famagusta',
    ad: 'Famagusta (Gazimağusa)',
    ekli: 'in Famagusta',
    aciklama:
      'Air conditioning service in Famagusta (Gazimağusa): installation, servicing, repair and regas in Sakarya, Karakol, Baykal, Tuzla and Yeni Boğaziçi.',
    giris: [
      'Famagusta is both a port and a university city. In student flats and rented apartments the air conditioners change hands often and can go years without a service. If you have just moved in and the unit smells or struggles to cool, a full service is the place to start.',
      'We install, service, repair and regas air conditioners in homes, student flats, offices and shops in and around Famagusta.',
    ],
    yerelNot: {
      baslik: 'Neglected units in rented flats',
      metin:
        'Air conditioners left unserviced for years grow mould on their coils and collect sludge in the drain tray. That causes bad smells and can aggravate breathing problems. When you move into a new place, ask when the units were last serviced and have them cleaned at the start of the season rather than in the middle of summer.',
    },
    mahalleler: places('gazimagusa'),
    sorunlar: [
      {
        baslik: 'Mouldy smell from unserviced units',
        metin:
          'In flats that pass from tenant to tenant, often nobody knows when the unit was last cleaned. A heavy smell on first start-up means mould on the coil and in the drain tray.',
      },
      {
        baslik: 'Wiring in older buildings',
        metin:
          'In the walled city and in older blocks, the wiring was not designed for several air conditioners running at once. A breaker that trips often, or a warm socket, means the unit needs its own circuit.',
      },
      {
        baslik: 'Corrosion near the harbour',
        metin:
          'Close to the port and the shore, outdoor connections suffer from salty air. Behind a unit that needs gas every year there is usually a corroded joint.',
      },
    ],
  },
  {
    key: 'iskele',
    slug: 'iskele',
    ad: 'İskele',
    ekli: 'in İskele',
    aciklama:
      'Air conditioning service in İskele: installation, servicing and repair for apartments, holiday homes and villas in Long Beach, Boğaz, Bafra and Yeni Erenköy.',
    giris: [
      'İskele and the Long Beach strip, with their new complexes and holiday apartments, are among the fastest-growing parts of the island. Many of the air conditioners here are used for a few months and then left switched off for a long time.',
      'In İskele we install units in newly completed apartments, carry out start-of-season servicing in holiday homes, and handle repairs and regassing.',
    ],
    yerelNot: {
      baslik: 'Holiday-home units left off for months',
      metin:
        'In a unit that has not run for months, the drain line dries out and blocks, mould grows in the damp indoor unit, and insects or birds may nest in the outdoor fan. A start-of-season service before you arrive prevents the first switch-on ending in dripping water or a bad smell. In complexes near the beach, a check for salt corrosion should be part of that service.',
    },
    mahalleler: places('iskele'),
    sorunlar: [
      {
        baslik: 'Dripping and smell on first start-up',
        metin:
          'In apartments closed for the winter, residue in the drain line dries hard and blocks it. On the first day of the season the water has nowhere to go and drips from the indoor unit.',
      },
      {
        baslik: 'Pre-installed pipework in new buildings',
        metin:
          'In new complexes the copper pipes are often built into the walls during construction and may sit open-ended for months. Pressure-testing and flushing these lines before installation prevents leaks that would later mean opening up the wall.',
      },
      {
        baslik: 'Salt and sand on the beachfront',
        metin:
          'Along Long Beach, outdoor units face both salty air and fine wind-blown sand. Sand packs the coil, salt eats the fins, and together they shorten the life of the unit considerably.',
      },
    ],
  },
  {
    key: 'guzelyurt',
    slug: 'guzelyurt',
    ad: 'Güzelyurt (Morphou)',
    ekli: 'in Güzelyurt',
    aciklama:
      'Air conditioning service in Güzelyurt (Morphou): installation, servicing, repair and regas in Güzelyurt town, Bostancı, Yayla and Aydınköy.',
    giris: [
      'Güzelyurt is surrounded by citrus groves and made up mostly of detached houses. In a detached house the outdoor unit usually sits at garden level or on a low wall, which leaves it open to dust, soil and plant debris.',
      'We install, service, repair and regas air conditioners for homes, businesses and farms in Güzelyurt and its villages.',
    ],
    yerelNot: {
      baslik: 'Outdoor units at garden level',
      metin:
        'Close to the ground, coils clog quickly with leaves, pollen and soil dust, and where irrigation water splashes the unit, limescale and rust build up. A bracket that lifts the unit off the ground, clear space around it for airflow and a coil wash once a year deal with most of the performance loss we see in this area.',
    },
    mahalleler: places('guzelyurt'),
    sorunlar: [
      {
        baslik: 'Coils blocked by pollen and leaves',
        metin:
          'Garden-level units fill with pollen in blossom season and leaves in autumn. Even when the face of the coil looks clean, the layer packed between the fins cuts off the airflow.',
      },
      {
        baslik: 'Irrigation water and limescale',
        metin:
          'Water from sprinklers or drip lines hitting the unit day after day leaves limescale on the coil and rust on the casing. Moving the unit out of the irrigated area is the lasting fix.',
      },
      {
        baslik: 'Power cuts and voltage swings',
        metin:
          'Unsteady power after an outage can damage the control board of an inverter unit. A voltage protection relay on the air conditioner’s circuit is an inexpensive safeguard.',
      },
    ],
  },
  {
    key: 'lefke',
    slug: 'lefke',
    ad: 'Lefke',
    ekli: 'in Lefke',
    aciklama:
      'Air conditioning service in Lefke: installation, servicing, repair and regas in Lefke town, Gemikonağı, Cengizköy and Yeşilyurt.',
    giris: [
      'Lefke lies at the western end of the island, with the sea on one side and the Troodos foothills on the other. The area has both old stone-walled houses and newer apartment blocks around the university, and the two call for quite different installations.',
      'We install, service, repair and regas air conditioners in Lefke, Gemikonağı and the surrounding villages.',
    ],
    yerelNot: {
      baslik: 'Installing in old stone houses',
      metin:
        'Drilling a pipe hole through a thick stone or mud-brick wall takes more care than through standard brick; a badly placed hole can crack the wall and let water in. In these buildings it pays to keep the pipe run short, make use of existing window or vent openings, and get the drain fall right from the start.',
    },
    mahalleler: places('lefke'),
    sorunlar: [
      {
        baslik: 'Drain fall through thick walls',
        metin:
          'A drain pipe crossing a 50–60 cm stone wall has to slope outwards all the way. If it slopes back, water collects inside the wall and eventually shows as a damp patch indoors.',
      },
      {
        baslik: 'Damp in stone houses',
        metin:
          'Thick-walled old houses stay cool in summer but hold moisture. Here the unit’s dehumidifying matters more than its cooling, and without regular coil cleaning it soon starts to smell of mould.',
      },
      {
        baslik: 'Unserviced units in student flats',
        metin:
          'In rented flats around the university, air conditioners are used heavily and rarely serviced. A clean at the start of term avoids breakdowns during summer exams.',
      },
    ],
  },
];
