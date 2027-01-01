/* vogelTekeningen, versie 2027.01.020
   Alle vogeltekeningen van vogelVlug in een los bestand, te gebruiken in elke pagina:

   <script src="../vogelVlug/vogeltekeningen.js"></script>

   vogelTekeningen.img('Merel')                       <img> met de tekening, of '' als de soort er niet is
   vogelTekeningen.img('Turdus merula','klasse')      zoeken op wetenschappelijke naam, met een eigen class
   vogelTekeningen.img(['Accipiter nisus','Sperwer']) probeert de namen op volgorde
   vogelTekeningen.svg('Merel')                       de losse SVG-code, of ''
   vogelTekeningen.zoek('Merel')                      {n: Nederlandse naam, s: wetenschappelijke naam}, of null
   vogelTekeningen.soorten                            alle soorten, als {n, s}

   Dit bestand wordt gemaakt samen met vogelVlug. Niet met de hand aanpassen. */
window.vogelTekeningen=(()=>{'use strict';
const VERSIE='2027.01.020';
// Soorten: Nederlandse naam | wetenschappelijke naam
const RAW=`Witkopeend|Oxyura leucocephala
Knobbelzwaan|Cygnus olor
Kleine Zwaan|Cygnus columbianus
Wilde Zwaan|Cygnus cygnus
Rotgans|Branta bernicla
Roodhalsgans|Branta ruficollis
Grote Canadese Gans|Branta canadensis
Brandgans|Branta leucopsis
Kleine Canadese Gans|Branta hutchinsii
Ross' Gans|Anser rossii
Sneeuwgans|Anser caerulescens
Grauwe Gans|Anser anser
Dwerggans|Anser erythropus
Kolgans|Anser albifrons
Toendrarietgans|Anser serrirostris
Kleine Rietgans|Anser brachyrhynchus
Taigarietgans|Anser fabalis
Mandarijneend|Aix galericulata
Nijlgans|Alopochen aegyptiaca
Bergeend|Tadorna tadorna
Casarca|Tadorna ferruginea
IJseend|Clangula hyemalis
Stellers Eider|Polysticta stelleri
Brileider|Somateria fischeri
Koningseider|Somateria spectabilis
Eider|Somateria mollissima
Harlekijneend|Histrionicus histrionicus
Zwarte Zee-eend|Melanitta nigra
Amerikaanse Zee-eend|Melanitta americana
Brilzee-eend|Melanitta perspicillata
Grote Zee-eend|Melanitta fusca
Buffelkopeend|Bucephala albeola
Brilduiker|Bucephala clangula
Nonnetje|Mergellus albellus
Middelste Zaagbek|Mergus serrator
Grote Zaagbek|Mergus merganser
Krooneend|Netta rufina
Witoogeend|Aythya nyroca
Tafeleend|Aythya ferina
Grote Tafeleend|Aythya valisineria
Ringsnaveleend|Aythya collaris
Amerikaanse Tafeleend|Aythya americana
Kuifeend|Aythya fuligula
Kleine Topper|Aythya affinis
Topper|Aythya marila
Siberische Taling|Sibirionetta formosa
Zomertaling|Spatula querquedula
Blauwvleugeltaling|Spatula discors
Slobeend|Spatula clypeata
Bronskopeend|Mareca falcata
Krakeend|Mareca strepera
Smient|Mareca penelope
Amerikaanse Smient|Mareca americana
Wilde Eend|Anas platyrhynchos
Pijlstaart|Anas acuta
Wintertaling|Anas crecca
Korhoen|Lyrurus tetrix
Patrijs|Perdix perdix
Fazant|Phasianus colchicus
Kwartel|Coturnix coturnix
Flamingo|Phoenicopterus roseus
Chileense Flamingo|Phoenicopterus chilensis
Caribische Flamingo|Phoenicopterus ruber
Kleine Flamingo|Phoeniconaias minor
Dodaars|Tachybaptus ruficollis
Dikbekfuut|Podilymbus podiceps
Kuifduiker|Podiceps auritus
Roodhalsfuut|Podiceps grisegena
Fuut|Podiceps cristatus
Geoorde Fuut|Podiceps nigricollis
Grote Trap|Otis tarda
Oostelijke Kraagtrap|Chlamydotis macqueenii
Kleine Trap|Tetrax tetrax
Kuifkoekoek|Clamator glandarius
Geelsnavelkoekoek|Coccyzus americanus
Koekoek|Cuculus canorus
Steppehoen|Syrrhaptes paradoxus
Oosterse Tortel|Streptopelia orientalis
Zomertortel|Streptopelia turtur
Turkse Tortel|Streptopelia decaocto
Houtduif|Columba palumbus
Stadsduif|Columba livia f. domestica
Holenduif|Columba oenas
Canadese Kraanvogel|Antigone canadensis
Jufferkraanvogel|Grus virgo
Kraanvogel|Grus grus
Waterral|Rallus aquaticus
Kwartelkoning|Crex crex
Porseleinhoen|Porzana porzana
Waterhoen|Gallinula chloropus
Meerkoet|Fulica atra
Afrikaans Purperhoen|Porphyrio alleni
Purperkoet|Porphyrio porphyrio
Klein Waterhoen|Zapornia parva
Kleinst Waterhoen|Zapornia pusilla
Griel|Burhinus oedicnemus
Kluut|Recurvirostra avosetta
Steltkluut|Himantopus himantopus
Scholekster|Haematopus ostralegus
Zilverplevier|Pluvialis squatarola
Goudplevier|Pluvialis apricaria
Amerikaanse Goudplevier|Pluvialis dominica
Aziatische Goudplevier|Pluvialis fulva
Morinelplevier|Eudromias morinellus
Killdeerplevier|Charadrius vociferus
Bontbekplevier|Charadrius hiaticula
Kleine Plevier|Thinornis dubius
Kievit|Vanellus vanellus
Grijskopkievit|Vanellus cinereus
Indische Kievit|Vanellus indicus
Steppekievit|Vanellus gregarius
Witstaartkievit|Vanellus leucurus
Kaspische Plevier|Anarhynchus asiaticus
Steppeplevier|Anarhynchus veredus
Woestijnplevier|Anarhynchus leschenaultii
Strandplevier|Anarhynchus alexandrinus
Bartrams Ruiter|Bartramia longicauda
Kleine Regenwulp|Numenius minutus
Regenwulp|Numenius phaeopus
Dunbekwulp|Numenius tenuirostris
Wulp|Numenius arquata
Rosse Grutto|Limosa lapponica
Grutto|Limosa limosa
Grote Grijze Snip|Limnodromus scolopaceus
Bokje|Lymnocryptes minimus
Houtsnip|Scolopax rusticola
Poelsnip|Gallinago media
Watersnip|Gallinago gallinago
Terekruiter|Xenus cinereus
Oeverloper|Actitis hypoleucos
Amerikaanse Oeverloper|Actitis macularius
Grote Franjepoot|Phalaropus tricolor
Rosse Franjepoot|Phalaropus fulicarius
Grauwe Franjepoot|Phalaropus lobatus
Witgat|Tringa ochropus
Amerikaanse Bosruiter|Tringa solitaria
Siberische Grijze Ruiter|Tringa brevipes
Poelruiter|Tringa stagnatilis
Bosruiter|Tringa glareola
Tureluur|Tringa totanus
Kleine Geelpootruiter|Tringa flavipes
Zwarte Ruiter|Tringa erythropus
Groenpootruiter|Tringa nebularia
Grote Geelpootruiter|Tringa melanoleuca
Steenloper|Arenaria interpres
Kanoet|Calidris canutus
Grote Kanoet|Calidris tenuirostris
Kemphaan|Calidris pugnax
Siberische Strandloper|Calidris acuminata
Breedbekstrandloper|Calidris falcinellus
Krombekstrandloper|Calidris ferruginea
Steltstrandloper|Calidris himantopus
Roodkeelstrandloper|Calidris ruficollis
Temmincks Strandloper|Calidris temminckii
Taigastrandloper|Calidris subminuta
Blonde Ruiter|Calidris subruficollis
Drieteenstrandloper|Calidris alba
Bonte Strandloper|Calidris alpina
Paarse Strandloper|Calidris maritima
Bairds Strandloper|Calidris bairdii
Gestreepte Strandloper|Calidris melanotos
Grijze Strandloper|Calidris pusilla
Alaskastrandloper|Calidris mauri
Kleine Strandloper|Calidris minuta
Bonapartes Strandloper|Calidris fuscicollis
Renvogel|Cursorius cursor
Oosterse Vorkstaartplevier|Glareola maldivarum
Steppevorkstaartplevier|Glareola nordmanni
Vorkstaartplevier|Glareola pratincola
Kleine Jager|Stercorarius parasiticus
Kleinste Jager|Stercorarius longicaudus
Middelste Jager|Stercorarius pomarinus
Grote Jager|Stercorarius skua
Papegaaiduiker|Fratercula arctica
Zwarte Zeekoet|Cepphus grylle
Alk|Alca torda
Kleine Alk|Alle alle
Kortbekzeekoet|Uria lomvia
Zeekoet|Uria aalge
Bonte Stern|Onychoprion fuscatus
Brilstern|Onychoprion anaethetus
Dwergstern|Sternula albifrons
Reuzenstern|Hydroprogne caspia
Lachstern|Gelochelidon nilotica
Witwangstern|Chlidonias hybrida
Witvleugelstern|Chlidonias leucopterus
Zwarte Stern|Chlidonias niger
Grote Stern|Thalasseus sandvicensis
Sierlijke Stern|Thalasseus elegans
Forsters Stern|Sterna forsteri
Noordse Stern|Sterna paradisaea
Visdief|Sterna hirundo
Dougalls Stern|Sterna dougallii
Dwergmeeuw|Hydrocoloeus minutus
Ross' Meeuw|Rhodostethia rosea
Drieteenmeeuw|Rissa tridactyla
Vorkstaartmeeuw|Xema sabini
Ivoormeeuw|Pagophila eburnea
Dunbekmeeuw|Chroicocephalus genei
Kleine Kokmeeuw|Chroicocephalus philadelphia
Kokmeeuw|Chroicocephalus ridibundus
Lachmeeuw|Leucophaeus atricilla
Franklins Meeuw|Leucophaeus pipixcan
Reuzenzwartkopmeeuw|Ichthyaetus ichthyaetus
Audouins Meeuw|Ichthyaetus audouinii
Zwartkopmeeuw|Ichthyaetus melanocephalus
Ringsnavelmeeuw|Larus delawarensis
Stormmeeuw|Larus canus
Pontische Meeuw|Larus cachinnans
Zilvermeeuw|Larus argentatus
Geelpootmeeuw|Larus michahellis
Grote Mantelmeeuw|Larus marinus
Grote Burgemeester|Larus hyperboreus
Kleine Mantelmeeuw|Larus fuscus
Kleine Burgemeester|Larus glaucoides
Roodkeelduiker|Gavia stellata
IJsduiker|Gavia immer
Geelsnavelduiker|Gavia adamsii
Pacifische Parelduiker|Gavia pacifica
Parelduiker|Gavia arctica
Wilsons Stormvogeltje|Oceanites oceanicus
Bont Stormvogeltje|Pelagodroma marina
Stormvogeltje|Hydrobates pelagicus
Vaal Stormvogeltje|Hydrobates leucorhous
Noordse Stormvogel|Fulmarus glacialis
Kuhls Pijlstormvogel|Calonectris borealis
Grauwe Pijlstormvogel|Ardenna grisea
Grote Pijlstormvogel|Ardenna gravis
Noordse Pijlstormvogel|Puffinus puffinus
Mediterrane Pijlstormvogel|Puffinus yelkouan
Vale Pijlstormvogel|Puffinus yelkouan mauretanicus
Zwarte Ooievaar|Ciconia nigra
Ooievaar|Ciconia ciconia
Jan-van-gent|Morus bassanus
Bruine Gent|Sula leucogaster
Dwergaalscholver|Microcarbo pygmaeus
Kuifaalscholver|Gulosus aristotelis
Aalscholver|Phalacrocorax carbo
Zwarte Ibis|Plegadis falcinellus
Lepelaar|Platalea leucorodia
Roze Pelikaan|Pelecanus onocrotalus
Kroeskoppelikaan|Pelecanus crispus
Roerdomp|Botaurus stellaris
Woudaap|Botaurus minutus
Kleine Zilverreiger|Egretta garzetta
Kwak|Nycticorax nycticorax
Groene Reiger|Butorides virescens
Ralreiger|Ardeola ralloides
Grote Zilverreiger|Ardea alba
Koereiger|Ardea ibis
Purperreiger|Ardea purpurea
Blauwe Reiger|Ardea cinerea
Nachtzwaluw|Caprimulgus europaeus
Stekelstaartgierzwaluw|Hirundapus caudacutus
Alpengierzwaluw|Tachymarptis melba
Siberische Gierzwaluw|Apus pacificus
Pijlstaartgierzwaluw|Apus caffer
Horusgierzwaluw|Apus horus
Huisgierzwaluw|Apus affinis
Gierzwaluw|Apus apus
Vale Gierzwaluw|Apus pallidus
Kerkuil|Tyto alba
Ruigpootuil|Aegolius funereus
Steenuil|Athene noctua
Sperweruil|Surnia ulula
Dwerguil|Glaucidium passerinum
Dwergooruil|Otus scops
Velduil|Asio flammeus
Ransuil|Asio otus
Sneeuwuil|Bubo scandiacus
Oehoe|Bubo bubo
Bosuil|Strix aluco
Visarend|Pandion haliaetus
Grijze Wouw|Elanus caeruleus
Lammergier|Gypaetus barbatus
Aasgier|Neophron percnopterus
Wespendief|Pernis apivorus
Monniksgier|Aegypius monachus
Vale Gier|Gyps fulvus
Slangenarend|Circaetus gallicus
Bastaardarend|Clanga clanga
Schreeuwarend|Clanga pomarina
Dwergarend|Hieraaetus pennatus
Steppearend|Aquila nipalensis
Keizerarend|Aquila heliaca
Spaanse Keizerarend|Aquila adalberti
Steenarend|Aquila chrysaetos
Havikarend|Aquila fasciata
Sperwer|Accipiter nisus
Havik|Astur gentilis
Steppekiekendief|Circus macrourus
Blauwe Kiekendief|Circus cyaneus
Grauwe Kiekendief|Circus pygargus
Bruine Kiekendief|Circus aeruginosus
Rode Wouw|Milvus milvus
Zwarte Wouw|Milvus migrans
Zeearend|Haliaeetus albicilla
Ruigpootbuizerd|Buteo lagopus
Buizerd|Buteo buteo
Arendbuizerd|Buteo rufinus
Hop|Upupa epops
Scharrelaar|Coracias garrulus
Bijeneter|Merops apiaster
Groene Bijeneter|Merops persicus
IJsvogel|Alcedo atthis
Bandijsvogel|Megaceryle alcyon
Draaihals|Jynx torquilla
Grijskopspecht|Picus canus
Groene Specht|Picus viridis
Zwarte Specht|Dryocopus martius
Middelste Bonte Specht|Dendrocoptes medius
Grote Bonte Specht|Dendrocopos major
Kleine Bonte Specht|Dryobates minor
Kleine Torenvalk|Falco naumanni
Torenvalk|Falco tinnunculus
Roodpootvalk|Falco vespertinus
Smelleken|Falco columbarius
Eleonora's Valk|Falco eleonorae
Boomvalk|Falco subbuteo
Slechtvalk|Falco peregrinus
Giervalk|Falco rusticolus
Sakervalk|Falco cherrug
Grote Alexanderparkiet|Psittacula eupatria
Halsbandparkiet|Psittacula krameri
Roodoogvireo|Vireo olivaceus
Wielewaal|Oriolus oriolus
Klapekster|Lanius excubitor
Noordelijke Klapekster|Lanius borealis
Maskerklauwier|Lanius nubicus
Kleine Klapekster|Lanius minor
Roodkopklauwier|Lanius senator
Daurische Klauwier|Lanius isabellinus
Grauwe Klauwier|Lanius collurio
Turkestaanse Klauwier|Lanius phoenicuroides
Langstaartklauwier|Lanius schach
Bruine Klauwier|Lanius cristatus
Gaai|Garrulus glandarius
Ekster|Pica pica
Notenkraker|Nucifraga caryocatactes
Daurische Kauw|Coloeus dauuricus
Kauw|Coloeus monedula
Roek|Corvus frugilegus
Raaf|Corvus corax
Zwarte Kraai|Corvus corone
Bonte Kraai|Corvus corone cornix
Buidelmees|Remiz pendulinus
Pimpelmees|Cyanistes caeruleus
Koolmees|Parus major
Zwarte Mees|Periparus ater
Kuifmees|Lophophanes cristatus
Glanskop|Poecile palustris
Matkop|Poecile montanus
Baardman|Panurus biarmicus
Boomleeuwerik|Lullula arborea
Veldleeuwerik|Alauda arvensis
Kuifleeuwerik|Galerida cristata
Strandleeuwerik|Eremophila alpestris
Kortteenleeuwerik|Calandrella brachydactyla
Bergkalanderleeuwerik|Melanocorypha bimaculata
Kalanderleeuwerik|Melanocorypha calandra
Graszanger|Cisticola juncidis
Spotvogel|Hippolais icterina
Orpheusspotvogel|Hippolais polyglotta
Grote Vale Spotvogel|Hippolais languida
Kleine Spotvogel|Iduna caligata
Sykes' Spotvogel|Iduna rama
Oostelijke Vale Spotvogel|Iduna pallida
Rietzanger|Acrocephalus schoenobaenus
Waterrietzanger|Acrocephalus paludicola
Zwartkoprietzanger|Acrocephalus melanopogon
Veldrietzanger|Acrocephalus agricola
Struikrietzanger|Acrocephalus dumetorum
Bosrietzanger|Acrocephalus palustris
Kleine Karekiet|Acrocephalus scirpaceus
Grote Karekiet|Acrocephalus arundinaceus
Siberische Sprinkhaanzanger|Helopsaltes certhiola
Kleine Sprinkhaanzanger|Locustella lanceolata
Krekelzanger|Locustella fluviatilis
Snor|Locustella luscinioides
Sprinkhaanzanger|Locustella naevia
Oeverzwaluw|Riparia riparia
Rotszwaluw|Ptyonoprogne rupestris
Boerenzwaluw|Hirundo rustica
Huiszwaluw|Delichon urbicum
Roodstuitzwaluw|Cecropis rufula
Amoerroodstuitzwaluw|Cecropis daurica
Staartmees|Aegithalos caudatus
Witkopstaartmees|Aegithalos caudatus caudatus
Cetti's Zanger|Cettia cetti
Fluiter|Phylloscopus sibilatrix
Bergfluiter|Phylloscopus bonelli
Balkanbergfluiter|Phylloscopus orientalis
Bladkoning|Phylloscopus inornatus
Humes Bladkoning|Phylloscopus humei
Pallas' Boszanger|Phylloscopus proregulus
Raddes Boszanger|Phylloscopus schwarzi
Bruine Boszanger|Phylloscopus fuscatus
Fitis|Phylloscopus trochilus
Iberische Tjiftjaf|Phylloscopus ibericus
Tjiftjaf|Phylloscopus collybita
Kroonboszanger|Phylloscopus coronatus
Groene Fitis|Phylloscopus nitidus
Swinhoes Boszanger|Phylloscopus plumbeitarsus
Grauwe Fitis|Phylloscopus trochiloides
Noordse Boszanger|Phylloscopus borealis
Tuinfluiter|Sylvia borin
Zwartkop|Sylvia atricapilla
Sperwergrasmus|Curruca nisoria
Braamsluiper|Curruca curruca
Westelijke Orpheusgrasmus|Curruca hortensis
Woestijngrasmus|Curruca nana
Afrikaanse Woestijngrasmus|Curruca deserti
Grasmus|Curruca communis
Brilgrasmus|Curruca conspicillata
Sardijnse Grasmus|Curruca sarda
Provençaalse Grasmus|Curruca undata
Kleine Zwartkop|Curruca melanocephala
Westelijke Baardgrasmus|Curruca iberiae
Balkanbaardgrasmus|Curruca cantillans
Pestvogel|Bombycilla garrulus
Vuurgoudhaan|Regulus ignicapilla
Goudhaan|Regulus regulus
Rotskruiper|Tichodroma muraria
Boomklever|Sitta europaea
Taigaboomkruiper|Certhia familiaris
Boomkruiper|Certhia brachydactyla
Winterkoning|Nannus troglodytes
Spotlijster|Mimus polyglottos
Spreeuw|Sturnus vulgaris
Roze Spreeuw|Pastor roseus
Waterspreeuw|Cinclus cinclus
Goudlijster|Zoothera aurea
Grijswangdwerglijster|Catharus minimus
Siberische Lijster|Geokichla sibirica
Grote Lijster|Turdus viscivorus
Zanglijster|Turdus philomelos
Koperwiek|Turdus iliacus
Merel|Turdus merula
Kramsvogel|Turdus pilaris
Beflijster|Turdus torquatus
Zwartkeellijster|Turdus atrogularis
Bruine Lijster|Turdus eunomus
Vale Lijster|Turdus obscurus
Roodborstlijster|Turdus migratorius
Rosse Waaierstaart|Cercotrichas galactotes
Roetvliegenvanger|Muscicapa sibirica
Grauwe Vliegenvanger|Muscicapa striata
Roodborst|Erithacus rubecula
Perzische Roodborst|Irania gutturalis
Noordse Nachtegaal|Luscinia luscinia
Nachtegaal|Luscinia megarhynchos
Blauwborst|Luscinia svecica
Roodkeelnachtegaal|Calliope calliope
Kleine Vliegenvanger|Ficedula parva
Balkanvliegenvanger|Ficedula semitorquata
Withalsvliegenvanger|Ficedula albicollis
Bonte Vliegenvanger|Ficedula hypoleuca
Blauwstaart|Tarsiger cyanurus
Zwarte Roodstaart|Phoenicurus ochruros
Gekraagde Roodstaart|Phoenicurus phoenicurus
Rode Rotslijster|Monticola saxatilis
Blauwe Rotslijster|Monticola solitarius
Paapje|Saxicola rubetra
Aziatische Roodborsttapuit|Saxicola maurus
Roodborsttapuit|Saxicola rubicola
Woestijntapuit|Oenanthe deserti
Westelijke Blonde Tapuit|Oenanthe hispanica
Bonte Tapuit|Oenanthe pleschanka
Oostelijke Blonde Tapuit|Oenanthe melanoleuca
Seebohms Tapuit|Oenanthe seebohmi
Tapuit|Oenanthe oenanthe
Izabeltapuit|Oenanthe isabellina
Alpenheggenmus|Prunella collaris
Heggenmus|Prunella modularis
Bergheggenmus|Prunella montanella
Ringmus|Passer montanus
Spaanse Mus|Passer hispaniolensis
Huismus|Passer domesticus
Grote Gele Kwikstaart|Motacilla cinerea
Gele Kwikstaart|Motacilla flava
Citroenkwikstaart|Motacilla citreola
Oostelijke Gele Kwikstaart|Motacilla tschutschensis
Witte Kwikstaart|Motacilla alba
Mongoolse Pieper|Anthus godlewskii
Duinpieper|Anthus campestris
Grote Pieper|Anthus richardi
Petsjorapieper|Anthus gustavi
Boompieper|Anthus trivialis
Siberische Boompieper|Anthus hodgsoni
Roodkeelpieper|Anthus cervinus
Siberische Waterpieper|Anthus japonicus
Graspieper|Anthus pratensis
Oeverpieper|Anthus petrosus
Waterpieper|Anthus spinoletta
Keep|Fringilla montifringilla
Afrikaanse Vink|Fringilla spodiogenys
Vink|Fringilla coelebs
Appelvink|Coccothraustes coccothraustes
Roodmus|Carpodacus erythrinus
Haakbek|Pinicola enucleator
Goudvink|Pyrrhula pyrrhula
Woestijnvink|Bucanetes githagineus
Groenling|Chloris chloris
Frater|Linaria flavirostris
Kneu|Linaria cannabina
Barmsijs|Acanthis flammea
Witbandkruisbek|Loxia leucoptera
Grote Kruisbek|Loxia pytyopsittacus
Kruisbek|Loxia curvirostra
Putter|Carduelis carduelis
Europese Kanarie|Serinus serinus
Sijs|Spinus spinus
Sneeuwgors|Plectrophenax nivalis
IJsgors|Calcarius lapponicus
Rietgors|Schoeniclus schoeniclus
Geelbrauwgors|Schoeniclus chrysophrys
Rosse Gors|Schoeniclus rutilus
Wilgengors|Schoeniclus aureolus
Dwerggors|Schoeniclus pusillus
Bosgors|Schoeniclus rusticus
Maskergors|Schoeniclus spodocephalus
Zwartkopgors|Melophus melanocephalus
Bruinkopgors|Melophus bruniceps
Grauwe Gors|Emberiza calandra
Grijze Gors|Emberiza cia
Steenortolaan|Emberiza buchanani
Ortolaan|Emberiza hortulana
Bruinkeelortolaan|Emberiza caesia
Cirlgors|Emberiza cirlus
Witkopgors|Emberiza leucocephalos
Geelgors|Emberiza citrinella
Grijze Junco|Junco hyemalis
Witkeelgors|Zonotrichia albicollis
Zanggors|Melospiza melodia
Bobolink|Dolichonyx oryzivorus
Baltimoretroepiaal|Icterus galbula
Noordse Waterlijster|Parkesia noveboracensis
Tennesseezanger|Leiothlypis peregrina
Zwartkopzanger|Setophaga striata
Geelstuitzanger|Setophaga coronata
Indigogors|Passerina cyanea
Witkeelkwikstaart|Motacilla flava iberiae / cinereocapilla`;
// Vorm per geslacht (genus)
const SHAPES={
d:'Anatinae Oxyura Cairina Aix Clangula Polysticta Somateria Histrionicus Melanitta Bucephala Mergellus Mergus Marmaronetta Netta Aythya Sibirionetta Spatula Mareca Anas',
g:'Anatidae Branta Anser Alopochen Tadorna',z:'Cygnus',f:'Tetrastes Lyrurus Perdix Phasianus Coturnix Otis Chlamydotis Tetrax Syrrhaptes',
u:'Tachybaptus Podilymbus Podiceps Gavia Podicipedidae',a:'Rallus Crex Porzana Gallinula Fulica Porphyrio Zapornia',
x:'Clamator Coccyzus Cuculus Zenaida Streptopelia Columba Columbidae Upupa Coracias Merops Myiopsitta Psittacula Caprimulgus',
h:'Phoenicopterus Phoeniconaias Antigone Grus Ciconia Plegadis Platalea Threskiornis Botaurus Egretta Nyctanassa Nycticorax Ixobrychus Botaurus Butorides Ardeola Ardea Ardeidae Pelecanus',
y:'Morus Sula Microcarbo Gulosus Phalacrocorax Phalacrocoracidae',
p:'Burhinus Haematopus Pluvialis Eudromias Charadrius Thinornis Vanellus Anarhynchus Arenaria Dromas Cursorius Glareola',
l:'Recurvirostra Himantopus Bartramia Numenius Limosa Limnodromus Lymnocryptes Scolopax Gallinago Xenus Actitis Phalaropus Tringa Calidris Scolopacidae',
m:'Stercorarius Stercorariidae Hydrocoloeus Rhodostethia Rissa Xema Pagophila Chroicocephalus Leucophaeus Ichthyaetus Larus Laridae Phaethon Oceanites Pelagodroma Hydrobates Hydrobatidae Fulmarus Bulweria Calonectris Ardenna Puffinus Fregata Pterodroma',
q:'Fratercula Synthliboramphus Cepphus Alca Alle Uria Alcidae',e:'Onychoprion Sternula Hydroprogne Gelochelidon Chlidonias Thalasseus Sterna',
v:'Hirundapus Chaetura Tachymarptis Apus Riparia Progne Ptyonoprogne Hirundo Delichon Cecropis Petrochelidon Hirundinidae',
o:'Tyto Aegolius Athene Surnia Glaucidium Otus Asio Bubo Strix Strigidae',
b:'Pandion Elanus Gypaetus Neophron Pernis Aegypius Gyps Circaetus Clanga Hieraaetus Aquila Tachyspiza Accipiter Astur Circus Milvus Haliaeetus Buteo Falco Accipitridae',
j:'Alcedo Megaceryle',k:'Jynx Picus Dryocopus Dendrocoptes Dendrocopos Dryobates Picidae',
c:'Pyrrhocorax Garrulus Pica Nucifraga Coloeus Corvus Corvidae',
t:'Remiz Cyanistes Parus Periparus Lophophanes Poecile Panurus Aegithalos Regulus Corthylio Nannus Paridae Regulidae Sitta',w:'Motacilla'};
const SH={};for(const k in SHAPES)for(const g of SHAPES[k].split(' '))SH[g]=k;

// ---------- Eigen getekende plaatjes. b lijf u buik h kop w vleugel i snavel l poot c pet m oogstreep r borst k wang n halsring t kuif g bef
const COL={d:'ba98 ucba h765 w876 icb8',g:'b987 udcb h876 w765 if96 lf96',z:'bfff ufff hfff weee if80',f:'ba74 uc96 h964 w853 i998 l998',u:'b765 udcc h654 w654 i888',a:'b444 u555 h333 w333 icb6 l7a6',x:'ba99 ucbb ha99 w887 i555 lc66',h:'b999 uddd hccc w888 ida4 l776',y:'b333 u444 h333 w222 icb8 l333',p:'ba97 ufff ha97 w986 i333 l665',l:'ba87 ueee ha87 w876 i443 l665',m:'bfff ufff hfff wabc ieb3 ldb5',q:'b222 ufff h222 w111 i333 l555',e:'bfff ufff hfff wbcd id42 ld42 c111',v:'b333 ueee h333 w222 i222',o:'ba86 udca hb97 w875 icc9 lcb9',b:'b754 ueca h754 w643 i333 lec3',j:'b18b ue73 h17a w069 i222 le52',k:'b222 ueee heee w222 i444 l555',c:'b222 u222 h222 w111 i222 l222',t:'b9a7 uedb h998 w788 i333 l567',w:'baaa ufff hccc w777 i222 l222',s:'ba86 uedc ha86 w875 i765 la76'};
const ART={};for(const r of `Witkopeend:ba64 ub75 hfff w963 i59c c111 j222
Knobbelzwaan:bfff ufff hfff weee if72 S222
Kleine Zwaan:bfff ufff hfff weee i1c1c1c A9 x13
Wilde Zwaan:bfff ufff hfff weee i1c1c1c x19
Rotgans:b444 uaaa h111 w333 i111 l222 r111 nfff
Roodhalsgans:b222 u222 ha43 w222 i111 l222 ra43 nfff Hfff
Grote Canadese Gans:b976 udcb h111 w764 i111 l222
Brandgans:b99a ueee hffe w667 i222 l222 c111 r111
Kleine Canadese Gans:b865 udcb h111 w764 i111 l222 x8 A8
Ross' Gans:bfff ufff hfff weee ie89 le78 x8 qfff p222 A8 U99a
Sneeuwgans:bfff ufff hfff weee ie89 le78 qfff p222
Grauwe Gans:ba98 uccb ha98 w876 if96 le99
Dwerggans:b875 ua98 h654 w654 ie89 lf82 D432 Gfd3 A8
Kolgans:b987 uba9 h876 w765 ie98 lf82 D432
Toendrarietgans:b85776a ucba h4e3c2e w654 if83 lf83 U222 S222 x10
Kleine Rietgans:bb0a79e ucb9 h5a3f30 wa2a6ab ie58a90 le58a90 S222 x9
Taigarietgans:b8a7c6e ucba h5c4836 w654 if83 lf83 S222 x17
Mandarijneend:b842 ueca hfed we83 id34 r426 tc63
Nijlgans:bc97 udcb hdca w853 id88 le88 p222 Ye83
Bergeend:bfff ufff h142 w222 id22 lda9 j142 qfff oda7 v222
Casarca:bd73 ud84 heca wd73 i222 l222 n222 p222 q222
IJseend:b432 ufff hfff w321 id78 r321 k654 T22 q222
Stellers Eider:bda7 uc85 hfff w222 i678 n222 t253
Brileider:bfff u333 h8a7 wfff ie94 r333
Koningseider:b222 u222 h9be w222 ie53 rfed kcea jfed
Eider:bfff u222 hfff wfff ib95 c111 rfdc sae9
Harlekijneend:b457 ua54 h346 w345 i789 kfff nfff
Zwarte Zee-eend:b222 u222 h222 w222 i222
Amerikaanse Zee-eend:b222 u222 h222 w222 ifa2
Brilzee-eend:b222 u222 h222 w222 ie73
Grote Zee-eend:b222 u222 h222 w333 ie93 offf q222
Buffelkopeend:b222 ufff h234 w222 i89a
Brilduiker:b222 ufff h132 w222 i222 rfff Yfb2
Nonnetje:bfff uddd hfff w222 i567 tfff
Middelste Zaagbek:baaa ufff h143 w222 id43 ra64 t143 nfff Yd22
Grote Zaagbek:bfed ufed h143 w222 ic33
Krooneend:ba87 uddd hd63 w875 id33 r222 Ye22 v222 j222
Witoogeend:b732 ua64 h732 w532 i678 Yeee
Tafeleend:baab uccc ha42 wbbb i9bd r222 Ye22 U333 S222
Grote Tafeleend:baab uccc h622 wddd i222 r222 x25 Ye22 A10
Ringsnaveleend:b9ab ufff h213 w222 i9bd r222 Yfc2 S222 Ufff
Amerikaanse Tafeleend:baab uccc ha42 waaa i8bd r222 Yfc2 S222
Kuifeend:b112 ufff h213 w111 i79b t213 Yfb2 S222
Kleine Topper:baab ufff h213 w999 i79c r222 Yfb2 A9 t213 M777 S222
Topper:baaa ufff h132 wbbb i79c r222 Yfb2
Siberische Taling:ba98 udba hdb6 w875 i222 k264 c222 rc98 v222
Zomertaling:baaa ueee h743 w89a i222 mfff r865
Blauwvleugeltaling:bb85 uca7 h568 w8bd i222 v222 V654
Slobeend:bfff ub52 h163 w79b i222 rfff q222 Yfb2
Bronskopeend:baaa uccc h364 w999 i222 t643
Krakeend:b999 uaaa ha98 w776 i333 v222
Smient:baab uccc ha42 w999 i89b rcab v222 S222
Amerikaanse Smient:bb98 ucaa hccb w987 i89b v222 S222
Wilde Eend:b9b9a98 uddd h174 w8d8478 ic9b522 nfff r5d3038 v222 qeee S222
Pijlstaart:baab ufff h643 wbbb i68a rfff T19 q333 v222 jfff
Wintertaling:baaa uddc ha42 w999 i333 vec7
Korhoen:b1d2138 u14161f h1c2444 w2a2622 i222
Patrijs:ba98 uc9c2b2 hc74 w975 i9a9 l998 r9c9c98 c8a6a48
Fazant:bb63 ua42 h153 wa74 ied9 l887 nfff T45 q974 Z321
Kwartel:bb96 uec9 ha85 w974 i887 mfed V543 M432 Z654
Flamingo:bfbc ufcd hfcd wf9a if9a lf8a x11 y7 qf97
Chileense Flamingo:bfb9 ufcb hfcb wf97 if9a laa9 x11 y7 A9
Caribische Flamingo:bf75 uf86 hf75 we53 if9a le76 x11 y7
Kleine Flamingo:bfbc ufcd hfbc we67 i823 ld34 x10 y7 A8
Dodaars:b654 ua87 h843 w543 i222
Dikbekfuut:b876 ucba h876 w765 iccb x8
Kuifduiker:b643 u953 h222 w432 i333 r943 Ye22 Sfff
Roodhalsfuut:b654 uddd h444 w543 icb5 c222 ra43
Fuut:b654 ufff hfff w653 ic88 c222 t222 Ye22
Geoorde Fuut:b222 ua43 h111 w222 i222 Ye22
Grote Trap:b853 ufff hbbc wa63 i888 rb63 x8 M432 V432
Oostelijke Kraagtrap:bdb8 ufff hdcb wca7 i666 n222
Kleine Trap:bcb8 ufff h89a wba7 i666 r222 nfff M432
Kuifkoekoek:b987 ufed hfc8 w876 i444 t555 c444 l777 T14 Offf
Geelsnavelkoekoek:b986 ufff h986 w875 iec4 T14
Koekoek:b89a uddd h89a w667 ica4 lec3 T14 D567 Yfb2
Steppehoen:bdb8 ucba hea5 wca7 i888
Oosterse Tortel:ba87 uca9 hbbc w853 i444 lb55 Ye72 M222
Zomertortel:bcaa uedd hbbc wc74 i444 lb55 T14 Ye72 Efff M222
Turkse Tortel:bcba uddc hdcc wba9 i444 lb55 Ye72 Efff
Houtduif:b9ab ucab h89a w8c9199 ie94 lc55 rc89 q9ab Yfe8 X345 Ud66
Stadsduif:b89a u9ab h567 w89a i444 lc55 Ye72 W222 Jfff
Holenduif:b89b u9ab h89b w78a i9a9 lc55 I222 Y222
Canadese Kraanvogel:baaa ubbb hccc wa98 i555 cc33
Jufferkraanvogel:b9ab uaaa h222 w89a icb8 tfff r222
Kraanvogel:b99a uaaa h222 w889 iaa8 l222 cc22
Waterral:b865 u78a h78a w753 ic43 lb87 M432 Deee x15 vfff
Kwartelkoning:bca6 uca8 haa9 wb63 ic99 lc99 M432 D654
Porseleinhoen:b765 u789 h765 w643 ieb4 l8a5 M432 Deee Offf Ud42 vec9
Waterhoen:b334 u445 h223 w432 id22 lab3 Ye22 Sec2 vfff
Meerkoet:b333 u333 h111 w222 ifff l798 Ye22
Afrikaans Purperhoen:b35a u46b h47b w375 id33 ldc4 vfff
Purperkoet:b247 u46b h47b w258 id33 ldc4 vfff
Klein Waterhoen:b864 u79b h79b w753 i9b4 l7a5 M432 Deee Ud33 A9
Kleinst Waterhoen:b864 u79b h79b w753 i9b4 lc98 M432 Dfff Offf A8
Griel:bca8 ufed hdb9 wa86 iec4 ldc5 mfff M432 Z654 Yfb2
Kluut:bfff ufff hfff wfff i111 l79b c111 qfff
Steltkluut:bfff ufff hfff w15181a i222 le57 x22 qfff
Scholekster:b111 ufff h111 w111 if62 le88 Ye22
Zilverplevier:bccc u222 h222 waaa i222 l444 r222 O555 cddd Hfff
Goudplevier:bb93 u222 h222 wa83 i222 l555 cb93 Ofd6 Hfff
Amerikaanse Goudplevier:bb93 u222 h222 w987 i222 l444 cb93 nfff Ofd6
Aziatische Goudplevier:bb93 u222 h222 wc93 i222 l333 cb93 Ofd6 Hfe9 x12 A9
Morinelplevier:b987 uc63 ha98 w876 i222 lcb5 c432
Killdeerplevier:ba75 ufff ha75 w964 i222 ldb9 n222 r222 m222
Bontbekplevier:ba87 ufff hfff w976 if92 lf92 r111 m111 S222 Ffff
Kleine Plevier:ba87 ufff hfff w976 i222 lc98 r111 m111 Gfd3 A9 Ffff
Kievit:b163 ufff hfff w153 i222 la55 c111 r111 t111 Efff S222 vc84
Grijskopkievit:bba8 ufff haab wa97 iec4 ldc4 n444
Indische Kievit:bb98 ufff h222 wa87 id44 ldc4 r222 Gd33 S222
Steppekievit:bba8 u543 hc8b496 wa97 i222 l222
Witstaartkievit:bca9 uecb hdcb wb98 i222 ldc4
Kaspische Plevier:ba86 ufff hedc w975 i222 l886 rc74 mfff c754
Steppeplevier:ba86 ufff hfff w975 i222 l886 rc74
Woestijnplevier:ba87 ufff hcba w976 i222 lba7 rd84 m111
Strandplevier:bcb9 ufff hdb9 wba8 i222 l333 m222
Bartrams Ruiter:bba7 ueed hcb8 w986 icb5 lcb5 x10 M432 Z654
Kleine Regenwulp:bcb8 uedc hb97 wa86 i433 l788 c543 x13 M432 Z654
Regenwulp:ba86 uedc hb97 wa86 i433 l788 c543 x20 M432 Z654 Qeadcbc
Dunbekwulp:bba9 ufff hb97 wa86 i433 l788 M432 V443 x18
Wulp:bb97 uedc hb97 wa86 i433 l788 M432 Z654 x27
Rosse Grutto:bb74 uc63 hc63 w875 i444 l333 rc63 M432 y-2 T10 x27
Grutto:bb74 ueee hc63 w875 ie95 l444 rc63 M432 D653 S222 X222 Jfff x27
Grote Grijze Snip:ba75 uc84 hb85 w864 i554 l996 M432
Bokje:b964 uffe hb85 w543 ia86 l8a7 m432 x15 M432 Z654 A8
Houtsnip:b964 uca8 hb86 w853 ib97 lb99 c432 M432 D653
Poelsnip:b964 udca hb85 w853 ia86 l8a7 m432 x20 M432 D653 Qfda Wfff Xfff
Watersnip:b964 uffe hb85 w853 ia86 l8a7 m432 M432 Z654 Qfda
Terekruiter:baa9 ufff hbba w998 ieb5 le93 y-6
Oeverloper:b986 ufff h986 w875 i776 l997 x12 mfff T12
Amerikaanse Oeverloper:b986 ufff h986 w875 id85 ld97 x12 V432 T8
Grote Franjepoot:b89a ufff hccc w999 i222 l222 ra54 m432 x18 Wfff
Rosse Franjepoot:bb74 uc53 h432 w864 iec4 l876 x10 M432
Grauwe Franjepoot:b567 ufff h456 w665 i222 l333 rc53 x12
Witgat:b554 ufff h887 w443 i555 l675 x14 Oeee Jfff Xfff q222
Amerikaanse Bosruiter:b554 ufff h887 w443 i555 l675 x14 Oeee Gfff Z776 q443
Siberische Grijze Ruiter:b999 ufff h999 w888 i666 lcb4 x14
Poelruiter:bba9 ufff hddc wa98 i222 l885 x17
Bosruiter:b875 ufff ha97 w875 i555 lbb6 x13 Z654 Oeee Jfff mfff
Tureluur:b986 ueed h986 w875 id42 le42 M432 Z654 Jfff S222
Kleine Geelpootruiter:b887 ufff ha97 w776 i555 lfc2 x13 Z654 Offf A10 Gfff
Zwarte Ruiter:b222 u333 h222 w444 ib33 l722 Oeee Jfff
Groenpootruiter:baa9 ufff hccc w998 i789 l8a7 y-3 x20 Jfff
Grote Geelpootruiter:baa9 ufff hccc w998 i789 lec3 y-3 x20 Z654 Oeee
Steenloper:bb63 ufff hfff wa42 i111 lf72 r111 M222
Kanoet:b998 uc64 hc64 w887 i222 l565 x11 M432
Grote Kanoet:ba98 ufff hbba w887 i333 l575 r544 x14 M432 V543
Kemphaan:bb86 ueee hc97 w975 id84 le07a2e x12 M432
Siberische Strandloper:ba86 ufff hb97 w975 i775 lcb5 ra86 x11 cb52 M432 mfff V654
Breedbekstrandloper:b765 ufff h876 w654 i222 l444 mfff x13 y4 M432 D653
Krombekstrandloper:bb64 ub43 hb43 w987 i222 l222 x17 y5
Steltstrandloper:b987 ueee hcba w876 i333 l886 kb53 x16 y4 M432
Roodkeelstrandloper:bb85 ufff hda7 w975 i222 l222 x8 rc64 M432
Temmincks Strandloper:ba09482 ufff ha09482 w887 i333 lc2ad5a x8 A9 ra59b8c Efff
Taigastrandloper:bb85 ufff hda7 w975 i222 lcb5 x8 M222 mfed A9
Blonde Ruiter:bdb8 udb9 hdb9 wb96 i222 ldb4 x8 M432
Drieteenstrandloper:bddd ufff hfff wbbb i222 l222 x10
Bonte Strandloper:bb74 u222 hdcb wa64 i222 l222 x14 y3 M432
Paarse Strandloper:b667 ueee h667 w556 iea4 lea4 x13 S222
Bairds Strandloper:bba8 ufff hcb9 w987 i222 l222 x10 M432 P222 rcb9
Gestreepte Strandloper:ba86 ufff hb97 w975 i775 lcb5 ra86 x11 M432 Z432 Ubb6
Grijze Strandloper:ba99 ufff hba9 w998 i222 l222 x8
Alaskastrandloper:ba99 ufff hba9 w998 i222 l222 x12 cb64 M432
Kleine Strandloper:bb87a44 ufff hc88d58 w975 i222 l15151a x8 M432 A9
Bonapartes Strandloper:ba99 ufff hba9 w998 i222 l222 x11 M432 P222 Jfff Z765
Renvogel:bdb8 udca hdb8 wca7 i222 lccb mfff c9ab y3 x10
Oosterse Vorkstaartplevier:ba97 uda7 ha97 w875 ic33 l333 gec9 x7 n222 T9 Jfff
Steppevorkstaartplevier:b875 ufed ha97 w654 ic33 l333 gec9 x7 n222 T12 Jfff q222
Vorkstaartplevier:ba97 ufed ha97 w875 ic33 l333 gec9 x7 n222 T15 Jfff
Kleine Jager:b543 uddd hdb7 w543 i333 l333 c432 r776 T13 A9
Kleinste Jager:b887 uddd hdc8 w776 i333 l333 c222 T26 A9
Middelste Jager:b432 uddd hdb7 w543 id98 l333 c432 T17 S222 r654
Grote Jager:b754 u864 h754 w643 i333 l333 Jb97
Papegaaiduiker:b111 ufff heee w111 ie52 lf72 c111
Zwarte Zeekoet:b222 u222 h222 w222 i222 ld33 offf
Alk:b111 ufff h111 w111 i111 l222
Kleine Alk:b222 ufff h222 w222 i222 l444 x6
Kortbekzeekoet:b222 ufff h222 w222 i222 l222 x10 T8
Zeekoet:b432 ufff h432 w321 i222 l222
Bonte Stern:b333 ufff hfff w333 i222 l222 c222 Ffff
Brilstern:b333 ufff hfff w776 i222 l222 c222 mfff
Dwergstern:bfff ufff hfff wbcd iec3 lea3 c222 x12 A8 Ffff S222
Reuzenstern:bfff ufff hfff wbcd id32 l222 c222 x20
Lachstern:bfff ufff hfff wbcd i222 l222 c222 x10
Witwangstern:b999 u666 hfff wabc ia33 lb33 c222
Witvleugelstern:b222 u222 h222 wddd i222 lc33
Zwarte Stern:b333 u333 h111 w889 i111 l433
Grote Stern:bfff ufff hfff wcde i222 l222 c111 Sec2 t111 x18
Sierlijke Stern:bfff ufff hfff wcde if92 l222 c111 t111 x18 y2
Forsters Stern:bfff ufff hfff wdde if72 ld32 c111 T14 S222
Noordse Stern:bfff uc3ced9 hfff wb6c2ce ib3121c ld32 c111 x10 T16
Visdief:bfff uf3f3f5 hfff wbcd ie0481e ld32 c111 S222 T11 x13
Dougalls Stern:bfff ufdd hfff wcde i222 ld32 c111 T18 Uc33
Dwergmeeuw:bfff ufff h222 wbcd i522 lc33 x9 qfff A8
Ross' Meeuw:bfed ufdd hfee wbcd i222 lc33 n222 x7 qfff
Drieteenmeeuw:bfff ufff hfff wabc idc4 l222 x11 qfff p111
Vorkstaartmeeuw:bfff ufff h456 w889 i222 l222 x10 qfff p111 Sfc2 Gd33
Ivoormeeuw:bfff ufff hfff wfff i9b9 l222 x10 qfff
Dunbekmeeuw:bfee ufdd hfff wbcd i622 l822 x17 qfff p111
Kleine Kokmeeuw:bfff ufff hfff wbcd i222 lb22 qfff p111 A9
Kokmeeuw:bfff ufff hfff wbcd ib22 lb22 qfff p111
Lachmeeuw:bfff ufff h222 w667 ia22 l722 qfff p111
Franklins Meeuw:bfff ufff h222 w778 ia22 l722 x10 qfff p111
Reuzenzwartkopmeeuw:bfff ufff h222 w99a iec3 lcc5 x17 qfff p111
Audouins Meeuw:bfff ufff hfff wabc ib22 l676 qfff p111 S222
Zwartkopmeeuw:bfff ufff h111 wcde ic11 lc22 qfff
Ringsnavelmeeuw:bfff ufff hfff w9ab iec3 lbb6 x13 qfff p111 Yfb2 S222
Stormmeeuw:bfff ufff hfff w9ab icc5 lbb6 qfff p111 A9 x9
Pontische Meeuw:bfff ufff hfff wa3b1be iec2 le6c4b2 x19 qfff p111 Sd8402a
Zilvermeeuw:bfff ufff hfff wb4c0cb iec2 lf0a0a4 qfff p111 Yfb2 Sd22 Ge0a63a
Geelpootmeeuw:bfff ufff hfff w8c9aa9 iec2 lf4c020 qfff p111 Yf6e04a Sd22 Ge02a20
Grote Mantelmeeuw:bfff ufff hfff w223 iec2 leaa qfff p111 Yfb2 Sd22
Grote Burgemeester:bfff ufff hfff wdee iec4 leaa x16 qfff Yfb2 Sd22
Kleine Mantelmeeuw:bfff ufff hfff w556 iec2 led3 qfff p111 Yfb2 Sd22 Gd33 A9
Kleine Burgemeester:bfff ufff hfff wdee iec4 leaa x11 qfff Yfb2 Sd22 A9
Roodkeelduiker:b665 ufff h89a w554 i444 Yd22 j89a
IJsduiker:b222 ufff h132 w333 i222 nfff x20 Offf Yd22
Geelsnavelduiker:b222 ufff h132 w333 iffc nfff x20 Offf y-3
Pacifische Parelduiker:b333 ufff habb w222 i222 Offf n334 j99a
Parelduiker:b333 ufff h889 w222 i222 Offf vfff nccc Yd22 j99a
Wilsons Stormvogeltje:b322 u322 h322 w433 i222 l333 x6 Jfff I987
Bont Stormvogeltje:b766 ufff hfff w655 i222 l222 m555 x7
Stormvogeltje:b322 u322 h322 w433 i222 l222 x6 Jfff A8
Vaal Stormvogeltje:b322 u322 h322 w654 i222 l222 x6 Jeee Ia98 T13
Noordse Stormvogel:bfff ufff hfff w99a icc8 lccb x10
Kuhls Pijlstormvogel:b987 ufff h998 w765 iec5 lcaa x15
Grauwe Pijlstormvogel:b543 u654 h543 w432 i333 l666
Grote Pijlstormvogel:b765 ufff h987 w654 i222 lcaa c432 nfff
Noordse Pijlstormvogel:b222 ufff h222 w222 i333 lcaa
Mediterrane Pijlstormvogel:b543 ufff h543 w432 i333 lcaa
Vale Pijlstormvogel:b543 ucba h543 w432 i333 lcaa
Zwarte Ooievaar:b222 ufff h232 w243 id32 ld32 Gd33
Ooievaar:bfff ufff hfff wfff id32 ld32 qfff
Jan-van-gent:bfff ufff hfe9 wfff i9ab l333 qfff p222 G9bd
Bruine Gent:b643 ufff h643 w543 icc9 lcc5
Dwergaalscholver:b222 u333 h643 w333 i444 l222 x10
Kuifaalscholver:b132 u132 h132 w243 i443 l222 t132 Y2a7
Aalscholver:b223 u223 h222 w332 icb8 l222 Y2a7
Zwarte Ibis:b523 u523 h523 w354 i654 l543
Lepelaar:bfff ufff hfff weee i222 l222 tfea rfd8
Roze Pelikaan:bfee ufff hfff wfee ifc5 leaa x30
Kroeskoppelikaan:beee ufff heee wddd ie83 l777 tddd x30
Roerdomp:bc95 udc9 hb84 w964 iba6 l9a6 c432 Z654 Yfb2
Woudaap:b234 uec9 hda7 wdc9 ieb5 l9a5 c222 Yfb2 p222
Kleine Zilverreiger:bfff ufff hfff weee i222 l222 tfff Yfb2
Kwak:b345 uddd hddd w999 i222 ldb5 c234 x16 Ye22
Groene Reiger:b456 uddd h733 w354 i333 lea4 c233 x18
Ralreiger:bdb7 ufff hdb8 wca7 i79b l9a6 tca8 x18
Grote Zilverreiger:bfff ufff hfff weee ifb2 l333 Yfb2
Koereiger:bfff ufff hfeb wfff ida4 l776 rfda
Purperreiger:b767 u643 hb63 w656 idb5 l975 Yfb2 c543
Blauwe Reiger:b9ab uddd hfff w78a ieb4 l987 t112 Yfb2
Nachtzwaluw:b876 u987 h765 w654 i333 l765 x3 M222 D543
Stekelstaartgierzwaluw:b654 u332 h443 w221 i222 gfff T4 vfff M987
Alpengierzwaluw:b765 ufff h443 w654 i222 T11 r765 gfff
Siberische Gierzwaluw:b332 u332 h443 w221 i222 gccc T16 Jfff D998
Pijlstaartgierzwaluw:b112 u332 h443 w221 i222 gfff T9 vfff
Horusgierzwaluw:b332 u332 h443 w221 i222 gfff T11 Jfff
Huisgierzwaluw:b111 u332 h443 w221 i222 gfff T5 Jfff A9
Gierzwaluw:b332 u332 h443 w221 i222 gccb
Vale Gierzwaluw:b876 u876 h443 w765 i222 gccb
Kerkuil:bd9a860 ufffaf0 hfffdf6 wb99562 e111
Ruigpootuil:b765 uddc hccb w654
Steenuil:b876 uddc h987 w765 A9
Sperweruil:b665 ueee hddd w554 ccba
Dwerguil:b876 ueed ha98 w765 A8
Dwergooruil:b987 uba9 ha98 w876 t876 A8
Velduil:bca7 uedb hdb8 wb85
Ransuil:bb74 uda6 hc95 w964 t643 ef72
Sneeuwuil:bfff ufff hfff weee i333
Oehoe:b8a6d4c uc9ab7c h9a7a50 w6b4a2e t2e1f16 ef47a1c i222
Bosuil:b964 ucb9 ha86 w853 e111
Visarend:b57412e ufff hfff w4f3a28 i1f1f22 lc5d0d6 m432 Ye8b93a p2b2018
Grijze Wouw:babc ufff hfff w89a i222 lec3 Ye22
Lammergier:b333 ud95 hec9 w333 i666 l999 m222
Aasgier:bfff ufff hefc75a wf1eee6 ie9a765 ldbb tfff qfff p26262a
Wespendief:b654 udcb h8795a3 w543 i333 lec3 T11 D864 Yfb2
Monniksgier:b3a2c22 u3a2c22 h9c9690 w36281f i4f6273 l9fb0bb p1d1613 q211915 A11
Vale Gier:bc4a072 uc39a68 heceae4 wc9a06c id3c49a l7d858c p3a2a20 q3a2a20
Slangenarend:b876 ufff h865 w765 i567 lccb Z432 Yfb2
Bastaardarend:b2e211a u2e211a h2e211a w321 i333 lec3 Oeee
Schreeuwarend:b754 u754 hb08a66 w8c6a4c i333 lec3 Jeee
Dwergarend:b765 ufed hb97 w654 i333 lec3 Z432
Steppearend:b643 u643 h643 w532 i333 lec3 Ued3
Keizerarend:b321 u321 hdb8 w321 i567 lec3 nfea
Spaanse Keizerarend:b321 u321 hdb8 w432 i567 lec3 oeee q321
Steenarend:b4a3022 u452c1f hbd8a4a w4f3525 i333 lec3 T12 nea5
Havikarend:b432 ufff h432 w333 i567 lec3 Z432
Sperwer:b78a uedc h78a w679 i333 lec3 Dc86 Yfb2
Havik:b778 uddd h667 w667 i333 lec3 D667 Yfb2
Steppekiekendief:bd9dfe3 uffffff hf2f4f5 wccd4da i333 lec3 Yfb2
Blauwe Kiekendief:ba3b0bc uf7f8f8 h97a5b2 w9dabb8 i333 lec3 Yfb2 r97a5b2
Grauwe Kiekendief:b9aa5b0 uf1efe8 h93a0ab w8b97a3 i333 lec3 Zb35a2c Yfb2
Bruine Kiekendief:b743 u853 hdb7 w89a i333 lec3 Yfb2
Rode Wouw:bb52 uc63 hccc w732 iec4 lec3 T14 Z432 Yfb2
Zwarte Wouw:b543 u643 h998 w432 i333 lec3 Z432
Zeearend:b8a6e50 u846a4e hcdb58e w735a40 iefc22e lec3 qfff Yf3cf4a
Ruigpootbuizerd:b876 ufff heed w654 i333 lec3 r543 qeed Z432
Buizerd:b643 uc4a888 h643 w532 i333 lec3 Z5c4028 rd9c4a4
Arendbuizerd:bb64 uda7 hda8 w864 i333 lec3
Hop:beb9 ueca heb9 w222 i443 l777 tda5 x19 y4 offf
Scharrelaar:b4bc u5cc h4bc wb73 i222 l876 T14
Bijeneter:bc85 u3ab hc74 w963 i222 l543 m222 x13 y4 q396 oda4 T14
Groene Bijeneter:b5b5 u6c6 hc95 w5a4 i222 l777 m222 y4 x14 T14
IJsvogel:b19c uf73 h17a w068 i222 le42 nfff kf84
Bandijsvogel:b579 ufff h579 w468 i333 l555 t579 r579 nfff x22
Draaihals:ba98 udca ha98 w876 i776 l876 Z654
Grijskopspecht:b7a3 ucda h9aa w583 i555 l787 Fd33 Yc33 Jde5
Groene Specht:b7a3 ucda h7a3 w583 i555 l787 cd22 Yeee Jde5
Zwarte Specht:b111 u222 h111 w111 iddb l555 cd11
Middelste Bonte Specht:b222 ufdc heee w222 i444 l555 cd33 vd66 offf Z5a4a44
Grote Bonte Specht:b222 ufed heee w222 i444 l555 c111 vd22 offf
Kleine Bonte Specht:b222 ueee heee w333 i444 l555 cc22
Kleine Torenvalk:bc85 uebb h89a wc74 i456 lec3 T14 o89a Gec3
Torenvalk:bc74 uec9 h89a wb53 i456 lec3 T14 Z432 M432 Gec3
Roodpootvalk:b567 u678 h567 w456 ie83 le73 Ge62 vb43
Smelleken:b679 uda7 h789 w568 i456 lec3 Z432 Gec3
Eleonora's Valk:b333 ub75 h333 w333 i567 lec3 gfff Z432 Gec3
Boomvalk:b456 ueda h234 w345 i456 lec3 kfff vb52 Z432 R222 Gec3
Slechtvalk:b567 ueee h234 w456 i456 lec3 kfff D456 R222 Gec3
Giervalk:bddd ufff hfff wccc i789 lec3 V667 Gec3
Sakervalk:ba75 ufff heee w864 i567 lcc8 Z432 Gec3
Grote Alexanderparkiet:b6b4 u8c5 h7b4 w6b4 ic23 l888 nd78 oa33 q5a4 T15 x9
Halsbandparkiet:b6b4 u8c5 h7b4 w5a3 ic23 l888 nd78 T15 A9
Roodoogvireo:b996 ufff h996 w885 i555 l567 c789 mfff Ye33 F789
Wielewaal:bfd1 ufe2 hfd1 w111 ib45 l567
Klapekster:baab ufff haab w222 i222 l222 m111 Efff offf
Noordelijke Klapekster:bbbc ufff hbbc w222 i222 l222 m444 Efff offf Daaa A10
Maskerklauwier:b222 ufda h222 w222 i222 l222 cfff
Kleine Klapekster:baab ufdc haab w222 i222 l222 m111 Efff offf F111 A9
Roodkopklauwier:b222 ufff hb53 w222 i222 l222 m111
Daurische Klauwier:bba8 ufed hca8 wa97 i222 l222
Grauwe Klauwier:ba63 ufdd h9ab wa53 i222 l222 m111
Turkestaanse Klauwier:ba98 ufed hb64 w987 i222 l222 m222
Langstaartklauwier:bb74 ufed h9ab w333 i222 l222 m111 T14
Bruine Klauwier:ba75 ufeb hb75 w864 i222 l222 m222
Gaai:bc8917a ud9ae96 hcf9c88 w4a4446 i333 lb98a6c q222 vfff
Ekster:b222 ufff h112 w146 i222 l222 offf T17 r112
Notenkraker:b654 ua98 h543 w333 i222 l222 Oeee
Daurische Kauw:b222 uddd h222 w222 i222 l222 nddd Yeee A9
Kauw:b333 u444 h778 w222 i222 l222 c222 Yeee A9
Roek:b1b1c30 u17182a h1a1b2e w15162a iccc l222 Fccc x17 q12132a
Raaf:b111 u222 h111 w112 i111 l111 T13 x21
Zwarte Kraai:b1c1e1f u1a1b1c h1c1e1f w17191a i1a1a1a l222 x15
Bonte Kraai:b999 u999 h222 w222 i222 l222
Buidelmees:bb74 uecb hccc wa53 i666 l555 m222
Pimpelmees:b8b6 ufe5 hfff w59d i222 l468 m124 Ifff
Koolmees:b7a4 ufd4 h112 w57a i222 l567 L112 q57a Ifff
Zwarte Mees:b778 uedc h222 w667 i222 l567 Wfff
Kuifmees:ba86 uedc heee w975 i222 l567 t888 g222
Glanskop:ba08c78 ue8ddd0 hfff w987 i222 l567 c0b0c14 g222
Matkop:baa967c ue6d6c4 hfff w987 i222 l567 c33291f g222 od9cdb0
Baardman:bc85 uedc h9ab wb63 idb4 l222 T19 qb63 R111 Yeb2 v111 Eeee P333 x7
Boomleeuwerik:ba75 ufed ha75 w864 i876 lca9 mfff4d8 T6 Z654 M432
Veldleeuwerik:bb97 ufed hb97 w975 ia97 lca9 Z654 M432 Efff mefe2c4 t865 T11
Kuifleeuwerik:bba8 ufed hba8 wa97 ia97 lca9 ta86 Z654 M432 T8 x11
Strandleeuwerik:bb98 ufff hfe8 wa87 i555 l333 m222 r222 M432
Kortteenleeuwerik:bca8 ufff hca8 wb97 icb9 lca9 M432
Bergkalanderleeuwerik:bc97 ufff hb97 w875 icb8 lca9 n222 x12 M432 mfed Xfff
Kalanderleeuwerik:bb97 ufff hb97 w875 icb8 lca9 n222 x12 M432 Efff Gfed
Graszanger:bca6 ufed hc96 w864 i987 ldaa M432 T7 A8 mfed Xfff
Spotvogel:b995 ufe7 h995 w885 ie96 l789 offb P543
Orpheusspotvogel:b995 ufe7 h995 wa96 ie96 l789 A9
Grote Vale Spotvogel:baa9 ufff haa9 w998 id96 l789 x13 occb A10
Kleine Spotvogel:bba8 ufed hba8 wa97 ib98 lb99 mfed S555 A9
Sykes' Spotvogel:bcb9 ufed hba8 wba8 ib98 lb99 x12 mfed Efff
Oostelijke Vale Spotvogel:ba98 ufff haa9 w998 id96 l789 S543 mddc A9
Rietzanger:ba85 ufed h864 w864 i555 l876 mffe c543 M432 Qcb8
Waterrietzanger:bcb6 ufeb hdb7 w975 i876 ldaa mfe9 c432 M321 Qfe9 Z654
Zwartkoprietzanger:ba85 ufed h864 w864 i555 l876 mfff c222 M432 nb63
Veldrietzanger:bb97 ufeb hb97 wa86 i876 lb98 mfed c654
Struikrietzanger:baa8 ufeb ha85 w974 i865 l876 mfed c654 S333
Bosrietzanger:b9f9862 uf8f3cc h9f9862 w8f8856 ia97 le8b090 mddb
Kleine Karekiet:bb07c48 ufeb hb07c48 w974 i865 l6a6258 Jc4742e Gdcb A9
Grote Karekiet:b974 ufeb ha85 w974 i865 l876 x16 mfec S432
Siberische Sprinkhaanzanger:ba74 ueda h985 w764 i765 lda9 mfed Z654 M432 Xfff q321 Jb64
Kleine Sprinkhaanzanger:b985 ueda h985 w543 i765 lda9 Z321 M432 A9 rdc8
Krekelzanger:b776 uccb h776 w665 i555 lcaa Z543
Snor:b853 ueca h853 w742 i654 lb87 gffe
Sprinkhaanzanger:b985 ueda h985 w764 i765 lda9 M432 mddb A10
Oeverzwaluw:b876 ufff h876 w765 i222 r765
Rotszwaluw:b987 ucba h987 w876 i222
Boerenzwaluw:b136 ufed h136 w125 i222 ga32 r136 T18
Huiszwaluw:b136 ufff h136 w222 i222 Jfff T11
Roodstuitzwaluw:b136 ufda hc85 w125 i222 c136 Jd86
Amoerroodstuitzwaluw:b136 ufec hb64 w125 i222 c136 Je97 Z654
Staartmees:bd8a3a8 uf7ecec hffffff w2e2c2e i222 l333 T22 Eeee
Witkopstaartmees:bd8a3a8 ufbf6f5 hffffff w2e2c2e i222 l333 T22 Eeee
Cetti's Zanger:b853 ubba h853 w742 i654 la87 mcba Jc63
Fluiter:b9b5 ufff h9c6 w995 i876 lca8 gfe5
Bergfluiter:bbba ufff hccb wab5 i876 l876 Jbd4
Balkanbergfluiter:babb ufff habb wab5 i876 l876 Ieee P555
Bladkoning:b8a5 ufff h8a5 w785 i654 lc98 mffb Wffb P333
Humes Bladkoning:b998 ufff h9a8 w785 i333 l333 mfed Iddb
Pallas' Boszanger:b8a5 ufff h8a5 w785 i654 l876 m554 cfe6 Wff9 Qffa Jfe6 P333
Raddes Boszanger:b886 uda8 h875 w764 i654 lda8 mfed x8
Bruine Boszanger:b875 uda8 h875 w764 i654 l987 mfed
Fitis:bb4b978 uf3f0b0 hab7 w996 ie0a070 lf0a878 mfff6a0 x8
Iberische Tjiftjaf:b9a6 ueaeaa4 h997 w886 i5a4a3e l6a5a4a mf0ec9a
Tjiftjaf:b948f6a udcd6bc h948f6a w886 i26221e l1c1a1a mc9c49c
Kroonboszanger:b8b5 ufff h785 w894 ie96 l876 mffb Wffb Qffb
Groene Fitis:b8a5 ueec hab7 w996 ib97 lc97 mffa Iffb
Swinhoes Boszanger:b785 uffe h896 w785 ic96 ldaa mffd Wffd
Grauwe Fitis:b9a8 ufff h9a8 w897 i876 l876 mffd Wffb
Noordse Boszanger:b896 uffe h896 w785 ic96 ldaa mffd Iffd x12
Tuinfluiter:ba97 ueda ha98 w986 i666 l778 Gddc
Zwartkop:b999 ubbb haaa w887 i444 l567 c111
Sperwergrasmus:b89a uddd h89a w999 i555 l998 Dbbc Yfc2
Braamsluiper:ba98 ufff h999 w987 i333 l555 k777 Efff
Westelijke Orpheusgrasmus:b99a ufff h444 w888 i333 l555
Woestijngrasmus:bcb9 ufff hccb wb96 ieb5 leb6 qb53 P543
Afrikaanse Woestijngrasmus:bba8 ufff hdc9 wda7 ieb5 leb6 qc96
Grasmus:ba86 ufed h999 wb74 ic98 lda8 gfff Efff Gfed
Brilgrasmus:ba98 ufdc h789 wb74 ic98 lda7 gfff Gfff F333
Sardijnse Grasmus:b777 u999 h777 w665 id96 lda7 Yd22
Provençaalse Grasmus:b677 ua65 h677 w665 idb8 lda7 Yd22
Kleine Zwartkop:b999 uddd h222 w888 i444 lb87 gfff Yd22
Westelijke Baardgrasmus:b89a uc86 h89a w888 i666 lda8 rb54
Balkanbaardgrasmus:b89a uedc h89a w888 i666 lda8 rb54
Pestvogel:bb58f78 uc2a08c hc48f6e w8a7f7a i222 l222 m111 tc08a66 p222222 q7d7672 va8522c g161616
Vuurgoudhaan:b9a3 ueee hccb w563 i222 l865 m222 Wfff
Goudhaan:b894 uddb ha97 w563 i222 l865 Wfff Gdcb
Rotskruiper:b89a u555 h9ab wc34 i222 l222 y3 x15 q555
Boomklever:b79b uda6 h79b w68a i666 l986 m111 gfff
Taigaboomkruiper:ba87444 ufffffb ha87444 w864 i876 lb98 mffffff y3 x10 M653
Boomkruiper:b8f7350 ue8dcc8 h8f7350 w864 i876 lb98 mddd0b8 y3 x15 vdb9 M653 gfff
Winterkoning:b953 u875 h953 w842 i765 lb87 T8 mddc D642
Spotlijster:b999 ueee h999 w666 i222 l222
Spreeuw:b2c2440 u2e2a44 h1f3f48 w3a3030 iec3 lc4685a Oeee U7f8ea0
Roze Spreeuw:bfba ufba h222 w222 ieaa leaa t222 r222
Waterspreeuw:b432 u643 h543 w321 i222 l445 rfff
Goudlijster:bb94 ufeb hc95 w974 i876 lda9 redb V543
Grijswangdwerglijster:b887 ufff h887 w975 i876 lda9 redb V543
Siberische Lijster:b456 u9aa h456 w345 i222 leb5 mfff
Grote Lijster:ba9a290 ufbf7ea ha9a290 wa09888 iba8 lb97 V2a221a T7 Efff Wf2eee4
Zanglijster:b94714c uffe h94714c w864 ib97 lc98 rf2d9a0 V4a3422
Koperwiek:b864 ueee h864 w753 icb5 lc98 mffd V543
Merel:b222 u222 h222 w111 if90 l543 Gfb2
Kramsvogel:b953 ueee h89a w842 ieb4 l543 rda5 V543
Beflijster:b333 u444 h333 w555 idb5 l654 rfff
Zwartkeellijster:b999 ufff h888 w888 idb5 l876 r222
Bruine Lijster:b654 ufff h543 wa63 idb5 l876 r333 mfff
Vale Lijster:b985 ufff h889 w875 ieb5 ldb8 rda7 mfff
Roodborstlijster:b666 uc53 h333 w555 ieb4 l654 rc53
Rosse Waaierstaart:bc85 ufed hc96 wb74 i876 lda8 mfed
Roetvliegenvanger:b776 ueee h776 w665 i222 l222 r998
Grauwe Vliegenvanger:ba98 ufff ha98 w876 i222 l222
Roodborst:b986 ueee h986 w875 i443 l965 re73
Perzische Roodborst:b789 uda6 h789 w678 i222 l222 mfff rd84 k222
Noordse Nachtegaal:b7e6c58 ud8d2c4 h875 w766048 i876 lb98 Zc2b39c
Nachtegaal:bb07048 uddc hb75 wa53 i876 lb98 qc0582a
Blauwborst:b875 ueed h875 w764 i222 l655 r26c mfff
Roodkeelnachtegaal:b986 uddc h986 w875 i222 lb99 gd33 mfff
Kleine Vliegenvanger:ba98 ufff h999 w987 i333 l222 re84
Balkanvliegenvanger:b222 ufff h222 w333 i222 l222 rfff offf
Withalsvliegenvanger:b222 ufff h222 w333 i222 l222 rfff Jfff
Bonte Vliegenvanger:b222 ufff h222 w333 i222 l222 rfff offf Ffff A10
Blauwstaart:b46a ufff h46a w457 i222 l222 rea5 gfff
Zwarte Roodstaart:b555 u777 h222 w444 i222 l222 r222 qc52
Gekraagde Roodstaart:b89a ue84 h89a w875 i222 l222 re62 qc52
Rode Rotslijster:b57a ue84 h57a w543 i222 l543 qd73
Blauwe Rotslijster:b357 u468 h357 w345 i222 l222
Paapje:b975 uda6 h754 w864 i222 l222 mfff rda6 A9
Aziatische Roodborsttapuit:b432 ufed h111 w321 i222 l222 rea5 nfff Jfca T9
Roodborsttapuit:b432 ueca h111 w321 i222 l222 rd73 nfff Jfff offf
Woestijntapuit:bda7 ufed hda7 w222 i222 l222 g222 m222 q17171a X222
Westelijke Blonde Tapuit:bda6 ufff hdb7 w222 i222 l222 m222 qfff X222
Bonte Tapuit:b222 ufed hddd w222 i222 l222 r222 g222 qfff X222
Oostelijke Blonde Tapuit:beee ufff heee w222 i222 l222 m222 qfff X222
Seebohms Tapuit:b9ab uedc h9ab w222 i222 l222 m111 g222 r222 qfff X222
Tapuit:b9ab uedc h9ab w222 i222 l222 m111 rfda qfff X222
Izabeltapuit:bcb9 uedc hcb9 w987 i222 l222 m111 qfff X222
Alpenheggenmus:b999 uba8 h999 w864 iec5 lc87
Heggenmus:b864 ua98 h889 w642 i333 lb76 Z654 M432
Bergheggenmus:b964 uea5 h333 w853 i333 lb87 mea5 gea5 M432
Ringmus:ba75 uccc hfff w953 i222 la76 c842 M432 Ifff
Spaanse Mus:ba75 ufff h864 w953 i333 la76 c732 r222 M432
Huismus:ba75 uccc haa9 w953 i333 la76 c888 M432 Ifff
Grote Gele Kwikstaart:b89a ufe3 h89a w444 i222 la87 Efff
Gele Kwikstaart:b9a5 ufe2 h78a w675 i222 l222 Efff mfff
Citroenkwikstaart:b89a ufe4 hfe3 w777 i222 l222 n222 Wfff Efff
Oostelijke Gele Kwikstaart:b8a5 ufe2 h457 w675 i222 l222 Efff mfff gfff
Witte Kwikstaart:b999 ufff hfff w666 i222 l222 c111 r111 Wfff Efff
Mongoolse Pieper:bb96 ueca hb96 w864 ib97 ldb9 rdb8 Z654 M432 x8 T8 A9
Duinpieper:bcb8 ufed hcb8 wa86 ib97 ldb9 mfed Efff
Grote Pieper:bb96 ufed hb96 w864 ib97 ldb9 redb Z654 M432 Efff mfed x13
Petsjorapieper:b985 ufed h985 w543 ib97 lda9 redb Z654 M432
Boompieper:ba85 ufff ha85 w864 iba9 ld98 rf4cf92 Z8a7458 M432 Efff mffe Ue98 x9
Siberische Boompieper:b895 ufff h895 w774 iba8 lda9 rfdb mfed Z654 M432
Roodkeelpieper:b975 ufed hc86 w754 ib97 lda9 rc86 Z654 M432
Siberische Waterpieper:b776 uddb h776 w665 i555 lb87 Z543 Wfed mfed
Graspieper:b80835a uf0ecd8 h80835a w664 ib97 lda9 Z3e362c M432 Efff x8
Oeverpieper:b766 uddb h766 w655 i333 l432 Z654
Waterpieper:b887 ufdd h89a w765 i444 l333 rfcb Z654 Efff mfff Wddd
Keep:b333 ufff h222 w432 iea4 l876 re84 Jfff Wfff A10
Afrikaanse Vink:b897 ufcb h79b w333 i9ab l876 c79b rfcb Wfff Efff Gfff
Vink:bb75 ue98 hc86 w333 i9ab l876 rd87 Wfff Efff
Appelvink:bb85 udb9 hc84 w334 i789 lc99 naab x12 Wfff Xfff
Roodmus:b975 uedd hc34 w864 i876 l865 rc45
Haakbek:bc45 uaaa hc45 w444 i333 l444 rc45 Wfff
Goudvink:b89a ue65 h111 w334 i111 l543 re65 Jfff Iddd
Woestijnvink:bca9 ufdc hbba wb98 if85 lea8
Groenling:b8a4 uac5 h8a4 w894 iecb lc98 oed3 q784
Frater:ba75 uedc hc96 w764 idc6 l333 M432
Kneu:ba64 uedc h999 w853 i666 l765 Z654 Efff
Barmsijs:ba87 ufff ha87 w765 idb5 l333 rd78 cc23 g222 Z654 M432
Witbandkruisbek:bc44 uc54 hb43 w222 i555 l654 x11 Wfff
Grote Kruisbek:bb43 uc54 hb43 w543 i555 l654 x14
Kruisbek:bb43 uc54 hb43 w543 i555 l654 x12
Putter:ba86 ueee hfff w222 iecb lc98 q222 rdb9 Jfff
Europese Kanarie:bab5 ufff hdd4 w774 i887 lb98 rdd4 Z654 M432
Sijs:bab4 ueea hbb4 w454 iba8 l765 c222 Z654 Wffb
Sneeuwgors:bfff ufff hfff w222 i222 l222
IJsgors:ba75 ufff h222 w864 idb5 l432 r222 M432
Rietgors:b853 ueee h111 w742 i333 l655 nfff Z654 M432 Efff
Geelbrauwgors:ba86 ufff h333 w864 i876 lc98 mfd4 M432
Rosse Gors:bb53 ufff h222 wa53 i876 lc98 mfff rb53
Wilgengors:b853 ufe5 h222 w742 iba8 lc98 cb53 r853
Dwerggors:ba86 ufff ha53 w864 i555 lc98 Z654 M432
Bosgors:ba74 ufed ha64 w864 iba8 lc98 Z654 M432 rb53
Maskergors:b886 ufe8 h677 w764 iba8 lc98 Z654 M432
Zwartkopgors:bb63 ufd3 h222 wa64 i89a lc98
Bruinkopgors:b995 ufd3 hb53 w875 i89a lc98
Grauwe Gors:ba97 ufed ha97 w986 idc8 lda9 x10 Z654 M432
Grijze Gors:bb64 uc85 haab wa64 i89a lc98
Steenortolaan:ba87 ucb9 hba9 w876 id98 lc98
Ortolaan:ba75 uda7 h895 w864 id98 lc98 gfe8 M432 Efff
Bruinkeelortolaan:ba75 uc85 h89a w864 id75 lc98 gc85 M432
Cirlgors:ba64 ufe6 hdd5 w864 i89a lc98 m222 g222 Z654 M432 Jb53
Witkopgors:bb64 ufff ha53 wa64 i89a lc98 Z654 M432 cfff
Geelgors:bb84 ufe5 hfe3 w853 i89a lc98 Z654 M432 Efff Jb53
Grijze Junco:b556 ufff h445 w445 iecb l876 r445
Witkeelgors:ba75 uccc ha9a9a6 w864 i678 lc98 gfff M432
Zanggors:b975 ufff ha87 w864 i888 lc98 r864 Z654 M432
Bobolink:b222 u222 h222 wddd i222 l876 ced9
Baltimoretroepiaal:bf83 uf83 h222 w222 i789 l567 r222 Wfff
Noordse Waterlijster:b654 uffd h654 w543 i333 l876 mfed V543
Tennesseezanger:b8a5 ufff h99a w785 i333 l444 mfff
Zwartkopzanger:b888 ufff hfff w444 i333 lda5 c222 Wfff
Geelstuitzanger:b678 ufff h678 w555 i222 l222 cfd3 r333 Wfff
Indigogors:b36b u47c h35a w346 i89a l333
Witkeelkwikstaart:b9a5 ufe2 h678 w675 i222 l222 gfff`.split("\n")){const i=r.lastIndexOf(":");ART[r.slice(0,i)]=r.slice(i+1)}
// [lijf x,y,rx,ry,draai, kop x,y,r, nekdikte, snavellengte, snavelhoogte, staartlengte, staarthoek, zwemt]
const FORM={s:[52,48,27,16,-20,78,31,12,18,10,6,30,22],t:[54,48,22,17,-22,74,32,13,20,7,6,26,24],c:[50,48,30,17,-16,81,28,12,18,16,9,32,18],w:[54,48,23,12,-12,77,35,9,13,9,4,42,12],x:[50,48,30,17,-14,81,27,9,15,8,5,32,16],d:[50,60,33,15,0,82,38,11,14,16,7,10,-22,1],g:[48,48,31,17,-6,86,18,9,12,13,8,14,-8],z:[48,58,36,18,0,88,16,8,10,14,7,12,-24,1],u:[50,62,28,14,0,79,34,9,9,15,5,5,-20,1],a:[50,56,28,17,-3,79,37,10,15,10,7,8,-25],h:[46,40,25,13,-18,82,15,7,8,23,5,12,20],y:[54,48,25,14,-32,82,16,8,10,16,5,18,40],p:[52,46,23,14,-10,77,30,10,13,10,4,13,6],l:[48,44,24,13,-12,76,26,8,9,26,4,13,10],m:[48,50,33,14,-6,81,35,11,16,14,6,18,4],e:[46,52,32,10,-4,77,44,9,11,16,5,32,2],b:[54,46,26,17,-62,67,19,12,16,9,9,34,68],k:[54,48,25,13,-62,68,20,10,14,15,5,26,62],j:[50,50,20,16,-28,69,33,14,20,25,6,9,30],q:[56,50,28,16,-72,68,19,11,16,13,8,7,40],f:[50,50,30,19,-6,81,27,8,13,8,6,18,6]};
const LEG={h:1,l:1};
// Leefomgeving per soort of geslacht: t tak, n naaldtak, d distel, c struik, r riet, e paal, i heide, a akker, b bosbodem, u dak, k slik, g gras, v ondiep water, q moeras, s zand, o rots, x beek, w water, z zee
const PLEK={};for(const r of `d:Putter
n:Loxia,Regulus,Kuifmees,Zwarte Mees,Notenkraker,Sperweruil,Ruigpootuil,Dwerguil
c:Kneu,Aziatische Roodborsttapuit,Roodborsttapuit,Grasmus,Provençaalse Grasmus,Sardijnse Grasmus,Brilgrasmus,Kleine Zwartkop,Westelijke Baardgrasmus,Balkanbaardgrasmus,Woestijngrasmus,Afrikaanse Woestijngrasmus,Lanius,Geelgors,Cirlgors,Krekelzanger,Struikrietzanger,Bobolink
e:Paapje,Grauwe Gors,Ortolaan,Torenvalk,Kleine Torenvalk,Roodpootvalk,Smelleken,Circus,Steenuil,Kerkuil
i:Boomleeuwerik,Nachtzwaluw,Korhoen,Beflijster
a:Patrijs,Kwartel,Grote Trap,Fazant,Roek,Goudplevier,Amerikaanse Goudplevier,Aziatische Goudplevier,Morinelplevier,Steppekievit,Melanocorypha
b:Houtsnip,Zanglijster,Goudlijster,Grijswangdwerglijster,Siberische Lijster,Heggenmus,Dwerggors,Witkeelgors
u:Huismus,Stadsduif,Zwarte Roodstaart,Kauw
k:Rotgans,Wulp,Regenwulp,Kleine Regenwulp,Dunbekwulp,Rosse Grutto,Grote Grijze Snip,Zilverplevier,Terekruiter,Calidris,Frater
g:Grutto,Tureluur,Kemphaan,Blonde Ruiter,Velduil
v:Kluut,Steltkluut,Phoenicopterus,Phoeniconaias,Lepelaar,Grote Zilverreiger,Kleine Zilverreiger,Blauwe Reiger,Zwarte Ibis,Zwarte Ooievaar,Zwarte Ruiter,Groenpootruiter,Grote Geelpootruiter,Kleine Geelpootruiter,Poelruiter,Steltstrandloper
q:Roerdomp,Rallus,Porzana,Zapornia,Porphyrio,Waterhoen,Watersnip,Poelsnip,Bokje,Bosruiter,Witgat,Amerikaanse Bosruiter,Temmincks Strandloper,Purperreiger,Ralreiger,Waterpieper,Siberische Waterpieper,Citroenkwikstaart
s:Drieteenstrandloper,Oostelijke Kraagtrap,Steppehoen,Griel,Strandleeuwerik,Sneeuwgors,IJsgors,Kuifleeuwerik,Kortteenleeuwerik,Duinpieper,Rosse Waaierstaart,Sneeuwuil
o:Siberische Grijze Ruiter,Paarse Strandloper,Oeverpieper,Alpenheggenmus,Oehoe,Aasgier
x:Chlidonias,Waterspreeuw,Grote Gele Kwikstaart,Noordse Waterlijster,Actitis
z:Clangula,Somateria,Polysticta,Histrionicus,Melanitta,Oceanites,Pelagodroma,Hydrobates,Fulmarus,Calonectris,Ardenna,Puffinus,Gavia,Alle,Topper,Middelste Zaagbek,Kuifduiker,Rosse Franjepoot`.split('\n'))for(const n of r.slice(2).split(','))PLEK[n]=r[0];
// Kenmerken per soort: k kop, l lijf, n hals, v vleugel (vlak); hoofdletter is een lijn
const KENM={};for(const r of `Wilde Eend|K ccc 1.2 -95 -60 -40 -88 40 -95
Nijlgans|k 842 62 42 18 48 -6 22 2 -20 34 -24 62 -8;K 842 1.6 95 20 90 -25 70 -50;l 864 88 20 98 -8 92 -42 76 -40 72 0;v fff 50 30 20 50 -20 45 -25 5 10 -25 45 -15;L 864 1.6 70 78 82 40 92 10
Kokmeeuw|k 532 100 -50 104 20 74 82 10 100 -40 76 -58 0 -44 -56 -6 -96 60 -100;K fff .8 2 -14 14 -24 32 -26;K fff .8 6 42 22 48 38 45
Kleine Kokmeeuw|k 334 100 -50 104 20 74 82 10 100 -40 76 -58 0 -44 -56 -6 -96 60 -100;K fff .8 2 -14 14 -24 32 -26;K fff .8 6 42 22 48 38 45
Zwartkopmeeuw|K fff 1.2 2 -14 14 -28 36 -30;K fff 1.1 4 42 22 52 42 48
Lachmeeuw|K fff 1.1 2 -14 14 -28 36 -30;K fff 1 4 42 22 52 42 48
Franklins Meeuw|K fff 1.5 2 -14 14 -28 36 -30;K fff 1.5 4 42 22 52 42 48
Fuut|k c63 10 10 -35 15 -95 -15 -120 -70 -70 -110 -20 -95 15 -50;K 321 2.2 -98 0 -122 -60 -92 -105 -45 -112;k fff 70 20 30 34 -8 16 0 -30 40 -55 78 -40;N 654 2.4 88 90 60 100 30 110 5 90;l b75 20 -10 70 -20 60 -70 -60 -70 -90 -20
Aalscholver|k ed4 100 -12 55 -20 40 -60 70 -75 98 -45;K fff 2 42 -66 20 -86 0 -60
Kuifaalscholver|k ed2 102 -10 70 -8 62 -32 90 -42
Arendbuizerd|k fed 90 -30 45 -40 5 -60 -10 -140 130 -140
Waterhoen|K c22 1.4 100 30 96 60 82 72
Roodborst|k ee7a33 110 48 62 62 14 54 -6 14 -4 -40 -22 -90 -30 -170 150 -170 130 20;K 9ab 1.6 96 64 60 78 2 66 -24 20 -20 -40 -40 -95
Ekster|l 161620 30 95 60 30 82 -35 130 -40 140 120
Koolmees|k fff 20 -14 -20 2 -62 0 -92 -30 -78 -66 -30 -84 14 -74 34 -44
Zwarte Mees|k fff 20 -14 -20 2 -62 0 -92 -30 -78 -70 -30 -86 14 -76 34 -44;k fff -92 62 -66 82 -56 62 -84 8 -110 -20
Pimpelmees|k 4488cc 62 62 20 98 -30 102 -76 66 -52 46 6 58 40 50;k 2a5580 -78 30 -100 10 -128 -40 -96 -56 -80 -10;K 1a3560 2 -96 -42 -62 -86 0 -104 50 -92;k 1a3560 98 -14 70 -28 56 -62 70 -100 112 -90
Vink|k 6688aa 78 72 20 104 -50 96 -112 20 -120 -50 -80 -30 -58 26 0 56 50 50
Kievit|k fff 84 -4 30 2 -30 24 -90 24 -96 -46 -40 -66 20 -50;K 222 1.5 78 -12 30 -24 0 -44;k 111 100 -14 64 -34 46 -66 40 -160 140 -160;v 758 40 46 10 60 -6 44 20 26
Bosruiter|k fff 80 -46 30 -52 10 -90 90 -98
Ooievaar|K 222 .8 80 14 40 14;v 222 16 -32 -20 0 -60 22 -140 24 -140 -14 -30 -44
Zwarte Ooievaar|K d22 1.3 92 20 60 30 30 34
Grote Bonte Specht|k fff 46 -2 0 2 -46 10 -74 -14 -64 -40 -10 -40 40 -36;k d2222a -72 62 -112 44 -124 -2 -86 -6 -64 22;K 222 2 -62 -38 -74 -80 -40 -130;k f4ead2 104 30 88 52 64 42 76 8 100 -4
Middelste Bonte Specht|k 222 30 -70 0 -52 -40 -46 -80 -40 -70 -80 -56 -140 -34 -140 -40 -80 0 -72
Kleine Bonte Specht|K 222 1.8 90 -40 10 -56 -50 -40 -70 -10
Grote Canadese Gans|k fff 40 -98 -30 -96 -64 -56 -66 10 -44 40 -18 20 -2 -30 50 -62
Kleine Canadese Gans|k fff 40 -98 -30 -96 -64 -56 -66 10 -44 40 -18 20 -2 -30 50 -62
Brandgans|K 111 1.8 98 2 60 10 34 14;V 222 1.3 -10 50 -40 20 -50 -16;V eee .9 -16 52 -46 20 -56 -14;V 222 1.3 22 58 -8 18 -16 -24;V eee .9 16 60 -14 18 -22 -24
Bergeend|l fff 80 90 110 60 130 20 90 16 70 50;l b8652e 48 90 66 84 84 14 112 20 112 -50 70 -90 48 -56 64 0
Huismus|k 8a4a2a 0 44 -60 52 -104 10 -110 -50 -72 -44 -40 0 -6 16;k b8b8b4 20 -14 -30 0 -66 -34 -60 -74 -10 -84 20 -60;k 1c1a1a 100 -12 52 -20 26 -60 -10 -110 -20 -170 120 -170
Ringmus|k 1c1a1a 0 -22 -30 -14 -46 -38 -28 -62 2 -56;k 1c1a1a 100 -14 62 -24 52 -70 90 -84
Spaanse Mus|k fff 24 -12 -30 4 -80 -20 -74 -66 -10 -74 22 -50;K fff 1.2 84 34 50 44 20 42
Witte Kwikstaart|k 1a1a1a 76 -66 20 -76 -30 -96 -60 -170 140 -170 120 -80
Roodborsttapuit|k fff -40 -66 -74 -46 -120 -60 -100 -130 -56 -130
Aziatische Roodborsttapuit|k fff -36 -60 -74 -40 -130 -40 -110 -130 -50 -130
Fazant|k d22 92 26 40 46 -30 22 -34 -32 20 -66 70 -44;K fff 2 60 -130 -10 -134 -80 -120;K 1a5a44 1.6 -30 80 -90 104 -120 100
Halsbandparkiet|K 222 1.5 76 -46 40 -84 -20 -98 -72 -80
Grote Alexanderparkiet|K 222 1.7 76 -46 40 -84 -20 -98 -72 -80
Smient|k f7dc9c 96 24 78 66 30 104 -36 100 0 70 50 46 62 22;v fff 30 40 0 56 -30 46 -20 24 20 20
Amerikaanse Smient|k f6f2e4 96 24 78 66 30 104 -36 100 0 74 50 50 62 22;k 2a7a4a 52 30 0 42 -60 28 -116 -60 -90 -80 -50 -30 0 -8 44 0
Wintertaling|K edc 3.8 56 24 0 40 -56 20 -112 -62;k 1f7a50 58 30 6 42 -50 30 -106 -40 -94 -72 -52 -32 -6 -10 46 2;L fff 1.5 50 42 -30 30
Siberische Taling|k 2a7a4a 0 50 -60 52 -116 0 -124 -70 -80 -60 -40 -4;K 222 1.5 36 -12 20 -60 -20 -96;K fff 1 30 52 -50 62 -118 20;K 222 1.5 0 46 -50 30 -90 -60
Blauwvleugeltaling|k fff 92 52 74 62 60 30 54 -10 66 -52 92 -66 80 -14 82 20;l fff -58 -10 -46 -14 -44 -56 -62 -60
Zomertaling|L 9ab 1.2 40 60 -20 40 -70 20
Gaai|K 444 .8 72 62 50 82;K 444 .8 50 74 26 96;K 444 .8 26 80 0 100;K 444 .8 2 82 -22 98;k 1c1a1a 86 -14 52 -22 26 -48 18 -84 44 -94 70 -56;v f4f4f0 -18 20 -50 20 -62 4 -36 -4;v 2f7fd0 40 -2 14 2 6 -24 30 -26
Kluut|k 1a1a1a 96 26 74 66 20 102 -50 92 -104 40 -116 -40 -84 -26 -40 24 30 36;N 1a1a1a 3.4 98 90 74 92 52 96 34 112;v 1c1c1c 40 30 10 62 -50 54 -100 26 -70 18 -14 22 20 8;v 1c1c1c 0 -18 -60 2 -130 8 -130 -20 -50 -32
Steenloper|K 111 1.8 30 0 34 -40 10 -90;K 111 1.5 92 34 60 20 34 10;K 111 1.6 -20 -60 -60 -90 -90 -140
Rietgors|K fff 1.6 88 -36 30 -58 -30 -66 -72 -50;k 111 90 -50 50 -70 30 -100 20 -160 120 -160
Kneu|k c8323a 98 30 74 66 34 94 2 84 36 54 66 24;l c8444a 60 20 98 20 98 -30 76 -44 58 -20
Dodaars|k f0e878 104 -10 74 -10 66 -38 96 -46;k 3a2c24 98 24 60 70 0 104 -60 92 -112 30 -116 -60 -76 -20 -30 26 40 36
Blauwborst|L 1a1a1a 1.2 40 46 40 -40 74 -92 110 -84;L c8562e 2 34 44 34 -46 70 -104 112 -98;k 2a6ccc 102 -10 60 -18 20 -50 6 -110 -20 -170 140 -170
Koperwiek|l c05a30 40 -8 10 -14 -36 -44 -20 -76 30 -66 60 -34
Goudhaan|K 1a1a1a 4.2 86 52 46 88 -10 96 -72 64;K ffd21a 2.5 82 50 44 84 -10 92 -70 62
Vuurgoudhaan|K 1a1a1a 5 86 54 46 92 -10 100 -76 68;K ff8a1a 2.6 82 58 44 92 -10 98 -74 70;K fff 2.2 92 24 50 46 0 46 -70 30
Bontbekplevier|k 1a1a1a 78 42 62 78 24 92 4 62 30 42 56 34;k a89070 20 106 -40 104 -104 50 -96 14 -40 44 8 58
Kleine Plevier|k 1a1a1a 78 42 62 78 24 92 4 62 30 42 56 34;k a89070 10 108 -40 104 -104 50 -96 14 -46 44 -4 60;K fff 1 30 96 4 66 -40 46
Killdeerplevier|k fff 78 20 60 46 20 40 -50 30 0 24 40 24;K fff 2.4 30 -80 -30 -90 -90 -66;L 1a1a1a 2.6 38 20 50 -44 82 -74
Strandplevier|k c07840 20 104 -40 104 -108 44 -96 6 -40 40 4 60;k 222 72 52 50 90 16 96 4 64 40 50;K fff 1.4 90 34 40 44 -30 36 -76 14;l 222 44 70 70 50 76 16 58 20
Woestijnplevier|k fff 100 -24 50 -34 0 -60 0 -130 120 -130
Tapuit|K fff 1.5 92 34 40 46 -40 34 -92 10;k fbe3c0 92 -36 40 -42 0 -70 -20 -170 140 -170
Izabeltapuit|K fff 1.3 92 34 40 46 -40 34
Seebohms Tapuit|K fff 1.4 92 34 40 46 -40 34 -92 10
Goudplevier|K fff 2 90 40 30 56 -50 40 -84 -20 -86 -90
Amerikaanse Goudplevier|K fff 2.2 90 40 30 56 -50 40 -84 -20 -86 -90
Aziatische Goudplevier|K ffe 1.7 90 40 30 56 -50 40 -84 -20 -86 -90
Zilverplevier|K fff 2.6 90 42 30 58 -50 42 -84 -20 -86 -90
Groene Specht|k 1c1c1c 96 22 56 40 8 30 -14 0 20 -40 62 -62 92 -30;K c82222 1.9 78 -36 44 -50 20 -56
Middelste Zaagbek|l a86a48 60 60 100 40 110 -30 80 -70 50 -40
Mandarijneend|k fffdf0 72 34 30 56 -40 54 -110 20 -150 -40 -96 -36 -50 -14 0 -20 50 -10;k d8702c 40 -20 0 -34 -60 -40 -110 -60 -130 -130 -40 -160 30 -130 50 -70;K f4b070 .6 20 -30 -40 -130;K f4b070 .6 0 -36 -70 -130;K f4b070 .6 -20 -40 -96 -126;k 2a6a4a 70 62 30 96 -30 98 -60 80 0 70;L fff 1.3 66 30 74 -50;L fff 1.3 76 30 84 -50
Brilduiker|k fff 92 -6 64 -6 50 -30 58 -62 84 -70 96 -40;V fff 2 10 30 -60 18;V fff 2 0 10 -50 4
Nonnetje|k 111 96 32 52 44 4 34 -8 0 22 -34 70 -36 94 -16;k 111 -60 62 -100 30 -124 -40 -104 -40 -76 10;L 222 1 52 82 62 30 80 -10;L 222 1 38 80 48 24 60 -10
Paarse Strandloper|K 99a .9 84 30 50 40
Gekraagde Roodstaart|k 1a1a1a 102 32 66 40 28 34 4 10 -24 -30 -50 -80 -50 -170 140 -170;k fff 98 32 80 68 36 90 6 70 40 52 66 38
Zwarte Roodstaart|v dcdcd8 -6 20 -60 16 -80 -4 -30 -10
Appelvink|k 1a1a1a 96 30 66 30 52 0 50 -50 74 -66 96 -40;k 99a -80 40 -124 -20 -130 -90 -84 -96 -76 -30
Geelgors|K 8a8038 1 30 62 -30 64 -84 30;K 8a8038 1 20 -8 -40 -10 -70 -40;K 8a8038 .9 84 -30 20 -46
Cirlgors|K 444 1.2 20 80 -50 76 -96 30
Havik|K fff 1.8 92 46 30 56 -50 40 -96 0;k 445 18 30 -40 34 -96 0 -90 -40 -30 -34 10 -10
Sperwer|k c97a4e 30 -14 -20 -10 -50 -40 -30 -76 20 -70 44 -44
Geoorde Fuut|k f0a828 6 24 -40 44 -100 24 -128 -20 -110 -60 -60 -46 -10 -14
Kuifduiker|k eda432 48 40 0 64 -60 86 -122 70 -126 30 -70 20 -20 4 20 -4
Roodhalsfuut|K fff 1.1 60 0 0 2 -60 -2 -98 -40;k dcdcd8 56 -6 0 -4 -60 -10 -92 -50 -50 -96 20 -96 60 -60
Boomleeuwerik|K fed 1.5 90 34 30 48 -50 36 -100 10;K fff4d8 2 90 38 30 54 -50 42 -112 8 -140 -20
Veldleeuwerik|K 543 .8 20 -10 -40 -20
Visarend|k fff 90 60 40 70 30 96 70 84
Boomvalk|K fff .9 80 40 30 48 -20 40
Torenvalk|K 445 1.6 60 -8 46 -50 40 -90
Grauwe Vliegenvanger|K 765 .7 80 54 60 78;K 765 .7 54 64 30 92;K 765 .7 24 70 0 96
Purperreiger|N 222 1 94 40 66 34 38 -6 8 -30;K 222 1.5 90 -20 20 -40 -60 -30;N fed 1.1 92 -80 60 -70 30 -80
Blauwe Reiger|N 333 1 84 -60 76 -62;N 333 1 66 -62 56 -62;N 333 1 46 -62 36 -60;N 333 1 26 -60 16 -50;v 334 50 20 34 44 20 40 34 10;k 1b2030 62 44 30 50 -20 46 -70 26 -130 -6 -126 24 -70 62 -10 76 40 68
Pijlstaart|N 5a3c2a 3.4 98 60 74 70 50 80 30 90;N fff 2.2 92 -40 60 -50 30 -50 4 -40
Roodkeelduiker|N a8322c 4.6 90 -40 60 -50 30 -50 4 -40;N eee .6 90 80 50 90 10 100
Parelduiker|N 16162a 5 86 -50 56 -55 26 -50;N fff .8 84 30 50 30 14 30;N fff .8 84 60 50 60 14 60;L fff .8 60 30 90 -30;L fff .8 52 30 78 -40;l fff -40 -28 -80 -20 -96 -50 -60 -70
Pacifische Parelduiker|N 1a2a2a 5 86 -50 56 -55 26 -50;N fff .8 84 30 50 30 14 30;N fff .8 84 60 50 60 14 60
IJsduiker|N fff .7 60 90 60 40;N fff .7 54 92 54 36;N fff .7 48 94 48 30;N fff .7 42 96 42 30
Geelsnavelduiker|N fff .7 60 90 60 40;N fff .7 54 92 54 36;N fff .7 48 94 48 30;N fff .7 42 96 42 30
Kuifmees|K 222 1.5 24 10 -30 22 -76 -4 -70 -50 -34 -70;K 444 .7 60 60 40 80;K 444 .7 30 72 10 96
Roodhalsgans|k a5432e -20 -10 -60 0 -82 -40 -60 -74 -20 -70;K fff 1 -14 2 -64 12 -94 -40 -66 -86 -14 -82;k fff 96 30 72 40 56 10 64 -30 92 -40
Strandleeuwerik|k 222 74 52 40 78 20 70 46 50;K 222 1.2 20 76 -40 98 -84 112
Rosse Franjepoot|k fff 46 24 0 42 -60 30 -84 -20 -50 -50 0 -50 36 -30
Grauwe Franjepoot|k fff 100 -18 50 -24 10 -50 0 -96 90 -100;N c0542e 2.6 86 60 60 30 30 -10 4 -30
Grote Franjepoot|K 222 2.2 90 10 20 6 -70 -20 -100 -70;N 3a2c2c 2.4 80 80 50 76 20 80;N a8482e 2.2 60 50 30 30 0 30;k fff 100 -24 40 -30 0 -60 0 -100 90 -100
Wielewaal|K 1a1a1a 2.4 104 6 70 8 44 12;v fd1 -10 30 -40 32 -44 14 -14 12
Waterspreeuw|k fff 92 -18 40 -26 0 -48 -40 -84 -60 -170 150 -170;l 7a3a22 50 -30 90 -46 70 -90 20 -90 20 -50
Morinelplevier|K fff 1.8 92 32 40 44 -40 34 -100 -2;L fff 2 46 30 66 -12 100 -14;L 333 .8 46 36 66 -4 102 -4;k f4ecd8 100 -24 50 -34 0 -60 0 -110 100 -110
Grijze Wouw|k 1a1a1a 76 24 30 36 0 20 14 -6 56 -4;v 222 50 40 20 64 -30 58 -20 20 20 0 46 -20
Grote Zee-eend|k fff 44 -6 14 -8 -4 2 4 -18 30 -20
Dwerggors|K 222 1.1 30 76 -40 82 -96 40;K 222 .9 0 -8 -40 -14 -64 -50;k f4e8d8 90 -40 40 -48 10 -74 0 -150 130 -150
Roodkopklauwier|k fff 92 -28 40 -34 -6 -50 -50 -74 -70 -170 150 -170;k f4ead0 104 24 86 42 72 22 92 0;v fff 44 50 20 66 -20 60 0 36
Buffelkopeend|k fff 20 92 -40 104 -104 60 -124 -20 -86 -46 -40 -20 -6 20
Bronskopeend|k 1f7a50 30 10 -20 20 -90 0 -130 -80 -60 -90 0 -50;k fff 96 -36 60 -50 20 -80 10 -130 110 -130;k fff 92 50 82 62 72 48 84 38;K 222 1.2 90 -92 30 -112 -40 -106
IJsgors|K fbeec8 1.9 0 16 -40 16 -74 -10 -84 -60 -70 -130;k a8502c -70 60 -110 40 -136 -20 -110 -60 -86 -10
Maskergors|k 222 102 30 78 34 60 10 62 -30 92 -40;K e8d88a 1 60 -40 10 -56
Keep|v e9964a 54 50 26 66 -10 60 6 30 40 10;k e9964a 60 -84 10 -92 -40 -104 -60 -170 130 -170
Grote Gele Kwikstaart|K fff 1.4 90 34 40 46 -40 34;K fff 1.4 90 -24 30 -40 -40 -46;k 222 96 -40 50 -56 20 -90 30 -130 110 -130
Paapje|K fff 1.5 90 -38 20 -54 -40 -66;k eda860 90 -50 40 -66 0 -90 -10 -170 140 -170
IJsvogel|k fff 92 -30 50 -40 20 -70 20 -130 110 -130;K 2a70c0 2.2 78 -24 20 -42 -40 -50;k ff8a3a 102 6 78 6 74 -10 98 -12;V 7cd 1 30 40 0 20;V 7cd 1 36 20 8 2
Grote Trap|K fff 1 90 -40 40 -60 -30 -60
Indische Kievit|k fff 0 10 -50 30 -110 0 -130 -120 -90 -160 -64 -60 -30 -20
Kaspische Plevier|k fff 102 -20 60 -6 20 0 -40 0 -60 -40 -40 -140 120 -140;K fff 1.5 92 32 40 46 -30 42
Kuifkoekoek|k fbdc98 92 -28 40 -34 -10 -50 -50 -80 -60 -170 150 -170
Groene Bijeneter|K 8cf 1.5 92 36 40 50 -40 36;k f0d060 96 -18 50 -24 20 -50 30 -76 90 -70;k d8743a 86 -64 30 -72 0 -100 20 -140 110 -130
Bijeneter|K 8cf 1 92 30 40 44;k ffd840 96 -14 40 -18 -10 -40 -20 -90 60 -110 110 -80;K 1a1a1a 1.5 -20 -50 0 -100 60 -124 110 -110
Scharrelaar|V 26a 2 20 -20 -40 -20 -90 -8;V 6cd 1.8 46 30 30 -10
Brilzee-eend|k fff 98 36 84 70 40 100 28 76 60 48;k fff -50 76 -98 40 -126 -40 -104 -66 -80 -10
Kleine Klapekster|k 1a1a1a 104 22 92 62 50 90 20 70 2 40 -60 28 -90 -4 -50 -24 20 -16 70 -14
Kleine Vliegenvanger|k f08a3a 92 -28 44 -36 6 -54 -20 -100 -30 -170 150 -170
Bosgors|k 1c1a1a 84 56 30 98 -40 98 -110 40 -90 24 -30 50 50 40;k 1c1a1a 60 8 0 10 -70 14 -96 -30 -50 -52 20 -40;k fff 92 -36 40 -50 0 -80 -10 -150 130 -150;K fff 1.4 90 40 30 50 -50 38 -90 24
Witkopgors|k fff 20 -8 -30 0 -70 -26 -36 -50 20 -36;K 222 .9 66 80 20 104 -50 96
Roze Pelikaan|k f7b070 98 24 60 40 20 40 6 6 40 -20 90 -20
Kroeskoppelikaan|k fca 98 20 60 30 24 20 40 -10 90 -14
Roodkeelnachtegaal|K fff 1.5 84 -26 30 -40 -30 -56;K 222 .9 90 4 60 8
Bruine Klauwier|K fff 1.4 90 36 30 46 -60 32
Turkestaanse Klauwier|K fff 1.4 90 36 30 46 -60 32
Daurische Klauwier|K 765 2 50 10 0 12 -70 -4
Rode Rotslijster|l 57a 50 90 90 70 120 20 76 30 52 50;v fff -30 60 -60 50 -50 36 -20 46
Alpenheggenmus|K fff 1.2 80 -50 40 -64;K 555 .6 76 -44 44 -58;l b5623a 40 -10 0 -20 -50 -50 -20 -70 40 -50
Zwartkopgors|k fd3 92 -34 40 -44 0 -64 -40 -100 -50 -170 150 -170
Westelijke Baardgrasmus|k c8703c 92 -40 44 -46 0 -62 -30 -104 -40 -170 150 -170;K fff 1.4 90 -26 30 -40 -30 -46
Balkanbaardgrasmus|k b8452e 92 -40 44 -46 0 -62 -30 -104 -40 -170 150 -170;K fff 1.6 90 -26 30 -40 -30 -46
Europese Kanarie|k 9a9a4a 20 -6 -30 2 -70 -24 -40 -56 10 -50;K 9a9a4a 1 40 74 -20 84 -80 50
Sijs|k 1a1a1a 96 -30 74 -36 62 -60 88 -70;K fe5 1.8 60 46 0 46 -70 16
Groenling|k 9aa59a 20 -10 -30 0 -76 -30 -50 -70 10 -64
Grote Lijster|K 654 1 30 -30 20 -80
Zanglijster|K 543 1.1 80 -40 30 -60 10 -110
Graspieper|K 543 1.1 80 -36 20 -60 -10 -110
Boompieper|K 543 1.1 80 -36 20 -60 -10 -110
Watersnip|K 3a2a1c 1.7 90 50 30 76 -50 60;K 3a2a1c 1.2 80 -20 10 -34;L e8d49a 1.5 62 66 10 78 -60 54;V e8d49a 1.4 42 30 0 48 -60 30
Poelsnip|K 3a2a1c 1.7 90 50 30 76 -50 60;L e8d49a 1.3 62 66 10 78 -60 54
Bokje|K 3a2a1c 2 90 50 30 76 -50 60;L f0d070 2 62 66 10 78 -60 54;V f0d070 2 42 30 0 48 -60 30
Houtsnip|K 2a1c12 2.2 20 100 -6 60;K 2a1c12 2.2 -24 102 -50 50;K 2a1c12 1.2 96 4 50 12
Kleine Strandloper|V fed 1.4 40 50 0 52 -50 38
Flamingo|V e0506a 2.4 44 24 -10 40 -70 24
Chileense Flamingo|V e0506a 2.4 44 24 -10 40 -70 24
Smelleken|K fff 1 86 42 30 52 -50 40
Kraanvogel|k fff -4 20 -50 30 -110 -10 -130 -120 -84 -120 -50 -40;N fff 2.4 92 70 70 76
Krooneend|k ffb060 60 66 20 102 -40 102 -20 84 30 78
Casarca|V 2a7a5a 2 -40 -14 -76 -4
Beflijster|V aaa 1.2 20 0 -60 10;V aaa 1.2 20 -12 -60 0
Patrijs|l 7a3a22 20 -30 60 -46 40 -86 0 -76
Kwak|K fff 1.2 90 40 60 46
Hop|V fff 2 40 40 30 -20;V fff 2 10 50 -4 -28;V fff 2 -24 46 -36 -18;V fff 2 -56 36 -64 -10
Korhoen|K d81e24 2.6 66 46 34 62 -4 50
Glanskop|K 5f6c98 1 60 74 20 90 -30 82;K 5f6c98 .7 30 62 -10 68 -50 52
Matkop|k 33291f -60 40 -110 20 -150 -50 -118 -66 -84 -30;k 2b241e 98 -24 50 -34 -4 -74 -10 -130 50 -170 120 -130
Tjiftjaf|K f2efd2 .6 16 32 32 39 48 32;K f2efd2 .6 16 -4 32 -11 48 -4
Fitis|K fff6a0 1.8 92 36 40 50 -30 44 -90 14
Noordse Stern|K fff 1.9 92 -4 20 -6 -60 -30
Visdief|V 6e7c8a 1.6 -50 6 -96 2
Regenwulp|K e8d8b8 1.5 90 34 30 48 -60 34
Steppearend|K f0c020 1.7 100 -30 60 -36 8 -40
Keizerarend|V fff 2.4 34 62 14 62
Oeverloper|l fff 62 40 84 20 96 -10 70 -30 54 0
Zwarte Kraai|K 3c4244 .6 90 30 60 40
Withalsvliegenvanger|k fff -20 -70 -70 -34 -130 -10 -170 -60 -130 -130 -60 -150;v fff 20 16 -10 22 -60 12 -40 -16 10 -20;k fff 94 20 84 60 54 78 46 50 70 24
Balkanvliegenvanger|k fff -20 -74 -66 -50 -104 -46 -100 -110 -50 -140;v fff 34 4 24 30 16 28 24 -4
Staartmees|k 1c1a1c 92 34 66 40 40 46 10 46 -30 40 -74 20 -120 -26 -160 -70 -190 -40 -150 30 -104 70 -50 84 0 84 44 74 78 58
Steppekievit|k 1c1a1a 84 66 40 104 -30 108 -86 70 -60 56 0 64 50 58;K fff6e0 2 94 44 40 52 -30 50 -90 16;K 1c1a1a 1.6 94 14 40 12 -40 12 -86 -8
Grijze Gors|K 1c1a1a 1.5 80 60 30 82 -40 80 -96 40;K 1c1a1a 1.3 96 12 40 10 -40 10 -78 -12;K 1c1a1a 1.1 84 -30 20 -50 -40 -46 -78 -12
Witkeelgors|K 1c1a1a 2.2 84 66 34 88 -40 84 -96 40;K fff 2.2 94 36 36 52 -40 50 -98 8;K f4cf2c 2.2 92 36 66 44;K 1c1a1a 1.4 60 12 0 12 -60 4 -98 -14;K fff 1.4 62 88 20 104 -40 100
Witkopstaartmees|k 1c1a1c -70 62 -96 40 -104 -10 -110 -50 -190 -50 -190 60 -120 90`.split('\n')){const[a,b]=r.split('|');KENM[a]=b}
// Houding per soort of geslacht: lichaamshoek, dikte, halslengte, halshoek, kop, snavellengte, snavelhoogte, staart, staarthoek, pootlengte, plaats poten, omgeving, halsbocht
const HOUD={};for(const r of `Phylloscopus|-25 13.5 8 36 10.5 .75 3.8 .95 2 13 0 t
Fluiter|-25 13.5 8 36 10.5 .75 3.8 .8 2 12 0 t
Hippolais,Iduna|-30 13.5 10 34 10.5 1.05 4.8 1 2 12 0 t
Acrocephalus|-38 13 10 34 10.2 1 4.3 1 2 13 0 r
Locustella,Helopsaltes|-22 13.5 10 32 10 .95 4 1.15 4 12 0 r
Cettia|-18 15 8 36 11 .8 4 1.15 -18 14 0 r
Cisticola|-25 15 7 40 11.5 .85 4 1 2 14 0 r
Sylvia|-24 15.5 8 38 11.5 .75 5 .95 0 12 0 t
Curruca|-26 14.5 8 40 11.8 .75 4.5 1.05 -4 13 0 t
Provençaalse Grasmus,Sardijnse Grasmus|-24 14.5 7 40 12 .75 4 1.4 -32 13 0 t
Lanius|-46 14.5 9 52 12.5 .85 7 1.2 2 10 0 t
Oriolus|-26 15 10 32 11.2 1.1 6 .95 2 9 0 t
Vireo|-24 15 8 36 11.5 .9 5.5 .9 2 11 0 t
Alauda,Galerida,Eremophila|-22 14.5 9 42 10.5 .8 5 .9 0 11 0 g
Lullula|-22 15 8 42 11 .75 4.5 .9 0 11 0 g
Calandrella|-20 15 8 40 11 .75 6 .9 0 10 0 g
Melanocorypha|-24 17 8 40 12.5 .85 9.5 .7 0 11 0 g
Bombycilla|-50 16.5 7 48 11.5 .6 5 .7 0 8 0 t
Tichodroma|-52 14 9 38 9.5 1.15 3.2 .6 4 9 0 o
Certhia|-72 12.5 7 52 9.5 .95 3 1 10 5 0 m
Mimus|-32 14.5 9 40 11 .95 5 1.3 -6 17 0 t
Sturnus,Pastor|-34 15.5 10 36 11 1.15 5 .65 0 15 0 g
Cinclus|-28 18.5 6 42 12 .85 5 .5 -12 12 0 o
Turdus,Zoothera,Geokichla|-36 15.5 10 44 11.3 .95 5.3 1 4 17 0 g
Catharus|-36 16 8 46 11.8 .8 4.8 .95 2 18 0 g
Cercotrichas|-30 15 9 42 11 .95 4.5 1.2 -42 18 0 g
Muscicapa|-56 13.2 8 54 11.5 .75 5 1 0 7 0 t
Ficedula|-46 14.5 7 50 11.8 .65 5 .9 2 9 0 t
Erithacus|-38 18 5 52 12.8 .68 4.3 .85 0 17 0 t
Luscinia,Irania,Calliope|-36 15.8 8 46 11.5 .8 4.5 .95 -6 19 0 t
Blauwborst|-44 16 8 50 11.5 .8 4.3 .8 -4 20 0 r
Tarsiger|-40 16 7 48 12 .68 4.2 .9 0 14 0 t
Phoenicurus|-46 14.5 8 50 11.8 .72 4.3 1 0 14 0 t
Monticola|-40 16 10 42 11.8 1.1 5.5 .75 0 13 0 o
Saxicola|-56 17 6 58 12.5 .6 5 .6 0 13 0 t
Oenanthe|-46 15 9 50 11.8 .85 4.8 .6 0 19 0 o
Prunella|-14 15.5 8 34 11 .75 4.8 1 0 12 0 g
Passer|-26 16.5 7 42 12.5 .85 8.5 .9 0 11 0 t
Anthus|-20 13.5 10 42 10 .85 4.2 1.05 0 15 0 g
Grote Pieper|-38 14 12 52 10 .85 5.5 1.1 4 22 0 g
Boompieper,Siberische Boompieper|-26 14 9 40 10.5 .8 4.8 1.05 0 12 0 t
Motacilla|-12 13.5 9 44 9.8 1 3.8 1 -6 17 0 g
Grote Gele Kwikstaart|-12 13 9 44 9.5 1.05 3.8 1.25 -6 14 0 o
Fringilla|-28 15 8 38 11.5 .85 8 1 0 11 0 t
Coccothraustes|-32 17.5 6 38 14.5 .85 14.5 .6 0 9 0 t
Carpodacus,Chloris|-30 17 6 38 12.5 .85 10.5 .85 0 10 0 t
Bucanetes|-26 16.5 6 38 13 .65 10.5 .7 0 11 0 o
Pinicola|-28 17 6 36 11.5 .6 9.5 1.05 0 9 0 t
Pyrrhula|-42 18.5 5 46 12.5 .52 10.5 .9 2 9 0 t
Linaria,Acanthis|-30 15 7 40 11 .62 7 .95 0 9 0 t
Serinus|-28 16 6 38 12 .5 7 .85 0 9 0 t
Spinus|-26 16 6 36 11.5 .7 6.5 .75 0 8 0 t
Carduelis|-42 15 7 48 11.6 .9 6.3 .85 0 8 0 r
Loxia|-26 17 7 34 13.5 .95 10 .7 0 8 0 t
Plectrophenax,Calcarius|-16 15.5 8 36 11.5 .6 6.5 .95 0 9 0 g
Schoeniclus,Melophus,Emberiza,Zonotrichia,Melospiza,Junco,Passerina|-32 15 8 42 11.3 .68 7 1.1 2 11 0 t
Rietgors|-38 15 8 46 11.5 .6 7 1.1 2 11 0 r
Grauwe Gors|-30 17.5 7 42 12.5 .72 9.5 .95 2 10 0 t
Dolichonyx|-30 15.5 7 42 11.5 .7 8 .85 0 11 0 r
Icterus|-28 15 9 36 11 1.05 5.5 1 0 10 0 t
Parkesia|-8 15 8 32 10.5 .85 4.5 .8 -4 16 0 o
Leiothlypis,Setophaga|-24 14.5 7 36 11.2 .75 4.2 .9 0 12 0 t
Garrulus|-28 16.5 9 40 12.5 .78 8 .95 0 13 0 t
Pica|-24 16 9 44 11.5 .85 8 1.05 -8 18 0 g
Nucifraga|-32 15.5 10 38 11.8 1.1 7 .75 0 13 0 t
Coloeus|-30 16.5 8 46 12.3 .68 7.5 .8 2 14 0 g
Corvus|-24 16.5 10 40 11.5 1 9 .85 2 15 0 g
Raaf|-26 16 12 42 11.8 .98 12 1 2 14 0 o
Parus|-30 16.5 6 42 13 .95 6 1 0 10 0 t
Cyanistes|-28 17.5 5 42 13.5 .72 5.5 .9 0 10 0 t
Periparus|-26 17 5 40 14 .85 4.8 .8 0 10 0 t
Lophophanes,Poecile|-28 17 5 42 13.3 .78 5 .95 0 10 0 t
Remiz|-30 16.5 5 42 13 1.15 4.8 .95 0 9 0 r
Panurus|-34 16.5 6 46 13 .95 5.5 1 4 11 0 r
Aegithalos|-16 19 2 40 14.5 .55 5 1.3 0 8 0 t
Regulus|-20 19 3 38 14.5 .75 3.5 .8 0 9 0 t
Sitta|38 16 8 8 12.5 1.7 5.5 .55 0 7 0 h
Nannus|-14 19 4 36 13 1.35 3.8 .7 -70 13 0 t
Clamator|-18 14 11 30 9.5 1 4.5 1.05 0 11 0 t
Cuculus,Coccyzus|-10 13.5 11 24 9.3 1.05 4.2 1.05 0 5 0 t
Streptopelia|-24 16 10 40 8.3 .9 3.5 1.05 0 7 0 t
Houtduif|-30 16.5 15 62 7.8 .95 3.6 1 2 8 0 t 1
Columba|-30 16.5 13.5 62 8 .9 3.6 .7 4 11 0 g 1
Holenduif|-28 17 12.5 60 8.2 .85 3.6 .7 2 8 0 t 1
Caprimulgus|-7 14 8 10 11 1.1 3 1 0 1 0 t
Upupa|-26 13.5 11 40 8.5 1.4 3.6 .95 0 9 0 g
Coracias|-42 15.5 8 44 12 1.35 7 .9 0 6 0 t
Merops|-54 12.5 9 50 10 1.05 4.5 1.05 0 3.5 0 t
Psittacula|-56 15 6 52 11 1 9 1.05 0 4 0 t
Rallus|-10 14.5 12 34 8.5 1.25 4 1.2 -32 17 0 g
Crex|-22 15 13 48 8.5 .8 5.5 1.1 0 19 0 g
Porzana,Zapornia|-6 16 10 36 9.2 .75 5 1.2 -32 17 0 g
Gallinula|-8 16 12 42 8.8 .75 5.5 1.3 -32 19 0 g
Fulica|0 17 17 60 9.5 .8 6.5 .6 0 0 0 w
Porphyrio|-18 17.5 14 52 9 1 10.5 1 -25 27 0 g
Lyrurus|-12 18.5 13 52 8 .6 5.5 1.35 -8 12 0 g
Perdix|-14 19.5 9 52 8.5 .65 5 .5 12 10 0 g
Phasianus|-10 17 14 56 8 .75 5.5 1 -4 17 0 g
Coturnix|-10 19 6 40 9 .6 4 .35 16 8 0 g
Otis|-10 18 21 70 7.5 .75 5 1 -12 27 0 g
Chlamydotis|-8 16 19 62 7.5 .8 4.5 1.2 0 24 0 g
Tetrax|-10 16.5 17 64 7.5 .7 4.5 .9 0 22 0 g
Syrrhaptes|-4 16 9 36 7.5 .55 4 1.9 0 5 0 g
Phoenicopterus,Phoeniconaias|-14 14 42 60 6.5 1 6.5 .5 6 56 0 s 8
Antigone,Grus|-20 14.5 32 64 6.3 .6 4 1 14 43 0 g
Jufferkraanvogel|-22 14 29 64 6.5 .45 3.5 1.1 18 42 0 g
Ciconia|-24 14.5 23 58 7.5 1 5 .7 0 40 0 g 3
Plegadis|-16 14 21 54 6.8 .9 3.6 .6 0 30 0 s 5
Platalea|-22 14.5 22 56 7 1 5 .6 0 32 0 s 4
Pelecanus|0 18 27 80 7.5 1.25 5 .5 -12 0 0 w 9
Botaurus|-44 15.5 25 54 7.5 .75 4.5 .6 0 20 0 r 2
Woudaap|-34 14.5 20 48 7.8 .85 4 .6 0 14 0 r 2
Egretta|-26 13 27 58 6.3 .95 3.3 .6 0 37 0 s 8
Nycticorax|-34 17 10 44 9.8 1.05 5 .6 0 19 0 t
Butorides|-18 15 12 34 8.5 1.05 4.5 .6 0 14 0 t
Ardeola|-28 15 14 46 8 .95 4.2 .6 0 18 0 s 2
Ardea|-30 13.5 32 60 6.3 1 4.3 .6 0 38 0 s 9
Grote Zilverreiger|-28 12.5 37 62 5.8 .9 3.8 .6 0 44 0 s 10
Koereiger|-28 14.5 18 52 7.5 .62 4.5 .6 0 26 0 g 4
Tachybaptus|0 17.5 11 64 9 .6 4 .3 0 0 0 w
Podilymbus|0 16.5 13 68 9 1 6.5 .3 0 0 0 w
Podiceps|0 14.5 17 76 8 .75 3.5 .3 0 0 0 w 1
Fuut|0 13.5 27 80 7.2 1 3.8 .3 0 0 0 w 3
Gavia|0 13 19 64 8.3 1.05 5.5 .3 0 0 0 w 3
Roodkeelduiker|0 12.5 19 68 7.6 .95 4 .3 0 0 0 w 2
Cygnus|0 17 38 78 7 1 6 .9 -14 0 0 w 3
Knobbelzwaan|0 17.5 38 74 7 1 6.5 1.1 -24 0 0 w 11
Branta|-8 16 18 64 8 .72 6.5 .9 -4 15 0 g 1
Anser|-8 16 19 62 8.3 .95 8 .9 -4 15 0 g 1
Grote Canadese Gans|-8 16 25 68 7.6 .9 7 .9 -4 16 0 g 2
Alopochen|-10 15.5 18 64 8.5 .8 7 .9 0 19 0 g 1
Tadorna|-8 15.5 15 60 9 .85 7 .9 0 15 0 g 1
Anas,Mareca,Sibirionetta|0 14.5 19 62 9.8 .85 6.5 1 -16 0 0 w 1
Pijlstaart|0 13 25 70 8.3 .95 6 1.2 -22 0 0 w 2
Spatula|0 14.5 17.5 60 9.8 .95 6.5 1 -14 0 0 w 1
Slobeend|0 14.5 17.5 56 10 1.4 9 1 -12 0 0 w 1
Aythya,Netta|0 15.5 17 62 10.6 .8 6.5 .8 2 0 0 w
Bucephala|0 15.5 16.5 62 11 .62 6 .9 0 0 0 w
Aix|0 15 16.5 62 10.8 .6 5.5 1 -14 0 0 w
Clangula|0 15 16.5 60 10.3 .58 6 1 -24 0 0 w
Eider,Brileider|0 15.5 17 54 11 .78 9 .8 0 0 0 w
Koningseider|0 15.5 16.5 56 11 .6 9 .8 0 0 0 w
Polysticta,Histrionicus|0 15 16 62 10.4 .65 6 1.1 -22 0 0 w
Melanitta|0 15 16.5 60 10.3 .95 8 1 -14 0 0 w
Mergellus|0 14.5 16.5 62 10.3 .65 4 .9 0 0 0 w
Mergus|0 13 20 58 9.3 1.15 4 .9 0 0 0 w 1
Oxyura|0 16.5 16 56 11.8 1 9 1.9 -48 0 0 w
Burhinus|-18 15 14 56 10.5 .9 5 1.5 2 28 0 g
Haematopus|-14 16 11 44 10 2.2 4 .7 0 17 0 s
Pluvialis,Eudromias|-30 16 10 50 11 .82 4.3 .8 2 21 0 g
Charadrius,Thinornis,Anarhynchus|-18 16.5 7 42 11.5 .68 4.5 .9 0 15 0 s
Killdeerplevier|-16 15 9 42 11 .85 4 1.9 0 17 0 g
Vanellus|-20 16 11 50 10.3 .78 4 .9 0 21 0 g
Arenaria|-8 16.5 9 36 10 .9 5.3 .8 0 10 0 o
Cursorius|-36 15 13 58 9.3 .95 4 .7 2 29 0 s
Glareola|-20 13.8 10 44 9.5 1.1 4.5 1.5 0 11 0 g
Recurvirostra|-10 13.5 18 60 7.8 1.2 2.8 .7 0 37 0 s 2
Himantopus|-14 12 19 64 7.3 1.05 2.4 .6 0 55 0 s 1
Bartramia|-28 14 17 66 7 1 3.4 1.2 0 22 0 g 1
Numenius|-16 15 17 54 7.3 1.2 3.8 .9 0 27 0 s 1
Wulp|-16 15 18 54 7 1.45 3.8 .9 0 28 0 s 1
Limosa|-18 14 19 52 7.3 1.4 3.6 .8 0 32 0 s 1
Rosse Grutto|-16 14.5 17 50 7.3 1.3 3.5 .8 0 24 0 s 1
Limnodromus|-12 15.5 12 40 8 1.35 3.8 .8 0 16 0 s
Gallinago|-10 16 11 30 8.3 1.45 3.5 .9 0 9 0 g
Lymnocryptes|-8 16.5 9 26 9 1 3.8 .9 0 8 0 g
Scolopax|-10 18.5 10 34 10 1.25 4 .6 2 8 0 g
Xenus|-10 14.5 11 36 8.3 1.25 3.2 .8 0 11 0 s
Actitis|-4 14 10 30 9 1.1 3.3 1.6 0 11 0 s
Phalaropus|-4 14.5 14 66 7.6 1.1 2 .8 0 0 0 w 1
Tringa|-20 13.5 14 54 8 1.1 3 .9 0 26 0 s
Zwarte Ruiter|-20 13 16 56 7.5 1.25 2.8 .8 0 30 0 s
Groenpootruiter,Grote Geelpootruiter|-22 13.5 16 58 7.8 1.2 3.6 .8 0 32 0 s
Kleine Geelpootruiter|-20 13 15 58 7.6 1.1 2.7 .8 0 32 0 s
Bosruiter|-20 13.5 13 54 8.2 1.1 3 .9 0 25 0 s
Witgat|-14 14.5 12 46 8.5 1.1 3.2 .8 0 18 0 s
Calidris|-14 15 9 40 9 1.05 3.2 .85 0 14 0 s
Kanoet,Grote Kanoet|-14 16 9 38 9 1.15 4 .8 0 12 0 s
Kemphaan|-26 15 17 58 7.3 1.15 3.6 .8 4 24 0 s
Krombekstrandloper|-18 14.5 12 46 8.5 1.15 2.9 .8 0 19 0 s
Steltstrandloper|-20 14 13 50 8.2 1.15 3 .8 0 26 0 s
Paarse Strandloper|-12 16.5 8 34 9 1.1 3.6 .85 0 9 0 o
Blonde Ruiter|-32 14.5 13 58 8.3 1 3 .9 2 20 0 g
Stercorarius|-8 14.5 11 42 9.5 .85 5.5 1 0 14 0 s
Larus,Ichthyaetus,Pagophila|-10 14.5 13 40 10 .95 5.5 .8 0 18 0 s
Chroicocephalus,Leucophaeus,Xema|-10 14 11 48 9.8 .85 4 .9 0 16 0 s
Dunbekmeeuw|-12 14 13 40 9 1 3.5 .9 0 18 0 s
Hydrocoloeus,Rhodostethia|-8 14 9 44 10.5 .8 3.3 .9 0 10 0 s
Rissa|-12 14.5 10 48 10.5 .85 4.8 .9 0 9 0 o
Oceanites,Hydrobates|-2 13.5 8 42 10 .95 4 1 0 0 0 w
Pelagodroma|-2 13 9 46 9.5 1.1 3.5 1 0 0 0 w
Fulmarus,Calonectris,Ardenna,Puffinus|-2 13 11 42 9.5 .85 5 .8 0 0 0 w
Fratercula|-64 17 8 66 11.5 1 13 .6 0 7 -.8 o
Cepphus|-52 15.5 11 60 9 1 4.2 .8 0 6 -.75 o
Alca|-66 15.5 11 72 9.8 1 7 1.1 0 5 -.85 o
Alle|-2 18 6 46 11.5 .9 5 .6 0 0 0 w
Uria|-70 14.5 13 74 8.8 1.1 4.5 .7 0 5 -.85 o
Onychoprion,Thalasseus,Sterna|-6 11 11 36 9.3 1.05 3.6 1.15 0 7 0 s
Sternula|-8 11.5 9 36 10 1.15 3.4 .9 0 7 0 s
Hydroprogne|-8 12 11 36 10.5 1.05 7 .75 0 9 0 s
Gelochelidon|-10 12 11 42 9.8 .95 5 .8 0 12 0 s
Chlidonias|-8 11.5 9 38 9.5 .8 3.3 .8 0 7 0 s
Morus,Sula|-36 15 17 60 8.5 1.1 7 1 0 9 -.25 o 2
Phalacrocorax|-50 14.5 22 66 7 1 5 1.05 0 7 -.55 o 5
Gulosus|-50 14 22 70 6.5 .9 3.8 1 0 7 -.55 o 4
Microcarbo|-48 14.5 15 66 7.5 .8 4.5 1.4 0 7 -.5 t 3
Pandion|-62 15.5 9 66 10 1 9 1 2 8 0 t
Elanus|-62 15.5 6 66 12 .8 9 .7 2 6 0 t
Gypaetus|-46 15.5 13 50 9.5 1.15 9 1.5 2 9 0 o
Neophron|-38 15 14 50 8.5 1.1 9 .9 2 13 0 g
Pernis|-58 15.5 9 58 9.2 .8 9 1.25 2 8 0 t
Aegypius|-48 18.5 13 50 9 1.1 9 .7 2 9 0 o
Gyps|-46 18 20 54 7.5 1.05 9 .6 2 9 0 o 6
Circaetus|-60 17 7 64 12 1 9 .95 2 11 0 t
Clanga|-58 17 9 60 10 1.1 9 .8 2 11 0 t
Aquila|-56 17.5 11 58 10 1.1 9 .95 2 11 0 o
Hieraaetus|-60 16.5 8 62 10.5 1 9 1 2 9 0 t
Accipiter|-66 14 7 66 10 .8 9 1.4 2 13 0 t
Astur|-62 16.5 8 62 10.3 1 9 1.3 2 10 0 t
Circus|-54 14 9 60 9.8 .85 9 1.35 2 15 0 t
Milvus|-52 14.5 9 56 9.5 1 9 1.35 2 7 0 t
Haliaeetus|-52 18 12 56 10.5 1.25 9 .6 2 9 0 t
Buteo|-62 17.5 7 66 10.8 .95 9 .85 2 8 0 t
Falco|-68 14.5 7 70 11 .8 9 1.1 2 10 .1 t
Torenvalk,Kleine Torenvalk|-68 14 7 72 10.8 .75 9 1.35 2 10 .1 t
Slechtvalk,Giervalk,Sakervalk|-64 17 7 68 11.5 .95 9 .85 2 11 .1 o
Alcedo|-48 15.5 4 42 14 1.25 5.5 .8 0 2 0 t
Megaceryle|-54 15 7 52 14.5 1 7 1.3 2 3 0 t
Jynx|-32 13.5 9 38 10 .65 4 1.1 0 8 0 t
Picus|-66 13.5 9 50 10 .95 5 1 8 6 0 m
Dryocopus|-66 13 12 50 9.5 1.1 5.5 1.15 8 7 0 m
Dendrocopos,Dendrocoptes|-68 14 7 52 11 .8 5 1 8 6 0 m
Dryobates|-68 14.5 6 54 11.5 .65 4.5 1 8 6 0 m
Tjiftjaf|-27 14.2 7 34 11 .68 3.6 .95 2 12 0 t
Fitis|-23 13 9 38 10.2 .8 3.7 .98 2 13 0 t
Taigarietgans|-8 15.5 23 64 8 .95 7.4 .9 -4 16 0 g 1
Toendrarietgans|-8 16.5 17 60 8.4 .95 8.6 .9 -4 14 0 g 1
Kleine Rietgans|-8 16.5 16 60 8 .95 7.6 .9 -4 14 0 g 1
Kleine Zwaan|0 17.5 32 78 7.2 1 6 .9 -14 0 0 w 2
Wilde Zwaan|0 17 42 80 6.8 1 6.4 .9 -14 0 0 w 2
Pontische Meeuw|-14 13.8 16 46 9.2 .95 4.3 .8 0 22 0 s
Geelpootmeeuw|-10 15 13 40 10.3 .95 6.2 .8 0 18 0 s
Wespendief|-58 15 13 58 8.4 .8 8 1.35 2 8 0 t
Grote Lijster|-44 16 12 48 10.8 .95 5.3 1.1 4 18 0 g
Zanglijster|-34 15.5 9 42 11.4 .9 5 .92 4 17 0 b
Grote Kruisbek|-26 18 6 32 15 1.05 13 .66 0 8 0 n
Kruisbek|-27 16.2 7 34 12.8 .95 8.6 .74 0 8 0 n
Zwarte Kraai|-22 16 10 40 11 1 8.6 .85 2 15 0 g
Roek|-26 16.5 11 44 11.4 1 8 .85 2 15 0 a
Noordse Stern|-4 11.2 9 34 9.2 1 3.6 1.3 0 3.5 0 s
Visdief|-7 11 12 38 9 1.1 3.6 1.1 0 9 0 s`.split('\n')){const[k,v]=r.split('|'),w=v.split(' ').map(x=>isNaN(x)?x:+x);for(const n of k.split(','))HOUD[n]=w}
// Tekent een vogel op basis van vorm (FORM) en kleuren (ART): silhouet, veren, koptekening en snavel
function draw(sp){
 const pal={};for(const t of (COL[sp.f]+' '+(ART[sp.n]||'')).split(' '))if(t)pal[t[0]]=/[xyTA]/.test(t[0])?+t.slice(1):'#'+t.slice(1);
 const{b,u,h,w,i,l,c,m,r,k,n,t,g,p:pt,q:q0,j:jk,e:oog='#fb2',v:vent,s:nek,o:vlek,Z,V,D,M,W:band,R:snor,Y:iris,L:buikstreep,S:punt,E:rand,O:stip,G:ring,J:stuit,F:bles,X:band1,Q:kruin,U:basis,H:flank,I:eenband}=pal,q=q0||w,f=sp.f,N=sp.n;
 const F=v=>Math.round(v*10)/10,xy=p=>F(p[0])+' '+F(p[1]),mid=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const rgb=x=>x.length<6?[...x.slice(1)].map(d=>parseInt(d,16)*17):[1,3,5].map(i=>parseInt(x.substr(i,2),16)),lum=x=>{const[a,b,c]=rgb(x);return(a*.3+b*.59+c*.11)/255},mix=(x,y,t)=>{const a=rgb(x),b=rgb(y);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')},dk=(x,t)=>mix(x,'#000',t),lt=(x,t)=>mix(x,'#fff',t);
 // Vloeiende lijn door punten
 const sp0=(P,dicht)=>{const n=P.length,g=i=>dicht?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];let s='M'+xy(P[0]);for(let i=0;i<(dicht?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);s+=`C${xy([b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6])} ${xy([c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6])} ${xy(c)}`}return s+(dicht?'Z':'')};
 const pad=(d,c,o)=>`<path d="${d}" fill="${c}"${o?` opacity="${o}"`:''}/>`,lijn=(d,c,b,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
 const el=(p,rx,ry,c,a=0,o)=>`<ellipse cx="${F(p[0])}" cy="${F(p[1])}" rx="${F(rx)}" ry="${F(ry)}" fill="${c}"${a?` transform="rotate(${F(a)} ${xy(p)})"`:''}${o?` opacity="${o}"`:''}/>`;
 const zacht=(P,c)=>{const z=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);return pad(sp0(P.map(p=>mid(z,p,1.06)),1),c,.45)+pad(sp0(P,1),c)},rond=(p,rx,ry,c,a)=>el(p,rx*1.07,ry*1.07,c,a,.45)+el(p,rx,ry,c,a);
 const defs=`<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#012" stop-opacity=".26"/></linearGradient>`,clip=(id,d)=>`<clipPath id="${id}"><path d="${d}"/></clipPath>`,knip=(id,s)=>`<g clip-path="url(#${id})">${s}</g>`;
 const SVG=(s,d='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs>${defs}${d}</defs><path d="M-200-200h520v490h-520Z" fill="#b4def3"/>${s}</svg>`;
 const oogje=(p,R,donker)=>(ring?el(p,R*1.5,R*1.5,ring):'')+el(p,R*1.35,R*1.35,iris?'#111':donker?'#bbb':'#fff',0,iris?1:donker?.55:.75)+el(p,R,R,iris||'#1a1008')+(iris?el(p,R*.55,R*.55,'#111'):'')+el([p[0]+R*.3,p[1]-R*.35],R*.28,R*.28,'#fff')+el([p[0]-R*.35,p[1]+R*.4],R*.16,R*.16,'#fff',0,.5)+lijn(`M${xy([p[0]-R*1.3,p[1]-R*.35])}Q${xy([p[0],p[1]-R*1.75])} ${xy([p[0]+R*1.3,p[1]-R*.3])}`,'#000',R*.22,.4);
 const tak=(y0=80)=>{const y=F(y0);return lijn(`M-90 ${F(y+5)}Q20 ${y+4} 60 ${y+2}T210 ${y-4}`,'#6f5239',5.4)+lijn(`M-90 ${y+4}Q20 ${y+3} 60 ${y+1}T210 ${y-5}`,'#9a7654',2.6)+lijn(`M22 ${y+4}l9-.6M44 ${y+4.300}l6-.5M88 ${y+1}l9-.9`,'#4f3826',.7,.7)+pad(`M100 ${y-.8}q3-9 12-8q-1 8-12 8`,'#7fa650')+lijn(`M100 ${y-.8}q5-5 10-6.500`,'#5d8038',.6)};

 // Leefomgeving achter de vogel. y = hoogte van de voeten, x = midden van de voeten, K = schaal
 const plek0=PLEK[N]||PLEK[(sp.s||'').split(' ')[0]],vlak=(c,y=86)=>pad(`M-2 ${F(y+.3)}Q30 ${F(y-1.4)} 60 ${F(y-.4)}T122 ${F(y-1)}V92H-2Z`,c),riet=(x,h,c='#b9a566',b=1.4)=>lijn(`M${F(x)} 92Q${F(x+1)} ${F(92-h*.5)} ${F(x+3)} ${F(92-h)}`,c,b),pluim=(x,h)=>riet(x,h)+pad(`M${F(x+2.7)} ${F(94-h)}q-3.500-7 1.500-13q3.500 6-.2 13.300Z`,'#8d6f47'),schaduw=(x,K)=>el([x+2,87],15*K,1.200,'#234',0,.18);
 const omg=(p,y,x,K)=>{
  if(p==='t')return tak(y-6*K+(x-60)*.03);
  const ty=y-6*K+3*K;
  if(p==='n'){let o=lijn(`M-4 ${F(ty+3)}Q60 ${F(ty+1)} 124 ${F(ty-2)}`,'#6b4a33',3.4);for(let i=0;i<30;i++){const X=i*4.3-3,Y=ty+2.6-i*.15;o+=lijn(`M${F(X)} ${F(Y)}l5-${i%2?5:6.500}M${F(X)} ${F(Y+1)}l5.500 ${i%2?5:3.800}`,i%3?'#3f7a4a':'#2f6239',1.1)}return o+[[14,8],[104,7]].map(([X,h])=>el([X,ty+h],3,5.500,'#8a5c38')+lijn(`M${X-2.5} ${F(ty+h-2)}h5M${X-2.8} ${F(ty+h)}h5.600M${X-2.5} ${F(ty+h+2)}h5`,'#5d3b22',.6)).join('')}
  if(p==='d'){const kop=(X,Y,g)=>pad(`M${X-5*g} ${Y}Q${X-5.5*g} ${Y+7*g} ${X} ${Y+7.5*g}Q${X+5.5*g} ${Y+7*g} ${X+5*g} ${Y}Z`,'#5f8a4b')+[-2,-1,0,1,2].map(a=>lijn(`M${F(X+a*1.800*g)} ${F(Y+1)}L${F(X+a*3*g)} ${F(Y-8*g+Math.abs(a)*g)}`,a%2?'#b45cc0':'#9a45ad',2*g)).join('')+lijn(`M${F(X-4*g)} ${F(Y+3*g)}h${F(8*g)}M${F(X-3.5*g)} ${F(Y+5*g)}h${F(7*g)}`,'#3f6634',.6),blad=(X,Y,z)=>pad(`M${X} ${Y}l${4*z} 3l${1*z}-3l${4*z} 5l${2*z}-3l${4*z} 7l${-4*z}-1l${-1*z} 3l${-5*z}-5l${-1*z} 3Z`,'#6f9a58');
   return lijn(`M-4 ${F(ty+5)}Q40 ${F(ty+3)} ${F(x)} ${F(ty+1.500)}T106 ${F(ty-12)}`,'#6a9153',3)+lijn(`M26 ${F(ty+4)}Q18 ${F(ty-14)} 13 ${F(ty-26)}`,'#6a9153',2)+blad(34,ty+4,1)+blad(92,ty-1,1)+blad(20,ty+4,-1)+kop(13,F(ty-32)*1,.85)+kop(107,F(ty-20)*1,1)}
  if(p==='c'){let o=lijn(`M-4 ${F(ty+4)}Q60 ${F(ty+2)} 124 ${F(ty-3)}`,'#5d6b3a',3.2);for(let i=0;i<22;i++){const X=i*6-4,Y=ty+3.4-i*.28;o+=lijn(`M${F(X)} ${F(Y)}l${i%2?4:-2} -${5+i%3*2}M${F(X)} ${F(Y)}l${i%2?-1:4} ${5+i%3*2}`,'#5f8a3f',1);if(Math.abs(X-x)>13&&i%2)o+=el([X+4,Y-6-i%3*2],1.900,1.500,'#f4c71e')+el([X+2.5,Y-3.500],1.500,1.200,'#ffd94a');if(i%3===0)o+=el([X+3,Y+8],1.800,1.400,'#f4c71e')}return o}
  if(p==='e'){const b=13.5*K;return vlak('#8fae60')+pad(`M${F(x-b+1.500)} ${F(y)}L${F(x-b+.5)} 92H${F(x+b+3.500)}L${F(x+b+2.500)} ${F(y)}Z`,'#8d6b4a')+el([x+2,y+.2],b+.7,1.700,'#b3906a')+lijn(`M${F(x-b*.3)} ${F(y+3)}V92M${F(x+b*.5)} ${F(y+3)}V92`,'#6a4d33',.8,.7)}
  if(p==='i'){let o=vlak('#7d8a55');for(let i=0;i<26;i++){const X=i*4.9-2,h=4+i*7%6;if(Math.abs(X-x)<10*K)continue;o+=lijn(`M${F(X)} 88q.3-${h*.6} ${i%2?1.5:-1.5}-${h}`,'#6c7a42',.9)+[0,1,2].map(j=>el([X+(i%2?1.300:-1.300)+j*.3,88-h+j*1.700],1.300,1,j%2?'#b565b8':'#c987c9')).join('')}return o+schaduw(x,K)}
  if(p==='a')return vlak('#a9855c')+[4,14,24,34,90,99,108,117].map((X,i)=>lijn(`M${X} 87l${i%2?1:-1}-${5+i%3*2}`,'#d9bd76',1.1)+lijn(`M${X+3} 88l.5-4`,'#c7a85f',1)).join('')+lijn('M-2 89.500Q30 88 60 89T122 88.500','#8a6a46',1,.8)+schaduw(x,K);
  if(p==='b')return vlak('#8b6b4a')+[[6,87,'#b5793a',20],[17,88.500,'#a05f2c',-15],[29,87.300,'#c79245',10],[46,89,'#9c6a34',-25],[70,89,'#b5793a',15],[88,87.200,'#a05f2c',-10],[99,88.500,'#c79245',25],[112,87,'#b5793a',-20]].map(([X,Y,c,a])=>el([X,Y],4,1.700,c,a)+lijn(`M${X-3} ${Y}h6`,'#6b4322',.4,.6)).join('')+[8,104].map(X=>[-2,-1,0,1,2].map(a=>lijn(`M${X} 87Q${X+a*3} 78 ${X+a*6} ${74+Math.abs(a)*3}`,'#5f8a46',1.1)).join('')).join('')+schaduw(x,K);
  if(p==='u'){let o=pad('M-2 86H122V92H-2Z','#a5533b')+pad('M-2 84.800H122V86.900H-2Z','#bf6a4c');for(let i=0;i<13;i++)o+=lijn(`M${i*10-3} 86.800V92`,'#7f3a28',1)+lijn(`M${i*10-2} 89.800q4.500 2.200 9 0`,'#7f3a28',.7);return o+schaduw(x,K)}
  if(p==='k')return vlak('#a79b86')+el([22,88.600],13,1.400,'#bcd9e4')+el([94,88.300],17,1.500,'#bcd9e4')+[[40,88],[72,89],[110,87]].map(q=>el(q,1.300,.6,'#857a67')).join('')+schaduw(x,K);
  if(p==='q')return pluim(8,62)+riet(15,48,'#a9b56a')+pluim(104,70)+riet(112,55,'#a9b56a')+riet(98,40,'#8ea64f')+riet(21,34,'#8ea64f')+vlak('#7f8a58')+el([30,88.600],16,1.500,'#8fc0d2')+el([92,88.400],15,1.400,'#8fc0d2')+[4,24,84,118].map(X=>lijn(`M${X} 87q-.6-5-2-8M${X+1} 87q.5-5 1-9M${X+2} 87q1-3 3-6`,'#6f9145',.9)).join('');
  if(p==='v')return riet(5,40,'#a9b56a',1.2)+riet(10,30,'#8ea64f',1.2)+riet(114,36,'#a9b56a',1.2)+pad('M-2 80H122V92H-2Z','#7db9d0');
  if(p==='w')return pluim(5,52)+riet(11,40,'#a9b56a')+riet(115,46,'#a9b56a')+riet(110,34,'#8ea64f');
  if(p==='z')return lijn('M-2 66H122','#4f8fae',.8,.6);
  if(p==='o'||p==='x')return(p==='x'?pad(`M-2 ${F(Math.min(y+2.5,83.5))}H122V92H-2Z`,'#5fa5bf'):'')+pad(`M${F(x-34)} 92Q${F(x-30)} ${F(y+1)} ${F(x-14)} ${F(y+.8)}L${F(x+13)} ${F(y)}Q${F(x+28)} ${F(y+1)} ${F(x+34)} 92Z`,'#8d9196')+lijn(`M${F(x-20)} ${F(y+2)}L${F(x+12)} ${F(y+1.200)}`,'#b9bdc0',1.200,.8)+(p==='x'?lijn('M2 87q5-2 10 0t10 0M92 88q5-2 10 0t10 0','#dff2f8',.9,.9):'');
  return vlak(p==='s'?'#dcc79c':'#86a757')+(p==='s'?[[12,88],[31,87.300],[88,88],[104,87],[69,88.600]].map(([X,Y])=>el([X,Y],1.100,.6,'#b59f74')).join(''):[6,15,27,90,101,112].map((X,i)=>lijn(`M${X} 87q-.6-${4+i%3} -2.200-${6+i%2*2}M${X+1} 87q.3-${4+i%2} .8-${7+i%3}M${X+2} 87q.8-3 2.600-5`,i%2?'#6f9145':'#98b866',.9)).join(''))+schaduw(x,K)};
 // Lammergier: eigen tekening, met masker, baard, rode oogring, ruige broek en wigstaart
 if(N==='Lammergier'){
  const veer=(P,c,bb,o)=>P.map(([x,y,dx,dy])=>lijn(`M${F(x)} ${F(y)}q${F(dx*.5-dy*.1)} ${F(dy*.5+dx*.1)} ${F(dx)} ${F(dy)}`,c,bb,o)).join('');
  const romp='M71 15C66 18 62 24 57 29C49 35 43 44 41 54C40 62 44 68 52 69C61 70 70 66 76 58C81 51 84 43 83.5 36C83 32 82 30 81.500 28C78 24 75 18 71 15Z';
  let s=pad('M30 92C32 84 39 76 49 74.500C60 73 72 73.500 82 74.500C93 76 99 84 103 92Z','#a89f92')+pad('M49 74.500C60 73 72 73.500 82 74.500C76 77.500 58 78 49 74.500Z','#cdc5b8')+lijn('M88 80l5 6M44 81l-4 7M66 82l6 2 3 5','#857c70',.8,.8);
  // wigstaart
  s+=pad('M45 55C37 61 27 68 22 74C18 79 15 84 13 89C19 88 26 85 31 81C39 75 47 68 52 62Z','#35373c')+lijn('M47 58C37 67 24 78 14 88M44 58C35 65 27 71 21 78M50 62C42 70 33 77 24 84','#7d7f86',.55,.9)+lijn('M22 74C18 79 15 84 13 89C19 88 26 85 31 81','#1d1e22',.5,.7);
  // broek en poten
  const been=(x,k,l2)=>pad(`M${x-7} 59C${x-7} 66 ${x-4.500} 69 ${x-4} 73.500l1.600-1.300 1 2 1.500-1.700 1.300 1.900 1.300-2 1.500 1.300C${x+5} 69 ${x+8} 64 ${x+8} 57Z`,k)+veer([[x-3.500,64,1,6],[x-1,65,.8,6.500],[x+1.500,64,.6,6.500],[x+4,62,-.6,7]],l2,.6,.8)+[[6.500,1.300],[4.500,2.400],[-3,1.500]].map(([a,b])=>lijn(`M${x+.5} 74l${a} ${b}`,'#5f6a75',1.900)+lijn(`M${x+.5+a} ${74+b}q1 .1 1.200 1.100`,'#25272a',.9)).join('');
  s+=been(58,'#b9783f','#8f5626')+been(67,'#d9985a','#f0c594');
  // romp en hals
  let v=pad('M0 0h120v90H0Z','#dd9a5b')+[[19,24,.35],[16,20,.4],[13,15.500,.5]].map(([a,b,o])=>el([73,27],a,b,'#f6d2a6',0,o)).join('')+el([72,20],12,11,'#fbf1e0',0,.9);
  v+=veer([[80,46,-2,6],[76,50,-2.5,6],[72,55,-3,5.500],[78,40,-1.500,6],[82,38,-.8,6],[74,43,-2,6],[70,48,-2.5,6],[66,58,-3,5],[61,62,-3,3.500],[68,40,-1.500,5]],'#b8692c',.7,.55)+veer([[78,44,-2,6],[74,48,-2.5,6],[80,38,-1,6],[72,41,-1.500,5.500],[69,52,-3,5.500],[64,60,-3,4],[83,34,-.4,5]],'#fbe3c4',.7,.7);
  v+='<path d="M0 10h120v62H0Z" fill="url(#g)"/>';s+=knip('s',v)+lijn(romp,'#7a5638',.5,.55);
  // vleugel: leigrijs met lichte schachtjes
  const vl='M64 30C56 30 48 37 42 46C35 56 29 66 25 78C32 76 39 71 46 66C55 60 63 51 66.500 42C67.500 37 67 32 64 30Z';
  let z=pad('M0 0h120v90H0Z','#3d4047')+pad('M46 40C38 52 30 66 25 79L40 72C46 64 51 58 53 54C50 50 47 45 46 40Z','#2a2c31')+lijn('M49 50C42 59 34 68 27 76M52 54C46 62 38 69 31 74M56 56C50 62 44 67 37 71M46 46C40 55 33 65 27 75','#80838b',.55,.9);
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=63-i*3.600-j*.6,y=33+j*4+i*2.800;z+=lijn(`M${F(x)} ${F(y)}l-1.500 2.100`,'#d9dbe0',.65,.85)}
  z+=pad('M64 30C56 30 48 37 42 46L48 48C52 42 58 36 66 36Z','#55585f',.45);
  s+=pad(vl,'#1b1c20',.25).replace('<path','<path transform="translate(1 1.3)"')+`<clipPath id="w"><path d="${vl}"/></clipPath>`+knip('w',z)+lijn(vl,'#17181b',.5,.8);
  // spitse halsveren over de schouder
  s+=[[59,28,-5,5],[62,28,-4,7],[65,29,-3,8],[68,30,-2,8.500],[71,31,-1,8.500],[61,25,-5,4],[74,32,0,8]].map(([x,y,a,b],i)=>pad(`M${x-1.600} ${y-2}Q${F(x+a*.4-1.800)} ${F(y+b*.5)} ${x+a} ${y+b}Q${F(x+a*.4+2)} ${F(y+b*.6)} ${x+2} ${y-1}Z`,i%2?'#f6d9b4':'#eebf8a')).join('')+veer([[60,27,-3,4],[64,28,-2.5,6],[68,29,-1.500,6.500],[72,30,-.6,6.500]],'#c98548',.5,.8);
  // kop
  s+=pad('M62 25C64 17 69 11.500 76 11C82 10.800 86.500 14 89 18.500L88.500 27C85 30 80 31.500 76 31.500C70 33 64 31 62 25Z','#fbf3e4')+zacht([[72,26],[78,24.500],[86,25.500],[85,29],[79,31],[73,30]],'#d5d5d2')+veer([[74,27,3,1.200],[77,26.500,3,1],[76,29,3.500,.6],[80,28.500,3,0]],'#8d8f92',.4,.8)+veer([[70,14,-4,4],[67,18,-3,5],[72,18,-4,5],[74,13,-4,2]],'#e5c9a2',.5,.9);
  s+=[[75,30,-.5,6],[78,30.500,0,6],[81,29.500,.4,5.500],[72,29.500,-1,6.500]].map(([x,y,a,b],i)=>pad(`M${x-1.700} ${y-1.500}Q${F(x+a-1.500)} ${F(y+b*.5)} ${x+a} ${y+b}Q${F(x+a+1.500)} ${F(y+b*.5)} ${x+1.700} ${y-1.500}Z`,i%2?'#fbeedb':'#f7dfc0')).join('');
  // snavel
  s+=pad('M88 18.800C92.500 17.300 97 19.500 98.600 23.500C99.500 26.500 99 29.500 97.400 32.300C97 29.800 95.800 28.200 94 27.800C92 27.600 90 27.800 88 27.600Z','#9aa0a6')+pad('M89.500 19.300C93 18.600 96.300 20.600 97.700 24C95 21.800 92 21 89.500 21.300Z','#d7dbde')+pad('M98.800 26.500C99 28.800 98.400 30.600 97.400 32.300C97 30.300 96.300 29 95 28.200Z','#5d5346')+lijn('M88 26.100Q92.500 26.800 95.800 26.200','#5c6166',.6);
  // masker, oorstreep en baard
  s+=pad('M70.800 14.200C72 15.200 73.500 15.500 75 15.100C79.500 13.700 85 14.900 90.300 19.500C91 22 90.800 25 90.200 27.300C91 31 90.600 35.500 89 39.500C88.600 37.500 88.200 36.600 87.700 36C87.600 37.400 87.200 38.400 86.500 39.200C86.300 36.500 85.700 34 84.300 31.200C84.300 29 84.800 27.400 85.300 26C82.500 25.500 80 24.500 78 23.500L74.300 21.600C74.200 19 72.800 16.600 70.800 14.200Z','#17171a')+pad('M73.500 24.300C70.500 24 67.500 25.200 65 28.400C67 27.600 68 27.600 69 27.900C70.500 26.600 72 25.800 73.500 25.600Z','#2a2a2e')+lijn('M87 27q.8 5 .2 9M88.600 27q1 5 .1 10M85.800 27.500q.5 4 .8 7M80 17.500q5 .5 8.500 4','#55565c',.4,.9);
  // oog: rode ring, lichte iris
  s+=el([77.800,19.800],3.100,2.900,'#d7331f')+el([77.800,19.800],2.100,2.100,'#f2e3c8')+el([77.900,19.800],1.050,1.050,'#111')+el([78.300,19.300],.35,.35,'#fff');
  return SVG(s,clip('s',romp))}
 if(f==='o'){
  const kop='M60 7C73 6 83 14 83 26C83 31 81 35 79 38C86 48 86 66 76 77C70 83 50 83 44 77C34 66 34 48 41 38C39 35 37 31 37 26C37 14 47 6 60 7Z';
  const vl=s=>{const X=x=>60+s*x;return`M${X(19)} 37C${X(28)} 42 ${X(30)} 60 ${X(21)} 80C${X(16)} 74 ${X(12)} 52 ${X(19)} 37Z`};let s='';
  s+=pad('M50 76L48 89h24l-2-13Z',dk(w,.1))+lijn('M54 80v8M60 80v9M66 80v8',dk(w,.4),.7);
  if(t)s+=pad('M42 17C40 10 40 4 43 0C48 4 52 8 54 12ZM78 17C80 10 80 4 77 0C72 4 68 8 66 12Z',t)+lijn('M44 4q2 5 6 8M76 4q-2 5-6 8',lt(t,.3),.8);
  let v=pad('M30 0h60v90h-60Z',b)+zacht([[60,37],[73,44],[74,62],[67,79],[53,79],[46,62],[47,44]],u)+el([60,24],26,21,h);
  const st=lum(b)>.9?'#999':dk(b,.45);if(N!=='Kerkuil')for(let y=0;y<5;y++)for(let x=-2;x<3;x++){const X=60+x*5+(y%2)*2.5,Y=43+y*7.500;v+=lijn(`M${F(X)} ${Y}v4.500`,st,1.1,.75)+(y%2?lijn(`M${F(X-1.5)} ${Y+2}h3`,st,.7,.7):'')}else for(let y=0;y<14;y++)v+=el([51+(y*7)%18,44+y*2.300],.55,.55,'#765',0,.7);
  if(N==='Oehoe'||N==='Ransuil'){v+=el([60,40],9,3.600,N==='Oehoe'?'#fbf5e6':'#f2dfb8');for(let i=0;i<9;i++)v+=pad(`M${48+i*3-.9} ${44+i%3*2.500}q.9-1 1.800 0l-.3 ${6+i%2*2}q-.6 1.500-1.200 0Z`,'#3a2414',.85)}
  if(/Oehoe|Ransuil|Bosuil|Velduil|Dwergooruil|Ruigpootuil|Steenuil/.test(N))for(let j=0;j<7;j++)v+=lijn(`M44 ${52+j*4}q2 1 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0`,dk(b,.35),.35,.35);
  for(let j=0;j<5;j++)for(let i=0;i<8;i++){const x=41+i*5.400+(j%2)*2.700,y=9+j*4;if(x>46&&x<74&&j>1)continue;v+=lijn(`M${F(x)} ${y}l.3 2.200`,i%2?'#fff':dk(h,.5),.7,i%2?.45:.5)}
  v+='<path d="M30 0h60v90h-60Z" fill="url(#g)"/>';s+=knip('s',v);
  for(const z of[-1,1]){const X=x=>60+z*x;s+=pad(vl(z),w)+[0,1,2,3].map(y=>lijn(`M${X(18+y*.5)} ${46+y*7}q${z*3} 3 ${z*(6-y)} 0`,lt(w,.45),1.1,.75)+lijn(`M${X(18.5+y*.4)} ${49.500+y*7}q${z*2.5} 2.500 ${z*(5.500-y)} 0`,dk(w,.4),.8,.6)+el([X(23-y*.4),45+y*7],.8,.6,'#fff',0,.55)).join('')+lijn(`M${X(18)} 60Q${X(22)} 70 ${X(20)} 79M${X(22)} 58Q${X(25)} 66 ${X(22)} 76`,dk(w,.4),.8,.7)}
  const schijf=lt(h,N==='Kerkuil'?1:.42);s+=pad(N==='Kerkuil'?'M60 15C50 7 40 15 42 26C44 36 54 42 60 45C66 42 76 36 78 26C80 15 70 7 60 15Z':'M60 15C52 9 41 14 41 25C41 35 52 40 60 36C68 40 79 35 79 25C79 14 68 9 60 15Z',schijf)+lijn(N==='Kerkuil'?'M60 15C50 7 40 15 42 26C44 36 54 42 60 45C66 42 76 36 78 26C80 15 70 7 60 15Z':'M60 15C52 9 41 14 41 25C41 35 52 40 60 36C68 40 79 35 79 25C79 14 68 9 60 15Z',N==='Kerkuil'?'#b98a4e':dk(h,lum(h)>.9?.2:.45),1.1,.9);
  if(N==='Ransuil'||N==='Steenuil'||N==='Dwerguil'||N==='Ruigpootuil'||N==='Oehoe')s+=lijn(N==='Ransuil'?'M50 15Q58 22 59 33M70 15Q62 22 61 33':N==='Ruigpootuil'?'M42 17Q50 9 58 19M78 17Q70 9 62 19':'M44 20Q52 16 59 24M76 20Q68 16 61 24',N==='Oehoe'?'#543':'#fffbe8',N==='Ransuil'?3.200:2.200,.95);
  if(N==='Kerkuil')s+=pad('M57 20Q60 17 63 20Q63 26 60 30Q57 26 57 20Z','#e9c9a0',.55);
  if(N==='Velduil')s+=el([51,25],8,8,'#3a2a1c',0,.75)+el([69,25],8,8,'#3a2a1c',0,.75);
  if(N==='Sperweruil')s+=lijn('M41 17Q36 27 43 37M79 17Q84 27 77 37','#222',3);
  for(const x of[51,69])s+=[0,1,2,3,4,5,6,7].map(a=>{const A=a*.785;return lijn(`M${F(x+6*Math.cos(A))} ${F(25+6*Math.sin(A))}l${F(2.4*Math.cos(A))} ${F(2.4*Math.sin(A))}`,dk(schijf,.25),.5,.6)}).join('')+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(a=>{const A=a*.3927+.2;return lijn(`M${F(x+7*Math.cos(A))} ${F(25+7*Math.sin(A))}l${F(3*Math.cos(A))} ${F(3*Math.sin(A))}`,a%2?'#fff':dk(schijf,.35),.35,.45)}).join('')+el([x,25],5.300,5.300,'#1a1008')+el([x,25],4.600,4.600,oog==='#111'?'#211510':oog)+el([x,25],2.700,2.700,'#0a0705')+el([x+1.300,23.400],1,1,'#fff');
  const UA=(pal.A||10)/10;const up=plek0||'t';return SVG(omg(up,'tn'.includes(up)?87:84.5,60,1)+`<g transform="translate(${F(60-60*UA*(N==='Ransuil'?.86:1))} ${F(83-83*UA)}) scale(${F(UA*100)/100*(N==='Ransuil'?.86:1)} ${UA})">`+s+pad('M57.500 27Q60 25 62.500 27Q62 33 60 35.500Q58 33 57.500 27Z',i)+lijn('M60 28v5',lt(i,.5),.7,.7)+[53,67].map(x=>[-2.5,0,2.5].map(a=>lijn(`M${x+a*.5} 80Q${x+a} 82 ${x+a} 85`,lum(l)>.5?l:lt(l,.4),2)+lijn(`M${x+a} 85v1.500`,'#222',.9)).join('')).join('')+'</g>',clip('s',kop))}

 if(f==='v'){
  const lf='M95 43C92 37 84 36 77 39C66 41 52 44 40 49C52 56 68 58 78 54C86 52 92 48 95 43Z',T=pal.T||(/^(Boeren|Rood|Amoer)/.test(N)?20:10),sl=26*Math.min(T,13)/10+(T>13?(T-13)*1.700:0),dp=T<7?0:T>13?.62:.45,e1=[46-sl,47-sl*.14],e2=[47-sl*.9,51+sl*.34],im=mid(mid(e1,e2),[44,50],dp),vork=`M44 46Q${xy(mid([44,46],e1))} ${xy(e1)}Q${xy(mid(e1,im,.6))} ${xy(im)}Q${xy(mid(e2,im,.6))} ${xy(e2)}Q${xy(mid(e2,[48,53],.6))} 48 53Z`;
  const v1='M58 45C48 30 32 14 8 7C18 16 30 34 40 49C46 50 54 49 58 45Z',v2='M73 44C72 28 62 12 40 1C47 11 50 30 50 48C58 50 68 49 73 44Z',vr=(x0,y0,P)=>P.map(([a,b])=>lijn(`M${x0} ${y0}Q${(x0+a)/2+2} ${(y0+b)/2} ${a} ${b}`,lt(w,.25),.55,.7)).join(''),dv=(x0,y0,P)=>P.map(([a,b])=>lijn(`M${F(x0+(a-x0)*.3)} ${F(y0+(b-y0)*.3+1)}L${a+.6} ${b+1.2}`,'#000',1,.22)).join('');
  let s=pad(v1,dk(w,.12))+vr(52,46,[[20,15],[25,22],[30,30],[35,38]])+pad(vork,w)+(N[0]==='P'&&T===9?lijn(`M${xy(im)}L${xy([im[0]-9,im[1]+.5])}`,w,.8):'')+(rand?[[e1,.55],[e2,.55]].map(([e,t])=>el(mid(e,im,.72),1,.7,rand)).join(''):'')+lijn(`M42 49L${xy(mid(e1,[42,49],.2))}M42 51L${xy(mid(e2,[42,51],.2))}`,lt(w,.3),.6,.6);
  let z=pad('M0 0h120v90H0Z',b)+zacht([[38,52],[55,50],[70,51],[82,48],[84,60],[60,62],[40,58]],u)+rond([87,42],9,8,h)+(c?pad('M76 41Q86 42 98 40V30H76Z',c):'')+(stuit?el([46,47],N.startsWith('Huis')?8:N.startsWith('Siber')?5:6.500,N.startsWith('Siber')?3.200:4.300,stuit):'')+(vent?el([47,54],6,4,vent):'')+(M?el([62,44],9,3,M):'')+(Z?[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>lijn(`M${52+i%6*4.300+(i>5?2:0)} ${i>5?56:52.500}l3-.3`,Z,.7,.8)).join(''):'')+(D?[0,1,2,3,4,5].map(i=>lijn(`M${52+i*4.500} 51q1 3-.5 7`,D,.7,.7)).join(''):'')+(r?rond([79,50],4,5,r):'')+(g?rond([88,48],5,3.2,g):'')+'<path d="M0 30h120v32H0Z" fill="url(#g)"/>';
  s+=knip('s',z)+lijn(lf,dk(b,.4),.5,.5)+pad(v2,w)+dv(68,45,[[44,7],[47,15],[49,24],[50,33],[51,41]])+vr(68,45,[[44,7],[47,15],[49,24],[50,33],[51,41]])+[[66,36],[62,30],[60,38],[56,32],[65,42],[57,41]].map(([x,y])=>lijn(`M${x} ${y}q-2.500-.4-3.400 1.800`,lt(w,.3),.45,.6)).join('')+lijn('M70 42C68 28 60 14 46 5',lt(w,.35),.8,.5);
  return SVG('<g transform="translate(0 10)">'+s+pad('M94 41.500L101 43.500L94 45Z',i)+oogje([89,41],1.500,lum(h)<.5)+'</g>',clip('s',lf))}

 // Houding en bouw: eerst per soort, anders per geslacht, anders het gemiddelde van de groep
 const VF=FORM[f],bl0=VF[9],tl0=VF[11],P0=HOUD[N]||HOUD[(sp.s||'').split(' ')[0]]||[-28,15,8,38,11.5,.85,VF[10],1,0,12,0,'t',0],[a,ry,nl,na,hr,bk0,bh0,tk,rel,been,lp,plek,bocht=0]=P0,rx=27,rad=a*Math.PI/180,cs=Math.cos(rad),sn=Math.sin(rad),tl=tl0*tk*(pal.T||10)/10,pl=plek0||plek,sw='wz'.includes(pl),vert=pl==='r',zit0='tndc'.includes(pl),grond=zit0?79.5:vert?83:86;
 const X=52,Y=sw?70-ry*.62:pl==='m'?48:pl==='h'?44:grond-been-(ry*.8*cs+lp*rx*sn),ta=-a+rel,nw=hr*(f==='x'?1.42:1.2);
 const B=(p,q)=>[X+p*rx*cs+q*ry*sn,Y+p*rx*sn-q*ry*cs],H=(p,q)=>[hx+p*hr,hy-q*hr];
 const[bx0,by0]=B(.78,.3),hx=bx0+nl*Math.cos(na*Math.PI/180),hy=by0-nl*Math.sin(na*Math.PI/180),boom=pl==='m',schuin=pl==='h',zit=zit0,lang=nl>hr*1.25&&na>40,vink=/vink$|gors|mus$|^Kneu|sijs$|Sijs|Kanarie|Groenling|Frater|Keep|Putter|Haakbek|Bobolink|Vink onb|Mus onb|Gors onb|Junco/.test(N)&&!/Grasmus|grasmus|Heggenmus|heggenmus/.test(N),valk=/alk$|^Valk|Smelleken|^Grote Valk/.test(N)&&N!=='Kleine Torenvalk'&&N!=='Roodpootvalk'&&f==='b',bl=(pal.x||bl0)*bk0,bh=bh0*(N==='Grote Kruisbek'?1.25:/^(Dunbekwulp|Pontische Meeuw|Poelruiter|Siberische Grijze)/.test(N)?.75:1);
 const KM=(KENM[N]||'').split(';').filter(Boolean).map(x=>x.split(' ')),kleur=c=>'#'+c,ken=(soort,pt)=>KM.filter(k=>k[0].toLowerCase()===soort).map(([t,c,...a])=>{a=a.map(Number);const dik=t===soort?0:a.shift(),P=[];for(let i=0;i<a.length;i+=2)P.push(pt(a[i]/100,a[i+1]/100));return dik?lijn(sp0(P),kleur(c),dik):pad(sp0(P,1),kleur(c))}).join('');
 const flam=/Flamingo$/.test(N);
 // Silhouet
 const nekA=B(lang?.66:.72,.1),nd=[hx-nekA[0],hy-nekA[1]],c1=[nekA[0]+nd[0]*.45+bocht,nekA[1]+nd[1]*.25+bocht*.2],c2=[hx-nd[0]*.25-bocht*1.1-(lang?1:0),hy-nd[1]*.32],C=t=>{const s=1-t;return[0,1].map(i=>s*s*s*nekA[i]+3*s*s*t*c1[i]+3*s*t*t*c2[i]+t*t*t*[hx,hy][i])},nv=(t,d)=>{const p=C(t-.05),q=C(t+.05),L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,c=C(t);return[c[0]+(q[1]-p[1])/L*d,c[1]-(q[0]-p[0])/L*d]};
 const nb=nw/2,rug=lang?f==='x'?[nv(.12,nb*1.75),nv(.4,nb*1.25),nv(.7,nb*1.02)]:[nv(.2,nb*1.5),nv(.42,nb*1.1),nv(.7,nb*.95)]:[mid(B(.6,.95),H(-.98,-.3),.62)].slice(1),borst=lang?(nl<21?f==='x'?[nv(.6,-nb*1.02),nv(.3,-nb*1.45)]:[nv(.5,-nb*1.12),nv(.28,-nb*1.3)]:[nv(.7,-nb*.95),nv(.42,-nb*1.2)]):[mid(H(.3,-1.05),B(.98,-.12),.55)];
 
 const buiten=P=>P.filter(p=>lang||Math.hypot(p[0]-hx,p[1]-hy)>hr*1.02),kopP=[...(lang?[f==='x'?H(-.9,.25):H(-.95,0)]:[]),H(-.7,.68),H(.02,1),H(.66,.7),H(.97,.1),H(.84,-.46),...(lang&&nl<21?[H(.5,-.86)]:[H(.36,-.9)])],lijf=sp0([B(-1.04,.2),B(-.62,.78),B(-.05,1.02),...(lang?[B(.3,.97)]:buiten([B(.3,.98)])),...rug,...kopP,...(lang&&nl<21?[...borst,B(.95,-.42)]:buiten([...borst,B(.97,-.3)])),B(.62,-.84),B(.02,-1.04),B(-.58,-.82),B(-1,-.28)],1);
 // Staart
 const ta1=(180-ta)*Math.PI/180,st=[Math.cos(ta1),Math.sin(ta1)],sN=[-st[1],st[0]],sb=B(-.8,.08),th=(f==='w'?3.2:f==='e'?4:5.5)*(tl0>24?1.05:1)*(tl>34&&f!=='c'?.85:1),sp1=(d,z)=>[sb[0]+st[0]*d+sN[0]*z,sb[1]+st[1]*d+sN[1]*z],Lt=tl+rx*.02,diep=f==='e'||N==='Rode Wouw'||/^Vorkstaart(plevier|meeuw)|^Vaal Storm|^Oosterse Vork|^Steppevork/.test(N),kerf=vink||/Zwarte Wouw|Kwikstaart/.test(N),wig=pal.T>14||N==='Raaf'||/^Kleine Jager/.test(N);
 const staart=!tl?'':diep?`M${xy(sp1(0,-th*.9))}L${xy(sp1(Lt,-th*1.7))}L${xy(sp1(Lt*.55,0))}L${xy(sp1(Lt,th*1.7))}L${xy(sp1(0,th*.9))}Z`:`M${xy(sp1(0,-th))}Q${xy(sp1(Lt*.6,-th*.85))} ${xy(sp1(Lt*(wig?.72:.97),-th*(wig?.7:1)))}Q${xy(sp1(Lt*(kerf?1.02:1.05),-th*.5))} ${xy(sp1(Lt*(kerf?.9:wig?1.05:1.02),0))}Q${xy(sp1(Lt*(kerf?1.02:1.05),th*.5))} ${xy(sp1(Lt*(wig?.72:.97),th*(wig?.7:1)))}Q${xy(sp1(Lt*.6,th*.85))} ${xy(sp1(0,th))}Z`;
 let s='';
 if(tl){s+=pad(staart,q)+(rand?lijn(`M${xy(sp1(Lt*.3,th*.8))}L${xy(sp1(Lt*.95,th*(wig?.5:.85)))}`,rand,1.7):'')+[-.45,0,.45].map(z=>lijn(`M${xy(sp1(2,th*z))}L${xy(sp1(Lt*(diep?.5:.93),th*z*1.1))}`,lum(q)<.25?lt(q,.35):dk(q,.45),.55,.6)).join('');s+=knip('t',[-.72,-.22,.3].map((z,i)=>pad(`M${xy(sp1(0,th*z))}L${xy(sp1(Lt*1.1,th*z*1.6))}L${xy(sp1(Lt*1.1,th*(z+.24)*1.6))}L${xy(sp1(0,th*(z+.24)))}Z`,i%2?'#fff':'#000',.13)).join('')+(diep?'':lijn(`M${xy(sp1(Lt*.99,-th))}L${xy(sp1(Lt*.99,th))}`,'#fff',.7,.35)));if(f==='b'||/koekoek|^Koekoek|Fazant/.test(N))s+=knip('t',(N==='Fazant'?[.1,.2,.3,.4,.5,.6,.7,.8,.9]:N==='Wespendief'?[.28,.44,.88,.91,.94,.97]:N==='Buizerd'?[.16,.28,.4,.52,.64,.76,.88]:diep?[.25,.4,.52]:[.35,.55,.75,.92]).map(d=>lijn(`M${xy(sp1(Lt*d,-th*.85))}L${xy(sp1(Lt*d,th*.85))}`,dk(q,.5),.9,lum(q)>.85?.12:.45)).join(''));if(band1)s+=knip('t',lijn(`M${xy(sp1(Lt*.93,-th*2))}L${xy(sp1(Lt*.93,th*2))}`,band1,N.startsWith('Sib')?1.500:N==='Houtduif'?11:4.500));s+=lijn(staart,dk(q,.45),.45,.5)}
 if(N==='Wilde Eend')s+=lijn(`M${xy(sp1(Lt*.25,-th*.9))}q-5-4-3.500-7.500q2.500-3 4.500.2M${xy(sp1(Lt*.05,-th*.9))}q-4-4-2.500-7q2-2.500 3.800.2`,'#15181a',1.500);
 if(N==='Korhoen')s+=[[-.7,-5.500,.84],[-1,-8.500,.66],[.7,5.500,.84],[1,8.500,.66]].map(([z,d,e])=>lijn(`M${xy(sp1(Lt*.15,th*z*.7))}C${xy(sp1(Lt*.75,th*z))} ${xy(sp1(Lt*(e+.26),th*z+d*.3))} ${xy(sp1(Lt*e,th*z+d))}`,'#14161f',2.500)+lijn(`M${xy(sp1(Lt*.2,th*z*.7))}C${xy(sp1(Lt*.75,th*z))} ${xy(sp1(Lt*(e+.24),th*z+d*.3))} ${xy(sp1(Lt*e,th*z+d*.9))}`,'#4a5068',.4,.8)).join('')+zacht([sp1(Lt*.02,-th*1.3),sp1(Lt*.5,-th*1.25),sp1(Lt*.72,-th*.2),sp1(Lt*.5,th*.7),sp1(0,th*.6)],'#f7f7f4')+[-.8,-.3,.2].map(z=>lijn(`M${xy(sp1(Lt*.08,th*z))}L${xy(sp1(Lt*.55,th*z))}`,'#c9ccd0',.6)).join('');
 if(N==='Pestvogel')s+=knip('t',lijn(`M${xy(sp1(Lt*.74,-th*2))}L${xy(sp1(Lt*.74,th*2))}`,'#222',5)+lijn(`M${xy(sp1(Lt*.96,-th*2))}L${xy(sp1(Lt*.96,th*2))}`,'#fbd233',3.800));
 // Poten
 const web='gmdzqey'.includes(f),teen=zit?0:f==='a'?8:f==='h'?7:Math.max(3.6,Math.min(6,been*.16+2.6)),dik=LEG[f]||f==='w'?1.5:f==='h'?1.7:f==='b'?2.7:'gyzf'.includes(f)?2.5:'sxtjp'.includes(f)?1.6:2;
 const stx=B(lp,-.68)[0]+4.5;
 const poot=z=>{if(vert){const h0=B(lp+(z?.14:-.08),-.66),y=grond-(z?1:7),kl=z?l:dk(l,.2),hk=[(h0[0]+stx)/2-3.2,(h0[1]+y)/2+1.5];return pad(`M${xy([h0[0]-ry*.2,h0[1]-2])}L${xy(hk)}L${xy([h0[0]+ry*.28,h0[1]-1])}Z`,dk(u,z?.06:.16))+lijn(`M${xy(mid(h0,hk,.45))}L${xy(hk)}L${F(stx-1.2)} ${F(y)}`,kl,dik)+[-1.5,0,1.5].map(e=>lijn(`M${F(stx-1.8)} ${F(y+e*.5)}Q${F(stx+.6)} ${F(y+e-.8)} ${F(stx+2.300)} ${F(y+e*1.15)}`,kl,1.150)+lijn(`M${F(stx+2.300)} ${F(y+e*1.150)}l.2 .6`,'#333',.5)).join('')}
  const heup=B(lp+(z?.1:-.05),-.68),wijd=zit?(z?2.2:-1.4):(z?1:-1)*Math.min(4,1+been*.07),x=heup[0]+wijd+(zit?.6:0),y=grond-.6,kc=dk(l,.2),kl=z?l:kc,L=y-heup[1],hak=[heup[0]+wijd*.45-Math.min(4.5,been*.13+.6),heup[1]+L*(been>24?.5:.55)];
  let o=(f==='b'||been>6?pad(`M${xy([heup[0]-ry*.26,heup[1]-2])}Q${xy([hak[0]-1.2,mid(heup,hak,.5)[1]])} ${xy([hak[0]-.7,hak[1]-(been>20?been*.3:0)])}L${xy([hak[0]+1,hak[1]-(been>20?been*.3:0)])}Q${xy([heup[0]+ry*.3,mid(heup,hak,.4)[1]])} ${xy([heup[0]+ry*.3,heup[1]-2])}Z`,lum(vent||u)>.9?'#eee':dk(vent||u,z?.06:.16)):'')+lijn(`M${xy(mid(heup,hak,been>20?.15:.5))}L${xy(hak)}L${F(x)} ${F(y)}`,kl,dik)+lijn(`M${xy(hak)}l.1 .1`,N==='Chileense Flamingo'?'#e0506a':kl,N==='Chileense Flamingo'?dik+2:dik+.8);
  if(been>5)for(let q=1;q<4;q++){const p=mid(hak,[x,y],q*.24);o+=lijn(`M${xy([p[0]-dik*.4,p[1]])}h${F(dik*.8)}`,dk(l,.4),.35,.6)}
  if(zit)o+=[-1.8,.2,2.2].map(e=>lijn(`M${F(x)} ${F(y)}q${F(e+.5)} .1 ${F(e+.6)} ${f==='b'?4:3}`,kl,f==='b'?1.9:1.25)+lijn(`M${F(x+e+.6)} ${F(y+(f==='b'?4:3))}l-.3 1.1`,'#222',.7)).join('')+lijn(`M${F(x)} ${F(y)}q-2.4 0-2.8 2.400`,kl,1.200);
  else if(web)o+=pad(`M${F(x-.8)} ${F(y-.6)}Q${F(x+4)} ${F(y)} ${F(x+teen+3)} ${F(y+1.900)}L${F(x+teen)} ${F(y+2.200)}L${F(x+teen*.5)} ${F(y+2)}L${F(x-1)} ${F(y+2.200)}Z`,kl)+lijn(`M${F(x)} ${F(y)}L${F(x+teen+2.5)} ${F(y+1.800)}M${F(x)} ${F(y)}L${F(x+teen*.6)} ${F(y+2)}`,dk(l,.3),.45,.7);
  else o+=lijn(`M${F(x)} ${F(y)}l${F(teen)} .9M${F(x)} ${F(y)}l${F(teen*.8)} 2.300M${F(x)} ${F(y)}l${F(teen*.25)} 2.400M${F(x)} ${F(y)}l${F(-teen*(f==='p'||f==='l'?.25:.55))} 1.300`,kl,Math.min(1.5,dik*.75))+[[teen,.9],[teen*.8,2.3],[teen*.25,2.4]].map(([a,b])=>lijn(`M${F(x+a)} ${F(y+b)}l${F(Math.min(1.1,.3+teen*.12))} .35`,'#222',.6)).join('');
  if(f==='b'){const kb=dk(vent||u,lum(vent||u)>.9?.16:.3),RP=/^(Steenarend|Keizerarend|Spaanse Keizer|Steppearend|Bastaard|Schreeuw|Dwergarend|Havikarend|Ruigpootbuizerd)/.test(N);if(RP)o+=lijn(`M${xy(mid(heup,hak,.5))}L${xy(hak)}L${F(x)} ${F(y-1.2)}`,mix(N==='Ruigpootbuizerd'?'#e9dcc2':vent||u,'#d8b98a',N==='Ruigpootbuizerd'?0:.35),dik+2.2);o+=[-.16,.02,.2].map(d=>lijn(`M${xy([heup[0]+ry*d,heup[1]+.5])}L${xy([mid(heup,hak,.8)[0]+ry*d*.5,mid(heup,hak,.8)[1]-.5])}`,kb,.45,.6)).join('')}
  return o};
 const stam=boom?Math.max(B(0,-1)[0]+7,hx+hr*.86+bl-1):0;
 if(!sw&&!boom&&!schuin)s+=poot(0)+poot(1);
 if(boom)s+=[0,1].map(z=>{const p=B(.3-z*.62,-.72),y=p[1]+(z?3:-1);return lijn(`M${xy(p)}L${F(mid(p,[stam,y])[0])} ${F(mid(p,[stam,y])[1]+2.5)}L${F(stam+1)} ${F(y)}`,l,1.800)+[-3.2,-1.2,2.2].map(e=>lijn(`M${F(stam+1)} ${F(y)}l3.200 ${e}`,l,1.200)+lijn(`M${F(stam+4.2)} ${F(y+e)}l.9 .7`,'#222',.7)).join('')}).join('');
 if(schuin)s+=[0,1].map(z=>{const p=B(.28-z*.5,-.75),q=B(.36-z*.5,-1-been/ry);return lijn(`M${xy(p)}L${xy(q)}`,l,1.900)+[-.2,-.06,.12].map(e=>lijn(`M${xy(q)}L${xy(B(.36-z*.5+e,-1.13-been/ry))}`,l,1.200)).join('')}).join('');
 // Kuif achter de kop
 if(t){if(N==='Hop')s+=[0,1,2,3,4].map(z=>{const A=(200-z*27)*Math.PI/180,p=[hx+Math.cos(A)*hr*2.35,hy-Math.sin(A)*hr*2.2];return lijn(`M${xy(H(-.2,.5))}L${xy(p)}`,t,3)+lijn(`M${xy(mid(H(0,.4),p,.9))}L${xy(p)}`,'#222',3)}).join('');
  else if(N==='Aasgier')s+='';
  else if('hp'.includes(f)||/Pelikaan|pelikaan/.test(N))s+=lijn(`M${xy(H(-.3,.7))}Q${xy(H(-1.3,.8))} ${xy(H(f==='p'?-2.3:-2.6,f==='p'?1.8:-.1))}`,t,1.5)+lijn(`M${xy(H(-.5,.5))}Q${xy(H(-1.3,.5))} ${xy(H(f==='p'?-2:-2.3,f==='p'?1.2:-.6))}`,t,1.1);
  else if(/^(Kuifeend|Duikeend|Bronskop|Roze Spr|Mandarijn)/.test(N))s+=pad(`M${xy(H(.1,.9))}Q${xy(H(-1,1.25))} ${xy(H(-1.5,.3))}Q${xy(H(-1.75,-.3))} ${xy(H(-1.5,-1))}Q${xy(H(-1.05,-.7))} ${xy(H(-.7,-.7))}Z`,t)+lijn(`M${xy(H(-.5,.7))}Q${xy(H(-1.3,.5))} ${xy(H(-1.5,-.6))}`,lum(t)<.3?lt(t,.3):dk(t,.3),.5,.7);
  else if(/Zaagbek|Stern$|Bandijs/.test(N))s+=[[.1,1.25,-1.45,1.15],[-.1,.9,-1.75,.7],[-.3,.6,-1.8,.2],[-.5,.3,-1.65,-.2]].map(([a,b,c,d])=>pad(`M${xy(H(a+.25,b*.72))}L${xy(H(c*(f==='e'?.8:1),d))}L${xy(H(a-.45,b*.72-.45))}Z`,t)).join('');
  else if(/leeuwerik|Nonnetje|Kuifaal|Fuut|Kleine Topper|^Kuifkoek/.test(N)){const q=/^(Kuifl|Fuut)/.test(N)?1:.62;s+=pad(`M${xy(H(.35,.85))}Q${xy(H(.1,1+.45*q))} ${xy(H(-.5*q-.15,1+.75*q))}L${xy(H(-.42,1.05))}L${xy(H(-.6-.6*q,1+.5*q))}Q${xy(H(-.75,.8))} ${xy(H(-.8,.45))}Z`,t)}
  else if(N==='Kuifmees')s+=pad(`M${xy(H(.45,.8))}Q${xy(H(-.1,1.35))} ${xy(H(-.75,2.05))}Q${xy(H(-.8,1.2))} ${xy(H(-.85,.3))}Z`,t)+lijn(`M${xy(H(.1,1))}L${xy(H(-.5,1.55))}M${xy(H(-.25,.9))}L${xy(H(-.66,1.4))}`,'#eee',.7);
  else if(N==='Pestvogel')s+=pad(`M${xy(H(.5,.75))}Q${xy(H(-.4,1.3))} ${xy(H(-1.7,1.45))}Q${xy(H(-1.1,.9))} ${xy(H(-.9,.1))}Z`,t);
  else s+=pad(`M${xy(H(.35,.85))}Q${xy(H(-.5,1.5))} ${xy(H(-1.9,1.35))}Q${xy(H(-1.2,.7))} ${xy(H(-.95,-.2))}Z`,t)+lijn(`M${xy(H(-.2,.9))}Q${xy(H(-.8,1.15))} ${xy(H(-1.6,1.25))}M${xy(H(-.5,.6))}L${xy(H(-1.3,.85))}`,lum(t)<.3?lt(t,.35):dk(t,.35),.5,.7)}
 // Lijf
 const ondP=[B(-1.15,-.05),B(-.5,-.3),B(.2,-.22),B(.72,.2),B(1.25,.6),B(1.5,-.6),B(.8,-1.5),B(-1,-1.3)],rug0=zacht(ondP,u);
 let v=pad('M-60-40h260v180H-60Z',b)+rug0;
 if(stuit)v+=rond(B(-.84,.5),rx*.26,ry*.42,stuit,a);
 if(vent)v+=rond(B(-.82,-.42),rx*.3,ry*.42,vent,a);
 if(r)v+=rond(B(.8,-.12),ry*.72,ry*.82,r,a);
 // Strepen, vlekken en banden op borst en buik
 let tx='';const zig=(i,j)=>Math.sin(i*12.9+j*78.2)*.5;
 if(D)for(let x=-.75;x<1.15;x+=.17)tx+=lijn(`M${xy(B(x,.1))}Q${xy(B(x+.1,-.5))} ${xy(B(x-.02,-1.1))}`,D,.95,.75);
 if(Z||V)for(let j=0;j<5;j++)for(let i=0;i<8;i++){const p=-.55+i*.21+zig(i,j)*.08+(j%2)*.1,q=.12-j*.2-Math.max(0,.3-p)*.28;if(q<-1||p>1.08)continue;tx+=V&&N==='Zanglijster'?pad(`M${xy(B(p+.05,q))}L${xy(B(p-.05,q+.09))}L${xy(B(p-.02,q))}L${xy(B(p-.05,q-.09))}Z`,V,.95):V?el(B(p,q),N==='Grote Lijster'?1.35:.95,N==='Grote Lijster'?1.35:1.15,V,a+90,.9):el(B(p,q),1.75,.5,Z,a+38,.85)}
 v+=tx;
 const kc=jk||('gu'.includes(f)?r||h:h);
 if(lang)v+=lijn(sp0([C(.3),C(.5),C(.7),C(.86),[hx,hy]]),kc,nw*1.55,.5)+lijn(sp0([C(.38),C(.55),C(.72),C(.88),[hx,hy]]),kc,nw*1.4);
 v+=rond(H(-.05,-.02),hr*1.1,hr*1.08,h);
 if(!lang&&h!==b)v+=rond(mid(H(-.5,-.6),B(.62,.75),.3),hr*.66,hr*.6,h);
 // Lichte keel
 if(/^(Anthus|Alauda|Galerida|Lullula|Calandrella|Melanocorypha|Acrocephalus|Locustella|Helopsaltes|Phylloscopus|Hippolais|Iduna|Curruca|Sylvia|Lanius|Certhia|Luscinia|Muscicapa|Cettia|Cisticola|Tringa|Calidris|Actitis|Sitta|Vireo|Catharus|Parkesia|Cercotrichas|Jynx|Eremophila|Nannus|Coccyzus|Emberiza|Numenius|Bartramia|Crex|Xenus|Erithacus|Zonotrichia|Melospiza)/.test(sp.s||'')&&!/^(Rood|Kanoet|Kromb|Steenloper|Zwarte Ruiter|Zwartkop$|Provenç|Sardijn|Kemphaan|Blonde|Orto|Bruinkeel|Geelg|Cirl|Grijze G|Steenort|Witkopg|Strandlee|Bonte Str|Blauwb)/.test(N)||/^(Zangl|Grote Lij|Koperw|Kramsv|Goudl|Tapuit|Izabel|Heggenm)/.test(N))v+=zacht([H(1.02,-.3),H(.55,-.34),H(.14,-.5),H(-.2,-.84),H(-.3,-1.7),H(1.5,-1.7)],N==='Heggenmus'?'#99a0a8':lum(u)>.9?u:lt(u,.3));
 if(buikstreep)v+=lijn(`M${xy(H(.35,-.8))}Q${xy(B(1,-.5))} ${xy(B(.5,-.85))}T${xy(B(-.3,-.9))}`,buikstreep,3.4);
 if(M)for(let j=0;j<3;j++)for(let i=0;i<7;i++)v+=el(B(-.5+i*.2+(j%2)*.1,.9-j*.2),1.9,.6,M,a+4,.75);
 if(stip)for(let j=0;j<7;j++)for(let i=0;i<10;i++)v+=el(B(-.9+i*.21+(j%2)*.1,.8-j*.27),.62,.62,stip,0,.9);
 if(n)v+=lijn(`M${xy(H(-1.25,-.5))}Q${xy(H(-.2,-1.15))} ${xy(H(.95,-1.05))}`,n,lang?2.4:3);
 for(let j=0;j<8;j++)for(let i=0;i<11;i++){const p=-.9+i*.19+(j%2)*.095+zig(i,j)*.05,q=.92-j*.26,sch=.12;if(Math.hypot(B(p,q)[0]-hx,B(p,q)[1]-hy)<hr*1.15)continue;v+=lijn(`M${xy(B(p,q+sch))}Q${xy(B(p-.055,q+sch*.55))} ${xy(B(p-.06,q))}T${xy(B(p,q-sch))}`,j%2?'#000':'#fff',.35,j%2?.1:.2)}
 if(f==='d'&&/^(Wintertaling|Tafeleend|Grote Tafel|Amerikaanse Tafel|Topper|Kleine Topper|Krakeend|Smient|Zomertaling|Pijlstaart|Wilde Eend|Bronskop|Siberische Taling|Mandarijn|Krooneend|Middelste Zaag)/.test(N))for(let j=0;j<9;j++)v+=lijn(`M${xy(B(-.62,-.06-j*.085))}q2 1.200 4 0t4 0 4 0 4 0 4 0 4 0 4 0`,'#333',.3,.42);
 v+='<rect x="-60" y="0" width="260" height="90" fill="url(#g)"/>';
 // Koptekening
 if(N==='Putter')v+=pad(sp0([H(.5,1.2),H(.3,.8),H(-.2,.66),H(-.46,.2),H(-.42,-.3),H(-.6,-.86),H(-1.3,-.95),H(-1.6,-.1),H(-.9,1.1)],1),'#1c1a1a')+pad(sp0([H(.62,.98),H(.2,.84),H(-.04,.5),H(.02,.05),H(.02,-.4),H(.28,-.82),H(.8,-.85),H(1.3,-.1),H(1.15,.7)],1),'#c8141e')+pad(`M${xy(H(1.05,.2))}Q${xy(H(.6,.42))} ${xy(H(.12,.3))}Q${xy(H(.02,.08))} ${xy(H(.2,-.08))}Q${xy(H(.7,-.2))} ${xy(H(1.05,-.18))}Z`,'#1c1a1a');
 if(/^(Houtduif|Stadsduif|Holenduif)/.test(N)){const W0=N==='Houtduif',G=N==='Stadsduif'?'#4f9a7c':'#5aa08a';if(W0)v+=zacht([nv(.0,nb*1.1),nv(.17,nb*1.05),nv(.22,nb*.3),nv(.17,-nb*.3),nv(.02,-nb*.1),nv(-.03,nb*.5)],'#fff');
 if(N==='Stadsduif')v+=zacht([nv(.02,nb),nv(.24,nb*.9),nv(.3,0),nv(.24,-nb*.8),nv(.06,-nb*.7),nv(.0,nb*.1)],'#86608c');v+=zacht([nv(.25,nb*.95),nv(.5,nb*.95),nv(.68,nb*.6),nv(.64,-nb*.05),nv(.46,-nb*.3),nv(.25,-nb*.25)],G);for(let i=0;i<5;i++)v+=lijn(`M${xy(nv(.3+i*.075,nb*.85))}Q${xy(nv(.25+i*.075,nb*.3))} ${xy(nv(.3+i*.075,-nb*(.25-i*.04)))}`,'#2c5a55',.45,.6)}
 if(N==='Turkse Tortel')v+=lijn(`M${xy(H(-1.3,-.55))}Q${xy(H(-.8,-1))} ${xy(H(-.1,-1.02))}`,'#fff',3.2,.8)+lijn(`M${xy(H(-1.3,-.6))}Q${xy(H(-.8,-1.05))} ${xy(H(-.15,-1.05))}`,'#222',2);
 if(nek)v+=rond(H(-.78,.12),hr*.34,hr*.42,nek);
 if(c)v+=pad(sp0([H(-1.1,-.3),H(-.75,-.02),H(.1,.24),H(.75,.26),H(1.4,.1),H(1.3,1.5),H(-.9,1.5),H(-1.25,.5)],1),c);
 if(bles)v+=rond(H(.72,.48),hr*.34,hr*.3,bles,40);
 if(kruin)v+=lijn(`M${xy(H(.55,.72))}Q${xy(H(-.1,1))} ${xy(H(-.95,.45))}`,kruin,1.900);
 if(k)v+=rond(H(-.2,-.38),hr*.46,hr*.36,k,-8);
 if(g)v+=rond(H(.55,-.82),hr*.46,hr*.42,g,-25);
 if(snor)v+=pad(f==='b'?`M${xy(H(.95,.1))}Q${xy(H(.3,.1))} ${xy(H(.1,-.4))}L${xy(H(.15,-1.05))}Q${xy(H(.6,-.6))} ${xy(H(.85,-.25))}Z`:`M${xy(H(1,.14))}Q${xy(H(.2,.3))} ${xy(H(.0,-.3))}Q${xy(H(-.22,-1))} ${xy(H(-.1,-1.75))}Q${xy(H(.45,-1.2))} ${xy(H(.7,-.55))}Q${xy(H(.85,-.3))} ${xy(H(1,-.2))}Z`,snor);
 if(/Bonte Specht$/.test(N)&&N!=='Middelste Bonte Specht')v+=lijn(`M${xy(H(.85,-.4))}Q${xy(H(.1,-.75))} ${xy(H(-.95,-.45))}`,'#222',1.7);
 if(valk&&!snor)v+=pad(`M${xy(H(.75,-.05))}Q${xy(H(.25,-.1))} ${xy(H(.2,-.95))}Q${xy(H(.62,-.6))} ${xy(H(.8,-.3))}Z`,dk(h,lum(h)>.8?.25:.55),.9);
 if(m){const li=lum(m)>.62;v+=li?pad(`M${xy(H(.95,.22))}Q${xy(H(.3,.62))} ${xy(H(-.95,.2))}Q${xy(H(-.2,.3))} ${xy(H(.95,.05))}Z`,m)+lijn(`M${xy(H(.9,.02))}L${xy(H(-.8,-.02))}`,dk(h,.4),.9,.6):pad(`M${xy(H(1,.14))}Q${xy(H(.3,.42))} ${xy(H(-1,.02))}Q${xy(H(-.9,-.22))} ${xy(H(-.4,-.24))}Q${xy(H(.4,-.2))} ${xy(H(1,-.06))}Z`,m)}
 v+=ken('l',B)+ken('n',(t,d)=>nv(t,d*nb))+ken('k',H);
 v+=[[.5,.72],[.25,.84],[0,.86],[-.25,.78],[-.5,.62],[-.7,.38],[.3,.52],[.02,.56],[-.28,.46],[-.52,.24],[-.1,-.5],[-.38,-.42],[.12,-.6],[-.6,-.12],[.35,-.66],[-.15,-.78],[-.48,-.72]].map(([x,y],i)=>lijn(`M${xy(H(x,y))}L${xy(H(x-.17,y+(y>.3?.0:-.07)))}`,i%2?'#fff':'#000',hr*.035,i%2?.34:.26)).join('');
 v+=lijn(`M${xy(H(-.02,-.1))}Q${xy(H(-.62,-.06))} ${xy(H(-.56,-.48))}Q${xy(H(-.3,-.72))} ${xy(H(.12,-.5))}`,'#000',hr*.04,.1)+el(H(.66,.03),hr*.16,hr*.1,'#000',0,.13);
 s+=knip('s',v)+lijn(lijf,dk(lum(b)>.85?'#99a':b,.45),.5,.55);
 // Halskraag van gieren: losse spitse veren
 if(/^(Vale Gier|Monniksgier|Aasgier)/.test(N)){const kr=N==='Vale Gier'?['#f4ead6','#d9c6a4']:N==='Aasgier'?['#f6e2b4','#e8c888']:['#4a3a30','#2f241e'];s+=(N==='Aasgier'?[1.5,1.2,.9,.6,.3,0,-.4,-.8]:[-1,-.7,-.4,-.1,.2,.5,.8]).map((z,i)=>{const p=nv(N==='Aasgier'?.45:.16,nb*z*(N==='Aasgier'?.75:1.45)),q=nv(-.12,nb*z*1.9);return pad(`M${xy([p[0]-2,p[1]-1])}Q${xy([mid(p,q)[0]-2.6,mid(p,q)[1]+1])} ${xy([q[0]-.5,q[1]+2.5])}Q${xy([mid(p,q)[0]+2.6,mid(p,q)[1]+1])} ${xy([p[0]+2,p[1]-.5])}Z`,kr[i%2])}).join('')}
 if(N==='Kemphaan')s+=[[-1.5,.05],[-1.2,.0],[-.9,-.06],[-.55,-.1],[-.2,-.12],[.15,-.1],[.5,-.04],[.8,.04],[1.05,.14],[-1.250,.3],[-.8,.22],[-.35,.2],[.1,.2],[.5,.26]].map(([z,t],i)=>{const p=nv(.62+(i>8?.08:0),nb*z*.55),q=nv(t,nb*z*1.95);return pad(`M${xy([p[0]-1.300,p[1]])}Q${xy([mid(p,q)[0]-2.4,mid(p,q)[1]])} ${xy([q[0]-1.3,q[1]+1])}Q${xy([q[0],q[1]+3])} ${xy([q[0]+1.3,q[1]+1])}Q${xy([mid(p,q)[0]+2.4,mid(p,q)[1]])} ${xy([p[0]+1.300,p[1]])}Z`,['#8a4a22','#a35a2a','#f1e6d2','#7a3d1b'][i%4])+lijn(`M${xy(p)}L${xy([q[0],q[1]+1])}`,'#3a1d0e',.35,.5)}).join('')+[0,1,2].map(i=>lijn(`M${xy(H(-.2-i*.2,.7-i*.25))}q-3-${1.5-i} -4.500 ${1+i*1.5}`,i===1?'#f1e6d2':'#7a3d1b',1.500)).join('');
 // Vleugel
 const vt=N==='Fitis'?-1.36:N==='Tjiftjaf'||N==='Iberische Tjiftjaf'?-1.06:valk?-1.5:f==='m'||f==='e'?-1.45:/^(Accipiter|Astur|Nannus|Regulus|Cettia|Aegithalos)/.test(sp.s||'')?-1.02:/^(Apus|Oriolus|Calidris|Bombycilla|Sturnus|Merops|Caprimulgus)/.test(sp.s||'')?-1.32:f==='d'||f==='z'?-1.02:'aqu'.includes(f)?-.95:-1.18,vP=[B(.55,.3),B(.3,.62),B(-.2,.7),B(-.72,.5),B(vt,.1),B(-.78,-.1),B(-.25,-.34),B(.28,-.24)],vl=sp0(vP,1),wl=lum(w),kant=wl<.22?lt(w,.38):wl>.85?'#9aa':dk(w,.42),li=wl<.22?lt(w,.1):lt(w,.28);
 let z=pad('M-60-40h260v180H-60Z',w);
 z+=pad(sp0([B(-.75,.25),B(-.9,.45),B(vt-.2,.3),B(vt-.2,-.1),B(-.8,-.35),B(-.55,-.12)],1),pt||pal.P||dk(w,wl>.85?.06:.32),pt?1:.85);
 // Veer van (p,q) naar achteren: lengte L, halve breedte W, helling h
 const rw=wl>.85?'#b9c2cb':wl<.22?lt(w,.34):dk(w,.36),zoom=M?mix(lt(w,.5),'#f3e3c0',.45):wl<.22?lt(w,.3):wl>.85?'#fff':lt(w,.3),pen=(p,q,L,W,h,c,rd,kern,d=.4)=>{const o=(x,y)=>xy(B(p-L*x,q+h*x+W*y));return`<path d="M${o(0,.8)}C${o(.35,1.15)} ${o(.85,1.1)} ${o(1,.1)}C${o(.9,-.95)} ${o(.4,-1.1)} ${o(0,-.8)}Z" fill="${c}" stroke="${rd}" stroke-width="${d}"/>`+(kern?lijn(`M${o(.1,0)}L${o(.82,.03)}`,kern,M?W*ry*1.05:.3,M?.85:.55):'')},slag=pt||pal.P||dk(w,wl>.85?.05:.34),sr=lum(slag)<.3?lt(slag,.33):dk(slag,.3);
 z+=[5,4,3,2,1,0].map(i=>pen(-.3+i*.03,.1-i*.055,-vt-.34-i*.1,.05,-.04+i*.02,i%2?slag:lt(slag,.05),sr,sr,.35)).join('');
 const lc=t=>lt(w,wl>.85?0:wl<.22?t*.4:t);
 const arm=/^(Aasgier|Vale Gier)/.test(N)?slag:pt&&wl>.3?dk(w,.06):dk(w,wl>.85?.03:.16);
 z+=[6,5,4,3,2,1,0].map(i=>pen(.02-i*.015,-.28+i*.065,.62+i*.035,.05,.1-i*.006,i%2?arm:lt(arm,.05),rw,rw,.35)).join('');
 z+=[0,1,2].map(i=>pen(.06-i*.03,.17+i*.12,.66-i*.07,.085,-.03-i*.045,lc(.05+i*.03),M?zoom:rw,M||rw,M?.75:.45)).join('');
 z+=[0,1,2,3,4,5,6].map(i=>pen(.2+i*.012,-.3+i*.13,.3,.08,.04-i*.012,i%2?w:lc(.06),M?zoom:rw,M||'',M?.6:.4)).join('');
 z+=[0,1,2,3,4,5].map(i=>pen(.34+i*.012,-.25+i*.15,.21,.085,.02-i*.01,lc(i%2?.1:.15),M?zoom:rw,M||'',M?.55:.38)).join('');
 z+=[0,1].map(k=>[0,1,2,3,4].map(i=>pen(.45+k*.085,-.2+i*.17+k*.05,.14,.085,.01,lc(.13+k*.05),M?zoom:rw,'',M?.45:.32)).join('')).join('');
 if(!/Ekster|Putter|Houtduif/.test(N))z+=[0,1,2,3].map(i=>pen(.34-i*.17,.62-i*.02,.3,.1,-.03-i*.02,mix(w,b,.45),M?zoom:rw,M||'',M?.55:.35)).join('');
 if(band)z+=lijn(`M${xy(B(-.22,.62))}Q${xy(B(-.16,.1))} ${xy(B(.06,-.34))}`,band,1.9)+lijn(`M${xy(B(.08,.66))}Q${xy(B(.14,.15))} ${xy(B(.3,-.24))}`,band,1.5);
 if(eenband)z+=lijn(`M${xy(B(-.2,.6))}Q${xy(B(-.13,.1))} ${xy(B(.08,-.32))}`,eenband,N==='Houtduif'?3.2:1.7);
 if(/^Petsjora|^Kleine Strandl/.test(N))z+=lijn(`M${xy(B(.4,.5))}Q${xy(B(0,.52))} ${xy(B(-.5,.38))}`,'#fff4dc',1.3);
 if(pt&&/^(Zilver|Storm|Grote Mantel|Geelpoot|Pontische|Meeuw \(|Kleine Mantel|Ringsnavel)/.test(N))z+=(N==='Geelpootmeeuw'?[0]:[0,1,2]).map(i=>el(B(vt+.13+i*.13,.06-i*.02),.75,.75,'#fff')).join('');
 if(N==='Putter')z+=pad(sp0([B(.02,.34),B(-.2,.3),B(-.34,.1),B(-.95,-.02),B(-.9,-.12),B(-.3,-.2),B(0,-.24),B(.06,0)],1),'#f6cb12')+lijn(`M${xy(B(-.34,.12))}L${xy(B(-.95,.02))}`,'#1c1a1a',1.1);
 if(vlek&&f==='d'&&!/Zaagbek|Grote Zee|Casarca|Krakeend/.test(N))z+=pad(sp0([B(.12,.2),B(-.3,.21),B(-.78,.13),B(-.5,-.19),B(.03,-.19)],1),'#f4f4f0');
 if(vlek)z+=f==='c'&&N==='Ekster'?rond(B(.24,.3),rx*.3,ry*.26,vlek,a+12):pad(sp0([B(.05,.16),B(-.3,.16),B(-.72,.1),B(-.45,-.14),B(-.02,-.14)],1),vlek)+[-.1,-.28,-.46].map(x=>lijn(`M${xy(B(x,.15))}L${xy(B(x+.03,-.14))}`,dk(vlek,.45),.5,.5)).join('');
 if(boom&&!/Groene|Grijskop|Zwarte|Draai/.test(N))for(let j=0;j<4;j++)z+=lijn(`M${xy(B(-.35-j*.2,.42-j*.05))}L${xy(B(-.3-j*.2,-.3+j*.05))}`,'#eee',1.3);
 if(stip)for(let j=0;j<4;j++)for(let i=0;i<7;i++)z+=el(B(-.5+i*.16+(j%2)*.08,.5-j*.22),.6,.6,stip,0,.9);
 z+=ken('v',B);
 if(N==='Pestvogel')z+=[[-.02,-.08],[-.2,-.06]].map(([x,y])=>lijn(`M${xy(B(x,y+.22))}L${xy(B(x+.06,y-.2))}`,'#fff',1.700)).join('')+lijn(`M${xy(B(-.42,-.1))}L${xy(B(-1.02,.02))}`,'#fbd233',1.300)+lijn(`M${xy(B(-.45,-.19))}L${xy(B(-.98,-.07))}`,'#fff',.8)+[0,1,2].map(i=>lijn(`M${xy(B(-.22-i*.04,.16+i*.1))}l-2.200 .9`,'#e02b20',1.300)).join('');
 if(N==='Grauwe Kiekendief')z+=lijn(`M${xy(B(.1,-.16))}Q${xy(B(-.2,-.06))} ${xy(B(-.66,.02))}`,'#1b1d22',2.200);
 if(/^(Blauwe|Steppe)kiek|^Blauwe Kiek|^Grauwe Kiek/.test(N))z+=pad(`M${xy(B(-.62,.24))}L${xy(B(vt-.1,.16))}L${xy(B(vt-.1,-.05))}L${xy(B(N[0]==='S'?-.86:-.7,N[0]==='S'?.02:-.08))}Z`,'#17181b');
 if(N==='Korhoen')z+=lijn(`M${xy(B(.1,-.24))}L${xy(B(-.55,-.12))}`,'#fff',1.800);
 if(N==='Boomleeuwerik')z+=lijn(`M${xy(B(.34,-.12))}L${xy(B(.24,-.3))}`,'#fff8e6',2)+lijn(`M${xy(B(.24,-.08))}L${xy(B(.1,-.32))}`,'#1f1610',2.400)+lijn(`M${xy(B(.13,-.06))}L${xy(B(-.02,-.3))}`,'#fff8e6',1.500);
 if(N==='Gaai')z+=[.34,.26,.18,.1].map(x=>lijn(`M${xy(B(x+.03,.02))}L${xy(B(x-.06,-.3))}`,'#12233f',.55)).join('');
 if(N==='Zeearend'||N==='Steenarend')z+=[0,1,2,3,4,5,6,7].map(i=>lijn(`M${xy(B(.34-(i%4)*.13,.34-Math.floor(i/4)*.26))}l-2 1.300`,'#e6cf9f',.8,.55)).join('');
 z+='<rect x="-60" y="10" width="260" height="70" fill="url(#g)" opacity=".7"/>';
 if(flank)s+=knip('s',lijn(`M${xy(B(.72,.3))}Q${xy(B(.35,-.3))} ${xy(B(-.3,-.46))}T${xy(B(-.95,-.25))}`,flank,2.300));
 s+=`<g transform="translate(.5 1.300)">${pad(vl,'#000',.16)}</g>`+knip('v',z)+lijn(vl,kant,.5,.75)+(N==='Houtduif'?lijn(`M${xy(B(.1,-.33))}Q${xy(B(-.35,-.36))} ${xy(B(-.85,-.09))}`,'#fff',1.300):'');
 if(N==='Roek')s+=[-.14,-.04,.06,.16,.26].map((x,i)=>{const p=B(x,-.86);return pad(`M${xy([p[0]-1.600,p[1]-3])}Q${xy([p[0]-1.5,p[1]+4])} ${xy([p[0]-.6,p[1]+7-(i%2)*1.5])}Q${xy([p[0]+1.5,p[1]+3])} ${xy([p[0]+1.700,p[1]-3])}Z`,i%2?'#23243f':'#191a30')}).join('');
 if(N==='Raaf')s+=[0,1,2,3,4,5].map(i=>{const p=H(.55-i*.2,-.84-i*.05);return pad(`M${xy([p[0]-1.500,p[1]-2])}Q${xy([p[0]-1.4,p[1]+2])} ${xy([p[0]-1.6,p[1]+4.800])}Q${xy([p[0]+1.4,p[1]+2])} ${xy([p[0]+1.600,p[1]-2])}Z`,i%2?'#2a2a30':'#16161a')}).join('');
 // Snavel
 const be=hx+hr*.86,by=hy+(f==='b'?0:.5),cv=pal.y||(/wulp$|^Zwarte Ibis$|^Wulp/i.test(N)?9:N==='Kluut'?-8:0),ondr=dk(i,lum(i)<.2?0:.28);let bk;
 const g9=f==='b'||f==='x'&&/parkiet/.test(N),G=(x,y)=>`${F(be+x*bk0)} ${F(by+y*bk0)}`;
 if(g9)bk=f==='b'?`M${G(-1.5,-4)}Q${G(6.5,-4.6)} ${G(7.6,1)}Q${G(7.800,4)} ${G(6.200,6.600)}Q${G(5.4,2.900)} ${G(-1.5,3.300)}Z`:`M${G(-2,-4.500)}Q${G(6.5,-5)} ${G(6.500,1)}Q${G(6,5)} ${G(3.800,6.800)}Q${G(4,3.500)} ${G(.5,3.600)}L${G(-.5,5.500)}L${G(-2,4)}Z`;
 else if(flam)bk=`M${F(be-1)} ${F(by-4)}Q${F(be+9)} ${F(by-3)} ${F(be+11)} ${F(by+4)}L${F(be+9)} ${F(by+14)}Q${F(be+5)} ${F(by+11)} ${F(be+3.500)} ${F(by+5.500)}L${F(be-1)} ${F(by+4)}Z`;
 else if(/^Somateria/.test(sp.s||''))bk=N==='Koningseider'?`M${F(be-2)} ${F(by-1)}Q${F(be+6)} ${F(by-2)} ${F(be+9.500)} ${F(by+1.200)}Q${F(be+11)} ${F(by+3)} ${F(be+9)} ${F(by+4.400)}Q${F(be+3)} ${F(by+5.200)} ${F(be-1.5)} ${F(by+4)}Z`:`M${F(be-5)} ${F(by-3.400)}Q${F(be+1)} ${F(by-4)} ${F(be+7)} ${F(by-1)}Q${F(be+12.800)} ${F(by+1)} ${F(be+13.200)} ${F(by+3)}Q${F(be+13)} ${F(by+5.400)} ${F(be+9.500)} ${F(by+5)}Q${F(be+3)} ${F(by+5.400)} ${F(be-1.5)} ${F(by+4.400)}Q${F(be)} ${F(by+.5)} ${F(be-5)} ${F(by-3.400)}Z`;
 else if(N==='Slobeend')bk=`M${F(be-1.5)} ${F(by-3)}Q${F(be+bl*.4)} ${F(by+.5)} ${F(be+bl*.7)} ${F(by+.3)}Q${F(be+bl+2)} ${F(by-.5)} ${F(be+bl+1.5)} ${F(by+4)}Q${F(be+bl*.8)} ${F(by+7.500)} ${F(be-1.5)} ${F(by+3.2)}Z`;
 else if(f==='d'||N==='Lepelaar'){const L=bl,z=N==='Lepelaar';bk=z?`M${F(be-1)} ${F(by-1.500)}L${F(be+L-4)} ${F(by+1.500)}Q${F(be+L+2)} ${F(by+1)} ${F(be+L+2)} ${F(by+4)}Q${F(be+L)} ${F(by+6.500)} ${F(be+L-5)} ${F(by+4.500)}L${F(be-1)} ${F(by+1.500)}Z`:/Zaagbek|zaagbek|Nonnetje/.test(N)?`M${F(be-1)} ${F(by-2)}Q${F(be+L*.5)} ${F(by-.5)} ${F(be+L)} ${F(by+1)}q1 1.500-.5 2.500L${F(be-1)} ${F(by+2.300)}Z`:`M${F(be-1.5)} ${F(by-3)}Q${F(be+L*.4)} ${F(by+.5)} ${F(be+L*.8)} ${F(by+1)}Q${F(be+L+1.5)} ${F(by+1.500)} ${F(be+L)} ${F(by+4)}Q${F(be+L*.5)} ${F(by+5)} ${F(be-1.5)} ${F(by+3)}Z`}
 else if(cv)bk=`M${F(be-1)} ${F(by-bh*.42)}Q${F(be+bl*.6)} ${F(by-bh*.2-Math.sign(cv)*.6)} ${F(be+bl)} ${F(by+cv)}Q${F(be+bl*.55)} ${F(by+bh*.25)} ${F(be-1)} ${F(by+bh*.45)}Z`;
 else bk=`M${F(be-1.5)} ${F(by-bh*.5)}Q${F(be+bl*(vink?.6:.55))} ${F(by-bh*(vink?.45:.28))} ${F(be+bl)} ${F(by+1)}Q${F(be+bl*.5)} ${F(by+bh*(vink?.55:.42))} ${F(be-1.5)} ${F(by+bh*.5)}Q${F(be-1.5-bh*.3)} ${F(by)} ${F(be-1.5)} ${F(by-bh*.5)}Z`;
 if(/elikaan/.test(N))s+=pad(`M${F(be-3)} ${F(by+1)}Q${F(be+bl*.35)} ${F(by+13)} ${F(be+bl*.97)} ${F(by+1.5)}Z`,g||'#fb6');
 if(/^(Kolgans|Dwerggans)/.test(N))s+=el(H(.82,.1),hr*.28,hr*(N==='Dwerggans'?.75:.55),'#fff');
 s+=pad(bk,i);if(N==='Papegaaiduiker')s+=pad(`M${F(be-1.5)} ${F(by-bh*.5)}L${F(be+2.2)} ${F(by-bh*.46)}V${F(by+bh*.44)}L${F(be-1.5)} ${F(by+bh*.5)}Z`,'#567')+lijn(`M${F(be+3)} ${F(by-bh*.42)}V${F(by+bh*.4)}`,'#fd8',1);const sl=cv?`M${F(be)} ${F(by+.2)}Q${F(be+bl*.6)} ${F(by)} ${F(be+bl*.95)} ${F(by+cv)}`:g9?`M${G(-1,1.800)}Q${G(2.500,2.400)} ${G(5,1.200)}`:flam?'M0 0':f==='d'?`M${F(be-1)} ${F(by+1.500)}Q${F(be+bl*.5)} ${F(by+3.200)} ${F(be+bl)} ${F(by+2.800)}`:`M${F(be-1)} ${F(by+.5)}L${F(be+bl*.92)} ${F(by+1)}`;
 if(!g9&&!flam&&!cv)s+=knip('b',`<rect x="${F(be-4)}" y="${F(by+(f==='d'?2.300:.7))}" width="60" height="14" fill="#000" opacity=".15"/>`);
 if(!flam)s+=knip('b',lijn(g9?`M${G(1,-3)}Q${G(5,-2.800)} ${G(6.300,.8)}`:cv?`M${F(be+1)} ${F(by-bh*.24)}Q${F(be+bl*.55)} ${F(by-bh*.12-Math.sign(cv)*.5)} ${F(be+bl*.82)} ${F(by+cv*.66)}`:`M${F(be+.3)} ${F(by-bh*.28)}Q${F(be+bl*.45)} ${F(by-bh*(vink?.3:.14))} ${F(be+bl*.72)} ${F(by+.3)}`,'#fff',g9?.9*bk0:Math.min(.8,bh*.13),.4));
 s+=lijn(sl,lum(i)<.25?lt(i,.35):ondr,.55,.9);
 if(N==='Aasgier')s+=pad(`M${G(4.800,-2.600)}Q${G(7.400,-.8)} ${G(7.800,2)}Q${G(7.600,4.500)} ${G(6.200,6.600)}Q${G(5.800,4)} ${G(4.600,3)}Z`,'#2a2a2c');if(/^(Vale Gier|Monniksgier)/.test(N))s+=pad(`M${G(-1.500,-4)}Q${G(2,-4.600)} ${G(2.400,-3.300)}L${G(1.800,2.900)}L${G(-1.500,3.300)}Z`,N==='Vale Gier'?'#56616c':'#9a86a8')+el([be+1*bk0,by-1*bk0],.8*bk0,.45*bk0,'#222');
 if(f==='b'&&!/gier/i.test(N))s+=pad(`M${G(-1.300,-3.900)}Q${G(2,-4.400)} ${G(2.400,-3.300)}Q${G(2.300,0)} ${G(1.600,1.800)}Q${G(0,2.400)} ${G(-1.300,2)}Z`,i==='#eb3'||N==='Visarend'?'#8fa6b5':'#eb3')+el([be+1*bk0,by-1.100*bk0],.55*bk0,.42*bk0,'#4a3a10');
 if(f==='s'&&/^Lanius/.test(sp.s||''))s+=pad(`M${F(be+bl*.8)} ${F(by-bh*.2)}Q${F(be+bl+1)} ${F(by)} ${F(be+bl+.3)} ${F(by+2.800)}L${F(be+bl*.72)} ${F(by+1)}Z`,i);if(flam)s+=pad(N[1]==='h'?`M${F(be+4.5)} ${F(by-2.8)}Q${F(be+9.500)} ${F(by-1.500)} ${F(be+11)} ${F(by+4)}L${F(be+9)} ${F(by+14)}Q${F(be+5)} ${F(by+11)} ${F(be+3.500)} ${F(by+5)}Z`:`M${F(be+8.5)} ${F(by+.5)}L${F(be+11)} ${F(by+4)}L${F(be+9)} ${F(by+14)}Q${F(be+6)} ${F(by+12)} ${F(be+4.700)} ${F(by+8.500)}Z`,'#222');
 if(N==='Eider'||N==='Brileider')s=s.slice(0,s.lastIndexOf('<path d="'+bk))+pad(`M${xy(H(.1,.98))}Q${xy(H(.75,.75))} ${F(be+(N==='Eider'?5:7.500))} ${F(by-1.800)}L${F(be-1)} ${F(by+2)}L${xy(H(.3,.2))}Z`,N==='Eider'?c:h)+s.slice(s.lastIndexOf('<path d="'+bk));
 if(N==='Brileider')s+=pad(`M${xy(H(.1,.98))}Q${xy(H(.75,.75))} ${F(be+6.500)} ${F(by-1.400)}Q${F(be+2)} ${F(by+1)} ${F(be-2)} ${F(by+1.500)}Z`,h)+el(H(.3,.14),hr*.47,hr*.44,'#222')+el(H(.3,.14),hr*.4,hr*.37,'#fff');
 if(N==='Koningseider')s+=el([be+.6,by-3.6],5,4.9,'#222',-30)+el([be+.9,by-3.4],4.300,4.200,'#f9a13a',-30)+pad(`M${F(be-1)} ${F(by-1.500)}h6l-1 2.500h-5Z`,i);
 if(N==='Brilzee-eend')s+=el([be+2.500,by+.8],2.600,2.700,'#fff')+el([be+1.600,by+.6],1.400,1.500,'#222');
 if(N==='Grote Zee-eend')s+=pad(`M${F(be-1.5)} ${F(by-3.400)}Q${F(be+2)} ${F(by-5.500)} ${F(be+4.500)} ${F(by-1)}Q${F(be+1)} ${F(by+1)} ${F(be-1.5)} ${F(by+2.800)}Z`,'#222');
 if(N==='Wilde Zwaan'||N==='Kleine Zwaan')s+=knip('b',pad(N==='Wilde Zwaan'?`M${F(be-4)} ${F(by-9)}H${F(be+bl*.3)}L${F(be+bl*.74)} ${F(by+1.700)}L${F(be+bl*.3)} ${F(by+1.900)}L${F(be-4)} ${F(by+9)}Z`:`M${F(be-4)} ${F(by-9)}H${F(be+bl*.16)}Q${F(be+bl*.5)} ${F(by-1)} ${F(be+bl*.2)} ${F(by+1.300)}L${F(be-4)} ${F(by+2)}Z`,'#fbd023'));
 if(basis)s+=`<g clip-path="url(#b)">${pad(`M${F(be-3)} ${F(by-12)}h${F(3+bl*(/^(Toendra|Taiga- of)/.test(N)?.36:N==='Ringsnaveleend'?.1:N==='Kleine Zwaan'?.6:.42))}v24h-${F(bl)}Z`,basis)}</g>`;
 if(N==='Ringsnavelmeeuw')s+=lijn(`M${F(be+bl*.68)} ${F(by-bh*.15)}l.2 ${F(bh*.5)}`,'#222',1.700);else if(punt)s+=f==='m'&&N!=='Audouins Meeuw'?el([be+bl*.7,by+bh*.28],1.1,.9,punt):`<g clip-path="url(#b)">${pad(`M${F(be+bl*(f==='d'||N==='Knobbelzwaan'?.84:.62))} ${F(by-15)}h40v30h-40Z`,punt)}</g>`;
 if(!cv&&f!=='b'&&bl>7)s+=el(/eider$|^Eider/.test(N)&&N!=='Stellers Eider'?[be+5.5,by+1]:[be+2.2,by-bh*.14],.7,.35,dk(i,.5));
 if(N==='Knobbelzwaan'||N==='Zwaan onbekend')s+=el([be+.3,by-3],2.1,1.9,'#222');if(N==='Meerkoet')s+=el(H(.82,.42),2.5,3.4,'#fff',-25);if(N==='Waterhoen')s+=el(H(.82,.42),2.2,3,'#d22',-25)+lijn(`M${xy(B(-.55,-.3))}L${xy(B(.35,-.42))}`,'#fff',1.2);
 if(/^(Knobbelz|Zwaan onb)/.test(N))s+=pad(`M${xy(H(1.02,.32))}L${xy(H(.38,.16))}L${xy(H(1,-.28))}Z`,'#222');
 s+=oogje(f==='l'&&/snip|Bokje/.test(N)?H(.05,.34):H(.32,.14),f==='b'?hr*.185:/^(Griel|Nachtz)/.test(N)?hr*.2:'pqt'.includes(f)||/^(Erithacus|Muscicapa|Ficedula)/.test(sp.s||'')?hr*.17:'hygzm'.includes(f)?hr*.165:hr*.155,N==='Putter'||lum(c&&lum(c)<.3&&f!=='p'?c:h)<.45||m&&lum(m)<.3);
 if(N==='Zwarte Zee-eend')s+=el([be+1,by-3],2,1.700,'#222')+pad(`M${F(be+2)} ${F(by-1.5)}Q${F(be+6)} ${F(by+.2)} ${F(be+9)} ${F(by+.6)}L${F(be+8)} ${F(by+2)}L${F(be+2)} ${F(by+1)}Z`,'#fb2');
 if(N==='Amerikaanse Zee-eend')s+=el([be+2.5,by-2.5],3.800,2.800,'#fa2')+pad(`M${F(be+bl*.55)} ${F(by+.4)}L${F(be+bl+.6)} ${F(by+1.5)}V${F(by+4)}L${F(be+bl*.5)} ${F(by+4.4)}Z`,'#222');
 if(/^(Zomertortel|Oosterse T)/.test(N))s+=[0,1,2].map(i=>lijn(`M${xy(H(-.75+i*.28,-1.02-i*.1))}l1.500 3`,'#222',1)+lijn(`M${xy(H(-.61+i*.28,-1.06-i*.1))}l1.500 3`,'#fff',.8)).join('');
 if(N==='Grijskopspecht')s+=lijn(`M${xy(H(.9,-.1))}L${xy(H(.45,.12))}M${xy(H(.85,-.35))}L${xy(H(.2,-.7))}`,'#222',1);if(N==='Groene Specht')s+=lijn(`M${xy(H(.6,-.5))}L${xy(H(.15,-.72))}`,'#c22',1.300);
 if(N==='Glanskop')s+=el([be+1,by-1],.8,.6,'#fff');
 if(N==='Alk')s+=lijn(`M${F(be+bl*.5)} ${F(by-bh*.3)}l.6 ${F(bh*.65)}M${F(be)} ${F(by-.8)}L${xy(H(.5,.4))}`,'#fff',.8);if(N==='Kortbekzeekoet')s+=lijn(`M${F(be-1)} ${F(by+.4)}h6`,'#fff',.9);
 if(/^(Kruisbek|Witband|Grote Kruis)/.test(N))s+=pad(`M${F(be+bl*.45)} ${F(by+.5)}Q${F(be+bl*.8)} ${F(by+1)} ${F(be+bl*.95)} ${F(by-2.6)}Q${F(be+bl*.95)} ${F(by+2)} ${F(be+bl*.5)} ${F(by+bh*.4)}Z`,ondr);
 if(N==='Siberische Boompieper')s+=el(H(-.62,.3),1.300,1,'#ffd')+el(H(-.66,-.02),1.200,1,'#432');
 if(N==='Kleine Zilverreiger')s+=lijn(`M${F(B(.22,0)[0]+1.5)} 85.500l6 1.300M${F(B(-.02,0)[0]+1.5)} 85.500l6 1.300`,'#ec2',2);
 if(/^(Houtduif|Stadsduif|Holenduif)/.test(N))s+=el([be+1.300,by-bh*.34],1.350,.75,'#fff',14);
 // Passend maken in het vak
 const tp=sp1(Lt,0),xs=[tp[0]-2,sp1(Lt,-th)[0]-1,B(vt,.1)[0]-1,H(t?-2.6:-1,0)[0]],x0=Math.min(...xs),x1=Math.max(boom?stam+10:0,be+(f==='b'?8*bk0:bl)+2,schuin?B(1.3,-1)[0]:0),y0=Math.min(hy-hr*(t?N==='Hop'?2.7:1.9:1.15)-2,tp[1]-th-1),onder='tndcroxe'.includes(pl)?(pl==='x'?90:86)+(Math.max(86,tp[1]+th*.8+1,B(vt,.1)[1]+1)-86)*.8:86,K=Math.min(112/(x1-x0),82/(onder-y0),1.25)*(pal.A||10)/10,dx=60-(x0+x1)/2*K,dy=(onder>86?88:86)-onder*K;
 let voor='',erop='',achter='';const gy=dy+86*K,fx0=dx+(B(lp,-.7)[0]+2)*K;
 if(boom)voor=`<path d="M${F(stam)}-90H${F(stam+18)}L${F(stam+13)} 180H${F(stam-5)}Z" fill="#7d5f42"/>`+lijn(`M${F(stam+4)}-60L${F(stam)} 150M${F(stam+10)}-60L${F(stam+6)} 150`,'#5c4430',1,.7)+lijn(`M${F(stam+2)} 20l3 9M${F(stam+9)} 50l-2 10M${F(stam+1)} 64l2 8`,'#a5835f',1);
 else if(schuin){const p=B(-4,-1.06-been/ry),q=B(4,-1.06-been/ry),m=[-sn*17,cs*17];voor=pad(`M${xy(p)}L${xy(q)}L${xy([q[0]+m[0],q[1]+m[1]])}L${xy([p[0]+m[0],p[1]+m[1]])}Z`,'#7d5f42')+lijn(`M${xy([p[0]+m[0]*.35,p[1]+m[1]*.35])}L${xy([q[0]+m[0]*.3,q[1]+m[1]*.3])}M${xy([p[0]+m[0]*.7,p[1]+m[1]*.7])}L${xy([q[0]+m[0]*.72,q[1]+m[1]*.72])}`,'#5c4430',1,.7)}
 else if(vert){const R=(a,w,c)=>lijn(`M${F(fx0+a)} 92Q${F(fx0+a+1)} 50 ${F(fx0+a+4)}-4`,c,w);achter=R(-30,1.5,'#b9a566')+R(-12,1.300,'#a9b56a')+R(28,1.500,'#b9a566')+R(36,1.200,'#a9b56a')+pad(`M${F(fx0+28)} 60Q${F(fx0+40)} 48 ${F(fx0+54)} 52Q${F(fx0+40)} 54 ${F(fx0+28)} 65Z`,'#8ea64f')+pad(`M${F(fx0-29)} 72Q${F(fx0-42)} 60 ${F(fx0-56)} 64Q${F(fx0-42)} 66 ${F(fx0-29)} 77Z`,'#a5b364');voor=lijn(`M${F(stx)} 190V-60`,'#9c8a4e',2.300)+lijn(`M${F(stx-1.2)} ${F(grond+5)}h2.400M${F(stx-1.2)} ${F(grond-22)}h2.400`,'#75642f',1)}
 else achter=omg(pl,zit0?dy+86*K:gy,fx0,K);
 if(sw)erop=pad('M-90 70q7.500-4 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0V190H-90Z',pl==='z'?'#2f7697':'#4f9fc0')+lijn('M8 77q6-2.500 12 0t12 0M50 80q6-2.500 12 0t12 0M84 76q5-2 10 0t10 0M26 85q6-2 12 0M92 85q6-2 12 0','#bfe3f0',.9,.8)+el([X+4,72],rx*.75,1.6,'#fff',0,.25);
 if(pl==='v')erop=pad(`M-90 ${F(grond-2.500)}Q0 ${F(grond-3.500)} 60 ${F(grond-2.500)}T210 ${F(grond-2.500)}V190H-90Z`,'#7db9d0',.82)+[0,1].map(z=>{const q=B(lp,-.68)[0]+(z?3:-3);return lijn(`M${F(q-4)} ${F(grond-2)}q4 1.500 8 0`,'#fff',.8,.8)}).join('')+lijn(`M8 ${F(grond+2)}q5-1.500 10 0M80 ${F(grond+3)}q5-1.500 10 0`,'#dff2f8',.9,.8);
 return SVG(achter+`<g transform="translate(${F(dx)} ${F(dy)}) scale(${Math.round(K*1000)/1000})">${voor}${s}${erop}</g>`,clip('s',lijf)+clip('v',vl)+clip('b',bk)+(staart?clip('t',staart):''))
}

// ---------- Zoeken op naam
const SP=RAW.split('\n').map(r=>{const[n,s]=r.split('|');return{n,s,f:SH[s.split(' ')[0]]||'s'}});
const kaal=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,' ').trim();
const OP={};for(const s of SP){OP[kaal(s.n)]??=s;OP[kaal(s.s)]??=s}
// Andere bronnen, zoals GBIF, gebruiken soms een oudere geslachtsnaam. Binnen een groep telt alleen het tweede deel van de naam.
const GROEP=['Accipiter Astur Tachyspiza','Larus Chroicocephalus Hydrocoloeus Ichthyaetus Leucophaeus Rhodostethia Xema Pagophila Rissa','Sterna Sternula Thalasseus Gelochelidon Hydroprogne Onychoprion Chlidonias','Anas Mareca Spatula Sibirionetta','Mergus Mergellus','Branta Anser Chen','Parus Cyanistes Periparus Lophophanes Poecile','Carduelis Chloris Spinus Linaria Acanthis','Dendrocopos Dendrocoptes Dryobates Picoides','Corvus Coloeus','Troglodytes Nannus','Charadrius Anarhynchus Thinornis Eudromias','Calidris Philomachus Limicola Tryngites','Puffinus Ardenna Calonectris','Ardea Egretta Casmerodius Bubulcus Ardeola','Phalacrocorax Gulosus Microcarbo','Phoenicopterus Phoeniconaias','Aquila Hieraaetus Clanga','Bubo Nyctea','Porzana Zapornia','Apus Tachymarptis','Hirundo Cecropis Ptyonoprogne','Sylvia Curruca','Locustella Helopsaltes','Hippolais Iduna','Luscinia Calliope Tarsiger Erithacus','Turdus Zoothera Geokichla Catharus','Emberiza Schoeniclus Miliaria Melophus','Tetrao Lyrurus','Dendroica Setophaga Vermivora Leiothlypis','Sturnus Pastor','Hydrobates Oceanodroma','Alle Plautus','Seiurus Parkesia','Serinus Crithagra'];
const GR={};GROEP.forEach((g,i)=>g.split(' ').forEach(x=>GR[x.toLowerCase()]=i));
const stam=w=>w.replace(/(us|a|um|is|e|er|ra|rum)$/,''),OUD={};
for(const s of SP){const[g,e]=kaal(s.s).split(' ');if(g in GR&&e){const k=GR[g]+' '+stam(e);OUD[k]=k in OUD&&OUD[k].n!==s.n&&!s.s.startsWith(OUD[k].s)?null:OUD[k]??s}}
function zoek1(t){const k=kaal(t);if(!k)return null;if(OP[k])return OP[k];const w=k.split(' ');if(w.length>2&&OP[w[0]+' '+w[1]]&&/^[A-Z]/.test(t))return OP[w[0]+' '+w[1]];return w.length>1&&w[0]in GR&&OUD[GR[w[0]]+' '+stam(w[1])]||null}
const zoek=t=>{for(const x of Array.isArray(t)?t:[t]){const s=x&&typeof x==='object'?x.s&&x.f?x:zoek1(x.s)||zoek1(x.n):zoek1(x);if(s)return s}return null};
const mem={},svg=t=>{const s=zoek(t);return s?mem[s.n]??=draw(s):''};
// Als afbeelding, zodat een donkere modus van de browser of een extensie de kleuren niet kan omdraaien
const veilig=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const img=(t,klasse='',alt='')=>{const c=svg(t);return c?`<img${klasse?` class="${veilig(klasse)}"`:''} alt="${veilig(alt)}" src="data:image/svg+xml,${encodeURIComponent(c)}">`:''};
return{versie:VERSIE,soorten:SP.map(({n,s})=>({n,s})),zoek:t=>{const s=zoek(t);return s?{n:s.n,s:s.s}:null},svg,img};
})();
