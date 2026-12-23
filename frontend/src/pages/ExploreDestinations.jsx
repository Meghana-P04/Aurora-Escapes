import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, CalendarDays, ChevronDown, Compass,
  MapPin, Search, ShoppingBag, Utensils, Users, X, CloudSun, Mountain,
} from "lucide-react";

const seasons = [
  { id: "Winter", months: "October – February", note: "Cooler days, clear skies and popular holiday travel." },
  { id: "Summer", months: "March – May", note: "A good time for hill stations, high-altitude escapes and cooler regions." },
  { id: "Monsoon", months: "June – September", note: "Lush landscapes and waterfalls; check local rain and road advisories." },
  { id: "Spring", months: "February – April", note: "Pleasant transitions, blossoms and comfortable sightseeing in many regions." },
];

const destinations = [
  { name:"Munnar", state:"Kerala", region:"Western Ghats", type:"Hill station", best:["Winter","Summer","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"3–4 days", summary:"Tea-covered hills, misty valleys and scenic drives through the Western Ghats.", attractions:["Eravikulam National Park","Mattupetty Dam","Top Station","Echo Point","Tea Museum"], food:["Puttu and kadala curry","Appam with stew","Kerala banana chips"], famous:["Fresh Munnar tea","Spices","Homemade chocolates"], tip:"Monsoon brings dramatic greenery, but heavy rain can affect road conditions and outdoor activities." },
  { name:"Alleppey (Alappuzha)", state:"Kerala", region:"Backwaters", type:"Backwater escape", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"A network of tranquil canals, lagoons and traditional houseboat experiences.", attractions:["Alappuzha Beach","Kuttanad backwaters","Pathiramanal Island","Marari Beach"], food:["Karimeen pollichathu","Appam and stew","Kerala seafood meals"], famous:["Coir products","Handicrafts","Spices"], tip:"Choose a reputable, licensed houseboat operator and confirm the route before booking." },
  { name:"Wayanad", state:"Kerala", region:"Western Ghats", type:"Nature & wildlife", best:["Winter","Summer"], crowd:{Winter:"Moderate–High",Summer:"Moderate",Monsoon:"Low",Spring:"Moderate"}, duration:"3 days", summary:"Forest trails, waterfalls, caves and mountain viewpoints.", attractions:["Edakkal Caves","Banasura Sagar Dam","Pookode Lake","Soochipara Falls"], food:["Malabar biryani","Puttu and kadala"," local banana chips"], famous:["Wayanad coffee","Pepper","Honey"], tip:"Some trails and waterfalls may close or become unsafe during intense monsoon rain." },
  { name:"Jaipur", state:"Rajasthan", region:"Pink City", type:"Heritage city", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Royal forts, palaces, colourful bazaars and celebrated Rajasthani craft.", attractions:["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar","Nahargarh Fort"], food:["Dal baati churma","Pyaaz kachori","Ghewar"], famous:["Blue pottery","Bandhani textiles","Gemstone jewellery"], tip:"Winter is the most comfortable sightseeing season; afternoons can be very hot in summer." },
  { name:"Udaipur", state:"Rajasthan", region:"Mewar", type:"Lakes & heritage", best:["Winter","Monsoon"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate–High",Spring:"Moderate"}, duration:"2–3 days", summary:"Lakefront palaces, old-city lanes and Aravalli views.", attractions:["City Palace","Lake Pichola","Jag Mandir","Saheliyon-ki-Bari","Sajjangarh Palace"], food:["Dal baati churma","Gatte ki sabzi","Mawa kachori"], famous:["Miniature paintings","Silver jewellery","Leather mojari"], tip:"Monsoon can make the lakes and surrounding hills especially scenic; check lake and boat conditions." },
  { name:"Jaisalmer", state:"Rajasthan", region:"Thar Desert", type:"Desert heritage", best:["Winter"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Golden sandstone architecture, desert landscapes and cultural evenings.", attractions:["Jaisalmer Fort","Patwon Ki Haveli","Gadisar Lake","Sam Sand Dunes"], food:["Ker sangri","Gatte ki sabzi","Makhania lassi"], famous:["Leather goods","Embroidery","Wooden crafts"], tip:"Plan desert activities for cooler hours and use established operators for dune experiences." },
  { name:"Goa", state:"Goa", region:"Konkan coast", type:"Beach & culture", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"4–5 days", summary:"Coastal villages, beaches, Portuguese-era heritage and lively food culture.", attractions:["Baga and Calangute beaches","Fontainhas","Basilica of Bom Jesus","Dudhsagar Falls"], food:["Goan fish curry rice","Prawn balchão","Bebinca"], famous:["Cashew products","Feni from licensed sellers","Azulejo-style tiles"], tip:"Monsoon is quieter and green, but sea swimming and some water sports may be restricted." },
  { name:"Manali", state:"Himachal Pradesh", region:"Kullu Valley", type:"Mountain retreat", best:["Winter","Summer"], crowd:{Winter:"High",Summer:"High",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"3–4 days", summary:"Mountain scenery, riverside walks and access to high-altitude landscapes.", attractions:["Solang Valley","Hadimba Temple","Old Manali","Atal Tunnel viewpoints"], food:["Siddu","Madra","Trout preparations"], famous:["Kullu shawls","Woollens","Local fruit products"], tip:"Snow and road access vary year to year. Check official road and weather advisories before heading to high passes." },
  { name:"Shimla", state:"Himachal Pradesh", region:"Himalayas", type:"Hill town", best:["Winter","Summer","Spring"], crowd:{Winter:"High",Summer:"High",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Colonial-era architecture, pine forests and panoramic ridge walks.", attractions:["The Ridge","Mall Road","Jakhoo Temple","Kufri","Viceregal Lodge"], food:["Chha gosht","Babru","Himachali dham"], famous:["Himachali caps","Woollens","Woodcraft"], tip:"Summer holidays are busy; reserve accommodation and transport early." },
  { name:"Srinagar", state:"Jammu and Kashmir", region:"Kashmir Valley", type:"Lake & mountain escape", best:["Summer","Spring","Winter"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Moderate",Spring:"High"}, duration:"3–4 days", summary:"Dal Lake, Mughal gardens and mountain views in the Kashmir Valley.", attractions:["Dal Lake","Mughal Gardens","Shankaracharya Temple","Pari Mahal","Hazratbal Shrine"], food:["Rogan josh","Kahwa","Yakhni"], famous:["Pashmina shawls","Kashmiri saffron","Papier-mâché crafts"], tip:"Spring blossoms and summer gardens are popular. Check current local travel advisories." },
  { name:"Ooty", state:"Tamil Nadu", region:"Nilgiri Hills", type:"Hill station", best:["Summer","Winter","Spring"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Tea estates, botanical gardens and the Nilgiri mountain railway.", attractions:["Ooty Lake","Government Botanical Garden","Doddabetta Peak","Nilgiri Mountain Railway"], food:["Ooty varkey","Homemade chocolates","South Indian meals"], famous:["Nilgiri tea","Eucalyptus products","Homemade chocolates"], tip:"Summer is a peak domestic holiday period; book the toy train in advance." },
  { name:"Kodaikanal", state:"Tamil Nadu", region:"Palani Hills", type:"Hill station", best:["Summer","Winter","Spring"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Low",Spring:"Moderate"}, duration:"2–3 days", summary:"Misty hills, lakeside paths and forest viewpoints.", attractions:["Kodaikanal Lake","Coaker's Walk","Pillar Rocks","Bryant Park","Dolphin's Nose"], food:["Homemade chocolates","Paniyaram","South Indian tiffin"], famous:["Eucalyptus oil","Handmade chocolates","Local fruits"], tip:"Fog and rain can reduce visibility; plan viewpoints flexibly." },
  { name:"Coorg (Kodagu)", state:"Karnataka", region:"Western Ghats", type:"Coffee country", best:["Winter","Summer"], crowd:{Winter:"Moderate–High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"3 days", summary:"Coffee plantations, forested hills and waterfalls.", attractions:["Abbey Falls","Raja's Seat","Dubare Elephant Camp","Talacauvery","Mandalpatti"], food:["Pandi curry","Kadambuttu","Coorg-style akki roti"], famous:["Coorg coffee","Pepper","Homemade wine from licensed producers"], tip:"Monsoon landscapes are beautiful, but heavy showers can affect plantation walks and waterfall access." },
  { name:"Hampi", state:"Karnataka", region:"Deccan plateau", type:"Heritage landscape", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Vijayanagara ruins, giant boulders and riverside heritage sites.", attractions:["Virupaksha Temple","Vittala Temple","Stone Chariot","Hemakuta Hill","Lotus Mahal"], food:["North Karnataka jolada rotti meals","Bisi bele bath","Local thali"], famous:["Banana fibre crafts","Stone souvenirs","Handloom textiles"], tip:"Explore the ruins early in the day; exposed heritage areas get very hot." },
  { name:"Araku Valley", state:"Andhra Pradesh", region:"Eastern Ghats", type:"Valley & coffee country", best:["Winter","Monsoon","Spring"], crowd:{Winter:"Moderate–High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2 days", summary:"Eastern Ghats scenery, coffee plantations and tribal culture.", attractions:["Borra Caves","Katiki Waterfalls","Coffee Museum","Padmapuram Gardens","Chaparai"], food:["Bamboo chicken","Ragi sangati","Andhra meals"], famous:["Araku coffee","Tribal handicrafts","Organic produce"], tip:"Rain can affect ghat-road journeys; check conditions before travel." },
  { name:"Visakhapatnam", state:"Andhra Pradesh", region:"Bay of Bengal coast", type:"Coastal city", best:["Winter","Spring"], crowd:{Winter:"Moderate–High",Summer:"Moderate",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Beaches, coastal viewpoints and nearby hill escapes.", attractions:["RK Beach","Kailasagiri","Submarine Museum","Yarada Beach","Borra Caves day trip"], food:["Bamboo chicken","Royyala iguru","Pootharekulu"], famous:["Kondapalli toys","Etikoppaka toys","Local sweets"], tip:"Avoid swimming in rough seas and follow beach safety flags." },
  { name:"Hyderabad", state:"Telangana", region:"Deccan plateau", type:"Heritage & food", best:["Winter","Monsoon"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Historic monuments, markets, museums and a celebrated food scene.", attractions:["Charminar","Golconda Fort","Salar Jung Museum","Chowmahalla Palace","Hussain Sagar"], food:["Hyderabadi biryani","Haleem (seasonal)","Irani chai and Osmania biscuits"], famous:["Pearls","Bidriware","Lac bangles"], tip:"Winter is comfortable for walking tours; plan outdoor visits outside peak afternoon heat." },
  { name:"Darjeeling", state:"West Bengal", region:"Eastern Himalayas", type:"Hill station", best:["Spring","Autumn","Winter"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Low",Spring:"High"}, duration:"3 days", summary:"Tea gardens, Himalayan views and heritage mountain rail journeys.", attractions:["Tiger Hill","Batasia Loop","Darjeeling Himalayan Railway","Tea estates","Peace Pagoda"], food:["Momos","Thukpa","Traditional Nepali meals"], famous:["Darjeeling tea","Woollens","Handmade crafts"], tip:"Monsoon clouds can obscure mountain views; spring and autumn often offer clearer conditions." },
  { name:"Gangtok", state:"Sikkim", region:"Eastern Himalayas", type:"Mountain city", best:["Spring","Winter"], crowd:{Winter:"Moderate",Summer:"Moderate–High",Monsoon:"Low",Spring:"Moderate–High"}, duration:"3–4 days", summary:"Monasteries, mountain panoramas and access to high-altitude lakes.", attractions:["Tsomgo Lake","Rumtek Monastery","MG Marg","Hanuman Tok","Nathula Pass (permit required)"], food:["Momos","Thukpa","Phagshapa"], famous:["Sikkim tea","Handwoven carpets","Local handicrafts"], tip:"High-altitude excursions require permits and are weather dependent; verify access before setting out." },
  { name:"Mumbai", state:"Maharashtra", region:"Konkan coast", type:"City & coastline", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Art deco architecture, waterfront promenades, markets and food culture.", attractions:["Gateway of India","Marine Drive","Elephanta Caves","Chhatrapati Shivaji Maharaj Vastu Sangrahalaya","Colaba Causeway"], food:["Vada pav","Pav bhaji","Bombay sandwich"], famous:["Kolhapuri chappals","Paithani textiles","Local street snacks"], tip:"Monsoon brings dramatic sea views but can disrupt ferries and outdoor plans." },
  { name:"Pune", state:"Maharashtra", region:"Deccan plateau", type:"Culture & hills", best:["Winter","Monsoon"], crowd:{Winter:"Moderate",Summer:"Moderate",Monsoon:"Moderate–High",Spring:"Moderate"}, duration:"2 days", summary:"Historic forts, museums and access to the Sahyadri hill country.", attractions:["Shaniwar Wada","Aga Khan Palace","Sinhagad Fort","Raja Dinkar Kelkar Museum"], food:["Misal pav","Mastani","Bakarwadi"], famous:["Pune petha","Bakarwadi","Traditional crafts"], tip:"Monsoon treks are scenic but require caution on slippery trails." },
  { name:"Rishikesh", state:"Uttarakhand", region:"Garhwal Himalayas", type:"River & wellness", best:["Winter","Spring","Autumn"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Low",Spring:"High"}, duration:"2–3 days", summary:"Ganga riverfronts, yoga centres, suspension bridges and outdoor adventure.", attractions:["Triveni Ghat","Ram Jhula","Neer Garh Waterfall","Beatles Ashram","Shivpuri"], food:["Aloo ke gutke","Local thalis","Jalebi"], famous:["Yoga products","Rudraksha items","Handmade spiritual crafts"], tip:"River rafting seasons and operating stretches are regulated; verify current permissions and river conditions." },
  { name:"Nainital", state:"Uttarakhand", region:"Kumaon Himalayas", type:"Lake town", best:["Summer","Spring","Winter"], crowd:{Winter:"Moderate",Summer:"High",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"A lakeside town surrounded by forested Himalayan foothills.", attractions:["Naini Lake","Snow View Point","Naina Devi Temple","Tiffin Top","Mall Road"], food:["Bal mithai","Aloo ke gutke","Bhatt ki churkani"], famous:["Bal mithai","Woollens","Woodcraft"], tip:"Summer holidays are busy; monsoon travel needs extra care due to landslide risk." },
  { name:"Agra", state:"Uttar Pradesh", region:"Yamuna plains", type:"Heritage city", best:["Winter"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1–2 days", summary:"Mughal architecture and one of India's most recognised heritage landmarks.", attractions:["Taj Mahal","Agra Fort","Fatehpur Sikri","Mehtab Bagh"], food:["Petha","Bedai and jalebi","Mughlai dishes"], famous:["Marble inlay work","Leather goods","Agra petha"], tip:"Visit major monuments early and check weekly closure days before planning." },
  { name:"Varanasi", state:"Uttar Pradesh", region:"Ganga riverfront", type:"Heritage & spirituality", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"High"}, duration:"2 days", summary:"Ancient riverfront ghats, temples, music and distinctive local crafts.", attractions:["Dashashwamedh Ghat","Kashi Vishwanath Temple","Sarnath","Assi Ghat","Banaras Hindu University"], food:["Kachori sabzi","Tamatar chaat","Banarasi lassi"], famous:["Banarasi silk sarees","Gulabi me enamelling","Wooden toys"], tip:"The ghats are busiest around ceremonies; follow local guidance and respect photography restrictions." },
  { name:"Puducherry", state:"Puducherry", region:"Coromandel coast", type:"Coastal heritage", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Seaside promenades, French-quarter architecture and cafés.", attractions:["White Town","Promenade Beach","Auroville","Paradise Beach","Sri Aurobindo Ashram"], food:["French-style pastries","Seafood curry","South Indian tiffin"], famous:["Handmade candles","Incense","Leather crafts"], tip:"Avoid the hottest afternoon hours for walking around White Town." },
  { name:"Shillong", state:"Meghalaya", region:"Khasi Hills", type:"Hill & waterfall escape", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Moderate",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"3–4 days", summary:"Rolling green hills, waterfalls, caves and living root bridge excursions nearby.", attractions:["Umiam Lake","Elephant Falls","Laitlum Canyon","Mawphlang Sacred Forest","Living Root Bridges day trip"], food:["Jadoh","Dohneiiong","Pumaloi"], famous:["Bamboo crafts","Khasi textiles","Local honey"], tip:"Monsoon rainfall is intense; trail access and road conditions can change quickly." },,
  { name:"Kaziranga", state:"Assam", region:"Brahmaputra Valley", type:"Wildlife & nature", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Closed/limited",Spring:"Moderate"}, duration:"2–3 days", summary:"A celebrated grassland and wetland landscape known for one-horned rhinoceroses.", attractions:["Kaziranga National Park safari zones","Orchid and Biodiversity Park","Brahmaputra river views"], food:["Assamese thali","Masor tenga","Pitha"], famous:["Assam tea","Muga silk","Bamboo crafts"], tip:"Park access is seasonal and subject to official opening dates, weather and safari availability." },
  { name:"Ziro Valley", state:"Arunachal Pradesh", region:"Apatani Plateau", type:"Valley & culture", best:["Summer","Spring"], crowd:{Winter:"Low",Summer:"Moderate",Monsoon:"Low",Spring:"Moderate"}, duration:"3 days", summary:"A scenic valley with rice fields, pine-covered hills and distinctive Apatani culture.", attractions:["Apatani villages","Talley Valley Wildlife Sanctuary","Pine Grove","Ziro viewpoints"], food:["Thukpa","Local bamboo shoot dishes","Smoked meat preparations"], famous:["Handwoven textiles","Bamboo crafts","Local produce"], tip:"Check Inner Line Permit requirements and road conditions before travel." },
  { name:"Rann of Kutch", state:"Gujarat", region:"Kutch", type:"Desert & culture", best:["Winter"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Low",Spring:"Low–Moderate"}, duration:"2–3 days", summary:"Vast white salt flats, craft villages and seasonal cultural celebrations.", attractions:["White Rann","Kala Dungar","Bhuj heritage sites","Mandvi Beach"], food:["Dabeli","Kutchi thali","Thepla"], famous:["Ajrakh prints","Rogan art","Bandhani textiles"], tip:"The Rann Utsav and access to the white desert are seasonal; verify dates and permits." },
  { name:"Khajuraho", state:"Madhya Pradesh", region:"Bundelkhand", type:"Heritage & architecture", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1–2 days", summary:"UNESCO-listed temple groups celebrated for intricate stone carvings and architecture.", attractions:["Western Group of Temples","Eastern Group of Temples","Archaeological Museum","Raneh Falls"], food:["Bundeli cuisine","Poha","Jalebi"], famous:["Stone crafts","Handloom textiles","Local handicrafts"], tip:"Winter is more comfortable for exploring the outdoor temple complex." },
  { name:"Konark & Puri", state:"Odisha", region:"Bay of Bengal coast", type:"Temple & coast", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Temple architecture, coastal scenery and a rich culinary tradition.", attractions:["Konark Sun Temple","Jagannath Temple","Puri Beach","Chilika Lake"], food:["Pakhala bhata","Chhena poda","Dalma"], famous:["Pattachitra paintings","Silver filigree","Pipili appliqué work"], tip:"Respect temple entry rules and check local beach safety conditions." },
  { name:"Amritsar", state:"Punjab", region:"Majha", type:"Heritage & food", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2 days", summary:"A historic city known for its spiritual landmarks, markets and Punjabi cuisine.", attractions:["Golden Temple","Jallianwala Bagh","Partition Museum","Wagah-Attari border ceremony"], food:["Amritsari kulcha","Chole","Lassi"], famous:["Phulkari embroidery","Punjabi juttis","Papad and wadiyan"], tip:"Visit the Golden Temple with respectful attire and follow visitor guidance." },
  { name:"Bodh Gaya", state:"Bihar", region:"Gaya district", type:"Spiritual heritage", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1–2 days", summary:"An internationally significant Buddhist pilgrimage destination.", attractions:["Mahabodhi Temple","Great Buddha Statue","Thai Monastery","Muchalinda Lake"], food:["Litti chokha","Thekua","Bihari thali"], famous:["Madhubani paintings","Sikki grass crafts","Local sweets"], tip:"Winter is generally more comfortable for walking between monasteries and sites." },
  { name:"Bastar", state:"Chhattisgarh", region:"Bastar plateau", type:"Waterfalls & culture", best:["Winter","Monsoon"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Moderate",Spring:"Low–Moderate"}, duration:"3 days", summary:"Forests, waterfalls and distinctive regional art and craft traditions.", attractions:["Chitrakote Falls","Tirathgarh Falls","Kanger Valley National Park","Bastar Palace"], food:["Chila","Bore baasi","Local tribal cuisine"], famous:["Dhokra metal craft","Bell metalwork","Terracotta"], tip:"Check park access, road conditions and local travel advisories before visiting remote areas." },
  { name:"Agartala", state:"Tripura", region:"Northeast India", type:"Culture & heritage", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Low–Moderate",Spring:"Moderate"}, duration:"2 days", summary:"Palaces, temples, lakes and a mix of Bengali and indigenous cultural influences.", attractions:["Ujjayanta Palace","Neermahal","Tripura Sundari Temple","Heritage Park"], food:["Mui borok","Chakhwi","Mosdeng serma"], famous:["Bamboo and cane crafts","Handloom textiles","Traditional jewellery"], tip:"Winter offers more comfortable conditions for day trips around the state." },
  { name:"Aizawl", state:"Mizoram", region:"Lushai Hills", type:"Hill city & culture", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Low",Spring:"Moderate"}, duration:"2–3 days", summary:"A hilltop city with panoramic views, markets and Mizo cultural experiences.", attractions:["Durtlang Hills","Solomon's Temple","Mizoram State Museum","Reiek Tlang"], food:["Bai","Sawhchiar","Mizo bamboo shoot dishes"], famous:["Puan textiles","Bamboo crafts","Handmade products"], tip:"Check entry formalities and road conditions; monsoon rain can affect hill travel." },
  { name:"Kohima", state:"Nagaland", region:"Naga Hills", type:"Culture & hills", best:["Winter","Spring"], crowd:{Winter:"High during festival",Summer:"Moderate",Monsoon:"Low",Spring:"Moderate"}, duration:"2–3 days", summary:"Hill scenery, Naga heritage and access to villages and memorial sites.", attractions:["Kohima War Cemetery","Kisama Heritage Village","Khonoma village","Dzukou Valley"], food:["Smoked pork","Axone dishes","Galho"], famous:["Naga shawls","Bamboo crafts","Beadwork"], tip:"The Hornbill Festival is held seasonally; confirm dates, permits and local transport." },
  { name:"Ranchi", state:"Jharkhand", region:"Chota Nagpur plateau", type:"Waterfalls & nature", best:["Winter","Monsoon"], crowd:{Winter:"Moderate",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2 days", summary:"A green plateau city with waterfalls, lakes and forested surroundings.", attractions:["Hundru Falls","Dassam Falls","Jonha Falls","Rock Garden","Tagore Hill"], food:["Dhuska","Thekua","Rugra mushroom dishes"], famous:["Tussar silk","Dokra craft","Bamboo products"], tip:"Waterfall flows are strongest in rainy months, but paths can be slippery and access may be restricted." },
  { name:"Gurugram & Sultanpur", state:"Haryana", region:"Delhi NCR", type:"Urban & birding escape", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1–2 days", summary:"A short urban break paired with a seasonal wetland birding experience.", attractions:["Sultanpur National Park","Kingdom of Dreams area","Sheetla Mata Mandir","Heritage Transport Museum"], food:["Bajra roti","Hara dhania chutney","Haryanvi thali"], famous:["Phulkari","Handloom products","Traditional dairy products"], tip:"Birding is best in the cooler months; follow park timings and photography rules." },
  { name:"Sanchi", state:"Madhya Pradesh", region:"Central India", type:"Buddhist heritage", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1 day", summary:"Ancient stupas and gateways set among peaceful landscaped grounds.", attractions:["Great Stupa","Sanchi Museum","Ashoka Pillar","Udayagiri Caves"], food:["Poha","Bhutte ka kees","Dal bafla"], famous:["Tribal crafts","Handloom textiles","Local snacks"], tip:"Plan an early visit to comfortably explore the open archaeological complex." },
  { name:"Leh", state:"Ladakh", region:"Trans-Himalaya", type:"High-altitude adventure", best:["Summer"], crowd:{Winter:"Low",Summer:"High",Monsoon:"Moderate",Spring:"Low"}, duration:"4–6 days", summary:"High mountain deserts, monasteries and dramatic Himalayan passes.", attractions:["Pangong Lake","Nubra Valley","Thiksey Monastery","Shanti Stupa","Magnetic Hill"], food:["Skyu","Thukpa","Momos"], famous:["Pashmina","Apricot products","Thangka art"], tip:"Acclimatise gradually to altitude, follow local advisories and check road openings." },
  { name:"Port Blair & Havelock", state:"Andaman and Nicobar Islands", region:"Bay of Bengal", type:"Island escape", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Moderate",Monsoon:"Low",Spring:"Moderate"}, duration:"5–6 days", summary:"Clear-water beaches, marine experiences and island landscapes.", attractions:["Radhanagar Beach","Cellular Jail","Elephant Beach","Neil Island","Baratang"], food:["Seafood curry","Fish fry","Coconut-based dishes"], famous:["Shell-free local crafts","Coconut products","Island spices"], tip:"Ferry schedules and sea conditions can change; reserve inter-island transfers and check advisories." },
  { name:"Imphal", state:"Manipur", region:"Imphal Valley", type:"Culture & nature", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Low",Monsoon:"Low",Spring:"Moderate"}, duration:"2–3 days", summary:"A cultural centre with lakes, markets and distinctive Manipuri traditions.", attractions:["Loktak Lake","Kangla Fort","Ima Keithel","Keibul Lamjao National Park"], food:["Eromba","Singju","Kangshoi"], famous:["Manipuri handloom","Black pottery","Kauna reed crafts"], tip:"Check current local travel advisories and park access before planning excursions." },
  { name:"Delhi", state:"Delhi", region:"National Capital Territory", type:"Heritage & city life", best:["Winter","Spring"], crowd:{Winter:"High",Summer:"Low",Monsoon:"Moderate",Spring:"Moderate"}, duration:"2–3 days", summary:"Monuments, museums, markets and a wide-ranging street-food culture.", attractions:["Red Fort","Qutub Minar","Humayun's Tomb","India Gate","National Museum"], food:["Chole bhature","Parathas","Chaat"], famous:["Zardozi work","Perfumes","Handicrafts"], tip:"Winter air quality can vary significantly; check the AQI before outdoor sightseeing." },
  { name:"Chandigarh", state:"Chandigarh", region:"Shivalik foothills", type:"Architecture & gardens", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Moderate",Monsoon:"Moderate",Spring:"Moderate"}, duration:"1–2 days", summary:"Planned-city architecture, gardens, lakes and relaxed urban experiences.", attractions:["Rock Garden","Sukhna Lake","Capitol Complex","Rose Garden","Le Corbusier Centre"], food:["Chole bhature","Amritsari kulcha","Punjabi thali"], famous:["Phulkari","Punjabi juttis","Handloom products"], tip:"Pair the city with nearby Himalayan foothill destinations for a longer trip." },
  { name:"Agatti Island", state:"Lakshadweep", region:"Arabian Sea", type:"Island & marine escape", best:["Winter","Spring"], crowd:{Winter:"Moderate",Summer:"Moderate",Monsoon:"Low",Spring:"Moderate"}, duration:"4–5 days", summary:"Coral atolls, lagoons and quiet island scenery.", attractions:["Agatti Lagoon","Kalpitti Island","Bangaram day trip","Snorkelling sites"], food:["Tuna curry","Coconut rice","Local seafood"], famous:["Coconut products","Tuna products","Local handicrafts"], tip:"Entry permits, transport and weather windows are essential; confirm official requirements before booking." },
];

const states = ["All States", ...["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"]];
const crowdStyle = (level) => level?.startsWith("High") ? "bg-rose-50 text-rose-700" : level?.startsWith("Low") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700";


// Wikimedia asks clients not to send many parallel search requests.
// This small queue keeps Commons requests sequential and avoids rate limiting.
let commonsRequestQueue = Promise.resolve();
function runCommonsRequest(task) {
  const next = commonsRequestQueue.then(task, task);
  commonsRequestQueue = next.catch(() => {});
  return next;
}

// Fetch a real destination photograph from Wikimedia Commons.
// Requests begin only when a card scrolls into view, keeping the page lightweight.
function DestinationPhoto({ destination, className = "", alt }) {
  const hostRef = useRef(null);
  const [photo, setPhoto] = useState(null);
  const [status, setStatus] = useState("waiting");

  useEffect(() => {
    let active = true;
    let started = false;
    const controller = new AbortController();

    const loadPhoto = async () => {
      if (started) return;
      started = true;
      setStatus("loading");

      const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: `${destination.name} ${destination.state} filetype:bitmap`,
        gsrnamespace: "6",
        gsrlimit: "20",
        prop: "imageinfo",
        iiprop: "url|mime|extmetadata",
        iiurlwidth: "1200",
        iiextmetadatafilter: "LicenseShortName|Artist",
        format: "json",
        formatversion: "2",
        origin: "*",
      });

      try {
        const data = await runCommonsRequest(async () => {
          if (!active) throw new DOMException("Cancelled", "AbortError");
          const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          });
          if (!response.ok) throw new Error(`Wikimedia returned ${response.status}`);
          return response.json();
        });

        if (!active) return;
        const pages = Array.isArray(data.query?.pages)
          ? data.query.pages
          : Object.values(data.query?.pages || {});

        const usable = pages
          .map((page) => ({ page, info: page.imageinfo?.[0] }))
          .filter(({ page, info }) => {
            const title = page.title || "";
            const mime = info?.mime || "";
            return (info?.thumburl || info?.url) && mime.startsWith("image/") &&
              !/logo|map|flag|icon|diagram|coat of arms|poster|collage|illustration/i.test(title) &&
              !/\.(svg|gif)$/i.test(title);
          });

        if (!usable.length) throw new Error("No matching Commons photographs found");

        const destinationWords = destination.name.toLowerCase()
          .replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((word) => word.length > 2);
        usable.sort((a, b) => {
          const score = ({ page }) => {
            const title = (page.title || "").toLowerCase();
            return destinationWords.reduce((total, word) => total + (title.includes(word) ? 5 : 0), 0) +
              (title.includes(destination.state.toLowerCase()) ? 2 : 0);
          };
          return score(b) - score(a);
        });

        const chosen = usable[0];
        const metadata = chosen.info.extmetadata || {};
        if (active) {
          setPhoto({
            url: chosen.info.thumburl || chosen.info.url,
            pageUrl: chosen.info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(chosen.page.title)}`,
            author: (metadata.Artist?.value || "Wikimedia Commons contributor").replace(/<[^>]*>/g, ""),
            license: metadata.LicenseShortName?.value || "See source page",
          });
          setStatus("loaded");
        }
      } catch (error) {
        if (error.name !== "AbortError" && active) setStatus("error");
      }
    };

    const node = hostRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      loadPhoto();
      return () => { active = false; controller.abort(); };
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        loadPhoto();
      }
    }, { rootMargin: "250px" });
    observer.observe(node);

    return () => {
      active = false;
      controller.abort();
      observer.disconnect();
    };
  }, [destination.name, destination.state]);

  return (
    <div ref={hostRef} className={`relative overflow-hidden bg-slate-200 ${className}`}>
      {photo ? (
        <>
          <img
            src={photo.url}
            alt={alt || `${destination.name}, ${destination.state}`}
            loading="lazy"
            onError={() => { setPhoto(null); setStatus("error"); }}
            className="h-full w-full object-cover"
          />
          <a
            href={photo.pageUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="absolute bottom-2 right-2 rounded-md bg-slate-950/75 px-2 py-1 text-[10px] font-medium text-white backdrop-blur hover:bg-slate-950"
            title={`Photo by ${photo.author} · ${photo.license}`}
          >
            Photo source & license
          </a>
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-200 to-slate-300 px-4 text-center text-slate-600">
          <Mountain size={28} />
          <span className="text-sm font-semibold">
            {status === "error" ? "No destination photo found" : status === "loading" ? "Finding real destination photos…" : "Photo loads when visible"}
          </span>
          {status === "error" && (
            <a
              className="text-xs font-semibold text-cyan-800 underline"
              href={`https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(`${destination.name} ${destination.state} India`)}`}
              target="_blank"
              rel="noreferrer"
            >
              View photos on Wikimedia Commons
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExploreDestinations() {
  const [state, setState] = useState("All States");
  const [season, setSeason] = useState("Winter");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const activeSeason = seasons.find((item) => item.id === season);
  const results = useMemo(() => destinations.filter((d) =>
    (state === "All States" || d.state === state) && d.best.includes(season) &&
    `${d.name} ${d.state} ${d.region} ${d.type}`.toLowerCase().includes(search.toLowerCase())
  ), [state, season, search]);

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,.22),transparent_35%),linear-gradient(115deg,#071426,#102b43_60%,#123c50)]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-7 sm:px-8 lg:px-10">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-sm text-cyan-100 hover:text-white"><ArrowLeft size={17}/> Back to home</Link>
            <Link to="/create-trip" className="rounded-full border border-cyan-200/50 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-200 hover:text-slate-950">Plan a trip <ArrowRight className="ml-1 inline" size={15}/></Link>
          </nav>
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Explore India with the seasons</p>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-6xl">Find the place. <span className="text-cyan-300">Feel the season.</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">Discover destinations across India with seasonal travel guidance, authentic destination photographs, iconic sights and flavours worth travelling for.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-[1fr_1fr_auto] sm:p-5">
            <label className="block text-left"><span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cyan-100">Choose a state</span><span className="relative block"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><select value={state} onChange={(e) => setState(e.target.value)} className="w-full appearance-none rounded-xl border border-white/20 bg-slate-900/80 py-3 pl-10 pr-10 text-sm text-white outline-none focus:border-cyan-300">{states.map((s) => <option key={s} value={s}>{s}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/></span></label>
            <label className="block text-left"><span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cyan-100">Search destinations</span><span className="relative block"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try Munnar, Jaipur, beaches..." className="w-full rounded-xl border border-white/20 bg-slate-900/80 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-300" /></span></label>
            <div className="flex items-end"><div className="rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950"><Compass className="mr-2 inline" size={17}/>{results.length} places</div></div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-700">Travel at the right time</p><h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Choose your season</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Recommendations update when you change the season or state.</p></div>
          <div className="flex flex-wrap gap-2">{seasons.map((s) => <button key={s.id} onClick={() => setSeason(s.id)} className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${season === s.id ? "border-slate-900 bg-slate-900 text-white shadow-lg" : "border-slate-200 bg-white text-slate-600 hover:border-cyan-400 hover:text-slate-900"}`}>{s.id}</button>)}</div>
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-100 bg-cyan-50/80 p-4 text-sm text-slate-700"><CalendarDays className="mt-0.5 shrink-0 text-cyan-700" size={19}/><div><strong>{season} · {activeSeason.months}</strong><p className="mt-1 text-slate-600">{activeSeason.note}</p></div></div>

        <div className="mt-10 flex items-end justify-between gap-4"><div><h2 className="font-serif text-2xl font-bold sm:text-3xl">{state === "All States" ? "Seasonal picks across India" : `Explore ${state}`}</h2><p className="mt-2 text-sm text-slate-500">Places with a suggested fit for {season.toLowerCase()} travel.</p></div><span className="hidden text-sm font-medium text-slate-500 sm:block">{results.length} destinations found</span></div>
        {results.length ? <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{results.map((d) => <article key={d.name} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"><div className="relative h-56 overflow-hidden"><DestinationPhoto destination={d} alt={`${d.name}, ${d.state}`} className="h-full w-full transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"/><span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-slate-950/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{d.type}</span><span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${crowdStyle(d.crowd[season])}`}>{d.crowd[season]} crowds</span></div><div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-serif text-2xl font-bold">{d.name}</h3><p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin size={14}/>{d.state} · {d.region}</p></div><span className="rounded-lg bg-cyan-50 p-2 text-cyan-800"><Mountain size={20}/></span></div><p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">{d.summary}</p><div className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-4"><div><p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Best season</p><p className="mt-1 text-sm font-semibold text-slate-800">{d.best.join(" · ")}</p></div><div><p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Ideal duration</p><p className="mt-1 text-sm font-semibold text-slate-800">{d.duration}</p></div></div><button onClick={() => setSelected(d)} className="mt-4 flex w-full items-center justify-between rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">Explore destination <ArrowRight size={17}/></button></div></article>)}</div> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><Compass className="mx-auto text-slate-300" size={36}/><h3 className="mt-3 text-lg font-bold">No matching destinations found</h3><p className="mt-1 text-sm text-slate-500">Try another season, choose All States, or clear your search.</p><button onClick={() => {setState("All States");setSearch("");}} className="mt-4 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Clear filters</button></div>}
      </section>

      <section className="bg-slate-950 px-5 py-14 text-white sm:px-8 lg:px-10"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_.9fr] md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-300">A little more than sightseeing</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Travel deeper. Discover local.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">From regional recipes to handmade keepsakes, every destination has its own flavour. Open a destination card to explore its must-see places and Don't Miss Out guide.</p><Link to="/create-trip" className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200">Build my itinerary <ArrowRight size={17}/></Link></div><div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/10 bg-white/5 p-5"><Utensils className="text-cyan-300" size={24}/><h3 className="mt-4 font-bold">Local flavours</h3><p className="mt-2 text-sm leading-6 text-slate-400">Regional dishes, street food and signature sweets.</p></div><div className="rounded-2xl border border-white/10 bg-white/5 p-5"><ShoppingBag className="text-cyan-300" size={24}/><h3 className="mt-4 font-bold">Famous finds</h3><p className="mt-2 text-sm leading-6 text-slate-400">Handicrafts, textiles and locally made products.</p></div></div></div></section>

      {selected && <div className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}><div role="dialog" aria-modal="true" aria-label={`${selected.name} destination details`} className="mx-auto my-3 w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:my-6 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}><div className="relative h-64 sm:h-80"><DestinationPhoto destination={selected} alt={`${selected.name}, ${selected.state}`} className="h-full w-full"/><div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent"/><button onClick={() => setSelected(null)} aria-label="Close details" className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"><X size={20}/></button><div className="absolute bottom-5 left-6 text-white"><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-200">{selected.state} · {selected.region}</p><h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">{selected.name}</h2></div></div><div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_.9fr]"><div><p className="text-sm leading-7 text-slate-600">{selected.summary}</p><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-4"><CalendarDays className="text-cyan-700" size={19}/><p className="mt-2 text-xs text-slate-500">Recommended season</p><p className="mt-1 text-sm font-bold">{selected.best.join(", ")}</p></div><div className="rounded-xl bg-slate-50 p-4"><Users className="text-cyan-700" size={19}/><p className="mt-2 text-xs text-slate-500">{season} crowd estimate</p><p className="mt-1 text-sm font-bold">{selected.crowd[season]}</p></div></div><h3 className="mt-7 flex items-center gap-2 text-lg font-bold"><MapPin className="text-cyan-700" size={19}/> Famous places to explore</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{selected.attractions.map((a) => <li key={a} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">{a}</li>)}</ul><div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4"><p className="flex items-center gap-2 text-sm font-bold text-amber-900"><CloudSun size={18}/> Seasonal travel note</p><p className="mt-2 text-sm leading-6 text-amber-900/80">{selected.tip}</p></div></div><div><div className="rounded-2xl bg-[#f5f8fa] p-5"><h3 className="flex items-center gap-2 text-lg font-bold"><Utensils className="text-cyan-700" size={19}/> Don't Miss Out</h3><p className="mt-1 text-xs text-slate-500">Local flavours to try during your visit</p><ul className="mt-4 space-y-3">{selected.food.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-slate-700"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500"/>{f}</li>)}</ul><div className="my-5 border-t border-slate-200"/><h4 className="flex items-center gap-2 font-bold"><ShoppingBag className="text-cyan-700" size={17}/> Famous local finds</h4><ul className="mt-3 space-y-2">{selected.famous.map((f) => <li key={f} className="text-sm text-slate-600">• {f}</li>)}</ul></div><div className="mt-5 rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Suggested trip length</p><p className="mt-1 text-2xl font-bold">{selected.duration}</p><Link to="/create-trip" state={{ destination: selected.name }} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-700">Plan a trip to {selected.name} <ArrowRight size={16}/></Link></div></div></div></div></div>}
      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Aurora Escapes · Travel smarter, go further.</footer>
    </main>
  );
}
