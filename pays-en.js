/* English names, same order of trap cities as pays.js:
   code | t = takes "the" | country | capital | trap cities | note */
const PAYS_EN=`
FR||France|Paris|Lyon,Marseille
ES||Spain|Madrid|Barcelona,Seville
IT||Italy|Rome|Milan,Venice
DE||Germany|Berlin|Munich,Hamburg
GB|t|United Kingdom|London|Manchester,Liverpool
PT||Portugal|Lisbon|Porto
BE||Belgium|Brussels|Antwerp,Liège
NL|t|Netherlands|Amsterdam|Rotterdam|The government itself sits in The Hague.
LU||Luxembourg|Luxembourg|
MC||Monaco|Monaco|
GR||Greece|Athens|Thessaloniki
IE||Ireland|Dublin|Cork
AT||Austria|Vienna|Salzburg
SE||Sweden|Stockholm|Gothenburg
NO||Norway|Oslo|Bergen
DK||Denmark|Copenhagen|Aarhus
FI||Finland|Helsinki|
IS||Iceland|Reykjavik||It is the northernmost capital in the world.
PL||Poland|Warsaw|Krakow
HU||Hungary|Budapest|
CZ||Czechia|Prague|Brno
RO||Romania|Bucharest|
RU||Russia|Moscow|Saint Petersburg
UA||Ukraine|Kyiv|Odesa|You may also see it written Kiev.
US|t|United States|Washington|New York,Los Angeles|New York briefly held the title, until 1790.
MX||Mexico|Mexico City|Cancún
CU||Cuba|Havana|
AR||Argentina|Buenos Aires|Córdoba
PE||Peru|Lima|Cusco
CL||Chile|Santiago|Valparaíso
CO||Colombia|Bogotá|Medellín
CN||China|Beijing|Shanghai
JP||Japan|Tokyo|Kyoto,Osaka
KR||South Korea|Seoul|Busan
IN||India|New Delhi|Mumbai,Kolkata
TH||Thailand|Bangkok|
SG||Singapore|Singapore|
LB||Lebanon|Beirut|Tripoli
EG||Egypt|Cairo|Alexandria
MA||Morocco|Rabat|Casablanca,Marrakesh
DZ||Algeria|Algiers|Oran
TN||Tunisia|Tunis|Sfax
SN||Senegal|Dakar|Saint-Louis
CH||Switzerland|Bern|Geneva,Zurich|The Swiss call it the “federal city”.
HR||Croatia|Zagreb|Split,Dubrovnik
RS||Serbia|Belgrade|
BG||Bulgaria|Sofia|Varna
SK||Slovakia|Bratislava|
SI||Slovenia|Ljubljana|Maribor
EE||Estonia|Tallinn|
LV||Latvia|Riga|
LT||Lithuania|Vilnius|Kaunas
BY||Belarus|Minsk|
AL||Albania|Tirana|
BA||Bosnia and Herzegovina|Sarajevo|Mostar
CY||Cyprus|Nicosia|Limassol
MT||Malta|Valletta|
VA||Vatican City|Vatican City|
AD||Andorra|Andorra la Vella|
TR||Turkey|Ankara|Istanbul,Izmir|It was chosen in 1923.
CA||Canada|Ottawa|Toronto,Montreal|Queen Victoria picked it.
BR||Brazil|Brasília|Rio de Janeiro,São Paulo|Built from scratch, it replaced Rio in 1960.
VE||Venezuela|Caracas|Maracaibo
EC||Ecuador|Quito|Guayaquil|It sits about 2,850 metres above sea level.
BO||Bolivia|Sucre|Santa Cruz,Cochabamba|It is the constitutional capital; the government sits in La Paz.
UY||Uruguay|Montevideo|
PY||Paraguay|Asunción|
PA||Panama|Panama City|
CR||Costa Rica|San José|
GT||Guatemala|Guatemala City|
HT||Haiti|Port-au-Prince|
DO|t|Dominican Republic|Santo Domingo|Punta Cana
JM||Jamaica|Kingston|Montego Bay
NI||Nicaragua|Managua|
AU||Australia|Canberra|Sydney,Melbourne|It was created to settle the rivalry between Sydney and Melbourne.
NZ||New Zealand|Wellington|Auckland|It is the southernmost capital in the world.
VN||Vietnam|Hanoi|Ho Chi Minh City
KH||Cambodia|Phnom Penh|Siem Reap
LA||Laos|Vientiane|Luang Prabang
MY||Malaysia|Kuala Lumpur|Malacca|The government sits right next door, in Putrajaya.
ID||Indonesia|Jakarta|Surabaya,Bandung|A new capital, Nusantara, is being built on Borneo.
PH|t|Philippines|Manila|Cebu
KP||North Korea|Pyongyang|
MN||Mongolia|Ulaanbaatar|
NP||Nepal|Kathmandu|Pokhara
BD||Bangladesh|Dhaka|Chittagong
PK||Pakistan|Islamabad|Karachi,Lahore|It replaced Karachi in the 1960s.
AF||Afghanistan|Kabul|Kandahar
IR||Iran|Tehran|Isfahan
IQ||Iraq|Baghdad|Basra
SY||Syria|Damascus|Aleppo
JO||Jordan|Amman|Petra
SA||Saudi Arabia|Riyadh|Jeddah,Mecca
AE|t|United Arab Emirates|Abu Dhabi|Dubai
QA||Qatar|Doha|
KW||Kuwait|Kuwait City|
GE||Georgia|Tbilisi|Batumi
AM||Armenia|Yerevan|
KZ||Kazakhstan|Astana|Almaty|It was called Nur-Sultan from 2019 to 2022.
LY||Libya|Tripoli|Benghazi
ML||Mali|Bamako|Timbuktu
CI||Ivory Coast|Yamoussoukro|Abidjan,Bouaké|Abidjan is still the largest city.
CM||Cameroon|Yaoundé|Douala
CD|t|Democratic Republic of the Congo|Kinshasa|Lubumbashi|Brazzaville is just across the river.
MG||Madagascar|Antananarivo|Toamasina
KE||Kenya|Nairobi|Mombasa
ET||Ethiopia|Addis Ababa|
NG||Nigeria|Abuja|Lagos,Kano|It replaced Lagos in 1991.
GH||Ghana|Accra|Kumasi
ZA||South Africa|Pretoria|Johannesburg,Durban|The country also has Cape Town (parliament) and Bloemfontein (justice).
DJ||Djibouti|Djibouti|
SM||San Marino|San Marino|
LI||Liechtenstein|Vaduz|
ME||Montenegro|Podgorica|Kotor,Budva
MK||North Macedonia|Skopje|Ohrid
MD||Moldova|Chisinau|Tiraspol
HN||Honduras|Tegucigalpa|San Pedro Sula
SV||El Salvador|San Salvador|
BZ||Belize|Belmopan|Belize City|It replaced Belize City, which was too exposed to hurricanes.
GY||Guyana|Georgetown|
SR||Suriname|Paramaribo|
BS|t|Bahamas|Nassau|Freeport
BB||Barbados|Bridgetown|
TT||Trinidad and Tobago|Port of Spain|
DM||Dominica|Roseau|
GD||Grenada|Saint George’s|
LC||Saint Lucia|Castries|
VC||Saint Vincent and the Grenadines|Kingstown|
AG||Antigua and Barbuda|Saint John’s|
KN||Saint Kitts and Nevis|Basseterre|
AZ||Azerbaijan|Baku|
UZ||Uzbekistan|Tashkent|Samarkand,Bukhara
TM||Turkmenistan|Ashgabat|
KG||Kyrgyzstan|Bishkek|Osh
TJ||Tajikistan|Dushanbe|
BT||Bhutan|Thimphu|Paro
MV|t|Maldives|Malé|
LK||Sri Lanka|Sri Jayawardenepura Kotte|Kandy,Galle|It lies right next to Colombo, the largest city.
MM||Myanmar|Naypyidaw|Yangon,Mandalay|It replaced Yangon in 2005.
BN||Brunei|Bandar Seri Begawan|
TL||Timor-Leste|Dili|
BH||Bahrain|Manama|
OM||Oman|Muscat|Salalah
YE||Yemen|Sanaa|Taiz|Aden has served as temporary capital since the war.
MR||Mauritania|Nouakchott|Nouadhibou
NE||Niger|Niamey|Agadez
TD||Chad|N’Djamena|Moundou
SD||Sudan|Khartoum|Port Sudan
SS||South Sudan|Juba|
ER||Eritrea|Asmara|Massawa
SO||Somalia|Mogadishu|Hargeisa
BF||Burkina Faso|Ouagadougou|Bobo-Dioulasso
BJ||Benin|Porto-Novo|Parakou,Ouidah|The government mostly sits in Cotonou.
TG||Togo|Lomé|Kara
GN||Guinea|Conakry|
GW||Guinea-Bissau|Bissau|
GQ||Equatorial Guinea|Ciudad de la Paz|Bata|This is brand new: it replaced Malabo in January 2026.
GM|t|Gambia|Banjul|Serrekunda
SL||Sierra Leone|Freetown|
LR||Liberia|Monrovia|
CV||Cape Verde|Praia|Mindelo
ST||São Tomé and Príncipe|São Tomé|
GA||Gabon|Libreville|Port-Gentil,Franceville
CG|t|Republic of the Congo|Brazzaville|Pointe-Noire|Kinshasa is just across the river.
CF|t|Central African Republic|Bangui|
AO||Angola|Luanda|Benguela
ZM||Zambia|Lusaka|Ndola
ZW||Zimbabwe|Harare|Bulawayo
MW||Malawi|Lilongwe|Blantyre
MZ||Mozambique|Maputo|Beira
BW||Botswana|Gaborone|Francistown
NA||Namibia|Windhoek|Swakopmund
LS||Lesotho|Maseru|
SZ||Eswatini|Mbabane|Manzini|Parliament sits in Lobamba.
RW||Rwanda|Kigali|
BI||Burundi|Gitega|Bujumbura|It replaced Bujumbura in 2019.
UG||Uganda|Kampala|Entebbe
TZ||Tanzania|Dodoma|Dar es Salaam,Arusha|Dar es Salaam is still the largest city.
KM|t|Comoros|Moroni|
SC|t|Seychelles|Victoria|
MU||Mauritius|Port Louis|
PG||Papua New Guinea|Port Moresby|Lae
FJ||Fiji|Suva|Nadi
SB|t|Solomon Islands|Honiara|
VU||Vanuatu|Port Vila|
WS||Samoa|Apia|
TO||Tonga|Nukuʻalofa|
KI||Kiribati|South Tarawa|
TV||Tuvalu|Funafuti|
NR||Nauru|Yaren||Nauru has no official capital: this is where the government sits.
FM||Micronesia|Palikir|
MH|t|Marshall Islands|Majuro|
PW||Palau|Ngerulmud|Koror|It replaced Koror in 2006.
`.trim().split('\n').map(s=>{
  const [id,t,nom,cap,pg,note]=s.split('|');
  return [id,{nom,cap,de:'of '+(t?'the ':'')+nom,pieges:pg?pg.split(','):[],note:note||''}];
});
