/* Une ligne par pays : code | niveau | continent | article | pays | capitale | villes pièges | remarque
   continent : E Europe, F Afrique, A Amériques, S Asie, O Océanie
   article : f (de la), m (du), l (de l’), p (des), d (de), v (d’) */
const PAYS=`
FR|1|E|f|France|Paris|Lyon,Marseille
ES|1|E|l|Espagne|Madrid|Barcelone,Séville
IT|1|E|l|Italie|Rome|Milan,Venise
DE|1|E|l|Allemagne|Berlin|Munich,Hambourg
GB|1|E|m|Royaume-Uni|Londres|Manchester,Liverpool
PT|1|E|m|Portugal|Lisbonne|Porto
BE|1|E|f|Belgique|Bruxelles|Anvers,Liège
NL|1|E|p|Pays-Bas|Amsterdam|Rotterdam|Le gouvernement, lui, siège à La Haye.
LU|1|E|m|Luxembourg|Luxembourg|
MC|1|E|d|Monaco|Monaco|
GR|1|E|f|Grèce|Athènes|Thessalonique
IE|1|E|l|Irlande|Dublin|Cork
AT|1|E|l|Autriche|Vienne|Salzbourg
SE|1|E|f|Suède|Stockholm|Göteborg
NO|1|E|f|Norvège|Oslo|Bergen
DK|1|E|m|Danemark|Copenhague|Aarhus
FI|1|E|f|Finlande|Helsinki|
IS|1|E|l|Islande|Reykjavik||C’est la capitale la plus au nord du monde.
PL|1|E|f|Pologne|Varsovie|Cracovie
HU|1|E|f|Hongrie|Budapest|
CZ|1|E|f|Tchéquie|Prague|Brno
RO|1|E|f|Roumanie|Bucarest|
RU|1|E|f|Russie|Moscou|Saint-Pétersbourg
UA|1|E|l|Ukraine|Kiev|Odessa|En ukrainien, on écrit Kyiv.
US|1|A|p|États-Unis|Washington|New York,Los Angeles|New York l’a été brièvement, jusqu’en 1790.
MX|1|A|m|Mexique|Mexico|Cancún
CU|1|A|d|Cuba|La Havane|
AR|1|A|l|Argentine|Buenos Aires|Córdoba
PE|1|A|m|Pérou|Lima|Cuzco
CL|1|A|m|Chili|Santiago|Valparaíso
CO|1|A|f|Colombie|Bogota|Medellín
CN|1|S|f|Chine|Pékin|Shanghai
JP|1|S|m|Japon|Tokyo|Kyoto,Osaka
KR|1|S|f|Corée du Sud|Séoul|Busan
IN|1|S|l|Inde|New Delhi|Bombay,Calcutta
TH|1|S|f|Thaïlande|Bangkok|
SG|1|S|d|Singapour|Singapour|
LB|1|S|m|Liban|Beyrouth|Tripoli
EG|1|F|l|Égypte|Le Caire|Alexandrie
MA|1|F|m|Maroc|Rabat|Casablanca,Marrakech
DZ|1|F|l|Algérie|Alger|Oran
TN|1|F|f|Tunisie|Tunis|Sfax
SN|1|F|m|Sénégal|Dakar|Saint-Louis
CH|2|E|f|Suisse|Berne|Genève,Zurich|Les Suisses parlent de « ville fédérale ».
HR|2|E|f|Croatie|Zagreb|Split,Dubrovnik
RS|2|E|f|Serbie|Belgrade|
BG|2|E|f|Bulgarie|Sofia|Varna
SK|2|E|f|Slovaquie|Bratislava|
SI|2|E|f|Slovénie|Ljubljana|Maribor
EE|2|E|l|Estonie|Tallinn|
LV|2|E|f|Lettonie|Riga|
LT|2|E|f|Lituanie|Vilnius|Kaunas
BY|2|E|f|Biélorussie|Minsk|
AL|2|E|l|Albanie|Tirana|
BA|2|E|f|Bosnie-Herzégovine|Sarajevo|Mostar
CY|2|E|d|Chypre|Nicosie|Limassol
MT|2|E|d|Malte|La Valette|
VA|2|E|m|Vatican|Cité du Vatican|
AD|2|E|v|Andorre|Andorre-la-Vieille|
TR|2|S|f|Turquie|Ankara|Istanbul,Izmir|Elle a été choisie en 1923.
CA|2|A|m|Canada|Ottawa|Toronto,Montréal|C’est la reine Victoria qui l’a choisie.
BR|2|A|m|Brésil|Brasilia|Rio de Janeiro,São Paulo|Construite de toutes pièces, elle a remplacé Rio en 1960.
VE|2|A|m|Venezuela|Caracas|Maracaibo
EC|2|A|l|Équateur|Quito|Guayaquil|Elle est perchée à environ 2 850 mètres d’altitude.
BO|2|A|f|Bolivie|Sucre|Santa Cruz,Cochabamba|C’est la capitale constitutionnelle ; le gouvernement siège à La Paz.
UY|2|A|l|Uruguay|Montevideo|
PY|2|A|m|Paraguay|Asuncion|
PA|2|A|m|Panama|Panama|
CR|2|A|m|Costa Rica|San José|
GT|2|A|m|Guatemala|Guatemala|
HT|2|A|v|Haïti|Port-au-Prince|
DO|2|A|f|République dominicaine|Saint-Domingue|Punta Cana
JM|2|A|f|Jamaïque|Kingston|Montego Bay
NI|2|A|m|Nicaragua|Managua|
AU|2|O|l|Australie|Canberra|Sydney,Melbourne|Elle a été créée pour départager Sydney et Melbourne.
NZ|2|O|f|Nouvelle-Zélande|Wellington|Auckland|C’est la capitale la plus au sud du monde.
VN|2|S|m|Vietnam|Hanoï|Hô-Chi-Minh-Ville
KH|2|S|m|Cambodge|Phnom Penh|Siem Reap
LA|2|S|m|Laos|Vientiane|Luang Prabang
MY|2|S|f|Malaisie|Kuala Lumpur|Malacca|Le gouvernement siège juste à côté, à Putrajaya.
ID|2|S|l|Indonésie|Jakarta|Surabaya,Bandung|Une nouvelle capitale, Nusantara, est en construction à Bornéo.
PH|2|S|p|Philippines|Manille|Cebu
KP|2|S|f|Corée du Nord|Pyongyang|
MN|2|S|f|Mongolie|Oulan-Bator|
NP|2|S|m|Népal|Katmandou|Pokhara
BD|2|S|m|Bangladesh|Dacca|Chittagong
PK|2|S|m|Pakistan|Islamabad|Karachi,Lahore|Elle a remplacé Karachi dans les années 1960.
AF|2|S|l|Afghanistan|Kaboul|Kandahar
IR|2|S|l|Iran|Téhéran|Ispahan
IQ|2|S|l|Irak|Bagdad|Bassora
SY|2|S|f|Syrie|Damas|Alep
JO|2|S|f|Jordanie|Amman|Pétra
SA|2|S|l|Arabie saoudite|Riyad|Djeddah,La Mecque
AE|2|S|p|Émirats arabes unis|Abou Dabi|Dubaï
QA|2|S|m|Qatar|Doha|
KW|2|S|m|Koweït|Koweït|
GE|2|S|f|Géorgie|Tbilissi|Batoumi
AM|2|S|l|Arménie|Erevan|
KZ|2|S|m|Kazakhstan|Astana|Almaty|Elle s’est appelée Noursoultan de 2019 à 2022.
LY|2|F|f|Libye|Tripoli|Benghazi
ML|2|F|m|Mali|Bamako|Tombouctou
CI|2|F|f|Côte d’Ivoire|Yamoussoukro|Abidjan,Bouaké|Abidjan reste la plus grande ville du pays.
CM|2|F|m|Cameroun|Yaoundé|Douala
CD|2|F|f|République démocratique du Congo|Kinshasa|Lubumbashi|Brazzaville est juste en face, de l’autre côté du fleuve.
MG|2|F|d|Madagascar|Antananarivo|Toamasina
KE|2|F|m|Kenya|Nairobi|Mombasa
ET|2|F|l|Éthiopie|Addis-Abeba|
NG|2|F|m|Nigeria|Abuja|Lagos,Kano|Elle a remplacé Lagos en 1991.
GH|2|F|m|Ghana|Accra|Kumasi
ZA|2|F|l|Afrique du Sud|Pretoria|Johannesburg,Durban|Le pays a aussi Le Cap (Parlement) et Bloemfontein (justice).
DJ|2|F|d|Djibouti|Djibouti|
SM|3|E|d|Saint-Marin|Saint-Marin|
LI|3|E|m|Liechtenstein|Vaduz|
ME|3|E|m|Monténégro|Podgorica|Kotor,Budva
MK|3|E|f|Macédoine du Nord|Skopje|Ohrid
MD|3|E|f|Moldavie|Chisinau|Tiraspol
HN|3|A|m|Honduras|Tegucigalpa|San Pedro Sula
SV|3|A|m|Salvador|San Salvador|
BZ|3|A|m|Belize|Belmopan|Belize City|Elle a remplacé Belize City, trop exposée aux ouragans.
GY|3|A|m|Guyana|Georgetown|
SR|3|A|m|Suriname|Paramaribo|
BS|3|A|p|Bahamas|Nassau|Freeport
BB|3|A|f|Barbade|Bridgetown|
TT|3|A|d|Trinité-et-Tobago|Port-d’Espagne|
DM|3|A|f|Dominique|Roseau|
GD|3|A|f|Grenade|Saint-Georges|
LC|3|A|d|Sainte-Lucie|Castries|
VC|3|A|d|Saint-Vincent-et-les-Grenadines|Kingstown|
AG|3|A|v|Antigua-et-Barbuda|Saint John’s|
KN|3|A|d|Saint-Christophe-et-Niévès|Basseterre|
AZ|3|S|l|Azerbaïdjan|Bakou|
UZ|3|S|l|Ouzbékistan|Tachkent|Samarcande,Boukhara
TM|3|S|m|Turkménistan|Achgabat|
KG|3|S|m|Kirghizistan|Bichkek|Och
TJ|3|S|m|Tadjikistan|Douchanbé|
BT|3|S|m|Bhoutan|Thimphou|Paro
MV|3|S|p|Maldives|Malé|
LK|3|S|m|Sri Lanka|Sri Jayawardenapura Kotte|Kandy,Galle|Elle se trouve juste à côté de Colombo, la plus grande ville.
MM|3|S|f|Birmanie|Naypyidaw|Rangoun,Mandalay|Elle a remplacé Rangoun en 2005.
BN|3|S|m|Brunei|Bandar Seri Begawan|
TL|3|S|m|Timor oriental|Dili|
BH|3|S|d|Bahreïn|Manama|
OM|3|S|v|Oman|Mascate|Salalah
YE|3|S|m|Yémen|Sanaa|Taëz|Aden sert de capitale provisoire depuis la guerre.
MR|3|F|f|Mauritanie|Nouakchott|Nouadhibou
NE|3|F|m|Niger|Niamey|Agadez
TD|3|F|m|Tchad|N’Djaména|Moundou
SD|3|F|m|Soudan|Khartoum|Port-Soudan
SS|3|F|m|Soudan du Sud|Djouba|
ER|3|F|l|Érythrée|Asmara|Massaoua
SO|3|F|f|Somalie|Mogadiscio|Hargeisa
BF|3|F|m|Burkina Faso|Ouagadougou|Bobo-Dioulasso
BJ|3|F|m|Bénin|Porto-Novo|Parakou,Ouidah|Le gouvernement siège surtout à Cotonou.
TG|3|F|m|Togo|Lomé|Kara
GN|3|F|f|Guinée|Conakry|
GW|3|F|f|Guinée-Bissau|Bissau|
GQ|3|F|f|Guinée équatoriale|Ciudad de la Paz|Bata|C’est tout récent : elle a remplacé Malabo en janvier 2026.
GM|3|F|f|Gambie|Banjul|Serrekunda
SL|3|F|f|Sierra Leone|Freetown|
LR|3|F|m|Liberia|Monrovia|
CV|3|F|m|Cap-Vert|Praia|Mindelo
ST|3|F|d|Sao Tomé-et-Principe|Sao Tomé|
GA|3|F|m|Gabon|Libreville|Port-Gentil,Franceville
CG|3|F|f|République du Congo|Brazzaville|Pointe-Noire|Kinshasa est juste en face, de l’autre côté du fleuve.
CF|3|F|f|République centrafricaine|Bangui|
AO|3|F|l|Angola|Luanda|Benguela
ZM|3|F|f|Zambie|Lusaka|Ndola
ZW|3|F|m|Zimbabwe|Harare|Bulawayo
MW|3|F|m|Malawi|Lilongwe|Blantyre
MZ|3|F|m|Mozambique|Maputo|Beira
BW|3|F|m|Botswana|Gaborone|Francistown
NA|3|F|f|Namibie|Windhoek|Swakopmund
LS|3|F|m|Lesotho|Maseru|
SZ|3|F|l|Eswatini|Mbabane|Manzini|Le Parlement se trouve à Lobamba.
RW|3|F|m|Rwanda|Kigali|
BI|3|F|m|Burundi|Gitega|Bujumbura|Elle a remplacé Bujumbura en 2019.
UG|3|F|l|Ouganda|Kampala|Entebbe
TZ|3|F|f|Tanzanie|Dodoma|Dar es Salaam,Arusha|Dar es Salaam reste la plus grande ville.
KM|3|F|p|Comores|Moroni|
SC|3|F|p|Seychelles|Victoria|
MU|3|F|d|Maurice|Port-Louis|
PG|3|O|f|Papouasie-Nouvelle-Guinée|Port Moresby|Lae
FJ|3|O|p|Fidji|Suva|Nadi
SB|3|O|p|Îles Salomon|Honiara|
VU|3|O|m|Vanuatu|Port-Vila|
WS|3|O|p|Samoa|Apia|
TO|3|O|p|Tonga|Nuku’alofa|
KI|3|O|p|Kiribati|Tarawa-Sud|
TV|3|O|p|Tuvalu|Funafuti|
NR|3|O|d|Nauru|Yaren||Nauru n’a pas de capitale officielle : c’est là que siège le gouvernement.
FM|3|O|f|Micronésie|Palikir|
MH|3|O|p|Îles Marshall|Majuro|
PW|3|O|p|Palaos|Ngerulmud|Koror|Elle a remplacé Koror en 2006.
`.trim().split('\n').map(s=>{
  const [id,l,k,art,nom,cap,pg,note]=s.split('|');
  const de={f:'de la ',m:'du ',l:'de l’',p:'des ',d:'de ',v:'d’'}[art]+nom;
  return {id,l:+l,k,nom,cap,de,pieges:pg?pg.split(','):[],note:note||''};
});
