import React, { useState } from 'react';
import { Download, RefreshCw, Copy, Check, Droplet, Zap, Activity } from 'lucide-react';

const PathogenDataGenerator = () => {
  const [selectedPathogen, setSelectedPathogen] = useState('cholera');
  const [numSamples, setNumSamples] = useState(1);
  const [generatedData, setGeneratedData] = useState([]);
  const [currentSampleIndex, setCurrentSampleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [editableJSON, setEditableJSON] = useState('');

  const styles = {
    container: {
      width: '100vw',
      minHeight: '100vh',
      background: '#f1f1f1ff',
      padding: '24px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '24px',
      marginBottom: '24px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '16px'
    },
    subtitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '16px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '8px 12px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none'
    },
    select: {
      width: '100%',
      padding: '8px 12px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      cursor: 'pointer'
    },
    button: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 16px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s'
    },
    buttonPrimary: {
      backgroundColor: '#2563eb',
      color: 'white'
    },
    buttonSuccess: {
      backgroundColor: '#16a34a',
      color: 'white'
    },
    buttonEmerald: {
      backgroundColor: '#059669',
      color: 'white'
    },
    buttonPurple: {
      backgroundColor: '#9333ea',
      color: 'white'
    },
    pathogenCard: {
      padding: '16px',
      borderRadius: '8px',
      border: '2px solid #e5e7eb',
      cursor: 'pointer',
      textAlign: 'center',
      transition: 'all 0.2s'
    },
    pathogenCardSelected: {
      borderColor: '#2563eb',
      backgroundColor: '#eff6ff'
    },
    flexRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    flexCol: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    grid2: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px'
    },
    grid3: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    },
    scrollArea: {
      maxHeight: 'calc(100vh - 300px)',
      overflowY: 'auto',
      paddingRight: '8px'
    },
    jsonEditor: {
      width: '100%',
      minHeight: '600px',
      backgroundColor: '#1f2937',
      color: '#4ade80',
      fontFamily: 'monospace',
      fontSize: '12px',
      padding: '16px',
      borderRadius: '8px',
      border: 'none',
      outline: 'none',
      resize: 'none'
    },
    fieldGroup: {
      marginBottom: '16px'
    }
  };

  const pathogens = {
    cholera: {
      name: 'Cholera',
      icon: Droplet,
      color: 'blue',
      fields: {
        serogroups: ["Vibrio cholerae O1", "Vibrio cholerae O139", "Vibrio cholerae non-O1/non-O139"],
        serotypes: ["Ogawa", "Inaba", "Hikojima"],
        biospecimens: ["Bacterial Isolate", "Stool", "Rectal Swab", "Direct Stool", "Dry Swab", "RDT"],
        resistanceGenes: ["tetA", "tetB", "sul1", "sul2", "dfrA1", "strA", "strB", "blaCTX-M", "blaNDM-1"],
        virulenceGenes: ["ctxA", "ctxB", "tcpA", "ace", "zot", "ompU", "hlyA", "tcpI"],
        plasmids: ["IncC1/C2", "IncA", "IncF", "IncC", "IncA/C", "pVC", "Not Collected"]
      }
    },
    klebsiella: {
      name: 'Klebsiella',
      icon: Zap,
      color: 'green',
      fields: {
        biospecimens: ["Swabbed Material", "Blood", "Feces/Stool", "Cerebrospinal Fluid", "Urine", "Sputum", "Pus", "Wound", "Rectal Swab", "Nasal Swab or Nose Specimen"],
        hostScientificNames: ["Homo Sapiens", "Bos Taurus", "Equus Caballus", "Sus Scrofa", "Canis Lupus Familiaris", "Felis Catus"],
        hostDiseases: ["Urinary Tract Infection", "Pneumonia", "Sepsis", "Bacteremia", "Wound Infection", "Meningitis"],
        resistanceGenes: ["blaCTX-M", "blaKPC", "blaNDM", "blaOXA-48", "blaTEM", "blaSHV", "aac(6')-Ib", "qnrB", "sul1", "tetA"],
        virulenceGenes: ["rmpA", "rmpA2", "magA", "iucA", "iutA", "iroN", "fimH", "mrkD", "entB", "ybtS"],
        plasmids: ["IncFIB(K)", "IncFII(K)", "IncA", "IncC", "IncN", "IncX3", "IncL", "IncR"],
        specimenCategories: ["Human Clinical", "Animal", "Environmental", "Food", "Human Clinical Specimen - Invasive"]
      }
    },
    mpox: {
      name: 'Mpox',
      icon: Activity,
      color: 'purple',
      fields: {
        anatomicalMaterials: ["Blood", "Lesion", "Lesion (Pustule)", "Lesion (Vesicle)", "Rash", "Fluid", "Tissue"],
        anatomicalParts: ["Skin", "Face", "Arm", "Leg", "Genital area", "Hand", "Chest", "Back"],
        bodyProducts: ["Pus", "Sweat", "Saliva", "Mucus"],
        hostScientificNames: ["Homo sapiens"],
        hostDiseases: ["Mpox"],
        signsSymptoms: ["Fever", "Headache", "Myalgia (muscle pain)", "Fatigue (tiredness)", "Lesion", "Rash", "Swollen Lymph Nodes"],
        lineageClades: ["Mpox virus clade I", "Mpox virus clade Ia", "Mpox virus clade Ib", "Mpox virus clade II", "Mpox virus clade IIa", "Mpox virus clade IIb"]
      }
    }
  };

  const countries = [
    "Algeria",
    "Angola",
    "Benin",
    "Botswana",
    "Burkina Faso",
    "Burundi",
    "Cameroon",
    "Cape Verde",
    "Central African Republic",
    "Chad",
    "Comoros",
    "Democratic_Republic_of_Congo",
    "Republic of the Congo",
    "Côte d'Ivoire",
    "Djibouti",
    "Egypt",
    "Equatorial Guinea",
    "Eritrea",
    "Eswatini",
    "Ethiopia",
    "Gabon",
    "Gambia",
    "Ghana",
    "Guinea",
    "Guinea Bissau",
    "Kenya",
    "Lesotho",
    "Liberia",
    "Libya",
    "Madagascar",
    "Malawi",
    "Mali",
    "Mauritania",
    "Mauritius",
    "Morocco",
    "Mozambique",
    "Namibia",
    "Niger",
    "Nigeria",
    "Rwanda",
    "Sao Tome",
    "Senegal",
    "Seychelles",
    "Sierra Leone",
    "Somalia",
    "South_Africa",
    "South Sudan",
    "Sudan",
    "Tanzania",
    "Togo",
    "Tunisia",
    "Uganda",
    "Zambia",
    "Zimbabwe"
  ];
  
  const states = [
    "Adrar",
    "Aïn Defla",
    "Aïn Témouchent",
    "Algiers",
    "Annaba",
    "Batna",
    "Béchar",
    "Béjaïa",
    "Beni Abbes",
    "Biskra",
    "Blida",
    "Bordj Badji Mokhtar",
    "Bordj Bou Arréridj",
    "Bouira",
    "Boumerdès",
    "Chlef",
    "Constantine",
    "Djanet",
    "Djelfa",
    "El Bayadh",
    "El Meghaier",
    "El Meniaa",
    "El Oued",
    "El Tarf",
    "Ghardaïa",
    "Guelma",
    "Illizi",
    "In Guezzam",
    "In Salah",
    "Jijel",
    "Khenchela",
    "Laghouat",
    "Mascara",
    "Médéa",
    "Mila",
    "Mostaganem",
    "M'Sila",
    "Naâma",
    "Oran",
    "Ouargla",
    "Ouled Djellal",
    "Oum el Bouaghi",
    "Relizane",
    "Saïda",
    "Sétif",
    "Sidi Bel Abbès",
    "Skikda",
    "Souk Ahras",
    "Tamanghasset",
    "Tébessa",
    "Tiaret",
    "Timimoun",
    "Tindouf",
    "Tipaza",
    "Tissemsilt",
    "Tizi Ouzou",
    "Tlemcen",
    "Touggourt",
    "Bengo",
    "Benguela",
    "Bié",
    "Cabinda",
    "Cuando Cubango",
    "Cuanza Norte",
    "Cuanza Sul",
    "Cunene",
    "Huambo",
    "Huíla",
    "Luanda",
    "Lunda Norte",
    "Lunda Sul",
    "Malanje",
    "Moxico",
    "Namibe",
    "Uíge",
    "Zaire",
    "Alibori",
    "Atakcora",
    "Atlantique",
    "Borgou",
    "Collines",
    "Donga",
    "Couffo",
    "Littoral",
    "Mono",
    "Ouémé",
    "Plateau",
    "Zou",
    "Central",
    "Chobe",
    "Francistown",
    "Gaborone",
    "Ghanzi",
    "Jwaneng",
    "Kgalagadi",
    "Kgatleng",
    "Kweneng",
    "Lobatse",
    "North-East",
    "North-West",
    "Selibe Phikwe",
    "South-East",
    "Southern",
    "Sowa Town",
    "Boucle du Mouhoun",
    "Cascades",
    "Centre",
    "Centre-Est",
    "Centre-Nord",
    "Centre-Ouest",
    "Centre-Sud",
    "Est",
    "Haut-Bassins",
    "Nord",
    "Plateau-Central",
    "Sahel",
    "Sud-Ouest",
    "Bubanza",
    "Bujumbura Mairie",
    "Bujumbura Rural",
    "Bururi",
    "Cankuzo",
    "Cibitoke",
    "Gitega",
    "Karuzi",
    "Kayanza",
    "Kirundo",
    "Makamba",
    "Muramvya",
    "Muyinga",
    "Mwaro",
    "Ngozi",
    "Rutana",
    "Ruyigi",
    "Rumonge",
    "Adamaoua",
    "Centre",
    "Est",
    "Extrême-Nord",
    "Littoral",
    "Nord",
    "Nord-Ouest",
    "Ouest",
    "Sud",
    "Sud-Ouest",
    "Boa Vista",
    "Brava",
    "Maio",
    "Mosteiros",
    "Paúl",
    "Porto Novo",
    "Praia",
    "Ribeira Brava",
    "Ribeira Grande",
    "Ribeira Grande de Santiago",
    "Sal",
    "Santa Catarina",
    "Santa Catarina do Fogo",
    "Santa Cruz",
    "São Domingos",
    "São Filipe",
    "São Lourenço dos Órgãos",
    "São Miguel",
    "São Salvador do Mundo",
    "São Vicente",
    "Tarrafal",
    "Tarrafal de São Nicolau",
    "Bamingui-Bangoran",
    "Bangui",
    "Basse-Kotto",
    "Haute-Kotto",
    "Haut-Mbomou",
    "Kémo",
    "Lobaye",
    "Mambéré-Kadéï",
    "Mbomou",
    "Nana-Grébizi",
    "Nana-Mambéré",
    "Ombella-M'Poko",
    "Ouaka",
    "Ouham",
    "Ouham-Pendé",
    "Sangha-Mbaéré",
    "Vakaga",
    "Barh el Ghazel",
    "Batha",
    "Borkou",
    "Chari-Baguirmi",
    "Ennedi Est",
    "Ennedi Ouest",
    "Guéra",
    "Hadjer-Lamis",
    "Kanem",
    "Lac",
    "Logone Occidental",
    "Logone Oriental",
    "Mandoul",
    "Mayo-Kebbi Est",
    "Mayo-Kebbi Ouest",
    "Moyen-Chari",
    "Ouaddaï",
    "Salamat",
    "Sila",
    "Tandjilé",
    "Tibesti",
    "N'Djamena",
    "Wadi Fira",
    "Mwali",
    "N'gazidja",
    "Ndzuwani",
    "Bas-Uele",
    "Équateur",
    "Haut-Katanga",
    "Haut-Lomami",
    "Haut-Uele",
    "Ituri",
    "Kasai",
    "Kasaï-Central",
    "Kasaï-Oriental",
    "Kinshasa",
    "Kongo Central",
    "Kwango",
    "Kwilu",
    "Lomami",
    "Lualaba",
    "Mai-Ndombe",
    "Maniema",
    "Mongala",
    "Nord-Kivu",
    "Nord-Ubangi",
    "Sankuru",
    "Sud-Kivu",
    "Sud-Ubangi",
    "Tanganyika",
    "Tshopo",
    "Tshuapa",
    "Bouenza",
    "Brazzaville",
    "Cuvette",
    "Cuvette-Ouest",
    "Kouilou",
    "Lékoumou",
    "Likouala",
    "Niari",
    "Plateaux",
    "Pointe Noire",
    "Pool",
    "Sangha",
    "Abidjan",
    "Bas-Sassandra",
    "Comoé",
    "Denguélé",
    "Gôh-Djiboua",
    "Lacs",
    "Lagunes",
    "Montagnes",
    "Sassandra-Marahoué",
    "Savanes",
    "Vallée du Bandama",
    "Woroba",
    "Yamoussoukro",
    "Zanzan",
    "Ali Sabieh",
    "Dikhil",
    "Djibouti",
    "Obock",
    "Tadjourah",
    "Arta",
    "Ad Daqahliyah",
    "Al Bahr al Ahmar",
    "Al Buhayrah",
    "Al Fayyum",
    "Al Gharbiyah",
    "Al Iskandariyah",
    "Al Isma`iliyah",
    "Al Jizah",
    "Al Minufiyah",
    "Al Minya",
    "Al Qahirah",
    "Al Qalyubiyah",
    "Al Uqsur",
    "Al Wadi al Jadid",
    "As Suways",
    "Ash Sharqiyah",
    "Aswan",
    "Asyut",
    "Bani Suwayf",
    "Bur Sa`id",
    "Dumyat",
    "Janub Sina'",
    "Kafr ash Shaykh",
    "Matruh",
    "Qina",
    "Shamal Sina'",
    "Suhaj",
    "Annobón",
    "Bioko Norte",
    "Bioko Sur",
    "Centro Sur",
    "Kié-Ntem",
    "Litoral",
    "Wele-Nzas",
    "Djibloho",
    "Anseba",
    "Debub",
    "Debubawi Keyih Bahri",
    "Gash Barka",
    "Ma'ikel",
    "Semenawi Keyih Bahri",
    "Hhohho",
    "Lubombo",
    "Manzini",
    "Shiselweni",
    "Addis Abeba",
    "Afar",
    "Amhara",
    "Benshangul-Gumaz",
    "Dire Dawa",
    "Gambela Hizboch",
    "Harari Hizb",
    "Oromia",
    "eDebub M'irab Ityop'iya Hizboch",
    "YeDebub Biheroch Bihereseboch na Hizboch",
    "Tigray",
    "Sidama",
    "Sumale",
    "Southern Ethiopia Peoples",
    "Estuaire",
    "Haut-Ogooué",
    "Moyen-Ogooué",
    "Ngounié",
    "Nyanga",
    "Ogooué-Ivindo",
    "Ogooué-Lolo",
    "Ogooué-Maritime",
    "Wouleu-Ntem",
    "Banjul",
    "Lower River",
    "Central River",
    "North Bank",
    "Upper River",
    "West Coast",
    "Ahafo",
    "Ashanti",
    "Bono",
    "Bono East",
    "Central",
    "Eastern",
    "Greater Accra",
    "North East",
    "Northern",
    "Oti",
    "Savannah",
    "Upper East",
    "Upper West",
    "Volta",
    "Western North",
    "Western",
    "Boké",
    "Conakry",
    "Faranah",
    "Kankan",
    "Kindia",
    "Labé",
    "Mamou",
    "Nzérékoré",
    "Bafatá",
    "Biombo",
    "Bissau",
    "Bolama",
    "Cacheu",
    "Gabú",
    "Oio",
    "Quinara",
    "Tombali",
    "Baringo",
    "Bomet",
    "Bungoma",
    "Busia",
    "Elgeyo-Marakwet",
    "Embu",
    "Garissa",
    "Homa Bay",
    "Isiolo",
    "Kajiado",
    "Kakamega",
    "Kericho",
    "Kiambu",
    "Kilifi",
    "Kirinyaga",
    "Kisii",
    "Kisumu",
    "Kitui",
    "Kwale",
    "Laikipia",
    "Lamu",
    "Machakos",
    "Makueni",
    "Mandera",
    "Marsabit",
    "Meru",
    "Migori",
    "Mombasa",
    "Murang'a",
    "Nairobi",
    "Nakuru",
    "Nandi",
    "Narok",
    "Nyamira",
    "Nyandarua",
    "Nyeri",
    "Samburu",
    "Siaya",
    "Taita Taveta",
    "Tana River",
    "Tharaka-Nithi",
    "Trans Nzoia",
    "Turkana",
    "Uasin Gishu",
    "Vihiga",
    "Wajir",
    "West Pokot",
    "Berea",
    "Butha-Buthe",
    "Leribe",
    "Mafeteng",
    "Maseru",
    "Mohale's Hoek",
    "Mokhotlong",
    "Qacha's Nek",
    "Quthing",
    "Thaba-Tseka",
    "Bomi",
    "Bong",
    "Gbapolu",
    "Grand Cape Mount",
    "Grand Bassa",
    "Grand Gedeh",
    "Grand Kru",
    "Lofa",
    "Margibi",
    "Maryland",
    "Montserrado",
    "Nimba",
    "River Cess",
    "River Gee",
    "Sinoe",
    "Al Butnan",
    "Al Jabal al Akhdar",
    "Al Jabal al Gharbi",
    "Al Jifarah",
    "Al Jufrah",
    "Al Kufrah",
    "Al Marj",
    "Al Marqab",
    "Al Wahat",
    "An Nuqat al Khams",
    "Az Zawiyah",
    "Benghazi",
    "Darnah",
    "Ghat",
    "Misratah",
    "Murzuq",
    "Nalut",
    "Sabha",
    "Surt",
    "Tripoli",
    "Wadi al Hayat",
    "Wadi ash Shati'",
    "Antananarivo",
    "Antsiranana",
    "Fianarantsoa",
    "Mahajanga",
    "Toamasina",
    "Toliary",
    "Balaka",
    "Blantyre",
    "Chikwawa",
    "Chiradzulu",
    "Chitipa",
    "Dedza",
    "Dowa",
    "Karonga",
    "Kasungu",
    "Likoma",
    "Lilongwe",
    "Machinga",
    "Mangochi",
    "Mchinji",
    "Mulanje",
    "Mwanza",
    "Mzimba",
    "Neno",
    "Nkhata Bay",
    "Nkhotakota",
    "Nsanje",
    "Ntcheu",
    "Ntchisi",
    "Phalombe",
    "Rumphi",
    "Salima",
    "Thyolo",
    "Zomba",
    "Bamako",
    "Bandiagara",
    "Bougouni",
    "Dioila",
    "Douentza",
    "Gao",
    "Kayes",
    "Kidal",
    "Kita",
    "Koulikoro",
    "Koutiala",
    "Menaka",
    "Mopti",
    "Nara",
    "Nioro",
    "San",
    "Ségou",
    "Sikasso",
    "Taoudenni",
    "Timbuktu",
    "Adrar",
    "Assaba",
    "Brakna",
    "Dakhlet Nouadhibou",
    "Gorgol",
    "Guidimaka",
    "Hodh ech Chargui",
    "Hodh el Gharbi",
    "Inchiri",
    "Nouakchott Ouest",
    "Nouakchott Nord",
    "Nouakchott Sud",
    "Tagant",
    "Tiris Zemmour",
    "Trarza",
    "Agalega Islands",
    "Black River",
    "Flacq",
    "Grand Port",
    "Moka",
    "Pamplemousses",
    "Plaines Wilhems",
    "Port Louis",
    "Rivière du Rempart",
    "Rodriguez",
    "Cargados Carajos Shoals",
    "Savanne",
    "Beni Mellal-Khenifra",
    "Casablanca-Settat",
    "Dakhla-Oued El-Dahab",
    "Draa-Tafilalet",
    "Fes-Meknes",
    "Guelmim-Oued Noun",
    "Laayoune-Sakia El Hamra",
    "Marrakech-Safi",
    "Oriental",
    "Rabat-Sale-Kenitra",
    "Souss-Massa",
    "Tanger-Tetouan-Al Hoceima",
    "Cabo Delgado",
    "Gaza",
    "Inhambane",
    "Manica",
    "Maputo",
    "Maputo City",
    "Nampula",
    "Niassa",
    "Sofala",
    "Tete",
    "Zambezia",
    "Karas",
    "Erongo",
    "Hardap",
    "Kavango East",
    "Kavango West",
    "Khomas",
    "Kunene",
    "Ohangwena",
    "Omaheke",
    "Omusati",
    "Oshana",
    "Oshikoto",
    "Otjozondjupa",
    "Zambezi",
    "Agadez",
    "Diffa",
    "Dosso",
    "Maradi",
    "Niamey",
    "Tahoua",
    "Tillabéry",
    "Zinder",
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "Federal Capital Territory",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nassarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara",
    "Amajyaruguru",
    "Amajyepfo",
    "Iburasirazuba",
    "Iburengerazuba",
    "Umujyi wa Kigali",
    "Agua Grande",
    "Cantagalo",
    "Caue",
    "Lemba",
    "Lobata",
    "Me-Zochi",
    "Principe",
    "Dakar",
    "Diourbel",
    "Fatick",
    "Kaffrine",
    "Kaolack",
    "Kédougou",
    "Kolda",
    "Louga",
    "Matam",
    "Saint-Louis",
    "Sédhiou",
    "Tambacounda",
    "Thiès",
    "Ziguinchor",
    "Anse aux Pins",
    "Anse Boileau",
    "Anse Étoile",
    "Anse Royale",
    "Au Cap",
    "Baie Lazare",
    "Baie Sainte Anne",
    "Beau Vallon",
    "Bel Air",
    "Bel Ombre",
    "Cascade",
    "Ile Persévérance I",
    "Glacis",
    "Grand' Anse Mahe",
    "Grand'Anse Praslin",
    "La Digue and Inner Islands",
    "Les Mamelles",
    "Mont Buxton",
    "Mont Fleuri",
    "Plaisance",
    "Pointe La Rue",
    "Port Glaud",
    "Roche Caïman",
    "Saint Louis",
    "Takamaka",
    "Ile Persévérance II",
    "La Digue, La Rivière Anglaise",
    "Eastern",
    "Northern",
    "Southern",
    "Western",
    "Awdal",
    "Bakool",
    "Banaadir",
    "Bari",
    "Bay",
    "Galguduud",
    "Gedo",
    "Hiiraan",
    "Jubbada Dhexe",
    "Jubbada Hoose",
    "Mudug",
    "Nugaal",
    "Sanaag",
    "Shabeellaha Dhexe",
    "Shabeellaha Hoose",
    "Sool",
    "Togdheer",
    "Woqooyi Galbeed",
    "Eastern Cape",
    "Free State",
    "Gauteng",
    "KwaZulu-Natal",
    "Limpopo",
    "Mpumalanga",
    "North West",
    "Northern Cape",
    "Western Cape",
    "Central Equatoria",
    "Eastern Equatoria",
    "Jungoli",
    "Lakes",
    "North Bahr-al-Ghazal",
    "Unity",
    "Upper Nile",
    "Warap",
    "West Bahr-al-Ghazal",
    "West Equatoria",
    "Gedaref",
    "Gezira",
    "Blue Nile",
    "Central Darfur",
    "East Darfur",
    "Kassala",
    "Khartoum",
    "North Darfur",
    "North Kurdufan",
    "Northern",
    "Red Sea",
    "River Nile",
    "Sennar",
    "South Darfur",
    "South Kurdufan",
    "West Darfur",
    "West Kurdufan",
    "White Nile",
    "Arusha",
    "Dar es Salaam",
    "Dodoma",
    "Geita",
    "Iringa",
    "Kagera",
    "Katavi",
    "Kigoma",
    "Kilimanjaro",
    "Lindi",
    "Manyara",
    "Mara",
    "Mbeya",
    "Morogoro",
    "Mtwara",
    "Mwanza",
    "Njombe",
    "Pemba North",
    "Pemba South",
    "Pwani",
    "Rukwa",
    "Ruvuma",
    "Shinyanga",
    "Simiyu",
    "Singida",
    "Tabora",
    "Tanga",
    "Zanzibar North",
    "Zanzibar South and Central",
    "Zanzibar West",
    "Songwe",
    "Centrale",
    "Kara",
    "Maritime",
    "Plateaux",
    "Savanes",
    "Ariana",
    "Béja",
    "Ben Arous (Tunis Sud)",
    "Bizerte",
    "Gabès",
    "Gafsa",
    "Jendouba",
    "Kairouan",
    "Kassérine",
    "Kebili",
    "Le Kef",
    "Mahdia",
    "Manubah",
    "Médenine",
    "Monastir",
    "Nabeul",
    "Sfax",
    "Sidi Bou Zid",
    "Siliana",
    "Sousse",
    "Tataouine",
    "Tozeur",
    "Tunis",
    "Zaghouan",
    "Abim",
    "Adjumani",
    "Agago",
    "Alebtong",
    "Amolatar",
    "Amudat",
    "Amuria",
    "Amuru",
    "Apac",
    "Arua",
    "Budaka",
    "Bududa",
    "Bugiri",
    "Bugweri",
    "Buhweju",
    "Buikwe",
    "Bukedea",
    "Bukomansimbi",
    "Bukwo",
    "Bulambuli",
    "Buliisa",
    "Bundibugyo",
    "Bunyangabu",
    "Bushenyi",
    "Busia",
    "Butaleja",
    "Butambala",
    "Butebo",
    "Buvuma",
    "Buyende",
    "Dokolo",
    "Gomba",
    "Gulu",
    "Hoima",
    "Ibanda",
    "Iganga",
    "Isingiro",
    "Jinja",
    "Kaabong",
    "Kabale",
    "Kabarole",
    "Kaberamaido",
    "Kagadi",
    "Kakumiro",
    "Kalaki",
    "Kalangala",
    "Kaliro",
    "Kalungu",
    "Kampala",
    "Kamuli",
    "Kamwenge",
    "Kanungu",
    "Kapchorwa",
    "Kapelebyong",
    "Karenga",
    "Kasanda",
    "Kasese",
    "Katakwi",
    "Kayunga",
    "Kazo",
    "Kibaale",
    "Kiboga",
    "Kibuku",
    "Kikuube",
    "Kiruhura",
    "Kiryandongo",
    "Kisoro",
    "Kitagwenda",
    "Kitgum",
    "Koboko",
    "Kole",
    "Kotido",
    "Kumi",
    "Kwania",
    "Kween",
    "Kyankwanzi",
    "Kyegegwa",
    "Kyenjojo",
    "Kyotera",
    "Lamwo",
    "Lira",
    "Luuka",
    "Luwero",
    "Lwengo",
    "Lyantonde",
    "Madi-Okollo",
    "Manafwa",
    "Maracha",
    "Masaka",
    "Masindi",
    "Mayuge",
    "Mbale",
    "Mbarara",
    "Mitooma",
    "Mityana",
    "Moroto",
    "Moyo",
    "Mpigi",
    "Mubende",
    "Mukono",
    "Nabilatuk",
    "Nakapiripirit",
    "Nakaseke",
    "Nakasongola",
    "Namayingo",
    "Namisindwa",
    "Namutumba",
    "Napak",
    "Nebbi",
    "Ngora",
    "Ntoroko",
    "Ntungamo",
    "Nwoya",
    "Obongi",
    "Omoro",
    "Otuke",
    "Oyam",
    "Pader",
    "Pakwach",
    "Pallisa",
    "Rakai",
    "Rubanda",
    "Rubirizi",
    "Rukiga",
    "Rukungiri",
    "Rwampara",
    "Sembabule",
    "Serere",
    "Sheema",
    "Sironko",
    "Soroti",
    "Tororo",
    "Wakiso",
    "Yumbe",
    "Zombo",
    "Central",
    "Copperbelt",
    "Eastern",
    "Luapula",
    "Lusaka",
    "Muchinga",
    "Northern",
    "North-Western",
    "Southern",
    "Western",
    "Bulawayo",
    "Harare",
    "Manicaland",
    "Mashonaland Central",
    "Mashonaland East",
    "Mashonaland West",
    "Masvingo",
    "Matabeleland North",
    "Matabeleland South",
    "Midlands",
    "Not collected",
    "Missing",
    "Not Provided",
    "Not applicable",
    "Restricted access"
  ];

  const destinations = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "American Samoa",
    "Andorra",
    "Angola",
    "Anguilla",
    "Antarctica",
    "Antigua and Barbuda",
    "Argentina",
    "Armenia",
    "Aruba",
    "Ashmore and Cartier Islands",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Burkina Faso",
    "Burundi",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Cape Verde",
    "Cayman Islands",
    "Central African Republic",
    "Chad",
    "Chile",
    "China",
    "Christmas Island",
    "Clipperton Island",
    "Cocos Islands",
    "Colombia",
    "Comoros",
    "Cook Islands",
    "Coral Sea Islands",
    "Costa Rica",
    "Cote d'Ivoire",
    "Croatia",
    "Cuba",
    "Curacao",
    "Cyprus",
    "Czech Republic",
    "Democratic Republic of the Congo",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Egypt",
    "El Salvador",
    "Equatorial Guinea",
    "Eritrea",
    "Estonia",
    "Eswatini",
    "Ethiopia",
    "Europa Island",
    "Falkland Islands (Islas Malvinas)",
    "Faroe Islands",
    "Fiji",
    "Finland",
    "France",
    "French Guiana",
    "French Polynesia",
    "French Southern and Antarctic Lands",
    "Gabon",
    "Gambia",
    "Gaza Strip",
    "Georgia",
    "Germany",
    "Ghana",
    "Gibraltar",
    "Glorioso Islands",
    "Greece",
    "Greenland",
    "Grenada",
    "Guadeloupe",
    "Guam",
    "Guatemala",
    "Guernsey",
    "Guinea",
    "Guinea-Bissau",
    "Guyana",
    "Haiti",
    "Heard Island and McDonald Islands",
    "Honduras",
    "Hong Kong",
    "Howland Island",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Isle of Man",
    "Israel",
    "Italy",
    "Jamaica",
    "Jan Mayen",
    "Japan",
    "Jarvis Island",
    "Jersey",
    "Johnston Atoll",
    "Jordan",
    "Juan de Nova Island",
    "Kazakhstan",
    "Kenya",
    "Kerguelen Archipelago",
    "Kingman Reef",
    "Kiribati",
    "Kosovo",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Lesotho",
    "Liberia",
    "Libya",
    "Liechtenstein",
    "Line Islands",
    "Lithuania",
    "Luxembourg",
    "Macau",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Marshall Islands",
    "Martinique",
    "Mauritania",
    "Mauritius",
    "Mayotte",
    "Mexico",
    "Micronesia",
    "Midway Islands",
    "Moldova",
    "Monaco",
    "Mongolia",
    "Montenegro",
    "Montserrat",
    "Morocco",
    "Mozambique",
    "Myanmar",
    "Namibia",
    "Nauru",
    "Navassa Island",
    "Nepal",
    "Netherlands",
    "New Caledonia",
    "New Zealand",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "Niue",
    "Norfolk Island",
    "North Korea",
    "North Macedonia",
    "North Sea",
    "Northern Mariana Islands",
    "Norway",
    "Oman",
    "Pakistan",
    "Palau",
    "Panama",
    "Papua New Guinea",
    "Paracel Islands",
    "Paraguay",
    "Peru",
    "Philippines",
    "Pitcairn Islands",
    "Poland",
    "Portugal",
    "Puerto Rico",
    "Qatar",
    "Republic of the Congo",
    "Reunion",
    "Romania",
    "Ross Sea",
    "Russia",
    "Rwanda",
    "Saint Helena",
    "Saint Kitts and Nevis",
    "Saint Lucia",
    "Saint Pierre and Miquelon",
    "Saint Martin",
    "Saint Vincent and the Grenadines",
    "Samoa",
    "San Marino",
    "Sao Tome and Principe",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Sierra Leone",
    "Singapore",
    "Sint Maarten",
    "Slovakia",
    "Slovenia",
    "Solomon Islands",
    "Somalia",
    "South Africa",
    "South Georgia and the South Sandwich Islands",
    "South Korea",
    "South Sudan",
    "Spain",
    "Spratly Islands",
    "Sri Lanka",
    "State of Palestine",
    "Sudan",
    "Suriname",
    "Svalbard",
    "Swaziland",
    "Sweden",
    "Switzerland",
    "Syria",
    "Taiwan",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Timor-Leste",
    "Togo",
    "Tokelau",
    "Tonga",
    "Trinidad and Tobago",
    "Tromelin Island",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Turks and Caicos Islands",
    "Tuvalu",
    "United States of America",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "Uruguay",
    "Uzbekistan",
    "Vanuatu",
    "Venezuela",
    "Viet Nam",
    "Virgin Islands",
    "Wake Island",
    "Wallis and Futuna",
    "West Bank",
    "Western Sahara",
    "Yemen",
    "Zambia",
    "Zimbabwe",
    "Missing",
    "Not Applicable",
    "Not Collected",
    "Not Performed",
    "Not Provided",
    "Other",
    "Restricted Access",
    "Unknown"
  ]

  const commonFields = {
    sexes: ["Male", "Female", "Missing", "Not Collected"],
    outcomes: ["Recovered", "Deceased", "Deteriorating", "Referred", "Lost to Follow-up"],
    vaccinationStatuses: ["Fully Vaccinated", "Partially Vaccinated", "Not Vaccinated", "Not Collected"],
    instruments: ["Illumina HiSeq", "Illumina MiSeq", "Illumina NextSeq 500", "Oxford Nanopore MinION", "Illumina NovaSeq 6000"],
    phenotypes: ["Intermediate Antimicrobial Phenotype", "Susceptible Dose Dependent Antimicrobial Phenotype", "Resistant Antimicrobial Phenotype", "Susceptible Antimicrobial Phenotype", "Not Collected"],
    collectionDevices: ["Collection Container", "Filter", "Swab", "Not Collected"],
    samplingPurposes: ["Cluster/Outbreak investigation", "Diagnostic testing", "Research", "Surveillance"],
    sequencingPurposes: ["Baseline surveillance (random sampling)", "Targeted surveillance (non-random sampling)", "Priority surveillance project", "Cluster/Outbreak investigation"],
    ageUnits: ["Months", "Years", "Year", "Month"],
    hostHealthStates: ["Asymptomatic", "Deceased", "Healthy", "Recovered", "Symptomatic"]
  };

  const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randomDate = (start, end) => {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString().split('T')[0];
  };
  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const generateCholeraData = (index) => {
    const country = randomChoice(countries);
    const state = randomChoice(states);
    const collectionDate = randomDate(new Date(2020, 0, 1), new Date(2024, 11, 31));
    const receiveDate = randomDate(new Date(collectionDate), new Date(2024, 11, 31));
    const sequencingDate = randomDate(new Date(receiveDate), new Date(2024, 11, 31));
    const isVaccinated = randomChoice(commonFields.vaccinationStatuses);
    const doses = isVaccinated !== "Not Vaccinated" ? randomInt(1, 4) : 0;

    return {
      study_id: `NICD-${randomInt(10000, 99999)}`,
      fasta_header_name: `>VC${randomInt(100000, 999999)}.1 Vibrio cholerae strain VC${String(index).padStart(4, '0')}`,
      fasta_file_name: `Vibrio_cholerae_VC${String(index).padStart(4, '0')}.fasta`,
      isolate_id: `VibrioCholerae_${country.replace(' ', '')}_${randomInt(1000, 9999)}`,
      specimen_collector_sample_id: `CP${randomInt(100000, 999999)}`,
      biosample_accession: `SAMN${randomInt(10000000, 99999999)}`,
      case_identifier: `CHOLERA-${randomInt(100000, 999999)}`,
      sra_accession: `SRS${randomInt(1000000, 9999999)}`,
      geo_loc_name_country: country,
      geo_loc_name_state_province_territory: state,
      geo_loc_name_city: randomChoice(["City A", "City B", "City C", "City D", "City E"]),
      geo_loc_latitude: (Math.random() * 180 - 90).toFixed(6),
      geo_loc_longitude: (Math.random() * 360 - 180).toFixed(6),
      destination_of_most_recent_travel_country: randomChoice(destinations),
      most_recent_departure_date: randomDate(new Date(2019, 0, 1), new Date(collectionDate)),
      sample_collection_date: collectionDate,
      sample_receive_date: receiveDate,
      sample_collected_by: randomChoice(["Dr. Smith", "Nurse Johnson", "Lab Tech Lee", "Dr. Brown", "Nurse Davis"]),
      specimen_source_material_category: "Human Clinical Specimen",
      biospecimen: randomChoice(pathogens.cholera.fields.biospecimens),
      collection_device: randomChoice(commonFields.collectionDevices),
      purpose_of_sampling: randomChoice(commonFields.samplingPurposes),
      subject_age_at_time_of_specimen_collection: randomInt(1, 85),
      subject_age_unit: randomChoice(commonFields.ageUnits),
      subject_sex: randomChoice(commonFields.sexes),
      subject_disease_outcome: randomChoice(commonFields.outcomes),
      vaccination_status: isVaccinated,
      number_of_vaccine_doses_received: doses > 0 ? doses : "",
      date_of_last_vaccine_dose: doses > 0 ? randomDate(new Date(2018, 0, 1), new Date(collectionDate)) : "",
      purpose_of_sequencing: randomChoice(commonFields.sequencingPurposes),
      sequencing_date: sequencingDate,
      sequencing_instrument: randomChoice(commonFields.instruments),
      serogroup: randomChoice(pathogens.cholera.fields.serogroups),
      serotype: randomChoice(pathogens.cholera.fields.serotypes),
      plasmid_identified: randomChoice(pathogens.cholera.fields.plasmids),
      virulence_factor_genes: randomChoice(pathogens.cholera.fields.virulenceGenes),
      resistance_genes: randomChoice(pathogens.cholera.fields.resistanceGenes),
      azithromycin_resistance_phenotype: randomChoice(commonFields.phenotypes),
      chloramphenicol_resistance_phenotype: randomChoice(commonFields.phenotypes),
      trimethoprim_sulfamethoxazole_resistance_phenotype: randomChoice(commonFields.phenotypes),
      ampicillin_resistance_phenotype: randomChoice(commonFields.phenotypes),
      ciprofloxacin_resistance_phenotype: randomChoice(commonFields.phenotypes)
    };
  };

  const generateKlebsiellaData = (index) => {
    const country = randomChoice(countries);
    const state = randomChoice(states);
    const collectionDate = randomDate(new Date(2020, 0, 1), new Date(2024, 11, 31));
    const receiveDate = randomDate(new Date(collectionDate), new Date(2024, 11, 31));
    const sequencingDate = randomDate(new Date(receiveDate), new Date(2024, 11, 31));

    return {
      study_id: `KLEB-${randomInt(10000, 99999)}`,
      fasta_file_name: `Klebsiella_${String(index).padStart(4, '0')}.fasta`,
      specimen_collector_sample_id: `KP${randomInt(100000, 999999)}`,
      isolate_id: `Klebsiella_${country.replace(' ', '')}_${randomInt(1000, 9999)}`,
      biosample_accession: `SAMN${randomInt(10000000, 99999999)}`,
      sra_accession: `SRS${randomInt(1000000, 9999999)}`,
      geo_loc_name_country: country,
      geo_loc_name_state_province_territory: state,
      sample_collection_date: collectionDate,
      sample_receive_date: receiveDate,
      specimen_source_material_category: randomChoice(pathogens.klebsiella.fields.specimenCategories),
      biospecimen: randomChoice(pathogens.klebsiella.fields.biospecimens),
      purpose_of_sampling: randomChoice(["Non-Targeted: Surveillance", "Targeted: Drug Resistance Investigation", "Non-Targeted: Diagnostic Testing"]),
      host_scientific_name: randomChoice(pathogens.klebsiella.fields.hostScientificNames),
      host_age: randomInt(1, 85),
      host_age_unit: randomChoice(["Year", "Month"]),
      subject_sex: randomChoice(commonFields.sexes),
      host_disease: randomChoice(pathogens.klebsiella.fields.hostDiseases),
      host_disease_outcome: randomChoice(commonFields.outcomes),
      host_health_state: randomChoice(commonFields.hostHealthStates),
      infection_acquisition: randomChoice(["Community-Acquired Infections", "Hospital-Acquired Infection"]),
      purpose_of_sequencing: randomChoice(["Surveillance", "Research", "Cluster/Outbreak Investigation"]),
      sequencing_date: sequencingDate,
      sequencing_instrument: randomChoice(commonFields.instruments),
      assembly_method: randomChoice(["De-Novo Assembly", "Mapping (Reference Based)"]),
      resistance_genes: randomChoice(pathogens.klebsiella.fields.resistanceGenes),
      virulence_factor_gene: randomChoice(pathogens.klebsiella.fields.virulenceGenes),
      plasmids_identified: randomChoice(pathogens.klebsiella.fields.plasmids),
      amikacin_resistance_phenotype: randomChoice(commonFields.phenotypes),
      gentamycin_resistance_phenotype: randomChoice(commonFields.phenotypes),
      meropenem_resistance_phenotype: randomChoice(commonFields.phenotypes),
      ciprofloxacin_resistance_phenotype: randomChoice(commonFields.phenotypes)
    };
  };

  const generateMpoxData = (index) => {
    const country = randomChoice(countries);
    const state = randomChoice(states);
    const collectionDate = randomDate(new Date(2020, 0, 1), new Date(2024, 11, 31));
    const sequencingDate = randomDate(new Date(collectionDate), new Date(2024, 11, 31));

    return {
      specimen_collector_sample_id: `MPX${randomInt(100000, 999999)}`,
      case_id: `MPOX-${country.substring(0, 2).toUpperCase()}-${collectionDate.substring(0, 4)}-${String(index).padStart(4, '0')}`,
      sample_collected_by: randomChoice(["National Malaria Control Programme", "Ministry of Health", "WHO", "Other"]),
      sample_collection_date: collectionDate,
      purpose_of_sampling: randomChoice(commonFields.samplingPurposes),
      geo_loc_name_country: country,
      geo_loc_name_state_province_territory: state,
      anatomical_material: randomChoice(pathogens.mpox.fields.anatomicalMaterials),
      anatomical_part: randomChoice(pathogens.mpox.fields.anatomicalParts),
      body_product: randomChoice(pathogens.mpox.fields.bodyProducts),
      organism: "Mpox virus",
      isolate_id: `MPXV_${country.replace(' ', '')}_${randomInt(1000, 9999)}`,
      host_scientific_name: "Homo sapiens",
      host_age: randomInt(1, 85),
      host_age_unit: randomChoice(["Year", "Month"]),
      host_sex: randomChoice(commonFields.sexes),
      host_health_state: randomChoice(commonFields.hostHealthStates),
      host_disease: "Mpox",
      host_health_outcome: randomChoice(commonFields.outcomes),
      signs_and_symptoms: randomChoice(pathogens.mpox.fields.signsSymptoms),
      host_vaccination_status: randomChoice(commonFields.vaccinationStatuses),
      sequenced_by: randomChoice(["National Institute", "Reference Laboratory", "Research Center"]),
      purpose_of_sequencing: randomChoice(commonFields.sequencingPurposes),
      sequencing_date: sequencingDate,
      sequencing_instrument: randomChoice(commonFields.instruments),
      lineage_clade_name: randomChoice(pathogens.mpox.fields.lineageClades)
    };
  };

  const generateSample = (index) => {
    switch(selectedPathogen) {
      case 'cholera': return generateCholeraData(index);
      case 'klebsiella': return generateKlebsiellaData(index);
      case 'mpox': return generateMpoxData(index);
      default: return {};
    }
  };

  const generateData = () => {
    const samples = [];
    for (let i = 0; i < numSamples; i++) {
      samples.push(generateSample(i + 1));
    }
    setGeneratedData(samples);
    setCurrentSampleIndex(0);
    setEditableJSON(JSON.stringify(samples[0], null, 2));
    setCopied(false);
  };

  const updateCurrentSample = (field, value) => {
    const updated = [...generatedData];
    updated[currentSampleIndex] = {
      ...updated[currentSampleIndex],
      [field]: value
    };
    setGeneratedData(updated);
    setEditableJSON(JSON.stringify(updated[currentSampleIndex], null, 2));
  };

  const handleJSONEdit = (value) => {
    setEditableJSON(value);
    try {
      const parsed = JSON.parse(value);
      const updated = [...generatedData];
      updated[currentSampleIndex] = parsed;
      setGeneratedData(updated);
    } catch (e) {
      // Invalid JSON, don't update
    }
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify(generatedData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedPathogen}_samples_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadTSV = () => {
    if (generatedData.length === 0) return;
    const headers = Object.keys(generatedData[0]);
    const tsvContent = [
      headers.join('\t'),
      ...generatedData.map(sample => 
        headers.map(header => {
          const value = sample[header];
          if (value === null || value === undefined || value === '') return '';
          return String(value).replace(/\t/g, ' ').replace(/\n/g, ' ');
        }).join('\t')
      )
    ].join('\n');
    
    const dataBlob = new Blob([tsvContent], { type: 'text/tab-separated-values' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedPathogen}_samples_${new Date().toISOString().split('T')[0]}.tsv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(generatedData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentSample = generatedData[currentSampleIndex] || {};
  const currentPathogen = pathogens[selectedPathogen];

  const FieldSelect = ({ label, value, onChange, options }) => (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>{label}</label>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={styles.select}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );

  const renderPicklistFields = () => {
    const fields = currentPathogen.fields;
    
    switch(selectedPathogen) {
      case 'cholera':
        return (
          <>
            <FieldSelect label="Specimen Source Material" value={currentSample.specimen_source_material_category} 
              onChange={(v) => updateCurrentSample('specimen_source_material_category', v)}
              options={["Human Clinical Specimen", "Environmental Specimen"]} />
            <FieldSelect label="Biospecimen" value={currentSample.biospecimen} 
              onChange={(v) => updateCurrentSample('biospecimen', v)}
              options={fields.biospecimens} />
            <FieldSelect label="Serogroup" value={currentSample.serogroup} 
              onChange={(v) => updateCurrentSample('serogroup', v)}
              options={fields.serogroups} />
            <FieldSelect label="Serotype" value={currentSample.serotype} 
              onChange={(v) => updateCurrentSample('serotype', v)}
              options={fields.serotypes} />
            <FieldSelect label="Virulence Factor Genes" value={currentSample.virulence_factor_genes} 
              onChange={(v) => updateCurrentSample('virulence_factor_genes', v)}
              options={fields.virulenceGenes} />
            <FieldSelect label="Resistance Genes" value={currentSample.resistance_genes} 
              onChange={(v) => updateCurrentSample('resistance_genes', v)}
              options={fields.resistanceGenes} />
            <FieldSelect label="Plasmid Identified" value={currentSample.plasmid_identified} 
              onChange={(v) => updateCurrentSample('plasmid_identified', v)}
              options={fields.plasmids} />
            <FieldSelect label="Destination Of most recent travel country" value={currentSample.destination_of_most_recent_travel_country} 
              onChange={(v) => updateCurrentSample('destination_of_most_recent_travel_country', v)}
              options={destinations} />
          </>
        );
      case 'klebsiella':
        return (
          <>
            <FieldSelect label="Specimen Source Category" value={currentSample.specimen_source_material_category} 
              onChange={(v) => updateCurrentSample('specimen_source_material_category', v)}
              options={fields.specimenCategories} />
            <FieldSelect label="Biospecimen" value={currentSample.biospecimen} 
              onChange={(v) => updateCurrentSample('biospecimen', v)}
              options={fields.biospecimens} />
            <FieldSelect label="Host Scientific Name" value={currentSample.host_scientific_name} 
              onChange={(v) => updateCurrentSample('host_scientific_name', v)}
              options={fields.hostScientificNames} />
            <FieldSelect label="Host Disease" value={currentSample.host_disease} 
              onChange={(v) => updateCurrentSample('host_disease', v)}
              options={fields.hostDiseases} />
            <FieldSelect label="Virulence Factor Gene" value={currentSample.virulence_factor_gene} 
              onChange={(v) => updateCurrentSample('virulence_factor_gene', v)}
              options={fields.virulenceGenes} />
            <FieldSelect label="Resistance Genes" value={currentSample.resistance_genes} 
              onChange={(v) => updateCurrentSample('resistance_genes', v)}
              options={fields.resistanceGenes} />
          </>
        );
      case 'mpox':
        return (
          <>
            <FieldSelect label="Anatomical Material" value={currentSample.anatomical_material} 
              onChange={(v) => updateCurrentSample('anatomical_material', v)}
              options={fields.anatomicalMaterials} />
            <FieldSelect label="Anatomical Part" value={currentSample.anatomical_part} 
              onChange={(v) => updateCurrentSample('anatomical_part', v)}
              options={fields.anatomicalParts} />
            <FieldSelect label="Body Product" value={currentSample.body_product} 
              onChange={(v) => updateCurrentSample('body_product', v)}
              options={fields.bodyProducts} />
            <FieldSelect label="Signs and Symptoms" value={currentSample.signs_and_symptoms} 
              onChange={(v) => updateCurrentSample('signs_and_symptoms', v)}
              options={fields.signsSymptoms} />
            <FieldSelect label="Lineage/Clade Name" value={currentSample.lineage_clade_name} 
              onChange={(v) => updateCurrentSample('lineage_clade_name', v)}
              options={fields.lineageClades} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <div style={{maxWidth: '1280px', margin: '0 auto'}}>
        <div style={styles.card}>
          <h1 style={styles.title}>Pathogen Metadata Generator</h1>
          
          <div style={{marginBottom: '24px'}}>
            <label style={styles.label}>Select Pathogen</label>
            <div style={styles.grid3}>
              {Object.entries(pathogens).map(([key, pathogen]) => {
                const Icon = pathogen.icon;
                const isSelected = selectedPathogen === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedPathogen(key);
                      setGeneratedData([]);
                    }}
                    style={{
                      ...styles.pathogenCard,
                      ...(isSelected ? styles.pathogenCardSelected : {})
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) e.currentTarget.style.borderColor = '#d1d5db';
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) e.currentTarget.style.borderColor = '#e5e7eb';
                    }}
                  >
                    <Icon style={{margin: '0 auto 8px', color: isSelected ? '#2563eb' : '#9ca3af'}} size={32} />
                    <div style={{fontWeight: '500', color: isSelected ? '#2563eb' : '#374151'}}>
                      {pathogen.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={styles.flexRow}>
            <div style={{flex: 1}}>
              <label style={styles.label}>Number of Samples</label>
              <input
                type="number"
                min="1"
                max="100"
                value={numSamples}
                onChange={(e) => setNumSamples(Math.max(1, parseInt(e.target.value) || 1))}
                style={styles.input}
              />
            </div>
            
            <button
              onClick={generateData}
              style={{...styles.button, ...styles.buttonPrimary, marginTop: '24px'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
            >
              <RefreshCw size={18} />
              Generate
            </button>

            {generatedData.length > 0 && (
              <>
                <button 
                  onClick={downloadJSON} 
                  style={{...styles.button, ...styles.buttonSuccess, marginTop: '24px'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#15803d'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#16a34a'}
                >
                  <Download size={18} /> JSON
                </button>
                <button 
                  onClick={downloadTSV} 
                  style={{...styles.button, ...styles.buttonEmerald, marginTop: '24px'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#047857'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#059669'}
                >
                  <Download size={18} /> TSV
                </button>
                <button 
                  onClick={copyToClipboard} 
                  style={{...styles.button, ...styles.buttonPurple, marginTop: '24px'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7e22ce'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#9333ea'}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </>
            )}
          </div>
        </div>

        {generatedData.length > 0 && (
          <div style={styles.grid2}>
            <div style={styles.card}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
                <h2 style={styles.subtitle}>Picklist Fields</h2>
                {generatedData.length > 1 && (
                  <select
                    value={currentSampleIndex}
                    onChange={(e) => {
                      const idx = parseInt(e.target.value);
                      setCurrentSampleIndex(idx);
                      setEditableJSON(JSON.stringify(generatedData[idx], null, 2));
                    }}
                    style={{...styles.select, width: 'auto', padding: '4px 12px'}}
                  >
                    {generatedData.map((_, idx) => (
                      <option key={idx} value={idx}>Sample {idx + 1}</option>
                    ))}
                  </select>
                )}
              </div>

              <div style={styles.scrollArea}>
                <FieldSelect label="Country" value={currentSample.geo_loc_name_country} 
                  onChange={(v) => updateCurrentSample('geo_loc_name_country', v)}
                  options={countries} />
                <FieldSelect label="State/Province" value={currentSample.geo_loc_name_state_province_territory} 
                  onChange={(v) => updateCurrentSample('geo_loc_name_state_province_territory', v)}
                  options={states} />
                <FieldSelect label="Subject Sex" value={currentSample.subject_sex || currentSample.host_sex} 
                  onChange={(v) => updateCurrentSample(currentSample.subject_sex !== undefined ? 'subject_sex' : 'host_sex', v)}
                  options={commonFields.sexes} />
                <FieldSelect label="Age Unit" value={currentSample.subject_age_unit || currentSample.host_age_unit} 
                  onChange={(v) => updateCurrentSample(currentSample.subject_age_unit !== undefined ? 'subject_age_unit' : 'host_age_unit', v)}
                  options={commonFields.ageUnits} />
                <FieldSelect label="Disease Outcome" value={currentSample.subject_disease_outcome || currentSample.host_disease_outcome || currentSample.host_health_outcome} 
                  onChange={(v) => {
                    const field = currentSample.subject_disease_outcome !== undefined ? 'subject_disease_outcome' : 
                                  currentSample.host_disease_outcome !== undefined ? 'host_disease_outcome' : 'host_health_outcome';
                    updateCurrentSample(field, v);
                  }}
                  options={commonFields.outcomes} />
                <FieldSelect label="Purpose of Sampling" value={currentSample.purpose_of_sampling} 
                  onChange={(v) => updateCurrentSample('purpose_of_sampling', v)}
                  options={commonFields.samplingPurposes} />
                <FieldSelect label="Purpose of Sequencing" value={currentSample.purpose_of_sequencing} 
                  onChange={(v) => updateCurrentSample('purpose_of_sequencing', v)}
                  options={commonFields.sequencingPurposes} />
                <FieldSelect label="Sequencing Instrument" value={currentSample.sequencing_instrument} 
                  onChange={(v) => updateCurrentSample('sequencing_instrument', v)}
                  options={commonFields.instruments} />
                
                {renderPicklistFields()}
              </div>
            </div>

            <div style={styles.card}>
              <h2 style={styles.subtitle}>JSON Editor</h2>
              <div>
                <textarea
                  value={editableJSON}
                  onChange={(e) => handleJSONEdit(e.target.value)}
                  style={styles.jsonEditor}
                  spellCheck="false"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PathogenDataGenerator;