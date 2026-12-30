/* Cabin Trans · company profile + reservasi · bilingual ID / EN */
var ADMIN_WA = '6281110028375';
var DRIVER_FEE = 0; /* harga unit sudah all-in termasuk chauffeur */
var LANG = 'id';

/* ================= TEKS (ID / EN) =================
   EN ditulis ulang per kalimat agar alami, bukan terjemahan kata per kata. */
var EN = {
  'soon':'Coming soon','soon.golf2':'Choose a Golf Package','ct.pg':'Tell us your dates, number of golfers and flight schedule. Our team will put together the right golf trip, from airport pickup to your last round.','soon.kick':'Tours · Cabin Trans','soon.h':'Coming <span class="hl">Soon</span>','soon.p':'Cabin Trans tour packages are on their way. In the meantime, see our golf packages or reach our team on WhatsApp.','soon.golf':'View Golf Packages','ft.svc':'Bandung Services','ft.s1':'Bandung Golf Packages','ft.s2':'Tee Time Booking','ft.s3':'Bandung Tour Packages','ft.s4':'Bandung Car Rental','ft.s5':'Alphard Rental Bandung','ft.s6':'Hiace Rental Bandung','ft.s7':'Airport Transfer','ft.s8':'Bandung Private Tours','ft.s9':'Corporate Outings','ft.s10':'Study Tours','tt.eyebrow':'Tours · Cabin Trans','tt.h1':'Your journey, <em>our arrangement</em>','tt.lead':'A well-arranged trip, from pick-up to drop-off.','tt.desc':'Transport, driver and entrance tickets in one arrangement. Choose a ready-made package or a single destination, with the schedule built around your time.','tt.cta1':'View Packages','tt.cta2':'View Destinations','tt.t1':'Entrance tickets included','tt.t2':'Hotel pick-up','tt.t3':'Transport for your group only','tt.badge':'Tour<br>Experience','tt.badgeSub':'From pick-up to your return.',
  'tx.kick':'01 · Tour Experience','tx.h2':'One price, <span class="hl">everything included</span>','tx.p':'All you do is pick where to go. The vehicle, driver, fuel, parking and entrance tickets are taken care of.','tx.a':'Transport &amp; driver','tx.ap':'Vehicle, driver, fuel and parking included, from pick-up until you are back.','tx.b':'Entrance tickets','tx.bp':'Entrance tickets to the places you choose are included in the price.','tx.c':'City tour &amp; shopping','tx.cp':'Stop by Gedung Sate, Braga, factory outlets or local treat shops at no extra cost.','tx.d':'Up to 12 hours','tx.dp':'A full day for you. When you are done, we drop you anywhere in Bandung.',
  'tp.kick':'02 · Tour Packages','tp.h2':'Tour packages, <span class="hl">all arranged</span>','tp.p':'Ready-to-go packages with transport, driver and entrance tickets included. Routes and timing follow your schedule.','tb.h':'Extras in every package <span>(flexible, time permitting)</span>','tb.a':'Free city tour','tb.ap':'Gedung Sate, Alun-Alun Bandung, Braga and other spots on request.','tb.b':'Shopping stops','tb.bp':'Factory outlets, Jl. Cihampelas, Jl. Riau, Rumah Mode, PVJ and more.','tb.c':'Local treats','tb.cr':'Photos','tb.cp':'Kartika Sari, Brownies Amanda, Bolu Susu Lembang and more.',
  'td.kick':'03 · Single Destinations','td.h2':'Just one place? <span class="hl">That works too</span>','td.p':'Book a single destination with return transport from Bandung, driver, fuel, parking and entrance ticket included.',
  'tf.kick':'04 · Booking','tf.h2':'Choose your tour, <span class="hl">we send the quote</span>','tf.p':'Fill in this short form. Our team replies on WhatsApp with the price and availability for your date.','tf.l1':'Transport, driver, fuel, parking, entrance tickets','tf.l2':'Pick-up at your hotel or station in Bandung','tf.l3':'Up to 12 hours','tf.l4':'Meals not included, we drive you to the restaurant of your choice','tf.pick':'Package or destination','tf.date':'Tour date','tf.pax':'Number of travellers','tf.pickup':'Pick-up point','tf.pickupPh':'Hotel or station name in Bandung','tf.notePh':'e.g. travelling with young kids, would like a restaurant with a view','tf.note':'Our team will send the price and confirm availability on WhatsApp.',
  'tq.kick':'FAQ','tq.h2':'Before <span class="hl">you go</span>','tq.q1':'What is included?','tq.a1':'Vehicle, driver, fuel, parking and entrance tickets to the destinations you choose. Meals and personal shopping are not included.','tq.q6':'What is the minimum group size?','tq.a6':'At least 2 people per booking. Rafting needs more: 5 people in Pangalengan and 4 in Ciater.','tq.q2':'How long is the tour?','tq.a2':'Tour packages run up to 12 hours from pick-up. A single destination takes 6 hours, or 8 hours for Pangalengan rafting, travel included.','tq.q3':'Where do you pick us up?','tq.a3':'At your hotel, station or address within Bandung City. When the tour ends, we drop you anywhere in Bandung.','tq.q4':'What about meals?','tq.a4':'Meals are not included. We drive you to the restaurant of your choice, including restaurants with city and mountain views.','tq.q5':'Can we add more destinations?','tq.a5':'Yes, as long as there is time. Entrance to extra destinations is paid separately.',
  'lps.e1':'01 · Golf','lps.e2':'02 · Tours','lps.e3':'03 · Car Rental','lps.h1':'Your Golf Tour<br>Specialist','lps.h2':'Your Journey,<br>Our Arrangement','lps.h3':'Every Detail<br>Attended To','lps.p1':'We handle everything, from your arrival to your return.','lps.p2':'A well-arranged trip, from pick-up to drop-off.','lps.p3':'From Alphard to Hiace Premio Luxury, with professional chauffeurs who are punctual and experienced.',
  'nav.home':'Home','nav.tour':'Tours','nav.tourFull':'Tours &amp; Travel','nav.about':'About','nav.services':'Services','nav.fleet':'Fleet','nav.why':'Why Us','nav.contact':'Contact',
  'nav.book':'Book Now','nav.bookOnline':'Book Online',
  'hero.desc':'Luxury car rental and city tours, delivered with precise, professional, premium service. For VIP guests, executives, business travel, and city sightseeing.',
  'hero.cta':'Book Now','hero.fleet':'View Our Fleet',
  'hero.t1':'Uniformed chauffeurs','hero.t2':'Sanitized cabins','hero.t3':'24/7 support',
  'hero.badge':'Your time<br>is an asset.','hero.badgeSub':'We protect every minute of your journey.',
  'q.svc':'Service','q.car':'Vehicle','q.date':'Date','q.time':'Pickup time','q.dur':'Duration','q.btn':'Check &amp; Book',
  'about.kick':'01 · About Us',
  'about.h2':'A luxury fleet with <span class="hl">first-class service</span>',
  'about.p1':'Cabin Trans is a luxury car rental and city tour company that pairs a meticulously maintained fleet with premium service standards. Drawing on years of experience in hospitality and transport, we bring a level of discipline, attention to detail, and courtesy modelled on hospitality industry standards to every journey, for <b>VIP guests, executives, and city tours</b>.',
  'about.p2':'Your time is an asset. That is why we deliver precise, punctual service at a price that stays competitive.',
  'about.f1':'Late-model luxury vehicles, meticulously maintained and spotless.',
  'about.f2':'Calm, safe travel that respects your privacy and your time.',
  'about.f3':'Elegant city tours for VIP guests, executives, and official visits.',
  'svc.kick':'02 · Our Services',
  'svc.h2':'Three services, <span class="hl">one uncompromising standard</span>',
  'svc.p':'From VIP airport pickups and private city tours to dedicated vehicles for senior executives, every journey is handled with the same discipline and courtesy.',
  'tour.h2':'Curated trips, <span class="hl">on our own fleet</span>',
  'tour.p':'From golf days and deep-sea fishing to corporate outings and study tours, every package runs on Cabin Trans vehicles and chauffeurs, with pickup from the airport, the Whoosh station, or your hotel.',
  'fleet.kick':'03 · Our Fleet',
  'fleet.h2':'Arrive in style, <span class="hl">travel in comfort</span>',
  'fleet.p':'Five well-kept, late-model vehicles. Choose the one that suits your group and your trip, then book it online in minutes.',
  'fleet.note':'Prices include a professional chauffeur. The final price is confirmed by our team based on your schedule and route.',
  'pil.kick':'04 · Why Cabin Trans',
  'pil.h2':'Five pillars of <span class="hl">the Cabin Trans standard</span>',
  'pil.p':'A comfortable vehicle is only the starting point. What sets us apart is operational discipline, rigorous safety standards, and world-class hospitality.',
  'pil.a':'Premium Service Standards',
  'pil.a1':'Trained drivers who are disciplined, punctual, and versed in emergency procedures and travel risk management.',
  'pil.a2':'Sanitized cabins, with deep cleaning before and after every trip.',
  'pil.b':'Professional Chauffeurs',
  'pil.b1':'A personal concierge on the road: courteous, well-groomed, familiar with protocol, and at ease with VIP and international guests.',
  'pil.b2':'Expert route knowledge for a smooth, safe ride without unnecessary delays.',
  'pil.c':'Precision &amp; Punctuality',
  'pil.c1':'Structured scheduling with real-time coordination.',
  'pil.c2':'Always on time at pickup, with a standby vehicle ready if a technical issue arises.',
  'pil.d':'Modern Fleet &amp; Technology',
  'pil.d1':'Alphard, Innova Zenix, and Hiace Premio, all late-model and in prime condition.',
  'pil.d2':'Transparent booking, trip tracking, and secure digital payment.',
  'pil.e1':'Round-the-clock support for last-minute requests and itinerary changes.',
  'pil.e2':'Ongoing quality reviews at the end of every trip.',
  'flow.kick':'05 · How It Works',
  'flow.h2':'Five <span class="hl">simple steps</span>',
  'flow.p':'From first enquiry to final receipt, every stage is clear and well coordinated. All you need to tell us is when and where.',
  'flow.s1':'Consultation','flow.s1p':'Reach us on WhatsApp or book online. Let us know your dates, destination, and number of guests.',
  'flow.s2':'Quote &amp; Confirmation','flow.s2p':'A clear breakdown of services and costs. A down payment secures your booking.',
  'flow.s3':'Vehicle Preparation','flow.s3p':'We inspect the vehicle, sanitize the cabin, and assign one of our best chauffeurs.',
  'flow.s4':'On the Road','flow.s4p':'A punctual pickup and real-time coordination throughout your journey.',
  'flow.s5':'Wrap-Up','flow.s5p':'Vehicle handover, a quick service review, and an official receipt to close it all out.',
  'banner.b':'A sanitized cabin, every journey.','banner.s':'Deep cleaned before you step in and after you step out.','banner.btn':'Start Booking',
  'ct.kick':'Contact Us','ct.h2':'Ready to <span class="hl">travel with us?</span>',
  'ct.p':'Tell us your schedule, route, and group size. Our team will help you plan the right journey, from airport transfers to full-day city tours.',
  'ct.wa':'Chat on WhatsApp','ct.co':'Company','ct.copy':'Copy','ct.addr':'Address','ct.map':'View on Google Maps','ct.care':'Available 24/7',
  'bk.kick':'Online Booking','bk.h2':'Book <span class="hl">your journey</span>',
  'bk.p':'Five quick steps. Your booking details go straight to our team on WhatsApp for confirmation.',
  'bk.st1':'1 · Vehicle','bk.st2':'2 · Schedule','bk.st3':'3 · Service','bk.st4':'4 · Details','bk.st5':'5 · Summary',
  'bk.h1':'Choose a vehicle','bk.sub1':'Select a vehicle to continue.','bk.next':'Next','bk.back':'Back',
  'bk.h2s':'Trip schedule','bk.sub2':'Tell us when and where to pick you up.',
  'bk.start':'Pickup date &amp; time','bk.end':'End date &amp; time','bk.loc':'Pickup point',
  'loc.1':'Your address (Bandung)','loc.2':'Cabin Trans office, Jl. Pangkur No. 11, Bandung','loc.3':'Husein Sastranegara Airport','loc.4':'Kertajati Airport (BIJB)','loc.5':'Bandung Station','loc.6':'Other (add details in the notes)',
  'bk.h3':'Choose your service','bk.sub3':'Your type of trip. Every vehicle comes with a professional chauffeur.','bk.svc':'Service type',
  'bk.drvT':'With Chauffeur','bk.drvP':'A uniformed, courteous chauffeur who knows every route. Simply sit back and relax.','bk.drvPr':'Included in the price',
  'bk.selfT':'Self-Drive','bk.selfP':'You do the driving. A valid driving licence and ID verification are required.','bk.selfPr':'No chauffeur fee',
  'bk.note':'Additional notes <span class="hint">(optional)</span>','bk.notePh':'e.g. flight number, city tour route, child seat required',
  'bk.h4':'Your details','bk.sub4':'We use these to confirm your booking.',
  'bk.name':'Full name','bk.namePh':'As shown on your ID','bk.phone':'WhatsApp number','bk.phonePh':'+62 8xx xxxx xxxx',
  'bk.email':'Email <span class="hint">(optional)</span>','bk.emailPh':'name@email.com','bk.pax':'Number of guests',
  'pax.1':'1–2 guests','pax.2':'3–4 guests','pax.3':'5–7 guests','pax.4':'8–15 guests',
  'bk.review':'Review booking',
  'bk.h5':'Booking summary','bk.sub5':'Please check everything before confirming.','bk.confirm':'Confirm via WhatsApp',
  'bk.confirmNote':'You will be taken to WhatsApp with your booking details already filled in. Final pricing is confirmed by our team.',
  'ok.h':'Booking received','ok.thanks':'Thank you,','ok.code':'Your booking code is:',
  'ok.p':'Your confirmation message is ready. If WhatsApp did not open automatically, use the button below.',
  'ok.open':'Open WhatsApp','ok.new':'Make another booking',
  'ft.p':'Luxury Fleet, Exceptional Service. Premium golf trips and tours in Bandung, delivered to professional standards.',
  'ft.explore':'Explore','ft.courses':'Golf Courses',
  'nav.rental':'Car Rental','nav.tourGolf':'Tours &amp; Golf','nav.aboutUs':'About Us','nav.bookGolf':'Book Golf',
  'promo.kick':'Golf','promo.h2':'Premium golf, <span class="hl">we will do the driving</span>',
  'promo.p':'Golf packages and tee times at selected courses, complete with premium Cabin Trans transport from the airport, the station, or your hotel.','promo.btn':'Explore Golf',
  'lp.eyebrow':'Cabin Trans · Bandung','lp.sub':'Golf tours and premium chauffeured car rental in Bandung, delivered with precise, professional service.',
  'lp.ctaRental':'Car Rental','lp.ctaTour':'Tours &amp; Golf',
  'lp.p1kick':'Premium Car Rental','lp.p1h':'A premium fleet, professional chauffeurs','lp.p1p':'Alphard, Innova Zenix, and Hiace Premio Luxury for airport transfers, city tours, and business travel.','lp.explore':'Explore',
  'lp.p2kick':'Tours &amp; Golf','lp.p2h':'Golf in the Bandung highlands','lp.p2p':'Golf packages and tee times at selected courses, with premium door-to-door transport.',
  'lp.stKick':'About Cabin Trans','lp.stH':'Every journey, <span class="hl">handled to the highest standard</span>',
  'lp.stP':'Drawing on years of experience in hospitality and transport, we bring discipline, attention to detail, and courtesy modelled on hospitality industry standards. For VIP guests, executives, families, and golfers.',
  'lp.f1b':'Professional chauffeurs','lp.f1s':'Well-groomed, courteous, and expert on every route','lp.f2b':'Well-kept fleet','lp.f2s':'Clean, late-model, and checked before every trip','lp.f3b':'Always on time','lp.f3s':'Real-time coordination with a standby vehicle',
  'lp.gKick':'Partner Courses','lp.gH':'Selected courses, <span class="hl">tee times sorted</span>','lp.gBtn':'See all courses',
  'lp.fKick':'Our Fleet','lp.fH':'Arrive in style, <span class="hl">travel in comfort</span>','lp.fBtn':'View fleet &amp; rates',
  'tr.eyebrow':'Golf · Cabin Trans','tr.h1':'Your round, <em>our arrangement</em>','tr.lead':'A well-arranged golf trip, from arrival to return.',
  'tr.desc':'Tee times, a 4-star hotel and a private chauffeur in one arrangement. Choose a Bogor or Bandung package, with the itinerary built around your flights.',
  'tr.cta1':'View Packages','tr.cta2':'View Courses','tr.t1':'Course of your choice','tr.t2':'Premium transport','tr.t3':'Minimum 4 golfers (1 flight)',
  'tr.badge':'Golf<br>Experience','tr.badgeSub':'From pickup to the final hole.',
  'gx.kick':'01 · Golf Experience','gx.h2':'Everything for your round, <span class="hl">in a single booking</span>',
  'gx.p':'From the airport to the tee box, everything is arranged. You just show up and play.',
  'gx.a':'Course of your choice','gx.ap':'Pick from the courses we recommend. We set the tee-time schedule for you.',
  'gx.b':'Pick-up on arrival, drop-off on return','gx.bp':'From Soekarno-Hatta Airport, a Whoosh station or your hotel in Jakarta and Bandung.',
  'gx.c':'Green fees &amp; hotel','gx.cp':'Green fees at the course of your choice. Overnight packages include a 4-star hotel with breakfast.',
  'gx.d':'Special visits','gx.dp':'Fancy karaoke or shopping outside the schedule? We will drive you there until 10 pm. The activity itself is paid separately.',
  'cr.kick':'03 · Partner Courses','tv.teeH':'Just need a tee time?','tv.teeP':'Book a slot without a package','tv.teeB':'Book','tv.all':'All','tv.bogor':'Bogor','tv.bandung':'Bandung','pk.exH':'Not included','pk.ex':'Air tickets, visa, lunch and dinner, caddie tips, and transport after 10 pm. For meals, we drive you to the restaurant of your choice.','pk.addH':'Add-ons','pk.add':'Spa and dining can be arranged on request. Add-on prices are sent by our admin via WhatsApp.','fq.q6':'Are meals included in the package?','fq.a6':'Hotel breakfast is included. Lunch and dinner are not, but we will drive you to the restaurant of your choice. Spa and dining can also be added as add-ons.','tv.day':'1 Day','tv.stay':'Overnight','tv.corp':'Corporate','cr.h2':'Selected courses in <span class="hl">Bandung, Bogor, Jakarta &amp; Johor</span>',
  'cr.p':'The courses we use in every package, from Jakarta and Bogor to the Bandung highlands. Alternative courses can be arranged on request.',
  'pk.kick':'02 · Golf Packages','pk.h2':'Golf packages, <span class="hl">all arranged</span>',
  'pk.p':'Three packages to Bogor and Bandung. Minimum 4 golfers (1 flight), with the schedule built around your flights.',
  'pk.note':'Prices depend on the course, day of play, and number of golfers. Our team sends a full quote via WhatsApp.',
  'gb.kick':'04 · Booking','gb.h2':'Choose a package, <span class="hl">we send the quote</span>',
  'gb.p':'Fill in this short form. Our team sends a full quote on WhatsApp, with the itinerary built around your flights.',
  'gb.l1':'Minimum 4 golfers (1 flight)','gb.l2':'Green fees, hotel and transport in one package','gb.l3':'Alternative courses can be arranged','gb.l4':'Quote and confirmation via WhatsApp',
  'gb.tFlight':'Tee Time Only','gb.tPkg':'Golf Package','gb.pkg':'Package','gb.course':'Course','gb.date':'Arrival date','gb.session':'Tee time session',
  'gs.1':'Morning','gs.2':'Midday','gs.3':'Flexible','gb.golfers':'Number of golfers','gb.from':'Guests from','gf.other':'Other',
  'gb.transport':'Add Cabin Trans transport','gb.car':'Vehicle','gb.namePh':'As shown on your ID','gb.notePh':'e.g. flight number, spa or dinner add-on, club rental',
  'gb.submit':'Send via WhatsApp','gb.submitNote':'Our team will send the quote and confirm availability on WhatsApp.',
  'gb.okH':'Request sent','gb.okP':'Your booking details are ready in WhatsApp. If it did not open, use the button below.','gb.again':'Book again',
  'to.kick':'05 · More Tours','to.h2':'Private tours <span class="hl">with an exclusive fleet</span>',
  'to.p':'Plan family holidays, company outings, and school visits beyond golf. With clean Cabin Trans vehicles and experienced chauffeurs, every destination is a chance to be inspired and come back refreshed for the daily routine and pressures of work.',
  'to.note':'Only need an airport transfer or a city tour?','to.noteLink':'See rental services',
  'hw.kick':'05 · How to Book','hw.h2':'Four steps <span class="hl">to the tee box</span>',
  'hw.p':'A clear booking process from the start. You always know your slot status and full costs before you pay.',
  'hw.s1':'Pick a package','hw.s1p':'Choose a package, arrival date and number of golfers through the form or WhatsApp.',
  'hw.s2':'Receive your quote','hw.s2p':'Our team checks tee time and hotel availability, then sends a full quote.',
  'hw.s3':'Lock it in','hw.s3p':'A down payment secures your slot, followed by written confirmation.',
  'hw.s4':'Play golf','hw.s4p':'Your chauffeur arrives on time. You focus on your game, we handle the rest.',
  'fq.kick':'FAQ','fq.h2':'Before you <span class="hl">tee off</span>','fq.p':'Can\'t find what you need? Ask our team directly on WhatsApp.',
  'fq.q1':'What does one flight mean?','fq.a1':'A flight is one playing group of up to four golfers sharing a tee time. For larger groups, you can book several flights at once.',
  'fq.q2':'Can the courses in a package be changed?','fq.a2':'Yes. Any course in a package can be swapped for an alternative on request, subject to tee time availability.',
  'fq.q3':'Can you pick us up from the airport or the Whoosh station?','fq.a3':'Yes. We pick you up at Soekarno-Hatta Airport, a Whoosh station or your hotel in Jakarta and Bandung.',
  'fq.q4':'What if it rains or our plans change?','fq.a4':'Rescheduling follows each course\'s own policy. We will share the details when we confirm your booking.',
  'fq.q5':'Do you welcome international guests?','fq.a5':'Yes. We host guests from Malaysia, Singapore, and beyond, with communication in English.',
  'nav.contactUs':'Contact Us','nav.golf':'Golf','nav.tour2':'Tours','nav.seeTours':'View Packages',
  'to.note2':'Looking for golf packages?','to.noteLink2':'Visit the Golf page',
  'tv.eyebrow':'Tours &amp; Travel · Bandung','tv.h1':'Discover <em>every corner of West Java</em>','tv.lead':'We handle the logistics and the itinerary on a comfortable fleet, so you can focus on the best moments.',
  'tv.desc':'Tailor your family holiday, company gathering, school study tour, or community trip. Every journey is run with our fleet and professional chauffeurs, with flexible pickup from the airport, Whoosh station, or your hotel.',
  'tv.cta1':'View Tour Packages','tv.cta2':'Plan a Route','tv.t1':'Our own fleet','tv.t2':'Itineraries built around you','tv.t3':'Airport &amp; Whoosh pickup',
  'tv.badge':'Private<br>&amp; Group','tv.badgeSub':'For families, offices, and schools.',
  'tw.kick':'02 · How to Book','tw.h2':'Four steps <span class="hl">to your journey</span>','tw.p':'Tell us your plans and we will put together the route and details. You always know the cost before you pay.',
  'tw.s1':'Share your plans','tw.s1p':'Dates, destination, and group size, via WhatsApp.','tw.s2':'Get a quote','tw.s2p':'A clear itinerary and cost breakdown, adjustable to your needs.',
  'tw.s3':'Lock it in','tw.s3p':'A down payment secures your vehicle and dates.','tw.s4':'Set off','tw.s4p':'Your chauffeur arrives on time. We handle the rest.',
  'lpm.h1':'Arrive<br>Exceptionally','lpm.h1b':'Arrive Exceptionally','lpm.tGolf':'Tee times at selected Bandung courses','lpm.tTour':'Private and group journeys','lpm.tRent':'A premium fleet with chauffeurs',
  'lpm.cGolf':'Golf in the Bandung highlands','lpm.cTour':'Journeys designed around you','lpm.cRent':'A premium fleet, professional chauffeurs','lpm.discover':'Discover',
  'ft.about':'About Us','ft.book':'Book Online','ft.cr':'Photo credits','ft.note':'Final prices are confirmed by our team.'
};

/* teks yang dipakai JS */
var T = {
  id:{
    all:'Semua', anyCar:'Semua armada', seats:'org', pass:'penumpang', day:'hari', days:'hari', from:'Mulai dari', perDay:'/ hari', book:'Pesan',
    cap:'Kapasitas', ciri:'Ciri', fit:'Cocok untuk', bookSvc:'Pesan layanan ini', incl:'Termasuk', sig:'Paket Unggulan', ask:'Tanya paket ini', waTour:'Halo Cabin Trans, saya tertarik dengan paket {p}. Boleh minta info lebih lanjut?',
    tPick:'Pilih dulu satu armada.', tDates:'Lengkapi tanggal jemput dan selesai.', tOrder:'Tanggal selesai harus setelah tanggal jemput.', tName:'Lengkapi nama dan nomor WhatsApp yang valid.', copied:'Disalin', copiedBtn:'Tersalin',
    dur:'Durasi', sSvc:'Layanan', sUse:'Penggunaan', withDrv:'Dengan chauffeur', selfDrv:'Lepas kunci', sStart:'Jemput', sEnd:'Selesai', sLoc:'Titik jemput', sBy:'Pemesan', sPax:'Jumlah tamu', sNote:'Catatan', sUnit:'Unit', sDrv:'Chauffeur', total:'Total estimasi',
    waHi:'Halo Cabin Trans, saya mau konfirmasi reservasi:', waCode:'Kode', waCar:'Armada', waName:'Nama', waGeneral:'Halo Cabin Trans, saya mau konsultasi perjalanan.',
    crAll:'Semua', holes:'hole', par:'par', since:'sejak', opened:'dibuka', bookTee:'Pesan Tee Time', askBtn:'Tanya', pkgSig:'Paling diminati', pkgBook:'Pesan paket', pkgAsk:'Tanya admin', anyCourse:'Belum tahu, minta rekomendasi', soon:'Segera hadir', viewCourse:'Lihat lapangan', fromP:'Mulai dari',
    golfer:'golfer', golfers:'golfer', flight:'flight', flights:'flight', group:'rombongan', gNeed:'Lengkapi tanggal main, nama, dan nomor WhatsApp yang valid.',
    waGolfHi:'Halo Cabin Trans, saya mau pesan golf:', gTFlight:'Tiket flight', gTPkg:'Paket golf', wType:'Jenis', wPkg:'Paket', wCourse:'Lapangan', wDate:'Tanggal main', wSession:'Sesi', wGolfers:'Jumlah golfer', wFrom:'Asal', wTransport:'Transport', wNo:'Tidak perlu', wNote:'Catatan',
    waAskCourse:'Halo Cabin Trans, saya ingin tanya tee time di {c}.', waAskPkg:'Halo Cabin Trans, saya ingin tanya harga paket {p}.',
    locale:'id-ID', title:'Cabin Trans · Luxury Fleet, Exceptional Service',
    desc:'Cabin Trans (PT. Cakra Bintang Transindo): rental mobil mewah dan city tour Bandung dengan pelayanan premium dan profesional. Alphard, Innova Zenix, Hiace Premio.'
  },
  en:{
    all:'All', anyCar:'Any vehicle', seats:'seats', pass:'passengers', day:'day', days:'days', from:'From', perDay:'/ day', book:'Book',
    cap:'Capacity', ciri:'Highlights', fit:'Ideal for', bookSvc:'Book this service', incl:'Included', sig:'Signature Trip', ask:'Ask about this trip', waTour:'Hello Cabin Trans, I am interested in the {p} package. Could you share more details?',
    tPick:'Please choose a vehicle first.', tDates:'Please fill in both the pickup and end dates.', tOrder:'The end date must be after the pickup date.', tName:'Please enter your name and a valid WhatsApp number.', copied:'Copied', copiedBtn:'Copied',
    dur:'Duration', sSvc:'Service', sUse:'Usage', withDrv:'With chauffeur', selfDrv:'Self-drive', sStart:'Pickup', sEnd:'Ends', sLoc:'Pickup point', sBy:'Booked by', sPax:'Guests', sNote:'Notes', sUnit:'Vehicle', sDrv:'Chauffeur', total:'Estimated total',
    waHi:'Hello Cabin Trans, I would like to confirm my booking:', waCode:'Code', waCar:'Vehicle', waName:'Name', waGeneral:'Hello Cabin Trans, I would like some help planning a trip.',
    crAll:'All', holes:'holes', par:'par', since:'since', opened:'opened', bookTee:'Book Tee Time', askBtn:'Ask', pkgSig:'Most popular', pkgBook:'Book package', pkgAsk:'Ask us', anyCourse:'Not sure yet, recommend one', soon:'Coming soon', viewCourse:'View course', fromP:'From',
    golfer:'golfer', golfers:'golfers', flight:'flight', flights:'flights', group:'group', gNeed:'Please fill in the date of play, your name, and a valid WhatsApp number.',
    waGolfHi:'Hello Cabin Trans, I would like to book golf:', gTFlight:'Tee time only', gTPkg:'Golf package', wType:'Type', wPkg:'Package', wCourse:'Course', wDate:'Date of play', wSession:'Session', wGolfers:'Golfers', wFrom:'From', wTransport:'Transport', wNo:'Not needed', wNote:'Notes',
    waAskCourse:'Hello Cabin Trans, I would like to ask about tee times at {c}.', waAskPkg:'Hello Cabin Trans, I would like a price for the {p} package.',
    locale:'en-GB', title:'Cabin Trans · Luxury Fleet, Exceptional Service',
    desc:'Cabin Trans (PT. Cakra Bintang Transindo): luxury car rental and city tours in Bandung with premium, professional service. Alphard, Innova Zenix, Hiace Premio.'
  }
};
function t(k){var v=T[LANG][k];return v===undefined?T.id[k]:v;}
function L(o){return (o && typeof o==='object') ? (o[LANG]||o.id) : o;}

/* ================= DATA ================= */
var CARS = [
  {id:'alphard', name:'Toyota Alphard', cat:'Premium', seat:'7', price:5500000, img:'assets/alphard.webp',
   kelas:{id:'Kelas Eksekutif',en:'Executive Class'}, ciri:{id:'Captain seat, kabin senyap',en:'Captain seats, whisper-quiet cabin'}, cocok:{id:'Tamu VIP, direksi',en:'VIP guests, senior executives'}},
  {id:'zenix', name:'Toyota Innova Zenix', cat:'MPV', seat:'7', price:1000000, img:'assets/zenix.webp',
   kelas:{id:'Premium Keluarga',en:'Premium Family'}, ciri:{id:'Modern dan irit',en:'Modern and fuel-efficient'}, cocok:{id:'Keluarga, wisata kota',en:'Families, city tours'}},
  {id:'premio', name:'Toyota Hiace Premio Luxury', cat:'Van', seat:'9-10', price:1500000, img:'assets/premio.webp',
   kelas:{id:'Eksekutif & Grup',en:'Executive & Group'}, ciri:{id:'Van premium, kabin luas dan tenang',en:'Premium van with a spacious, quiet cabin'}, cocok:{id:'Rombongan, korporat, tur',en:'Groups, corporate travel, tours'}},
  {id:'innova', name:'Toyota Innova Reborn', cat:'MPV', seat:'7', price:950000, img:'assets/innova.webp',
   kelas:{id:'Keluarga & Dinas',en:'Family & Business'}, ciri:{id:'Tangguh dan lega',en:'Rugged and roomy'}, cocok:{id:'Keluarga, dinas, luar kota',en:'Families, business trips, out-of-town travel'}},
  {id:'hiace', name:'Toyota Hiace Commuter', cat:'Van', seat:'9-10', price:1400000, img:'assets/hiace.webp',
   kelas:{id:'Rombongan',en:'Group Travel'}, ciri:{id:'Kabin luas, bagasi lega',en:'Spacious cabin, ample luggage room'}, cocok:{id:'Rombongan, wisata',en:'Groups, sightseeing'}}
];
var CATS = ['Semua','Premium','MPV','Van'];

var SERVICES = [
  {id:'airport', no:'01', title:'Executive Airport Transfer', tag:'VVIP Arrival & Departure', img:'assets/svc-airport.jpg',
   desc:{id:'Penjemputan dan pengantaran VIP di bandara, tepat waktu, lengkap dengan penanganan bagasi.',en:'VIP airport pickups and drop-offs, always on time and complete with luggage handling.'},
   scope:{id:['Penjemputan dengan name board','Armada Alphard atau Innova Zenix','Penanganan bagasi','Chauffeur berseragam'],en:['Meet-and-greet with a name board','Alphard or Innova Zenix','Luggage handling','Uniformed chauffeur']},
   benefit:{id:'Pemantauan jadwal penerbangan dan refreshment di kabin. Tamu tiba dalam kondisi prima.',en:'Live flight tracking and in-car refreshments, so your guests arrive relaxed and refreshed.'}},
  {id:'citytour', no:'02', title:'Luxury City Tour', tag:'Personalized Itinerary', img:'assets/svc-citytour.jpg',
   desc:{id:'Wisata kota dengan rute pribadi, chauffeur terlatih, dan kabin yang selalu steril.',en:'Explore the city on your own private route, with a trained chauffeur and a cabin that is always sanitized.'},
   scope:{id:['Rute sesuai permintaan','Chauffeur terlatih','Sterilisasi kabin','Pendampingan concierge'],en:['Itinerary built around you','Trained chauffeur','Cabin sanitization','Concierge assistance']},
   benefit:{id:'Paket harian 12 atau 18 jam. Itinerary efisien, wisata kota nyaman tanpa repot.',en:'Full-day packages of 12 or 18 hours. An efficient itinerary for a relaxed, hassle-free day out.'}},
  {id:'corporate', no:'03', title:'Corporate Executive Mobility', tag:'Daily & Project Rent', img:'assets/svc-corporate.jpg',
   desc:{id:'Armada dedicated untuk mobilitas direksi dan tim, secara harian maupun per proyek.',en:'Dedicated vehicles for executives and their teams, available daily or per project.'},
   scope:{id:['Armada dedicated','Pengemudi terikat NDA','Unit cadangan siaga','Penagihan bulanan transparan'],en:['Dedicated fleet','NDA-bound drivers','Standby backup vehicle','Transparent monthly billing']},
   benefit:{id:'Dukungan siaga dan laporan perjalanan (trip log). Biaya terukur dan transparan.',en:'On-call support and detailed trip logs, with costs that stay predictable and transparent.'}}
];
var IC = {
  golf:'<path d="M12 18V3l7 3.5-7 3.5"/><path d="M8 18.5c-2.4.4-4 1.2-4 2 0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5c0-.8-1.6-1.6-4-2"/>',
  fish:'<path d="M6.5 12c3-5 9-6.5 13.5 0-4.5 6.5-10.5 5-13.5 0Z"/><path d="M6.5 12 2 8.5v7Z"/><circle cx="16" cy="11" r=".8" fill="currentColor"/>',
  group:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  family:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  grad:'<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"/>',
  mic:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 9h6M7 12h10"/>'
};
var TOURS = [
  {id:'golf', feat:true, name:'Golf Trip', ic:'golf', img:'assets/tour-golf.jpg',
   lead:{id:'Tee time beres, tamu tinggal main.',en:'Your tee time is sorted. All you do is play.'},
   desc:{id:'Trip sehari ke lapangan golf pilihan di Bandung Raya, Jatinangor, Bogor dan Sentul, hingga Jakarta. Kami atur jadwal main dan transportasi, sehingga Anda bisa fokus di lapangan.',
         en:'A day out at selected courses across Greater Bandung, Jatinangor, Bogor and Sentul, and Jakarta. We arrange your tee time and transport so you can focus on your game.'},
   incl:{id:['Mobil dan chauffeur pulang-pergi','Green fee (sudah termasuk caddie dan golf cart)','Antar ke restoran pilihan','Untuk satu flight (4 golfer)'],en:['Return transport with chauffeur','Green fee (caddie and golf cart included)','Rides to the restaurant of your choice','Sized for one flight of four golfers']},
   note:{id:'Belum termasuk tiket pesawat.',en:'Flights are not included.'}},
  {id:'fishing', feat:true, soon:true, fit:{id:'Komunitas mancing dan grup hingga 6 orang',en:'Fishing communities and groups of up to six'}, name:'Fishing Trip', ic:'fish', img:'assets/tour-fishing.jpg',
   lead:{id:'Mancing laut tanpa repot logistik.',en:'Deep-sea fishing, minus the logistics.'},
   desc:{id:'Berangkat ke spot mancing favorit di Pelabuhan Ratu, Ujung Genteng, atau Kepulauan Seribu. Kapal, kapten, dan umpan sudah kami siapkan, Anda cukup datang dan melempar kail.',
         en:'Head out to favourite fishing grounds at Pelabuhan Ratu, Ujung Genteng, or the Thousand Islands. The boat, captain, and bait are ready and waiting, so all you need to do is show up and cast.'},
   incl:{id:['Mobil dan chauffeur pulang-pergi','Kapal dan kapten berpengalaman','Umpan dan makan','Untuk grup hingga 6 orang'],en:['Return transport with chauffeur','Boat with an experienced captain','Bait and meals','For groups of up to six']},
   note:{id:'Jadwal menyesuaikan prakiraan cuaca laut.',en:'Departures follow the marine weather forecast.'}},
  {id:'opentrip', name:'Open Trip', ic:'group',
   desc:{id:'Bergabung dengan rombongan kecil ke destinasi wisata populer di Jawa Barat dengan jadwal keberangkatan tetap. Cara praktis berlibur tanpa harus mengumpulkan grup sendiri.',
         en:'Join a small group on a fixed-date trip to some of West Java\'s best-loved destinations. An easy way to travel without having to organise a group yourself.'},
   fit:{id:'Solo traveler, pasangan, dan rombongan kecil',en:'Solo travellers, couples, and small groups'}},
  {id:'private', name:'Private & Family Trip', ic:'family',
   desc:{id:'Perjalanan pribadi dengan itinerary yang disusun khusus untuk keluarga atau grup Anda. Waktu, rute, dan tempat makan mengikuti keinginan Anda, didampingi chauffeur yang paham rute.',
         en:'A private journey with an itinerary built around your family or group. You set the pace, the route, and the dining stops, with a chauffeur who knows the way.'},
   fit:{id:'Keluarga dan grup pribadi, termasuk tamu dari Malaysia dan Singapura',en:'Families and private groups, including guests from Malaysia and Singapore'}},
  {id:'outing', name:'Corporate Outing', ic:'brief',
   desc:{id:'Outing, gathering, dan team building kantor yang kami urus dari transportasi, venue, sampai rundown acara. Setiap program disusun dalam proposal sesuai jumlah peserta dan tujuan acara.',
         en:'Office outings, gatherings, and team-building days handled end to end, from transport and venue to the event rundown. Every programme is tailored in a proposal to your headcount and goals.'},
   fit:{id:'Perusahaan dan instansi',en:'Companies and institutions'}},
  {id:'study', name:'Study Tour', ic:'grad',
   desc:{id:'Kunjungan edukatif ke kampus, industri, museum, dan destinasi budaya, dengan armada yang aman dan pendamping selama perjalanan. Jadwal disesuaikan dengan kalender akademik.',
         en:'Educational visits to campuses, industries, museums, and cultural sites, with safe vehicles and an escort throughout. Scheduling works around your academic calendar.'},
   fit:{id:'Sekolah, kampus, dan lembaga pendidikan',en:'Schools, universities, and educational institutions'}},
  {id:'mice', name:'MICE', ic:'mic',
   desc:{id:'Dukungan transportasi dan perjalanan untuk meeting, insentif, konferensi, dan pameran. Antar-jemput peserta terjadwal, beberapa armada berjalan paralel, dan koordinasi real-time dengan panitia.',
         en:'Transport and travel support for meetings, incentives, conferences, and exhibitions, with scheduled delegate shuttles, multiple vehicles running in parallel, and real-time coordination with organisers.'},
   fit:{id:'Penyelenggara acara dan korporat',en:'Event organisers and corporates'}}
];
var SVC_OPTS = SERVICES.map(function(s){return {id:s.id,label:{id:s.title,en:s.title}};})
  .concat(TOURS.map(function(x){return {id:x.id,label:{id:x.name,en:x.name}};}))
  .concat([{id:'daily',label:{id:'Sewa Harian',en:'Daily Rental'}}]);
var DURS = [1,2,3,5,7];

var I = {
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

function $(id){return document.getElementById(id);}
function rupiah(n){return 'Rp'+n.toLocaleString('id-ID');}
function carById(id){return CARS.filter(function(c){return c.id===id;})[0]||null;}
function svcLabel(id){var s=SVC_OPTS.filter(function(x){return x.id===id;})[0];return s?L(s.label):'';}
function opt(v,txt,sel){return '<option value="'+v+'"'+(sel?' selected':'')+'>'+txt+'</option>';}
function nDays(n){return n+' '+(n===1?t('day'):t('days'));}

/* ================= RENDER ================= */
function renderServices(){
  $('svcGrid').innerHTML = SERVICES.map(function(s){
    return '<article class="svc">'+
      '<div class="svc-img"><img src="'+s.img+'" alt="'+s.title+'" loading="lazy"><span class="svc-no">'+s.no+'</span></div>'+
      '<div class="svc-body">'+
        '<span class="svc-tag">'+s.tag+'</span>'+
        '<h3>'+s.title+'</h3>'+
        '<p class="svc-desc">'+L(s.desc)+'</p>'+
        '<ul class="svc-scope">'+L(s.scope).map(function(x){return '<li>'+I.check+x+'</li>';}).join('')+'</ul>'+
        '<p class="svc-benefit">'+L(s.benefit)+'</p>'+
        '<button class="btn btn-out btn-sm" onclick="bookService(\''+s.id+'\')">'+t('bookSvc')+I.arrow+'</button>'+
      '</div></article>';
  }).join('');
}

function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
/* ================= GOLF ================= */
var REGIONS = [
  {id:'all', label:{id:'Semua',en:'All'}},
  {id:'utara', label:{id:'Bandung Utara',en:'North Bandung'}},
  {id:'barat', label:{id:'Bandung Barat',en:'West Bandung'}},
  {id:'timur', label:{id:'Bandung Timur',en:'East Bandung'}},
  {id:'bogor', label:{id:'Bogor',en:'Bogor'}},
  {id:'jakarta', label:{id:'Jakarta & Tangerang',en:'Jakarta & Tangerang'}},
  {id:'johor', label:{id:'Johor, Malaysia',en:'Johor, Malaysia'}}
];
var COURSES = [
  {id:'parahyangan', name:'Parahyangan Golf', short:'PG', region:'barat', holes:18, par:72, year:2018, yk:'opened',
   area:{id:'Padalarang, Bandung Barat',en:'Padalarang, West Bandung'},
   dist:{id:'± 40 menit dari pusat Bandung',en:'About 40 minutes from central Bandung'},
   desc:{id:'Lapangan championship karya Bob Moore (JMP Golf Design) yang dibuka pada 2018. Membentang dari lembah hingga perbukitan di tepi Danau Saguling, dengan tujuh jembatan yang melintasi teluk danau.',
         en:'A championship course by Bob Moore of JMP Golf Design, opened in 2018. It runs from valley to hillside along the shores of Lake Saguling, with seven bridges spanning the lake\'s bays.'},
   hl:{id:['Panjang 7.298 yard','Pemandangan Danau Saguling','Clubhouse luas, restoran & spa'],en:['7,298 yards','Lake Saguling views','Spacious clubhouse, dining & spa']}},
  {id:'dago-heritage', name:'Dago Heritage 1917', short:'DH', region:'utara', holes:18, par:70, year:1917, yk:'since',
   area:{id:'Dago, Bandung Utara',en:'Dago, North Bandung'},
   dist:{id:'± 20 menit dari pusat kota',en:'About 20 minutes from the city centre'},
   desc:{id:'Lapangan ikonik sejak 1917 di Dago Atas (18 hole, par 70, ±5.677 yard). Menyuguhkan hawa pegunungan (950–1.065 mdpl), rimbunan pinus, dan kontur berbukit yang menguji ketepatan pukulan.',
         en:'An iconic course in upper Dago since 1917 (18 holes, par 70, about 5,677 yards), with cool mountain air at 950–1,065 metres, stands of pine, and hilly terrain that tests every shot.'},
   hl:{id:['±5.677 yard','Ketinggian 950–1.065 mdpl','Rimbunan pinus, kontur berbukit'],en:['About 5,677 yards','950–1,065 m above sea level','Pine-lined, hilly terrain']}},
  {id:'mountain-view', name:'Mountain View Golf Club', short:'MV', region:'utara', holes:18, par:72, year:2001, yk:'opened',
   area:{id:'Dago Pakar, Bandung Utara',en:'Dago Pakar, North Bandung'},
   dist:{id:'± 20 menit dari pusat kota',en:'About 20 minutes from the city centre'},
   desc:{id:'Dirancang Peter Thomson dan Ross Perrett, lapangan perbukitan ini mengutamakan akurasi dibanding jarak. Sebagian besar par 4 berbentuk dogleg, dengan latar pegunungan di sekelilingnya.',
         en:'Designed by Peter Thomson and Ross Perrett, this hillside course rewards accuracy over distance. Most of the par 4s are doglegs, set against the surrounding mountains.'},
   hl:{id:['Desain Peter Thomson','Tantangan risk and reward','Driving range'],en:['Peter Thomson design','Risk-and-reward layout','Driving range']}},
  {id:'poltak', name:'Poltak Golf', short:'PL', region:'utara', holes:null, par:null, year:null,
   area:{id:'Lembang, Bandung Barat',en:'Lembang, West Bandung'},
   dist:{id:'Kawasan dataran tinggi Lembang',en:'In the Lembang highlands'},
   desc:{id:'Lapangan di dataran tinggi Lembang dengan udara sejuk dan suasana hijau khas Bandung utara. Pilihan yang tenang untuk sesi golf santai, dekat dengan destinasi wisata Lembang.',
         en:'A course in the cool Lembang highlands, wrapped in the greenery of north Bandung. A quiet choice for a relaxed round, close to Lembang\'s popular attractions.'},
   hl:{id:['Udara sejuk dataran tinggi','Dekat wisata Lembang','Suasana tenang'],en:['Cool highland air','Close to Lembang attractions','Quiet setting']}},
  {id:'giri-gahana', name:'Bandung Giri Gahana', short:'GG', region:'timur', holes:18, par:72, year:1989, yk:'opened',
   area:{id:'Jatinangor, Sumedang',en:'Jatinangor, Sumedang'},
   dist:{id:'± 45 menit via Tol Padaleunyi',en:'About 45 minutes via the Padaleunyi toll road'},
   desc:{id:'Karya Michael Coates & Associates di ketinggian sekitar 900 mdpl. Terdiri dari dua sembilan hole: Giri yang rindang dengan fairway lebar, dan Gahana dengan kontur naik turun yang dramatis. Fairway dan green memakai rumput bent.',
         en:'A Michael Coates & Associates design at around 900 metres above sea level, with two nines: the tree-lined Giri with generous fairways, and the Gahana with dramatic elevation changes. Fairways and greens are bent grass.'},
   hl:{id:['7.176 yard dari tee championship','Rumput bent','Resort di puncak bukit'],en:['7,176 yards from the back tees','Bent grass','Hilltop resort']}},
  {id:'riverside', name:'Riverside Golf Club', short:'RS', region:'bogor', holes:18, par:72, year:1994, yk:'opened',
   area:{id:'Cimanggis, Bogor',en:'Cimanggis, Bogor'},
   dist:{id:'± 1 jam dari Jakarta',en:'About 1 hour from Jakarta'},
   desc:{id:'Lapangan pertama rancangan Greg Norman di Indonesia, dibuka 1994 dan membentang di sepanjang Sungai Cikeas. Dikenal menantang, dengan par 3 yang melintasi air dan beberapa dogleg panjang.',
         en:'Greg Norman\'s first course in Indonesia, opened in 1994 along the Cikeas River. Known as a challenge, with par 3s played over water and several long doglegs.'},
   hl:{id:['Desain Greg Norman','Di tepi Sungai Cikeas','Lapangan menantang'],en:['Greg Norman design','Along the Cikeas River','A real challenge']}},
  {id:'rancamaya', name:'Rancamaya Golf & Country Club', short:'RM', region:'bogor', holes:18, par:72, year:1995, yk:'opened',
   area:{id:'Ciawi, Bogor',en:'Ciawi, Bogor'},
   dist:{id:'± 20 menit dari pusat Bogor',en:'About 20 minutes from central Bogor'},
   desc:{id:'Lapangan rancangan Ted Robinson di kawasan Rancamaya, dibuka 1995. Dibangun di atas kontur alami, dengan pemandangan Gunung Salak dan udara sejuk khas dataran tinggi Bogor.',
         en:'A Ted Robinson design in the Rancamaya estate, opened in 1995. Built on natural terrain, with views of Mount Salak and the cool air of the Bogor highlands.'},
   hl:{id:['Desain Ted Robinson','Pemandangan Gunung Salak','Udara sejuk dataran tinggi'],en:['Ted Robinson design','Mount Salak views','Cool highland air']}},
  {id:'sentul-highlands', name:'Sentul Highlands Golf Club', short:'SH', region:'bogor', holes:18, par:72, year:1997, yk:'opened',
   area:{id:'Sentul City, Bogor',en:'Sentul City, Bogor'},
   dist:{id:'± 1 jam dari Jakarta lewat Tol Jagorawi',en:'About 1 hour from Jakarta via the Jagorawi toll road'},
   desc:{id:'Satu-satunya lapangan rancangan Gary Player di kawasan Bogor, dibuka 1997 di Sentul City. Green dibangun dengan standar USGA, dikelilingi panorama lembah dan perbukitan.',
         en:'The only Gary Player course in the Bogor area, opened in 1997 in Sentul City. Greens are built to USGA standards, surrounded by valley and hill views.'},
   hl:{id:['Desain Gary Player','Green standar USGA','Panorama perbukitan'],en:['Gary Player design','USGA-standard greens','Hillside views']}},
  {id:'rainbow-hills', name:'Rainbow Hills Golf Club', short:'RH', region:'bogor', holes:27, par:72, year:1995, yk:'opened',
   area:{id:'Cijayanti, Babakan Madang, Bogor',en:'Cijayanti, Babakan Madang, Bogor'},
   dist:{id:'± 45 menit dari pusat Bogor',en:'About 45 minutes from central Bogor'},
   desc:{id:'Lapangan pegunungan 27 hole rancangan JMP Golf Design. 18 hole pertama dibuka 1995 di perbukitan Bogor, lalu dilengkapi nine ketiga, Stone Hills, karya Robert Moore Jr. Udaranya sejuk dan suasananya tenang.',
         en:'A 27-hole mountain course by JMP Golf Design. The first 18 holes opened in 1995 in the Bogor hills, later joined by a third nine, Stone Hills, by Robert Moore Jr. Cool air and a quiet setting.'},
   hl:{id:['27 hole di pegunungan','Desain JMP Golf Design','Udara sejuk, suasana tenang'],en:['27 mountain holes','JMP Golf Design','Cool air, quiet setting']}},
  {id:'sedayu-indo-golf', name:'Sedayu Indo Golf', short:'SI', region:'jakarta', holes:18, par:72, year:2022, yk:'opened',
   area:{id:'Pantai Indah Kapuk (PIK), Jakarta Utara',en:'Pantai Indah Kapuk (PIK), North Jakarta'},
   dist:{id:'Dekat Bandara Soekarno-Hatta',en:'Close to Soekarno-Hatta Airport'},
   desc:{id:'Lapangan 18 hole rancangan Nicklaus Design di pulau reklamasi kawasan PIK, dengan pemandangan laut di banyak hole. Perpaduan karakter links dan parkland, rumput Paspalum Supreme, dan lokasi yang dekat Bandara Soekarno-Hatta.',
         en:'An 18-hole Nicklaus Design course on a reclaimed island in the PIK area, with sea views on many holes. It blends links and parkland character on Paspalum Supreme grass, close to Soekarno-Hatta Airport.'},
   hl:{id:['Desain Jack Nicklaus','Pemandangan laut','Dekat Bandara Soekarno-Hatta'],en:['Jack Nicklaus design','Sea views','Near Soekarno-Hatta Airport']}},
  {id:'suvarna-jakarta', name:'Suvarna Jakarta Golf Club', short:'SJ', region:'jakarta', holes:27, par:72, year:2018, yk:'opened',
   area:{id:'Halim Perdanakusuma, Jakarta Timur',en:'Halim Perdanakusuma, East Jakarta'},
   dist:{id:'Di dalam kota Jakarta, bersebelahan dengan Royale Jakarta',en:'Within Jakarta, next to Royale Jakarta'},
   desc:{id:'Lapangan 27 hole (tiga lapangan 9 hole) rancangan Bob Moore dari JMP Golf Design, dibuka 2018 di bekas lapangan Halim 2. Bergaya links dengan bunker strategis, aliran air, dan pepohonan mahoni yang rindang.',
         en:'A 27-hole course (three nines) by Bob Moore of JMP Golf Design, opened in 2018 on the former Halim 2 site. Links-style golf with strategic bunkers, streams and mature mahogany trees.'},
   hl:{id:['27 hole, tiga lapangan 9 hole','Desain Bob Moore, JMP','Bergaya links di tengah kota'],en:['27 holes, three nines','Bob Moore, JMP design','Links style in the city']}},
  {id:'royale-jakarta', name:'Royale Jakarta Golf Club', short:'RJ', region:'jakarta', holes:27, par:72, year:2008, yk:'opened',
   area:{id:'Halim Perdanakusuma, Jakarta Timur',en:'Halim Perdanakusuma, East Jakarta'},
   dist:{id:'± 15 menit dari pusat Jakarta',en:'About 15 minutes from central Jakarta'},
   desc:{id:'Kompleks 27 hole (tiga lapangan 9 hole) rancangan Bob Moore Jr. dan JMP Design, dibuka 2008. Rumput Paspalum dari tee sampai green dengan danau di sekelilingnya, dan pernah menjadi tuan rumah Indonesian Masters.',
         en:'A 27-hole complex (three nines) by Bob Moore Jr. and JMP Design, opened in 2008. Paspalum grass from tee to green, lakes throughout, and a former host of the Indonesian Masters.'},
   hl:{id:['27 hole, tiga lapangan 9 hole','Tuan rumah Indonesian Masters','Dekat pusat Jakarta'],en:['27 holes, three nines','Indonesian Masters host','Close to central Jakarta']}},
  {id:'gading-raya', name:'Gading Raya Golf & Club', short:'GR', region:'jakarta', holes:18, par:72, year:1996, yk:'opened',
   area:{id:'Gading Serpong, Tangerang',en:'Gading Serpong, Tangerang'},
   dist:{id:'± 30 sampai 40 menit dari pusat Jakarta',en:'About 30 to 40 minutes from central Jakarta'},
   desc:{id:'Lapangan parkland rancangan Graham Marsh di tengah kawasan Gading Serpong. Fairway lebar dan par 3 berjarak menengah membuatnya nyaman untuk golfer berbagai level, dengan dua nine yang berawal dan berakhir di clubhouse.',
         en:'A Graham Marsh parkland course in the heart of Gading Serpong. Wide fairways and mid-length par 3s suit golfers of every level, with two nines that start and finish at the clubhouse.'},
   hl:{id:['Desain Graham Marsh','Fairway lebar, ramah semua level','Akses tol dari Jakarta'],en:['Graham Marsh design','Wide, friendly fairways','Toll road access from Jakarta']}},
  {id:'palm-resort', name:'Palm Resort Golf & Country Club', short:'PR', region:'johor', holes:54, par:72, year:1994, yk:'opened',
   area:{id:'Senai, Johor Bahru, Malaysia',en:'Senai, Johor Bahru, Malaysia'},
   dist:{id:'± 5 menit dari Bandara Senai',en:'About 5 minutes from Senai Airport'},
   desc:{id:'Resor golf 54 hole dengan tiga lapangan 18 hole: Allamanda, Cempaka, dan Melati, rancangan Hiromasa Inagawa. Pernah menjadi tuan rumah Davidoff Nations Cup dan Johnnie Walker Super Tour, lengkap dengan hotel di dalam resor.',
         en:'A 54-hole resort with three 18-hole courses, Allamanda, Cempaka and Melati, designed by Hiromasa Inagawa. It has hosted the Davidoff Nations Cup and the Johnnie Walker Super Tour, with an on-site hotel.'},
   hl:{id:['54 hole, 3 lapangan','Dekat Bandara Senai','Hotel di dalam resor'],en:['54 holes, 3 courses','Near Senai Airport','On-site resort hotel']}}
];
var PKGS = [
  {id:'bogor-swing', sig:true, price:{twin:528,single:641}, cat:'bogor', img:'assets/paket/bogor-swing-cover.jpg', poster:true, imgM:'assets/paket/bogor-swing-mobile.jpg', imgF:'assets/paket/bogor-swing-feature.jpg', ic:'car,flag,hotel', name:'Bogor Swing',
   dur:{id:'4 hari 3 malam · 4 ronde',en:'4 days 3 nights · 4 rounds'}, loc:{id:'Jakarta · Bogor',en:'Jakarta · Bogor'},
   desc:{id:'Satu ronde di Jakarta dan tiga ronde di lapangan Bogor, dengan waktu santai di antara jadwal golf.',en:'One round in Jakarta and three on Bogor courses, with free time between games.'},
   days:[{id:['Tiba di Bandara Soekarno-Hatta','Tee off di Sedayu Indo Golf, Royale Jakarta, atau Gading Raya','Antar ke Bogor setelah golf','Antar makan malam (opsional)','Check-in Hotel Santika bintang 4 atau setara'],en:['Arrive at Soekarno-Hatta Airport','Tee off at Sedayu Indo Golf, Royale Jakarta or Gading Raya','Transfer to Bogor after golf','Dinner transfer (optional)','Check in at a 4-star Santika hotel or similar']},
         {id:['Sarapan di hotel','Tee off pagi di Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Kembali ke hotel, waktu bebas','Antar makan malam (opsional)'],en:['Breakfast at the hotel','Morning tee off at Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','Back to the hotel, free time','Dinner transfer (optional)']},
         {id:['Sarapan di hotel','Check-out pagi','Tee off pagi di Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Kembali ke hotel setelah golf, waktu bebas','Antar makan malam (opsional)'],en:['Breakfast at the hotel','Early check-out','Early morning tee off at Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','Back to the hotel after golf, free time','Dinner transfer (optional)']},
         {id:['Sarapan dan check-out pagi','Tee off pagi di Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Antar ke Bandara Soekarno-Hatta setelah golf (penerbangan malam)'],en:['Breakfast and early check-out','Early morning tee off at Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','Transfer to Soekarno-Hatta Airport after golf (late flight)']}],
   inc:{id:['Green fee 4 ronde','Hotel Santika bintang 4 atau setara dengan sarapan, 3 malam','Transport dari tiba sampai pulang'],en:['Green fees for 4 rounds','4-star Santika hotel or similar with breakfast, 3 nights','Transport from arrival to return']},
   incl:{id:['Hari 1: Sedayu Indo Golf, Royale Jakarta, atau Gading Raya','Hari 2 sampai 4: Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Hotel Santika bintang 4 atau setara, dengan sarapan'],
         en:['Day 1: Sedayu Indo Golf, Royale Jakarta or Gading Raya','Days 2 to 4: Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','4-star Santika hotel or similar, with breakfast']}},
  {id:'bogor-classic', price:{twin:428,single:503}, cat:'bogor', img:'assets/paket/bogor-classic-cover.jpg', poster:true, imgM:'assets/paket/bogor-classic-mobile.jpg', ic:'car,flag,hotel', name:'Bogor Classic',
   dur:{id:'3 hari 2 malam · 3 ronde',en:'3 days 2 nights · 3 rounds'}, loc:{id:'Jakarta · Bogor',en:'Jakarta · Bogor'},
   desc:{id:'Satu ronde di Jakarta dan dua ronde di Bogor, dengan waktu santai di sela permainan.',en:'One round in Jakarta and two in Bogor, with free time between games.'},
   days:[{id:['Tiba di Bandara Soekarno-Hatta','Tee off di Sedayu Indo Golf, Royale Jakarta, atau Gading Raya','Antar ke Bogor setelah golf','Antar makan malam (opsional)','Check-in Hotel Santika bintang 4 atau setara'],en:['Arrive at Soekarno-Hatta Airport','Tee off at Sedayu Indo Golf, Royale Jakarta or Gading Raya','Transfer to Bogor after golf','Dinner transfer (optional)','Check in at a 4-star Santika hotel or similar']},
         {id:['Sarapan di hotel','Tee off pagi di Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Kembali ke hotel, waktu bebas','Antar makan malam (opsional)'],en:['Breakfast at the hotel','Morning tee off at Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','Back to the hotel, free time','Dinner transfer (optional)']},
         {id:['Sarapan dan check-out pagi','Tee off pagi di Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Antar ke Bandara Soekarno-Hatta setelah golf (penerbangan malam)'],en:['Breakfast and early check-out','Morning tee off at Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','Transfer to Soekarno-Hatta Airport after golf (late flight)']}],
   inc:{id:['Green fee 3 ronde','Hotel Santika bintang 4 atau setara dengan sarapan, 2 malam','Transport dari tiba sampai pulang'],en:['Green fees for 3 rounds','4-star Santika hotel or similar with breakfast, 2 nights','Transport from arrival to return']},
   incl:{id:['Hari 1: Sedayu Indo Golf, Royale Jakarta, atau Gading Raya','Hari 2 dan 3: Riverside, Rancamaya, Sentul Highlands, atau Rainbow Hills','Hotel Santika bintang 4 atau setara, dengan sarapan'],
         en:['Day 1: Sedayu Indo Golf, Royale Jakarta or Gading Raya','Days 2 and 3: Riverside, Rancamaya, Sentul Highlands or Rainbow Hills','4-star Santika hotel or similar, with breakfast']}},
  {id:'bandung-whoosh', price:{twin:571,single:684,surch:62}/* poster: SGD 737 / 883 / 80, kurs 14.250/18.400 */, cat:'bandung', img:'assets/paket/bandung-whoosh-cover.jpg', poster:true, imgM:'assets/paket/bandung-whoosh-mobile.jpg', ic:'car,flag,hotel,train', name:'Bandung Whoosh',
   dur:{id:'4 hari 3 malam · 4 ronde',en:'4 days 3 nights · 4 rounds'}, loc:{id:'Jakarta · Bandung',en:'Jakarta · Bandung'},
   desc:{id:'Satu ronde di Jakarta, lalu naik Whoosh ke Bandung untuk tiga ronde di lapangan bersejarah dan dataran tinggi.',en:'One round in Jakarta, then the Whoosh to Bandung for three rounds on heritage and highland courses.'},
   days:[{id:['Tiba di Bandara Soekarno-Hatta, tee off di Suvarna Jakarta Golf Club atau Royale Jakarta Golf Club','Naik Whoosh ke Bandung setelah golf','Antar ke Hotel Santika (Bandung) atau setara, lalu antar makan malam (opsional)'],en:['Arrive at Soekarno-Hatta Airport and tee off at Suvarna Jakarta Golf Club or Royale Jakarta Golf Club','Transfer to Bandung by Whoosh after golf','Transfer to Santika (Bandung) or equivalent, then to dinner (optional)']},
         {id:['Sarapan di hotel','Tee off pagi di Dago Heritage 1917','Kembali ke hotel setelah golf','Waktu bebas','Antar makan malam (opsional)'],en:['Breakfast at the hotel','Morning tee-off at Dago Heritage 1917','Return to the hotel after the game','Free time','Transfer to dinner (optional)']},
         {id:['Sarapan di hotel','Tee off pagi di Giri Gahana Jatinangor National Golf and Resort','Kembali ke hotel setelah golf','Antar makan malam (opsional)'],en:['Breakfast at the hotel','Early-morning tee-off at Giri Gahana Jatinangor National Golf and Resort','Return to the hotel after the game','Transfer to dinner (optional)']},
         {id:['Sarapan di hotel','Check-out pagi','Tee off pagi di Parahyangan Golf','Antar ke Bandara Soekarno-Hatta setelah golf (penerbangan di atas pukul 19.00)'],en:['Breakfast at the hotel','Early check-out','Early-morning tee-off at Parahyangan Golf','Transfer to Soekarno-Hatta Airport after the game (late flight after 7 pm)']}],
   inc:{id:['Green fee 4 ronde','Hotel Santika atau setara dengan sarapan, 3 malam','Transport dari tiba sampai pulang, termasuk Whoosh Jakarta–Bandung'],en:['Green fees for 4 rounds','Santika hotel or equivalent with breakfast, 3 nights','Transport from arrival to return, including the Whoosh from Jakarta to Bandung']},
   incl:{id:['Hari 1: Suvarna Jakarta atau Royale Jakarta, lalu Whoosh ke Bandung','Hari 2 sampai 4: Dago Heritage 1917, Giri Gahana, Parahyangan Golf','Hotel Santika atau setara, dengan sarapan'],
         en:['Day 1: Suvarna Jakarta or Royale Jakarta, then the Whoosh to Bandung','Days 2 to 4: Dago Heritage 1917, Giri Gahana, Parahyangan Golf','Santika hotel or equivalent, with breakfast']}},
  {id:'corporate', off:true/* disembunyikan sementara 30 Des 2026: hapus off:true untuk menampilkan lagi */, cat:'corp', img:'assets/paket/corporate-golf-cover.jpg', poster:true, imgM:'assets/paket/corporate-golf-mobile.jpg', ic:'car,flag,group,proposal', name:'Corporate Golf Day',
   dur:{id:'Sesuai kebutuhan',en:'Tailored'}, loc:{id:'Lapangan pilihan',en:'Course of your choice'},
   desc:{id:'Hari golf atau mini turnamen untuk perusahaan, klien, dan relasi bisnis.',en:'A golf day or mini tournament for your company, clients and business partners.'},
   steps:{id:['Konsultasi kebutuhan acara dan jumlah peserta','Pilihan lapangan dan jadwal tee time','Transport rombongan Hiace Premio Luxury','Proposal dan penawaran khusus perusahaan'],en:['A consultation on your event and number of players','Course options and tee-time schedule','Group transport by Hiace Premio Luxury','A proposal and quote tailored to your company']},
   incl:{id:['Koordinasi lapangan dan tee time','Transport rombongan Hiace Premio Luxury','Beberapa flight sekaligus','Disusun per proposal'],
         en:['Course and tee-time coordination','Group transport by Hiace Premio Luxury','Several flights at once','Tailored by proposal']}}
];
PKGS=PKGS.filter(function(p){return !p.off;});

var GOLFERS = [['4','4'],['5-8','5–8'],['9-12','9–12'],['13+','13+']];
var GT = 'package', crRegion = 'all';
var PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
var FLAGI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 21V4l10 3-10 4"/></svg>';
function courseById(id){return COURSES.filter(function(c){return c.id===id;})[0]||null;}
function regionLabel(id){var r=REGIONS.filter(function(x){return x.id===id;})[0];return r?L(r.label):'';}
function crStats(c){
  if(!c.holes) return '';
  return '<ul class="crs-stats"><li><b>'+c.holes+'</b><span>'+t('holes')+'</span></li><li><b>'+c.par+'</b><span>'+t('par')+'</span></li><li><b>'+c.year+'</b><span>'+t(c.yk)+'</span></li></ul>';
}
var PCRED={"golf/dago-heritage": "Golfasian", "golf/mountain-view": "Golfasian", "golf/giri-gahana": "Golfasian", "golf/suvarna-jakarta": "Golfasian", "golf/parahyangan": "Parahyangan Golf", "golf/rainbow-hills": "GoGolf", "golf/royale-jakarta": "Royale Jakarta Golf Club", "golf/poltak": "GolfPass", "golf/sedayu-indo-golf": "Sedayu Indo Golf", "golf/gading-raya": "Gading Raya Golf & Club", "golf/rancamaya": "Rancamaya Golf & Country Club", "golf/riverside": "Riverside Golf Club", "golf/sentul-highlands": "Sentul Highlands Golf Club", "golf/palm-resort": "Palm Resort Golf & Country Club", "tour/dd/rafting-pangalengan/1": "Bumi Selatan", "tour/dd/rafting-pangalengan/2": "raftingpangalengan.com", "tour/dd/rafting-pangalengan/3": "raftingpangalengan.com", "tour/dd/rafting-pangalengan/4": "raftingpangalengan.com", "tour/dd/rafting-pangalengan/5": "raftingpangalengan.com", "tour/dd/rafting-pangalengan/6": "Elhaqi Adventure", "tour/dd/rafting-pangalengan/cover-sm": "Bumi Selatan", "tour/dd/rafting-ciater/1": "Adventuraja", "tour/dd/rafting-ciater/cover-sm": "Adventuraja", "tour/dd/rafting-ciater/2": "tourbandung.com", "tour/dd/rafting-ciater/3": "Ina Hidayati / TravelsPromo", "tour/dd/rafting-ciater/4": "Agung Pujia Nugraha / TravelsPromo", "tour/dd/rafting-ciater/5": "TravelsPromo", "tour/gedung-sate": "Rahmatdenas, CC BY-SA 4.0", "tour/cihampelas": "Firzafp, CC BY 4.0", "tour/braga": "RasyaAbhirama13, CC BY-SA 4.0"};
function pcr(src){var k=String(src||'').replace(/^assets\//,'').replace(/\.jpg$/,'');return PCRED[k]?'<span class="pcr">'+L({id:'Foto',en:'Photo'})+': '+PCRED[k].replace(/&/g,'&amp;')+'</span>':'';}
function crMedia(c,cls){
  return '<div class="'+cls+'"><div class="crs-ph" aria-hidden="true"><span>'+c.short+'</span></div>'+(c.nophoto?'':'<img src="assets/golf/'+c.id+'.jpg" alt="'+c.name+'" loading="lazy" onerror="this.remove()">'+pcr('golf/'+c.id))+'</div>';
}
function renderCrFilters(){
  var el=$('crFilters'); if(!el) return;
  el.innerHTML = REGIONS.map(function(r){return '<button class="chip'+(r.id===crRegion?' on':'')+'" onclick="setCrRegion(\''+r.id+'\')">'+L(r.label)+'</button>';}).join('');
}
function setCrRegion(r){crRegion=r;renderCrFilters();renderCourses();}
function renderCourses(){
  var el=$('courseGrid'); if(!el) return; dmBind(el,'cr');
  var list = crRegion==='all' ? COURSES : COURSES.filter(function(c){return c.region===crRegion;});
  el.innerHTML = list.map(function(c){
    return '<article class="crs" id="crs-'+c.id+'">'+
      crMedia(c,'crs-media').replace(/<\/div>$/,'<span class="m-only tv-reg">'+regionLabel(c.region)+'</span></div>')+
      '<div class="crs-body">'+
        '<span class="crs-region">'+regionLabel(c.region)+'</span>'+
        '<h3>'+c.name+'</h3>'+
        '<p class="crs-area">'+PIN+'<span>'+L(c.area)+' · '+L(c.dist)+'</span></p>'+
        crStats(c)+'<p class="m-only tv-feat">'+FLAGI+'<span>'+(c.holes?c.holes+' hole · Par '+c.par:L({id:'Lapangan dataran tinggi',en:'Highland course'}))+'</span></p>'+
        '<ul class="crs-hl">'+L(c.hl).map(function(h){return '<li>'+h+'</li>';}).join('')+'</ul>'+
        '<div class="crs-foot"><button type="button" class="btn btn-primary btn-sm" data-detail>'+L({id:'Lihat detail',en:'View details'})+'</button></div>'+
      '<div class="m-only tv-ft"><span>'+L({id:'Detail lapangan',en:'Course details'})+'</span><button type="button" data-detail>'+L({id:'Lihat',en:'View'})+'</button></div>'+'</div></article>';
  }).join('');
}
/* ===== detail popup for golf packages & courses ===== */
var CR_PAGE={'parahyangan':'lapangan-golf-parahyangan','dago-heritage':'lapangan-golf-dago-heritage','mountain-view':'lapangan-golf-mountain-view','poltak':'lapangan-golf-poltak-lembang','giri-gahana':'lapangan-golf-giri-gahana-jatinangor','sedayu-indo-golf':'golf-sedayu-pik-jakarta','palm-resort':'golf-palm-resort-johor'};
function dmList(arr){return '<ul class="dm-list">'+arr.map(function(x){return '<li>'+I.check+'<span>'+x+'</span></li>';}).join('')+'</ul>';}
function dmOpen(html,label){
  var d=$('dmodal');
  if(!d){d=document.createElement('div');d.id='dmodal';d.className='dm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    d.innerHTML='<div class="dm-bg" data-close></div><div class="dm-panel" tabindex="-1"><button type="button" class="dm-x" data-close aria-label="Tutup">&times;</button><div class="dm-body"></div></div>';
    document.body.appendChild(d);
    d.addEventListener('click',function(e){if(e.target.closest('[data-close]'))dmClose();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('on'))dmClose();});}
  d.setAttribute('aria-label',label||'Detail');
  d.querySelector('.dm-body').innerHTML=html;
  d.querySelector('.dm-panel').scrollTop=0;
  dmLast=document.activeElement;
  document.documentElement.classList.add('dm-lock');
  d.classList.add('on'); setTimeout(function(){d.querySelector('.dm-panel').focus();},30);
}
var dmLast=null;
function dmClose(){var d=$('dmodal');if(!d)return;d.classList.remove('on');document.documentElement.classList.remove('dm-lock');if(dmLast&&dmLast.focus)dmLast.focus();}
function pkDetail(id){
  var p=PKGS.filter(function(x){return x.id===id;})[0]; if(!p) return;
  var h='<div class="dm-hero'+(p.poster?' is-poster':'')+'">'+(p.imgM?'<picture><source media="(max-width:640px)" srcset="'+p.imgM+'">':'')+'<img src="'+p.img+'" alt="'+p.name+'">'+(p.imgM?'</picture>':'')+'<span class="gpk2-dur">'+L(p.dur)+'</span></div>'+
    '<div class="dm-in"><span class="dm-kick">'+L(p.loc)+'</span><h3>'+p.name+'</h3><p class="dm-lead">'+L(p.desc)+'</p>'+
    (p.price?(function(c,w){return '<div class="dm-price"><div><span>Twin sharing</span>'+(w?'':'<s class="was">'+c+' '+(p.price.twin+20)+'</s>')+'<b>'+c+' '+p.price.twin.toLocaleString('en-US')+'</b><small>/ pax</small></div><div><span>Single</span>'+(w?'':'<s class="was">'+c+' '+(p.price.single+20)+'</s>')+'<b>'+c+' '+p.price.single.toLocaleString('en-US')+'</b><small>/ pax</small></div><p>'+L({id:'Paket weekday, minimal 4 golfer (1 flight).'+(p.price.surch?' Tambahan weekend '+c+' '+p.price.surch+'.':'')+' Berlaku hingga Januari 2027.',en:'Weekday package, minimum 4 golfers (1 flight).'+(p.price.surch?' Weekend surcharge '+c+' '+p.price.surch+'.':'')+' Valid through January 2027.'})+'</p></div>';})(p.price.cur||'USD',p.price.nowas):'<div class="dm-price q"><b>'+L({id:'Dapatkan Penawaran',en:'Get a Quote'})+'</b><p>'+L({id:'Harga disesuaikan dengan jadwal dan jumlah golfer.',en:'Pricing depends on your dates and number of golfers.'})+'</p></div>');
  if(p.days){
    h+='<h4>'+L({id:'Itinerary',en:'Itinerary'})+'</h4><ol class="dm-days">'+p.days.map(function(d,i){return '<li><b>'+L({id:'Hari ',en:'Day '})+(i+1)+'</b>'+'<ul>'+L(d).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></li>';}).join('')+'</ol>';
    h+='<h4>'+L({id:'Sudah termasuk',en:'Included'})+'</h4>'+dmList(L(p.inc));
    h+='<div class="dm-two"><div><h4>'+L({id:'Tidak termasuk',en:'Not included'})+'</h4><p>'+L({id:'Tiket pesawat, visa, makan siang dan makan malam, tips caddie, serta transport setelah pukul 22.00. Untuk makan, kami antar ke restoran pilihan Anda.',en:'Air tickets, visa, lunch and dinner, caddie tips, and transport after 10 pm. For meals, we drive you to the restaurant of your choice.'})+'</p></div>'+
      '<div><h4>'+L({id:'Add-on',en:'Add-ons'})+'</h4><p>'+L({id:'Spa dan makan bisa kami atur sesuai permintaan.',en:'Spa and dining can be arranged on request.'})+'</p></div></div>';
    h+='<p class="dm-note">'+L({id:'Minimal 4 golfer (1 flight). Jadwal mengikuti penerbangan Anda, dan lapangan alternatif bisa diatur sesuai permintaan.',en:'Minimum 4 golfers (1 flight). The schedule follows your flights, and alternative courses can be arranged on request.'})+'</p>';
  } else {
    h+='<h4>'+L({id:'Yang kami siapkan',en:'What we arrange'})+'</h4>'+dmList(L(p.steps||p.incl));
  }
  h+='<div class="dm-cta"><button type="button" class="btn btn-primary" onclick="dmClose();golfPkg(\''+p.id+'\')">'+L({id:'Dapatkan Penawaran',en:'Get a Quote'})+'</button><button type="button" class="btn btn-out" onclick="pkgAsk(\''+p.id+'\')">'+L({id:'Tanya via WhatsApp',en:'Ask on WhatsApp'})+'</button></div></div>';
  dmOpen(h,p.name);
}
function crDetail(id){
  var c=courseById(id); if(!c) return;
  var img=c.nophoto?'':'<img src="assets/golf/'+c.id+'.jpg" alt="'+c.name+'" onerror="this.remove()">';
  var h='<div class="dm-hero crs-ph-bg"><span class="dm-ph">'+c.short+'</span>'+img+pcr('golf/'+c.id)+'<span class="gpk2-dur">'+regionLabel(c.region)+'</span></div>'+
    '<div class="dm-in"><span class="dm-kick">'+L(c.area)+'</span><h3>'+c.name+'</h3>'+crStats(c)+
    '<p class="dm-lead">'+L(c.desc)+'</p>'+
    '<h4>'+L({id:'Sorotan',en:'Highlights'})+'</h4>'+dmList(L(c.hl))+
    '<p class="dm-note">'+PIN+' '+L(c.dist)+'</p>'+
    '<div class="dm-cta"><button type="button" class="btn btn-primary" onclick="dmClose();nav(\'paket\')">'+L({id:'Lihat paket golf',en:'View golf packages'})+'</button><button type="button" class="btn btn-out" onclick="golfAsk(\''+c.id+'\')">'+L({id:'Tanya via WhatsApp',en:'Ask on WhatsApp'})+'</button></div>'+
    (CR_PAGE[c.id]?'<a class="dm-more" href="'+CR_PAGE[c.id]+'">'+L({id:'Baca profil lengkap lapangan',en:'Read the full course profile'})+' ›</a>':'')+'</div>';
  dmOpen(h,c.name);
}
function dmBind(el,kind){
  if(!el||el.getAttribute('data-dm'))return; el.setAttribute('data-dm','1');
  el.addEventListener('click',function(e){
    if(e.target.closest('button:not([data-detail]),a'))return;
    var card=e.target.closest(kind==='pk'?'.gpk2':'.crs'); if(!card)return;
    if(kind==='pk')pkDetail(card.getAttribute('data-pid')); else crDetail(card.id.replace(/^crs-/,''));
  });
}
function pkFilter(c,btn){var g=$('pkgGrid');if(!g)return;[].forEach.call(g.children,function(x){x.hidden=c!=='all'&&x.getAttribute('data-cat')!==c;});if(btn){[].forEach.call(btn.parentNode.children,function(b){b.classList.toggle('on',b===btn);});}g.scrollLeft=0;}
function pkPrice(p){
  if(!p.price) return '<div class="gpk2-price q"><b>'+L({id:'Dapatkan Penawaran',en:'Get a Quote'})+'</b></div>';
  var c=p.price.cur||'USD';
  return '<div class="gpk2-price"><span>'+L({id:'Mulai dari',en:'From'})+'</span>'+(p.price.nowas?'':'<s class="was">'+c+' '+(p.price.twin+20)+'</s>')+'<b>'+c+' '+p.price.twin.toLocaleString('en-US')+'</b><small>/ pax, twin sharing · weekday</small></div>';
}
function renderPackages(){
  var el=$('pkgGrid'); if(!el) return; dmBind(el,'pk');
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var IC={car:[S+'<path d="M5 17h14M6 17l1.5-6h9L18 17"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg>',{id:'Transport',en:'Transport'}],
    pickup:[S+'<path d="M3 12h13M12 7l5 5-5 5"/><path d="M20 4v16"/></svg>',{id:'Jemput',en:'Pickup'}],
    flag:[S+'<path d="M6 21V4l10 3-10 4"/></svg>',{id:'Green fee',en:'Green fee'}],
    caddie:[S+'<circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>',{id:'Caddie',en:'Caddie'}],
    meal:[S+'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-1.7 0-3 2.2-3 5s1.3 4 3 4v9"/></svg>',{id:'Makan',en:'Meals'}],
    hotel:[S+'<path d="M3 18V8M3 14h18v4M21 18v-4a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="11" r="1.5"/></svg>',{id:'Hotel & Resort',en:'Hotel & Resort'}],
    train:[S+'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/></svg>',{id:'Whoosh',en:'Whoosh'}],
    group:[S+'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/></svg>',{id:'Multi flight',en:'Multiple flights'}],
    proposal:[S+'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>',{id:'Proposal',en:'Proposal'}]};
  el.innerHTML = PKGS.map(function(p){
    var icons=(p.ic||'').split(',').filter(Boolean).map(function(k){return '<li>'+IC[k][0]+'<span>'+L(IC[k][1])+'</span></li>';}).join('');
    var cat=p.cat||'all';
    return '<article class="gpk2'+(p.sig?' feat':'')+'" data-cat="'+cat+'" data-pid="'+p.id+'">'+
      '<div class="gpk2-ph'+(p.poster?' is-poster':'')+'">'+(p.imgM?'<picture><source media="(max-width:640px)" srcset="'+p.imgM+'">':'')+'<img src="'+(p.sig?(p.imgF||p.imgM||p.img):p.img)+'" alt="'+p.name+' Cabin Trans" loading="lazy" width="1536" height="1024">'+(p.imgM?'</picture>':'')+'<span class="gpk2-dur">'+L(p.dur)+'</span>'+(p.sig?'<span class="gpk2-badge">'+t('pkgSig')+'</span>':'')+'</div>'+
      '<div class="gpk2-bd"><h3>'+p.name+'</h3><p class="m-only tv-loc">'+PIN+'<span>'+L(p.loc)+'</span></p><p class="pk-desc">'+L(p.desc)+'</p>'+
      '<ul class="gpk2-ic">'+icons+'</ul>'+
      (p.incl?'<ul class="gpk2-incl">'+L(p.incl).map(function(i){return '<li>'+I.check+'<span>'+i+'</span></li>';}).join('')+'</ul>':'')+
      pkPrice(p)+'<button type="button" class="dlink" data-detail>'+L({id:'Lihat detail paket',en:'See package details'})+' ›</button>'+'<div class="gpk2-foot"><button class="btn btn-primary" onclick="golfPkg(\''+p.id+'\')">'+t('pkgBook')+'</button><button class="btn btn-out" onclick="pkgAsk(\''+p.id+'\')">'+t('pkgAsk')+'</button></div><div class="m-only tv-ft tv-ft-q"><button type="button" class="btn btn-primary btn-sm" onclick="golfPkg(\''+p.id+'\')">'+L({id:'Dapatkan Penawaran',en:'Get a Quote'})+'</button></div></div>'+
    '</article>';
  }).join('');
}
function golferLabel(v){
  if(v==='13+') return '13+ '+t('golfers')+' ('+t('group')+')';
  if(v.indexOf('-')>-1){var f=v==='5-8'?2:3;return v.replace('-','–')+' '+t('golfers')+' ('+f+' '+t('flights')+')';}
  return v+' '+(v==='1'?t('golfer'):t('golfers'));
}
function fillGolf(){
  if(!$('gForm')) return;
  var pk=$('gPkg').value, gg=$('gGolfers').value||'4';
  $('gPkg').innerHTML = PKGS.map(function(p){return opt(p.id,p.name+' · '+L(p.dur),p.id===pk);}).join('');
  $('gGolfers').innerHTML = GOLFERS.map(function(g){return opt(g[0],golferLabel(g[0]),g[0]===gg);}).join('');
}
function setGType(tp){GT='package';}
function golfPick(id){crDetail(id);}
function golfPkg(id){if(!$('gForm'))return;$('gPkg').value=id;golfReset();nav('pesan-golf');}
function golfAsk(id){var c=courseById(id);if(!c)return false;window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(t('waAskCourse').replace('{c}',c.name)),'_blank','noopener');return false;}
function pkgAsk(id){var p=PKGS.filter(function(x){return x.id===id;})[0];if(!p)return false;window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(t('waAskPkg').replace('{p}',p.name)),'_blank','noopener');return false;}
function selText(id){var s=$(id);return s.options[s.selectedIndex]?s.options[s.selectedIndex].text:'';}
function golfSubmit(ev){
  ev.preventDefault();
  var d=$('gDate'), n=$('gName'), p=$('gPhone');
  var okp=p.value.replace(/[^0-9]/g,'').length>=9;
  d.parentNode.classList.toggle('err',!d.value); n.parentNode.classList.toggle('err',!n.value.trim()); p.parentNode.classList.toggle('err',!okp);
  if(!d.value||!n.value.trim()||!okp){toast(t('gNeed'));return;}
  var M=[t('waGolfHi'),'','*'+t('wPkg')+':* '+selText('gPkg'),'*'+L({id:'Tanggal tiba',en:'Arrival date'})+':* '+fmtDate(d.value),'*'+t('wGolfers')+':* '+selText('gGolfers'),'*'+t('wFrom')+':* '+selText('gFrom')];
  var note=$('gNote').value.trim(); if(note) M.push('*'+t('wNote')+':* '+note);
  M.push('','*'+t('waName')+':* '+n.value.trim(),'*WhatsApp:* '+p.value.trim());
  var url='https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(M.join('\n'));
  $('gWaLink').href=url; $('gOk').hidden=false; $('gOk').scrollIntoView({behavior:'smooth',block:'center'});
  ctTrack('Lead',{content_name:'Golf Form',content_category:'golf'});
  try{window.open(url,'_blank','noopener');}catch(e){}
}
function golfReset(){var o=$('gOk');if(o)o.hidden=true;}
function fmtDate(v){try{return new Date(v+'T00:00').toLocaleDateString(t('locale'),{weekday:'long',day:'numeric',month:'long',year:'numeric'});}catch(e){return v;}}

/* landing strips */
function renderLanding(){
  var a=$('lpCourses'), b=$('lpFleet');
  if(a) a.innerHTML = '<div class="hs-track">'+COURSES.map(function(c){
    return '<a class="hc" href="golf.html#crs-'+c.id+'">'+crMedia(c,'hc-media')+
      '<div class="hc-tx"><span class="crs-region">'+regionLabel(c.region)+'</span><h3>'+c.name+'</h3><p>'+L(c.area)+'</p>'+
      (c.holes?'<span class="hc-meta">'+c.holes+' '+t('holes')+' · '+t('par')+' '+c.par+'</span>':'')+'</div></a>';
  }).join('')+'</div>';
  if(b) b.innerHTML = '<div class="hs-track">'+CARS.map(function(c){
    return '<a class="hf" href="rental.html#armada"><div class="hf-img"><img src="'+c.img+'" alt="'+c.name+'" loading="lazy"></div>'+
      '<div class="hf-tx"><span class="crs-region">'+L(c.kelas)+'</span><h3>'+c.name+'</h3><p>'+t('fromP')+' <b class="tnum">'+rupiah(c.price)+'</b></p></div></a>';
  }).join('')+'</div>';
}

function renderTours(){
  var g=$('tourGrid'); if(!g) return;
  g.innerHTML = TOURS.filter(function(x){return x.id!=='golf';}).map(function(x){
    return '<article class="tc'+(x.soon?' tc-soon':'')+'">'+
      '<div class="tc-head"><span class="tc-ic">'+svg(IC[x.ic])+'</span>'+(x.soon?'<span class="tc-badge">'+t('soon')+'</span>':'')+'</div>'+
      '<h3>'+x.name+'</h3><p class="tc-desc">'+L(x.desc)+'</p>'+
      '<div class="tc-fit"><span>'+t('fit')+'</span>'+L(x.fit)+'</div>'+
      '<button class="btn btn-out btn-sm" onclick="tourWA(\''+x.id+'\')">'+t('ask')+I.arrow+'</button>'+
    '</article>';
  }).join('');
}
function tourWA(id){var x=TOURS.filter(function(k){return k.id===id;})[0];if(!x)return false;window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(t('waTour').replace('{p}',x.name)),'_blank','noopener');return false;}

var curFilter = 'Semua';
function carCard(c){
  return '<article class="car">'+
    '<div class="car-img"><span class="car-badge">'+L(c.kelas)+'</span><img src="'+c.img+'" alt="'+c.name+'" loading="lazy"></div>'+
    '<div class="car-body">'+
      '<h3 class="car-name">'+c.name+'</h3>'+
      '<dl class="spec">'+
        '<div><dt>'+t('cap')+'</dt><dd>'+c.seat+' '+t('pass')+'</dd></div>'+
        '<div><dt>'+t('ciri')+'</dt><dd>'+L(c.ciri)+'</dd></div>'+
        '<div><dt>'+t('fit')+'</dt><dd>'+L(c.cocok)+'</dd></div>'+
      '</dl>'+
      '<div class="car-foot"><div class="car-price"><span>'+t('from')+'</span><b class="tnum">'+rupiah(c.price)+'</b></div>'+
      '<button class="btn btn-primary btn-sm" onclick="bookCar(\''+c.id+'\')">'+t('book')+'</button></div>'+
    '</div></article>';
}
function renderCars(){
  var list = curFilter==='Semua' ? CARS : CARS.filter(function(c){return c.cat===curFilter;});
  $('cars').innerHTML = list.map(carCard).join('');
}
function renderFilters(){
  $('filters').innerHTML = CATS.map(function(c){
    return '<button class="chip'+(c===curFilter?' on':'')+'" onclick="setFilter(\''+c+'\')">'+(c==='Semua'?t('all'):c)+'</button>';
  }).join('');
}
function setFilter(c){curFilter=c;renderFilters();renderCars();}

function fillSelects(){
  var qs=$('qSvc').value, bs=$('bSvc').value||booking.svc, qc=$('qCar').value, qd=$('qDur').value||'1';
  $('qSvc').innerHTML = SVC_OPTS.map(function(s){return opt(s.id,L(s.label),s.id===(qs||SVC_OPTS[0].id));}).join('');
  $('bSvc').innerHTML = SVC_OPTS.map(function(s){return opt(s.id,L(s.label),s.id===bs);}).join('');
  $('qCar').innerHTML = opt('',t('anyCar'),!qc) + CARS.map(function(c){return opt(c.id,c.name+' ('+c.seat+' '+t('seats')+')',c.id===qc);}).join('');
  $('qDur').innerHTML = DURS.map(function(n){return opt(n,nDays(n),String(n)===String(qd));}).join('');
}

/* ================= BAHASA ================= */
var PAGE = document.body.getAttribute('data-page') || 'rental';
var PAGE_META = {
  landing:{id:["Cabin Trans: Paket Golf Indonesia & Tour Bandung", "Paket golf Bogor dan Bandung serta tour Lembang dan Kota Bandung, lengkap dengan transport, sopir, dan tiket. Diurus dari tiba sampai pulang."],
        en:["Cabin Trans: Indonesia Golf Packages & Bandung Tours", "Bogor and Bandung golf packages plus Lembang and Bandung City tours, with transport, driver and tickets arranged from arrival to return."]},
  golf:{id:["Paket Golf Bogor & Bandung, Transport Premium | Cabin Trans", "Paket golf Bogor Swing, Bogor Classic, dan Bandung Whoosh mulai USD 428 per orang, termasuk green fee, hotel, dan transport dari tiba sampai pulang."],
        en:["Bogor & Bandung Golf Packages with Transport | Cabin Trans", "Bogor Swing, Bogor Classic and Bandung Whoosh golf packages from USD 428 per person, with green fees, hotel and transport from arrival to return."]},
  tour:{id:["Paket Tour Bandung & Lembang Mulai USD 21 | Cabin Trans", "Paket tour Lembang dan Kota Bandung, plus 20 destinasi satuan. Transport, sopir, BBM, parkir, dan tiket masuk sudah termasuk. Minimal 2 orang."],
        en:["Bandung & Lembang Tour Packages from USD 21 | Cabin Trans", "Lembang and Bandung City tour packages plus 20 single destinations. Transport, driver, fuel, parking and entrance tickets included. Minimum 2 people."]}
};
function applyStatic(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    if(el.__o===undefined) el.__o = el.innerHTML;
    var k=el.getAttribute('data-i18n');
    el.innerHTML = (LANG==='en' && EN[k]!=null) ? EN[k] : el.__o;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    if(el.__p===undefined) el.__p = el.getAttribute('placeholder')||'';
    var k=el.getAttribute('data-i18n-ph');
    el.setAttribute('placeholder', (LANG==='en' && EN[k]!=null) ? EN[k] : el.__p);
  });
}
function setLang(l, silent){
  LANG = l==='en' ? 'en' : 'id';
  document.documentElement.lang = LANG;
  if(PAGE_META[PAGE]){var pm=PAGE_META[PAGE][LANG];
  document.title = pm[0];
  var md=document.querySelector('meta[name=description]'); if(md) md.setAttribute('content',pm[1]);}
  var te=document.querySelector('meta[name=ct-title-en]');
  if(!PAGE_META[PAGE]&&te){var md2=document.querySelector('meta[name=description]'),de=document.querySelector('meta[name=ct-desc-en]');
    if(!window.__ctIdT){window.__ctIdT=document.title;window.__ctIdD=md2?md2.getAttribute('content'):'';}
    document.title=LANG==='en'?te.getAttribute('content'):window.__ctIdT;
    if(md2)md2.setAttribute('content',LANG==='en'&&de?de.getAttribute('content'):window.__ctIdD);}
  document.documentElement.lang=LANG;
  document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed', b.getAttribute('data-lang')===LANG);});
  applyStatic();
  if($('svcGrid')) renderServices();
  renderTours(); renderCrFilters(); renderCourses(); renderPackages(); fillGolf(); renderLanding(); renderTourPage();
  if($('cars')){ renderFilters(); renderCars(); }
  if($('qSvc')) fillSelects();
  if($('chooseCars')) renderChoose();
  if($('bStart') && step===2) updateDurNote();
  if($('summary') && step===5) renderSummary();
  if(booking.name && $('sucName')) $('sucName').textContent = booking.name;
  if(!silent){try{localStorage.setItem('ct-lang',LANG);}catch(e){}}
}

/* ================= NAVIGASI ================= */
var SECTIONS = Array.prototype.map.call(document.querySelectorAll('main section[id]'),function(s){return s.id;});
function showView(v){document.querySelectorAll('.view').forEach(function(el){el.classList.toggle('active', el.id==='view-'+v);});}
function nav(target){
  closeMenu();
  if(target==='reservasi'){
    if(!$('view-booking')){ location.href='rental.html#reservasi'; return false; }
    showView('booking'); window.scrollTo({top:0,behavior:'smooth'}); setActive('');
    try{history.replaceState(null,'','#reservasi');}catch(e){}
    return false;
  }
  var home=$('view-home'), wasHidden = home ? !home.classList.contains('active') : false;
  if(home) showView('home');
  var el = $(target) || (target==='kontak' ? document.querySelector('footer') : null);
  if(!el){ if(['tentang','layanan','armada','keunggulan','alur'].indexOf(target)>-1) location.href='rental.html#'+target; return false; }
  if(target==='beranda') window.scrollTo({top:0,behavior: wasHidden?'auto':'smooth'});
  else el.scrollIntoView({behavior: wasHidden?'auto':'smooth', block:'start'});
  setActive(target);
  try{history.replaceState(null,'','#'+target);}catch(e){}
  return false;
}
function setActive(id){document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active', a.getAttribute('data-nav')===id);});}
function toggleMenu(){var m=$('mobileMenu'),o=!m.classList.contains('open');m.classList.toggle('open',o);$('burger').setAttribute('aria-expanded',o);}
function closeMenu(){$('mobileMenu').classList.remove('open');$('burger').setAttribute('aria-expanded','false');}
function watchSections(){
  if(!('IntersectionObserver' in window))return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting && (!$('view-home') || $('view-home').classList.contains('active'))) setActive(e.target.id);
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  SECTIONS.forEach(function(id){var el=$(id);if(el)io.observe(el);});
}
function waGeneral(){window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(t('waGeneral')),'_blank','noopener');return false;}

/* ================= TEMA ================= */
function toggleTheme(){var r=document.documentElement,cur=r.getAttribute('data-theme')||'light',next=cur==='dark'?'light':'dark';r.setAttribute('data-theme',next);try{localStorage.setItem('ct-theme',next);}catch(e){}setThemeIcon(next);}
function setThemeIcon(th){var el=$('themeIcon');if(!el)return;el.innerHTML = th==='dark' ? '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';}
(function(){var th=null;try{th=localStorage.getItem('ct-theme');}catch(e){}if(th)document.documentElement.setAttribute('data-theme',th);setThemeIcon(th||'light');})();

/* ================= BOOKING ================= */
var booking, step=1;
function blank(){return {car:null,svc:SVC_OPTS[0].id,start:'',end:'',loc:'',driver:'driver',note:'',name:'',phone:'',email:'',pax:''};}
booking = blank();

function pad2(n){return (n<10?'0':'')+n;}
function toLocal(d){return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())+'T'+pad2(d.getHours())+':'+pad2(d.getMinutes());}
function today(){var n=new Date();return n.getFullYear()+'-'+pad2(n.getMonth()+1)+'-'+pad2(n.getDate());}

function qbSubmit(ev){
  ev.preventDefault();
  var d=$('qDate').value||today(), tm=$('qTime').value||'09:00', days=parseInt($('qDur').value,10)||1;
  var s=new Date(d+'T'+tm), e=new Date(s.getTime()); e.setDate(e.getDate()+days);
  booking.svc=$('qSvc').value; booking.start=toLocal(s); booking.end=toLocal(e);
  booking.car=$('qCar').value||booking.car;
  $('bStart').value=booking.start; $('bEnd').value=booking.end; $('bSvc').value=booking.svc;
  nav('reservasi'); goStep(booking.car?2:1); renderChoose();
}
function bookCar(id){booking.car=id;nav('reservasi');goStep(1);renderChoose();}
function bookService(id){booking.svc=id;$('bSvc').value=id;nav('reservasi');goStep(1);renderChoose();}

function renderChoose(){
  $('chooseCars').innerHTML = CARS.map(function(c){
    return '<div class="pk'+(booking.car===c.id?' sel':'')+'" onclick="pickCar(\''+c.id+'\')" role="button" tabindex="0"><div class="ph"><img src="'+c.img+'" alt="'+c.name+'"></div>'+
      '<div><div class="nm">'+c.name+'</div><div class="mt">'+L(c.kelas)+' · '+c.seat+' '+t('pass')+'</div><div class="pr">'+rupiah(c.price)+'</div></div></div>';
  }).join('');
}
function pickCar(id){booking.car=id;renderChoose();}
function setDriver(d){booking.driver=d;document.querySelectorAll('#driverOpts .opt').forEach(function(o){o.classList.toggle('sel',o.getAttribute('data-driver')===d);});}
function diffDays(){if(!booking.start||!booking.end)return 1;var d=Math.ceil((new Date(booking.end)-new Date(booking.start))/864e5);return d>0?d:1;}
function calcTotal(){var car=carById(booking.car);if(!car)return null;var days=diffDays(),sub=car.price*days,drv=booking.driver==='driver'?DRIVER_FEE*days:0;return {car:car,days:days,sub:sub,driver:drv,total:sub+drv};}
function locText(){var s=$('bLoc');return s.options[s.selectedIndex]?s.options[s.selectedIndex].text:'';}
function paxText(){var s=$('cPax');return s.options[s.selectedIndex]?s.options[s.selectedIndex].text:'';}

function goStep(n){
  step=n;
  document.querySelectorAll('.pane').forEach(function(p){p.classList.toggle('on',+p.getAttribute('data-step')===n);});
  document.querySelectorAll('#stepsBar .sb').forEach(function(s,i){s.classList.toggle('done',i<n-1);s.classList.toggle('cur',i===n-1);});
  if(n===2){if(booking.start&&!$('bStart').value)$('bStart').value=booking.start;if(booking.end&&!$('bEnd').value)$('bEnd').value=booking.end;updateDurNote();}
  if(n===3){$('bSvc').value=booking.svc;setDriver(booking.driver);}
  if(n===5)renderSummary();
}
function updateDurNote(){var s=$('bStart').value,e=$('bEnd').value;if(s&&e&&new Date(e)>new Date(s)){booking.start=s;booking.end=e;$('durNote').textContent=t('dur')+': '+nDays(diffDays())+'.';}else $('durNote').textContent='';}
function validStep(){
  if(step===1&&!booking.car){toast(t('tPick'));return false;}
  if(step===2){var s=$('bStart'),e=$('bEnd');booking.start=s.value;booking.end=e.value;
    s.parentNode.classList.toggle('err',!s.value);e.parentNode.classList.toggle('err',!e.value);
    if(!s.value||!e.value){toast(t('tDates'));return false;}
    if(new Date(e.value)<=new Date(s.value)){e.parentNode.classList.add('err');toast(t('tOrder'));return false;}}
  if(step===3){booking.svc=$('bSvc').value;booking.note=$('bNote').value.trim();}
  if(step===4){var n=$('cName'),p=$('cPhone');booking.name=n.value.trim();booking.phone=p.value.trim();booking.email=$('cEmail').value.trim();booking.pax=$('cPax').selectedIndex;
    var okp=booking.phone.replace(/[^0-9]/g,'').length>=9;
    n.parentNode.classList.toggle('err',!booking.name);p.parentNode.classList.toggle('err',!okp);
    if(!booking.name||!okp){toast(t('tName'));return false;}}
  return true;
}
function nextStep(){if(!validStep())return;if(step<5){goStep(step+1);scrollBook();}}
function prevStep(){if(step>1){goStep(step-1);scrollBook();}}
function scrollBook(){var b=document.querySelector('.steps-bar');if(b&&b.getBoundingClientRect().top<70)b.scrollIntoView({behavior:'smooth',block:'center'});}

function fmt(v){try{return new Date(v).toLocaleString(t('locale'),{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch(e){return v;}}
function line(k,v){return '<div class="sline"><span class="k">'+k+'</span><span class="v">'+(v||'-')+'</span></div>';}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function renderSummary(){
  var r=calcTotal();if(!r)return;var c=r.car;
  var h='<div class="scar"><div class="ph"><img src="'+c.img+'" alt="'+c.name+'"></div><div><div class="sn2">'+c.name+'</div><div class="sm2">'+L(c.kelas)+' · '+rupiah(c.price)+'</div></div></div>';
  h+=line(t('sSvc'),esc(svcLabel(booking.svc)))+line(t('sUse'),booking.driver==='driver'?t('withDrv'):t('selfDrv'))+line(t('sStart'),fmt(booking.start))+line(t('sEnd'),fmt(booking.end))+line(t('sLoc'),esc(locText()))+line(t('dur'),nDays(r.days))+line(t('sBy'),esc(booking.name)+' · '+esc(booking.phone))+line(t('sPax'),esc(paxText()));
  if(booking.note)h+=line(t('sNote'),esc(booking.note));
  h+='<div class="sgap"></div>'+line(t('sUnit')+' ('+nDays(r.days)+')',rupiah(r.sub));
  if(r.driver)h+=line(t('sDrv')+' ('+nDays(r.days)+')',rupiah(r.driver));
  h+='<div class="stot"><span class="k">'+t('total')+'</span><span class="v tnum">'+rupiah(r.total)+'</span></div>';
  $('summary').innerHTML=h;
}
function bookingCode(){return 'CT-'+Date.now().toString(36).toUpperCase().slice(-6);}
function buildMsg(r,code){
  var M=[t('waHi'),'',
    '*'+t('waCode')+':* '+code,'*'+t('sSvc')+':* '+svcLabel(booking.svc),'*'+t('waCar')+':* '+r.car.name,
    '*'+t('sUse')+':* '+(booking.driver==='driver'?t('withDrv'):t('selfDrv')),
    '*'+t('sStart')+':* '+fmt(booking.start),'*'+t('sEnd')+':* '+fmt(booking.end),'*'+t('sLoc')+':* '+locText(),'*'+t('dur')+':* '+nDays(r.days)];
  if(booking.note)M.push('*'+t('sNote')+':* '+booking.note);
  M.push('','*'+t('waName')+':* '+booking.name,'*WhatsApp:* '+booking.phone);
  if(booking.email)M.push('*Email:* '+booking.email);
  M.push('*'+t('sPax')+':* '+paxText(),'','*'+t('total')+':* '+rupiah(r.total));
  return encodeURIComponent(M.join('\n'));
}
function confirmBooking(){
  var r=calcTotal();if(!r)return;var code=bookingCode(),url='https://wa.me/'+ADMIN_WA+'?text='+buildMsg(r,code);
  $('waLink').href=url;$('sucName').textContent=booking.name;$('sucCode').textContent=code;
  $('summaryWrap').hidden=true;$('successBox').hidden=false;
  ctTrack('Lead',{content_name:'Rental Booking',content_category:'rental'});
  try{window.open(url,'_blank','noopener');}catch(e){}
}
function resetBooking(){
  booking=blank();
  ['bStart','bEnd','cName','cPhone','cEmail','bNote'].forEach(function(id){$(id).value='';});
  $('successBox').hidden=true;$('summaryWrap').hidden=false;setDriver('driver');renderChoose();goStep(1);
}

/* ================= UTIL ================= */
function copyText(txt,btn){var done=function(){if(btn){var o=btn.innerHTML;btn.textContent=t('copiedBtn');setTimeout(function(){btn.innerHTML=o;},1400);}else toast(t('copied')+': '+txt);};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done).catch(function(){fb(txt,done);});else fb(txt,done);}
function fb(txt,done){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(ta);}
var toastEl;function toast(msg){if(!toastEl){toastEl=document.createElement('div');toastEl.className='toast';toastEl.setAttribute('role','status');document.body.appendChild(toastEl);}toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(toastEl._t);toastEl._t=setTimeout(function(){toastEl.classList.remove('show');},2600);}

/* ================= INIT ================= */
/* ===== TOUR (draft) ===== */
var DREG=[{id:'all',label:{id:'Semua',en:'All'}},{id:'lembang',label:{id:'Lembang',en:'Lembang'}},{id:'kota',label:{id:'Kota Bandung',en:'Bandung City'}},{id:'selatan',label:{id:'Bandung Selatan',en:'South Bandung'}},{id:'ciater',label:{id:'Ciater, Subang',en:'Ciater, Subang'}}];
// Diurutkan dari yang paling populer / paling banyak dikunjungi (riset Des 2026)
var DESTS=[
 {id:'tangkuban',drive:60,name:'Tangkuban Parahu',short:'TP',region:'lembang',img:'tangkuban',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Gunung api aktif dengan Kawah Ratu yang bisa dilihat langsung dari bibir kawah. Udara pegunungan yang sejuk, paling cerah dikunjungi pagi hari sebelum kabut turun.',en:'An active volcano where you can look straight into the Ratu Crater from its rim. Cool mountain air, clearest in the morning before the afternoon fog rolls in.'},
  hl:{id:['Kawah Ratu','Udara sejuk','Terbaik pagi hari'],en:['Ratu Crater','Cool air','Best in the morning']}},
 {id:'kawah-putih',plus:{id:'Transport ke kawah',en:'Transport to the crater'},drive:120,time:{id:'± 1,5 jam',en:'About 1.5 hours'},name:'Kawah Putih',short:'KP',region:'selatan',area:'Ciwidey',
  desc:{id:'Danau kawah berwarna putih kehijauan di ketinggian sekitar 2.400 mdpl, dikelilingi tebing dan pohon mati yang dramatis. Ikon Bandung Selatan dan favorit wisatawan mancanegara.',en:'A pale turquoise crater lake around 2,400 m above sea level, ringed by cliffs and bare trees. The icon of South Bandung and a favourite with overseas visitors.'},
  hl:{id:['Danau kawah putih kehijauan','Udara dingin pegunungan','Bawa masker, ada aroma belerang'],en:['Turquoise crater lake','Cold mountain air','Bring a mask for the sulphur smell']}},
 {id:'floating-market',drive:45,name:'Floating Market Lembang',short:'FM',region:'lembang',img:'floating-market',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Jajanan khas Nusantara dijual dari perahu di tepi danau, dikelilingi taman dan wahana keluarga. Cocok untuk makan ringan sambil santai.',en:'Indonesian street food sold from boats along a lakeside, surrounded by gardens and family rides. Perfect for a light bite and a slow afternoon.'},
  hl:{id:['Kuliner di atas perahu','Taman danau','Wahana keluarga'],en:['Food on boats','Lakeside gardens','Family rides']}},
 // Rafting: harga estimasi riset (belum dari tim analis), lihat catatan rumus di TPR.
 {id:'rafting-pangalengan',raft:true,hrs:8,min:5,age:10,drive:100,time:{id:'± 3 jam',en:'About 3 hours'},name:'Pangalengan River Rafting',short:'PR',region:'selatan',area:'Pangalengan',
  desc:{id:'Arung jeram 4,5 km di Sungai Palayangan, mulai dari Situ Cileunca. Jeram grade II–III, cocok untuk pemula, didampingi pemandu di setiap perahu.',en:'A 4.5 km white-water run on the Palayangan River, starting from Situ Cileunca. Grade II–III rapids that suit first-timers, with a guide in every raft.'},
  hl:{id:['Lintasan 4,5 km, grade II–III','Start di danau Situ Cileunca','Hutan dan sungai pegunungan'],en:['4.5 km run, grade II–III','Starts at Situ Cileunca lake','Highland forest and river scenery']},
  act:{id:'Registrasi, pakai perlengkapan, dan safety briefing. Lanjut mengarungi Sungai Palayangan sejauh 4,5 km, lalu transport lokal kembali ke titik awal.',en:'Registration, gear fitting and safety briefing, then 4.5 km down the Palayangan River and a local transfer back to the start.'}},
 {id:'rafting-ciater',raft:true,min:4,age:10,drive:90,time:{id:'± 1,5 jam',en:'About 1.5 hours'},name:'Ciater Warm-Water Rafting',short:'CR',region:'ciater',
  desc:{id:'Rafting di sungai air hangat alami kawasan Sari Ater, Ciater, tidak jauh dari Lembang. Lintasan pendek 1,3 km, sekitar 30 menit, lebih santai untuk yang baru pertama kali.',en:'Rafting on a naturally warm river at Sari Ater, Ciater, just past Lembang. A short 1.3 km run of about 30 minutes, an easier choice for a first try.'},
  hl:{id:['Sungai air hangat alami','Lintasan 1,3 km, ± 30 menit','Kawasan air panas Sari Ater'],en:['Naturally warm river','1.3 km run, about 30 minutes','Sari Ater hot spring area']},
  act:{id:'Registrasi, pakai perlengkapan, dan safety briefing. Lanjut rafting air hangat sejauh 1,3 km (± 30 menit), lalu bilas dan waktu bebas di kawasan Sari Ater.',en:'Registration, gear fitting and safety briefing, then a 1.3 km warm-water run (about 30 minutes), a shower and free time around Sari Ater.'}},
 {id:'great-asia-africa',drive:50,name:'The Great Asia Africa',short:'GA',region:'lembang',img:'great-asia-africa',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Miniatur arsitektur dan budaya berbagai negara Asia dan Afrika dalam satu kawasan, dari Asia Timur, India, sampai Timur Tengah.',en:'Miniature architecture and culture from across Asia and Africa in one park, from East Asia and India to the Middle East.'},
  hl:{id:['Keliling Asia & Afrika','Sewa kostum','Spot foto'],en:['Asia & Africa in a day','Costume rental','Photo spots']}},
 {id:'farmhouse',drive:45,name:'Farmhouse Lembang',short:'FH',region:'lembang',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Taman wisata bergaya pedesaan Eropa, lengkap dengan rumah hobbit dan peternakan kecil. Tiket masuk bisa ditukar segelas susu segar.',en:'A European countryside-style park with a hobbit house and a small farm. Your entrance ticket can be exchanged for a glass of fresh milk.'},
  hl:{id:['Rumah hobbit','Susu segar','Ramah anak'],en:['Hobbit house','Fresh milk','Kid-friendly']}},
 {id:'trans-studio',drive:30,name:'Trans Studio Bandung',short:'TS',region:'kota',img:'trans-studio',time:{id:'± 4–5 jam',en:'About 4 to 5 hours'},
  desc:{id:'Taman hiburan indoor di Trans Studio Mall dengan 20 wahana di 3 zona. Tetap seru meski hujan.',en:'An indoor theme park inside Trans Studio Mall, with 20 rides across 3 zones. Fun whatever the weather.'},
  hl:{id:['20 wahana','Indoor, aman saat hujan','Satu kawasan dengan mall'],en:['20 rides','Indoor, rain-proof','Next to the mall']}},
 {id:'udjo',drive:30,name:'Saung Angklung Udjo',short:'SU',region:'kota',img:'udjo',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Pertunjukan angklung dan budaya Sunda yang interaktif. Penonton ikut memainkan angklung di akhir pertunjukan.',en:'An interactive show of angklung music and Sundanese culture, where the audience plays along at the end.'},
  hl:{id:['Pertunjukan interaktif','Budaya Sunda','Cocok semua usia'],en:['Interactive show','Sundanese culture','For all ages']}},
 {id:'dusun-bambu',drive:60,name:'Dusun Bambu',short:'DB',region:'lembang',img:'dusun-bambu',time:{id:'± 2–3 jam',en:'About 2 to 3 hours'},
  desc:{id:'Kawasan wisata keluarga di kaki pegunungan dengan danau, taman bunga, dan restoran saung bambu. Tempat yang tenang untuk bersantai.',en:'A family retreat at the foot of the mountains, with a lake, flower gardens and bamboo hut restaurants. A calm place to unwind.'},
  hl:{id:['Danau & taman bunga','Restoran saung','Suasana tenang'],en:['Lake & flower gardens','Bamboo hut dining','Calm setting']}},
 {id:'situ-patenggang',drive:120,time:{id:'± 1,5 jam',en:'About 1.5 hours'},name:'Situ Patenggang',short:'SPG',region:'selatan',area:'Ciwidey',
  desc:{id:'Danau tenang di tengah kebun teh Rancabali, sekitar 1.600 mdpl. Naik perahu ke Batu Cinta, lalu santai di area Glamping Lakeside di tepi danau.',en:'A calm lake set among the Rancabali tea estates, around 1,600 m up. Take a boat to Batu Cinta, then relax at Glamping Lakeside on the shore.'},
  hl:{id:['Danau & kebun teh','Naik perahu ke Batu Cinta','Area Glamping Lakeside'],en:['Lake & tea estates','Boat ride to Batu Cinta','Glamping Lakeside area']}},
 {id:'orchid-forest',drive:60,time:{id:'± 2 jam',en:'About 2 hours'},name:'Orchid Forest Cikole',short:'OF',region:'lembang',area:'Lembang',
  desc:{id:'Hutan pinus dengan koleksi ribuan anggrek, jembatan gantung, dan jalur kayu yang cantik saat lampu menyala di sore hari.',en:'A pine forest with thousands of orchids, a suspension bridge and wooden walkways that glow when the lights come on in the late afternoon.'},
  hl:{id:['Koleksi anggrek','Jembatan gantung','Hutan pinus'],en:['Orchid collection','Suspension bridge','Pine forest']}},
 {id:'lembang-park-zoo',drive:45,time:{id:'± 2–3 jam',en:'About 2 to 3 hours'},name:'Lembang Park & Zoo',short:'LZ',region:'lembang',area:'Lembang',
  desc:{id:'Kebun binatang keluarga yang tertata rapi di Lembang, dengan kampung gajah, area interaksi satwa, dan taman bermain anak.',en:'A well-kept family zoo in Lembang, with an elephant village, animal encounters and a kids’ playground.'},
  hl:{id:['Kampung gajah','Interaksi satwa','Ramah anak'],en:['Elephant village','Animal encounters','Kid-friendly']}},
 {id:'lodge-maribaya',drive:60,name:'The Lodge Maribaya',short:'LM',region:'lembang',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Diapit hutan pinus, The Lodge Maribaya terkenal dengan spot foto di ketinggian dan kafe dengan pemandangan lembah.',en:'Set among pine forests, The Lodge Maribaya is known for its high-up photo spots and cafés overlooking the valley.'},
  hl:{id:['Hutan pinus','Spot foto ketinggian','Kafe pemandangan'],en:['Pine forest','High-up photo spots','View café']}},
 {id:'nimo',drive:110,time:{id:'± 2 jam',en:'About 2 hours'},name:'Nimo Highland',short:'NH',region:'selatan',area:'Pangalengan',
  desc:{id:'Destinasi viral di Gunung Nini, Pangalengan, dengan jembatan kaca melingkar sepanjang 150 m di atas kebun teh. Pemandangan 360 derajat sampai Situ Cileunca.',en:'A hit destination on Mount Nini, Pangalengan, with a 150 m looping glass bridge above the tea estates and 360-degree views down to Situ Cileunca.'},
  hl:{id:['Jembatan kaca 150 m','Kebun teh Malabar','Bianglala & spot foto'],en:['150 m glass bridge','Malabar tea estates','Ferris wheel & photo spots']}},
 {id:'ranca-upas',drive:110,time:{id:'± 1,5 jam',en:'About 1.5 hours'},name:'Ranca Upas',short:'RU',region:'selatan',area:'Ciwidey',
  desc:{id:'Bumi perkemahan di hutan Ciwidey dengan penangkaran rusa. Anak-anak bisa memberi makan rusa langsung, lalu berendam di kolam air panas alami.',en:'A forest campground in Ciwidey with a deer sanctuary. Kids can feed the deer by hand, then soak in the natural hot-spring pool.'},
  hl:{id:['Memberi makan rusa','Kolam air panas','Ramah anak'],en:['Feed the deer','Hot-spring pool','Kid-friendly']}},
 {id:'situ-cileunca',drive:100,time:{id:'± 1,5 jam',en:'About 1.5 hours'},name:'Situ Cileunca',short:'SC',region:'selatan',area:'Pangalengan',
  desc:{id:'Danau ikonik Pangalengan dengan jembatan merah di tengah danau dan perahu wisata. Ingin rafting? Pilih Pangalengan River Rafting.',en:'Pangalengan’s signature lake, with a red bridge across the water and boat rides. Want to go rafting? See Pangalengan River Rafting.'},
  hl:{id:['Jembatan di atas danau','Naik perahu','Opsi rafting'],en:['Bridge over the lake','Boat rides','Rafting option']}},
 {id:'skyward',drive:20,name:'Skyward Project · 23 Paskal',short:'SP',region:'kota',img:'paskal',time:{id:'± 2–3 jam',en:'About 2 to 3 hours'},
  desc:{id:'Theme park di rooftop mall 23 Paskal dengan konsep stasiun kereta lama Bandung. Wahana edukatif dan seru untuk keluarga.',en:'A rooftop theme park at 23 Paskal mall, themed around Bandung’s old railway station, with fun and educational rides for families.'},
  hl:{id:['Theme park rooftop','Konsep stasiun lama','Satu kawasan dengan mall'],en:['Rooftop theme park','Old-station theme','Inside the mall']}},
 {id:'castello',drive:90,name:"D'Castello Ciater",short:'DC',region:'ciater',time:{id:'± 2 jam',en:'About 2 hours'},
  desc:{id:'Taman wisata bernuansa kastil Eropa di kawasan sejuk Ciater, Subang. Banyak spot foto dan area bermain keluarga.',en:'A European castle-themed park in the cool highlands of Ciater, Subang, with plenty of photo spots and family areas.'},
  hl:{id:['Nuansa kastil Eropa','Spot foto','Udara sejuk'],en:['Castle theme','Photo spots','Cool air']}},
 {id:'autopia',drive:45,name:'Autopia Museum & Park',short:'AU',region:'lembang',time:{id:'± 1,5 jam',en:'About 1.5 hours'},
  desc:{id:'Museum mobil modern di Jl. Raya Lembang, dengan koleksi dari mitra internasional, science center interaktif, dan area taman. Go-kart, racing simulator, dan wahana lain dibayar terpisah di lokasi.',en:'A modern car museum on Jl. Raya Lembang, with cars from international partners, a hands-on science center and a park. Go-karts, racing simulators and other rides are paid separately on site.'},
  hl:{id:['Museum mobil','Science center interaktif','Area taman dan kuliner'],en:['Car museum','Hands-on science center','Park and food area']}}
];
var DHRS=6;function dHrs(d){return (d&&d.hrs)||DHRS;}
function dDrive(d){var m=d.drive||60;return m<60?{id:'± '+m+' menit',en:'About '+m+' min'}:{id:'± '+Math.floor(m/60)+' jam'+(m%60?' '+(m%60)+' menit':''),en:'About '+Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':'')};}
function dOnsite(d){var h=Math.max(1,Math.floor((dHrs(d)*60-2*(d.drive||60))/30)/2);return {id:'± '+String(h).replace('.',',')+' jam di lokasi',en:'About '+h+' h on site'};}
function dDurLbl(d){return {id:dHrs(d)+' jam, termasuk perjalanan',en:dHrs(d)+' hours, travel included'};}
DESTS.forEach(function(d){if(!d.time)d.time=dOnsite(d);});
var DGAL={"rafting-pangalengan": 7, "rafting-ciater": 5, "autopia": 7, "castello": 8, "dusun-bambu": 8, "farmhouse": 8, "floating-market": 6, "great-asia-africa": 8, "kawah-putih": 5, "lembang-park-zoo": 9, "lodge-maribaya": 9, "nimo": 9, "orchid-forest": 9, "ranca-upas": 9, "situ-cileunca": 5, "situ-patenggang": 7, "skyward": 6, "tangkuban": 5, "trans-studio": 8, "udjo": 8};
// Foto destinasi dari tim (Drive HOOK). Sampul kartu = salah satu foto galeri (tanpa teks), dipilih yang paling natural
DESTS.forEach(function(d){var n=DGAL[d.id]||0,g=[];for(var i=1;i<=n;i++)g.push('assets/tour/dd/'+d.id+'/'+i+'.jpg');d.gal=g;if(n){d.img='dd/'+d.id+'/cover-sm';d.cover='assets/tour/dd/'+d.id+'/cover.jpg';}});
var TPKGS=[
 {id:'lembang',plus:{id:'Refreshment',en:'Refreshments'},sig:true,name:'Lembang Highlands Tour',img:'assets/tour/pkg-lembang.jpg',dur:{id:'1 hari · maks. 12 jam',en:'1 day · up to 12 hours'},loc:{id:'Lembang · Bandung Utara',en:'Lembang · North Bandung'},
  desc:{id:'Udara pegunungan, kawah gunung api, dan taman wisata keluarga di Lembang. Pilih 2 destinasi, lalu lanjut city tour dan belanja bila waktu masih ada.',en:'Mountain air, a volcano crater and family parks in Lembang. Pick 2 destinations, then carry on with a city tour and shopping if time allows.'},
  pick:['tangkuban','lembang-park-zoo','farmhouse','floating-market','castello','dusun-bambu','lodge-maribaya','great-asia-africa']},
 {id:'city',plus:{id:'Refreshment',en:'Refreshments'},name:'Bandung City Tour',img:'assets/tour/pkg-city.jpg',dur:{id:'1 hari · maks. 12 jam',en:'1 day · up to 12 hours'},loc:{id:'Kota Bandung',en:'Bandung City'},
  desc:{id:'Wahana hiburan, budaya Sunda, dan makan dengan pemandangan kota. Pilih 2 destinasi, lalu lanjut city tour, belanja, dan oleh-oleh.',en:'Theme parks, Sundanese culture and dinner with a city view. Pick 2 destinations, then carry on with a city tour, shopping and local treats.'},
  pick:['trans-studio','udjo','skyward'],
  eat:['Skyline Best View Resto (Dago Pakar)','Imago Hills','The Valley Bistro Café','Lawangwangi Creative Space','Karbon, rooftop Hotel Indigo Dago Pakar','Cocorico Café & Resto']},
 // Paket isi tetap (fix): 3 destinasi, tamu tidak memilih. Dari PPT 'Set Itinerary Day Tour Lembang' set 2, 4, 5.
 {id:'village',fix:true,plus:{id:'Refreshment',en:'Refreshments'},name:'Lembang Village & Gardens Tour',img:'assets/tour/dd/dusun-bambu/4.jpg',dur:{id:'1 hari · maks. 12 jam',en:'1 day · up to 12 hours'},loc:{id:'Lembang · Bandung Utara',en:'Lembang · North Bandung'},
  desc:{id:'Hari santai untuk keluarga: suasana pedesaan Eropa, budaya Asia dan Afrika, lalu danau dan taman di kaki pegunungan.',en:'An easy family day: a European-style village, the cultures of Asia and Africa, then a lake and gardens at the foot of the mountains.'},
  pick:['farmhouse','great-asia-africa','dusun-bambu'],end:[{t:{id:'City tour',en:'City tour'},d:{id:'Keliling Kota Bandung: Gedung Sate, Alun-Alun, dan Jalan Braga.',en:'Around Bandung City: Gedung Sate, Alun-Alun and Jalan Braga.'}},{t:{id:'Oleh-oleh dan jajanan khas',en:'Local treats'},d:{id:'Singgah di toko oleh-oleh dan jajanan khas Bandung. Belanja dan jajan dibayar sendiri.',en:'A stop for Bandung snacks and treats to take home. Purchases at your own cost.'}}]},
 {id:'zoo',fix:true,plus:{id:'Refreshment',en:'Refreshments'},name:'Lembang Zoo & Valley Tour',img:'assets/tour/dd/lembang-park-zoo/2.jpg',dur:{id:'1 hari · maks. 12 jam',en:'1 day · up to 12 hours'},loc:{id:'Lembang · Bandung Utara',en:'Lembang · North Bandung'},
  desc:{id:'Bertemu satwa di kebun binatang, menikmati pemandangan lembah dan hutan pinus, lalu jajan di pasar terapung. Pas untuk keluarga dengan anak.',en:'Meet the animals at the zoo, take in valley and pine forest views, then snack at the floating market. A great fit for families with kids.'},
  pick:['lembang-park-zoo','lodge-maribaya','floating-market'],end:[{t:{id:'City tour',en:'City tour'},d:{id:'Keliling Kota Bandung: Gedung Sate, Alun-Alun, dan Jalan Braga.',en:'Around Bandung City: Gedung Sate, Alun-Alun and Jalan Braga.'}},{t:{id:'Belanja',en:'Shopping stop'},d:{id:'Factory outlet, Cihampelas, atau Jl. Riau, sesuai permintaan Anda.',en:'Factory outlets, Cihampelas or Jl. Riau, whichever you prefer.'}}]},
 {id:'volcano',fix:true,plus:{id:'Refreshment',en:'Refreshments'},name:'Volcano & Pine Forest Tour',img:'assets/tour/dd/tangkuban/2.jpg',dur:{id:'1 hari · maks. 12 jam',en:'1 day · up to 12 hours'},loc:{id:'Lembang · Bandung Utara',en:'Lembang · North Bandung'},
  desc:{id:'Kawah gunung api di pagi hari, hutan pinus dan anggrek, pemandangan lembah, lalu bersantai di kafe dengan pemandangan kota.',en:'A volcano crater in the morning, a pine and orchid forest, valley views, then a relaxed café stop overlooking the city.'},
  pick:['tangkuban','orchid-forest','lodge-maribaya'],xt:{id:'Tiket masuk Imago Hills',en:'Entrance to Imago Hills'},end:[{t:{id:'Imago Hills',en:'Imago Hills'},d:{id:'Kafe di Dago Pakar dengan pemandangan kota dan perbukitan. Tiket masuk sudah termasuk, makan dan minum dibayar sendiri.',en:'A café in Dago Pakar overlooking the city and hills. Entrance included, food and drinks at your own cost.'}},{t:{id:'Oleh-oleh dan jajanan khas',en:'Local treats'},d:{id:'Singgah di toko oleh-oleh dan jajanan khas Bandung. Belanja dan jajan dibayar sendiri.',en:'A stop for Bandung snacks and treats to take home. Purchases at your own cost.'}}]}
];
function pkInc(p){var a=L(TINC).slice();if(p.fix)a[1]=L({id:'Tiket masuk ke '+p.pick.length+' destinasi',en:'Entrance tickets to all '+p.pick.length+' destinations'});return a.concat(p.xt?[L(p.xt)]:[],p.plus?[L(p.plus)]:[]);}
var dRegion='all';
function destById(id){return DESTS.filter(function(d){return d.id===id;})[0];}
function dMedia(d,cls){return '<div class="'+cls+'"><div class="crs-ph" aria-hidden="true"><span>'+d.short+'</span></div>'+(d.img?'<img src="assets/tour/'+d.img+'.jpg" alt="'+d.name+'" loading="lazy" onerror="this.remove()">':'')+'</div>';}
function dRegionLabel(id){var r=DREG.filter(function(x){return x.id===id;})[0];return r?L(r.label):'';}
function dLoc(d){return d.region==='selatan'?(d.area||'')+' · '+dRegionLabel('selatan'):(d.region==='kota'||d.region==='ciater')?dRegionLabel(d.region):dRegionLabel(d.region)+', Bandung';}
var RINC={id:['Kendaraan, sopir, BBM, dan parkir','Tiket rafting dan akses lokasi','Perahu, helm, pelampung, dan dayung','Pemandu rafting dan tim rescue','Asuransi kegiatan rafting','Jemput dan antar di area Bandung'],en:['Vehicle, driver, fuel and parking','Rafting ticket and site access','Raft, helmet, life jacket and paddle','Rafting guide and rescue team','Rafting activity insurance','Pick-up and drop-off within Bandung']};
function raftInfo(o){return {id:['Usia minimal '+o.age+' tahun. Anak di bawah usia itu tidak ikut rafting; tanyakan dulu ke admin','Tidak untuk ibu hamil atau yang memiliki riwayat penyakit jantung, epilepsi, asma, atau cedera tulang yang belum pulih','Minimal '+o.min+' peserta per pemesanan; grup lebih kecil silakan tanya admin','Jadwal bergantung pada debit air dan cuaca. Keputusan operator di lokasi berlaku demi keselamatan'],en:['Minimum age '+o.age+'. Younger children cannot join the rafting; please ask us first','Not suitable during pregnancy, or with a history of heart disease, epilepsy, asthma or an unhealed bone injury','At least '+o.min+' people per booking; for smaller groups, please ask us','Runs depend on water level and weather. The operator on site has the final say on safety']};}
var TINC={id:['Kendaraan, sopir, BBM, dan parkir','Tiket masuk destinasi pilihan','Jemput dan antar di area Bandung'],en:['Vehicle, driver, fuel and parking','Entrance tickets to your chosen destinations','Pick-up and drop-off within Bandung']};
var TEXC={id:'Makan, belanja pribadi, tiket destinasi tambahan di luar pilihan, dan tips.',en:'Meals, personal shopping, entrance to extra destinations beyond your picks, and tips.'};
// Harga acuan: 'RAB Paket Wisata 18 Destinasi - Bandung 6jam.xlsx' (29 Des 2026), tarif WNA, dasar 2 orang, kurs 18.400. Sejak 30 Des 2026 harga disimpan dalam USD (hasil RAB dibagi 18.400, dibulatkan).
// Destinasi satuan: sheet Paket Per Destinasi kolom K (WD) dan N (WE), mobil 6 jam 500rb, margin 30%. WE ikut dibulatkan ke atas per 5.000 seperti WD.
// Paket: sheet Package dan Paket Set Lembang (mobil 12 jam, margin 30%).
// Rafting tidak ada di RAB: rumus yang sama + tiket hasil riset (Ciater 170rb mobil 6 jam, Pangalengan 175rb mobil 12 jam karena 8 jam).
var TPR={pkg:{lembang:{wd:57,we:70,ex:{id:'Lembang Park & Zoo + Tangkuban Parahu',en:'Lembang Park & Zoo + Tangkuban Parahu'}},
 city:{wd:69,we:79,ex:{id:'Saung Angklung Udjo + Trans Studio Bandung',en:'Saung Angklung Udjo + Trans Studio Bandung'}},
 // sheet Paket Set Lembang: Set 2, Set 4, Set 5
 village:{wd:45,we:48},
 zoo:{wd:52,we:58},
 volcano:{wd:65,we:75}},
 dst:{'tangkuban':{wd:34,we:41},'kawah-putih':{wd:28,we:28},'floating-market':{wd:22,we:22},'great-asia-africa':{wd:23,we:23},'farmhouse':{wd:22,we:22},'trans-studio':{wd:46,we:53},'udjo':{wd:28,we:28},'dusun-bambu':{wd:22,we:22},'situ-patenggang':{wd:29,we:33},'orchid-forest':{wd:27,we:27},'lembang-park-zoo':{wd:29,we:32},'lodge-maribaya':{wd:24,we:24},'nimo':{wd:24,we:24},'ranca-upas':{wd:23,we:23},'situ-cileunca':{wd:21,we:21},'skyward':{wd:23,we:23},'castello':{wd:22,we:22},'autopia':{wd:48,we:54},'rafting-pangalengan':{wd:42,we:46},'rafting-ciater':{wd:32,we:32}}};
// Harga tour berpatokan pada USD. Mata uang lain mengikuti kurs pasar harian (loadFx), tidak memakai kurs tim analis.
// Angka di FX hanya cadangan bila kurs pasar gagal dimuat (kurs tengah 29 Des 2026). Golf tidak memakai ini, tetap USD.
var FX={USD:1,IDR:18480,SGD:1.30,MYR:4.16},FX0={IDR:18480,SGD:1.30,MYR:4.16},CURS=['USD','SGD','MYR','IDR'],CUR_CC={ID:'IDR',SG:'SGD',MY:'MYR'},CUR='USD';
function fxOne(n,c){var v=n*FX[c];return c==='IDR'?Math.round(v/1000)*1000:Math.round(v);}
function fxFmt(v,c){var t=String(v).replace(/\B(?=(\d{3})+(?!\d))/g,LANG==='en'?',':'.');return c==='IDR'&&LANG!=='en'?'Rp'+t:c+' '+t;}
function mny(n,q){return fxFmt(fxOne(n,CUR)*(q||1),CUR);}
function mny2(n,q){return CUR==='USD'?'± '+fxFmt(fxOne(n,'IDR')*(q||1),'IDR'):fxFmt(n*(q||1),'USD');}
function mnyWa(n,q){return ['USD','IDR'].filter(function(c){return c!==CUR;}).map(function(c){return fxFmt(fxOne(n,c)*q,c);}).join(' / ');}
// Kurs ditolak bila tidak wajar (lebih dari 25% dari angka cadangan), supaya data rusak tidak mengubah harga.
function fxUse(r){var o={};for(var k in FX0){var v=+(r&&(r[k]||r[k.toLowerCase()]));if(!(v>FX0[k]*.75&&v<FX0[k]*1.25))return null;o[k]=v;}for(k in o)FX[k]=o[k];return o;}
function loadFx(){
  var c=null;try{c=JSON.parse(localStorage.getItem('ct-fx'));}catch(e){}
  var age=c&&c.t?Date.now()-c.t:1/0;
  if(age>=0&&age<7*864e5&&fxUse(c.r)&&age<6*36e5)return;
  if(!window.fetch)return;
  function get(u,pick){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){var o=fxUse(pick(d));if(!o)throw 0;try{localStorage.setItem('ct-fx',JSON.stringify({t:Date.now(),r:o}));}catch(e){}renderTourPage();});}
  get('https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',function(d){return d.usd;})
   .catch(function(){return get('https://api.frankfurter.dev/v1/latest?base=USD&symbols=IDR,SGD,MYR',function(d){return d.rates;});}).catch(function(){});
}
function curSel(){return '<label class="cur-l"><span>'+L({id:'Mata uang',en:'Currency'})+'</span><select class="cur-s" onchange="setCur(this.value)">'+CURS.map(function(c){return '<option value="'+c+'"'+(c===CUR?' selected':'')+'>'+c+'</option>';}).join('')+'</select></label>';}
function curShow(c){if(!FX[c]||c===CUR)return;CUR=c;renderTourPage();}
function setCur(c){try{localStorage.setItem('ct-cur',c);}catch(e){}window.__curPick=1;curShow(c);}
function renderCurBars(){[].forEach.call(document.querySelectorAll('[data-curbar]'),function(e){e.innerHTML=curSel();});}
// Urutan: pilihan pengunjung, lalu negara dari Cloudflare (/cdn-cgi/trace). Zona waktu hanya tebakan awal sampai negara terbaca.
function curInit(){
  if(!$('tpkGrid')&&!$('destGrid')&&!$('tdp'))return;
  loadFx();
  var m=null;try{m=localStorage.getItem('ct-cur');}catch(e){}
  if(m&&FX[m]){CUR=m;return;}
  var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  CUR=/Jakarta|Makassar|Jayapura|Pontianak/.test(z)?'IDR':/Singapore/.test(z)?'SGD':/Kuala_Lumpur|Kuching/.test(z)?'MYR':'USD';
  if(!window.fetch)return;
  fetch('/cdn-cgi/trace',{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(t){var c=/^loc=([A-Z]{2})$/m.exec(t);if(c&&!window.__curPick)curShow(CUR_CC[c[1]]||'USD');}).catch(function(){});
}
function minPax(o){return 'min. '+((o&&o.min)||TMIN)+' pax';}
function tPrFrom(kind,id){if(kind==='pkg'){var p=TPR.pkg[id];return p?p.wd:null;}var d=TPR.dst[id];return d?d.wd:null;}
// Tanggal merah + cuti bersama 2027 di hari kerja (SKB 3 Menteri 15 Sep 2026). Tambah daftar tahun berikutnya di sini.
var HOLI=['2027-01-01','2027-01-05','2027-02-05','2027-03-08','2027-03-09','2027-03-10','2027-03-11','2027-03-12','2027-03-15','2027-03-25','2027-03-26','2027-05-06','2027-05-17','2027-05-18','2027-05-19','2027-05-20','2027-06-01','2027-08-17','2027-12-24'];
function tPrDay(kind,id,dateStr){var we=false;if(dateStr){var g=new Date(dateStr+'T00:00:00').getDay();we=(g===0||g===6||HOLI.indexOf(dateStr)>-1);}
 if(kind==='pkg'){var p=TPR.pkg[id];if(!p)return null;return {usd:we?p.we:p.wd,we:we};}var d=TPR.dst[id];return d?{usd:we?d.we:d.wd,we:we}:null;}
function tPriceTbd(id){var p=TPR.pkg[id];if(!p)return '<div class="gpk2-price"><span>'+L({id:'Mulai dari',en:'From'})+'</span><b>USD –</b></div>';return '<div class="gpk2-price"><span>'+L({id:'Mulai dari',en:'From'})+'</span><b>'+mny(p.wd)+'</b><small class="usd">'+mny2(p.wd)+'</small><small class="mp">'+L({id:'per orang',en:'per person'})+' · '+minPax()+'</small></div>';}
function renderTourPkgs(){
  var el=$('tpkGrid'); if(!el) return;
  if(!el.getAttribute('data-dm')){el.setAttribute('data-dm','1');el.addEventListener('click',function(e){if(e.target.closest('button:not([data-detail]),a'))return;var c=e.target.closest('.gpk2');if(c)location.href='tour-detail.html#p='+c.getAttribute('data-pid');});}
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICS=[[S+'<path d="M5 17h14M6 17l1.5-6h9L18 17"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg>',{id:'Transport',en:'Transport'}],[S+'<path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/></svg>',{id:'Tiket masuk',en:'Entrance tickets'}],[S+'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/></svg>',{id:'Belanja',en:'Shopping'}],[S+'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',{id:'Maks. 12 jam',en:'Up to 12 hours'}]];
  el.innerHTML=TPKGS.map(function(p){
    var names=p.pick.map(function(id){return destById(id).name;});
    var incl=p.fix?[L({id:p.pick.length+' destinasi: ',en:p.pick.length+' destinations: '})+names.join(', '),
      L({id:'Lanjut: ',en:'Then: '})+p.end.map(function(e,i){var t=L(e.t);return t!=='Imago Hills'?t.charAt(0).toLowerCase()+t.slice(1):t;}).join(L({id:' dan ',en:' and '})),
      L({id:'Transport, sopir, BBM, parkir, tiket masuk, dan refreshment',en:'Transport, driver, fuel, parking, entrance tickets and refreshments'})]:[L({id:'Pilih 2 dari '+p.pick.length+' destinasi: ',en:'Pick 2 of '+p.pick.length+': '})+names.slice(0,4).join(', ')+(names.length>4?L({id:', dan lainnya',en:' and more'}):''),
      L({id:'Bonus: city tour, diantar belanja, dan oleh-oleh',en:'Extras: city tour, shopping stops and local treats'}),
      L({id:'Transport, sopir, BBM, parkir, dan tiket masuk',en:'Transport, driver, fuel, parking and entrance tickets'})];
    if(p.eat) incl.push(L({id:'Opsional: makan malam dengan pemandangan kota',en:'Optional: dinner with a city view'}));
    return '<article class="gpk2 tpk" data-pid="'+p.id+'">'+
      '<div class="gpk2-ph"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"><span class="gpk2-dur">'+L(p.dur)+'</span>'+(p.sig?'<span class="gpk2-badge">'+L({id:'Paling diminati',en:'Most popular'})+'</span>':'')+'</div>'+
      '<div class="gpk2-bd"><h3>'+p.name+'</h3><p class="m-only tv-loc">'+PIN+'<span>'+L(p.loc)+'</span></p><p class="pk-desc">'+L(p.desc)+'</p>'+
      '<ul class="gpk2-ic">'+ICS.map(function(c,i){if(p.fix&&i===2)c=[IC_.pin,{id:p.pick.length+' destinasi',en:p.pick.length+' destinations'}];return '<li>'+c[0]+'<span>'+L(c[1])+'</span></li>';}).join('')+'</ul>'+
      '<ul class="gpk2-incl">'+incl.map(function(i){return '<li>'+I.check+'<span>'+i+'</span></li>';}).join('')+'</ul>'+
      tPriceTbd(p.id)+
      '<button type="button" class="dlink" data-detail>'+L({id:'Lihat detail paket',en:'See package details'})+' ›</button>'+
      '<div class="gpk2-foot"><button class="btn btn-primary" data-detail>'+L({id:'Pesan paket',en:'Book package'})+'</button><button class="btn btn-out" onclick="tourAsk(\''+p.name+'\')">'+L({id:'Tanya admin',en:'Ask us'})+'</button></div>'+
      '<div class="m-only tv-ft tv-ft-q"><button type="button" class="btn btn-primary" data-detail>'+L({id:'Lihat & Pesan',en:'View & Book'})+'</button></div>'+
      '</div></article>';
  }).join('');
}
function renderDestFilters(){var el=$('destFilters');if(!el)return;el.innerHTML=DREG.map(function(r){return '<button class="chip'+(r.id===dRegion?' on':'')+'" onclick="dRegion=\''+r.id+'\';renderDestFilters();renderDests()">'+L(r.label)+'</button>';}).join('');}
function renderDests(){
  var el=$('destGrid'); if(!el) return;
  var list=dRegion==='all'?DESTS:DESTS.filter(function(d){return d.region===dRegion;});
  el.innerHTML=list.map(function(d){
    return '<a class="tdc" href="tour-detail.html#d='+d.id+'">'+
      '<div class="tdc-ph">'+(DESTS.indexOf(d)<3?'<span class="tdc-rk">'+L({id:'Terpopuler',en:'Most visited'})+' #'+(DESTS.indexOf(d)+1)+'</span>':'')+(d.img?'<img src="assets/tour/'+d.img+'.jpg" alt="'+d.name+'" loading="lazy">'+pcr('tour/'+d.img):'<span class="tdc-in">'+d.short+'</span>')+'</div>'+
      '<div class="tdc-bd"><span class="tdc-loc">'+PIN+dLoc(d)+'</span><h3>'+d.name+'</h3>'+
      '<p class="tdc-sub">'+L({id:dHrs(d)+' jam',en:dHrs(d)+' hours'})+' · '+L(d.raft?{id:'Termasuk transport & rafting',en:'Transport & rafting included'}:{id:'Termasuk transport & tiket',en:'Transport & ticket included'})+'</p>'+
      '<div class="tdc-pr"><b>'+mny(tPrFrom('dst',d.id))+'</b><span class="usd">'+mny2(tPrFrom('dst',d.id))+'</span><small>'+L({id:'per orang',en:'per person'})+' · '+minPax(d)+'</small></div></div></a>';
  }).join('');
}
function tourDetail(id){
  var p=TPKGS.filter(function(x){return x.id===id;})[0]; if(!p) return;
  var picks=p.pick.map(function(k){var d=destById(k);return '<li class="tpk-o" onclick="dmClose();destDetail(\''+d.id+'\')">'+(d.img?'<img src="assets/tour/'+d.img+'.jpg" alt="">':'<span class="tpk-ph">'+d.short+'</span>')+'<span><b>'+d.name+'</b></span></li>';}).join('');
  var h='<div class="dm-hero"><img src="'+p.img+'" alt="'+p.name+'"><span class="gpk2-dur">'+L(p.dur)+'</span></div>'+
   '<div class="dm-in"><span class="dm-kick">'+L(p.loc)+'</span><h3>'+p.name+'</h3><p class="dm-lead">'+L(p.desc)+'</p>'+
   '<div class="dm-price q"><b>'+mny(TPR.pkg[p.id].wd)+'</b><p>'+mny2(TPR.pkg[p.id].wd)+' · '+L({id:'per orang',en:'per person'})+' · '+minPax()+'</p></div>'+
   '<h4>'+L(p.fix?{id:'1. Destinasi',en:'1. Destinations'}:{id:'1. Pilih 2 destinasi',en:'1. Pick 2 destinations'})+'</h4><ul class="tpk-opts">'+picks+'</ul>'+
   '<h4>'+L({id:'2. Bonus bila waktu masih tersedia',en:'2. Extras if time allows'})+'</h4>'+dmList(L({id:['City tour gratis: Gedung Sate, Alun-Alun Bandung, Braga, sesuai permintaan','Diantar belanja: factory outlet, Jl. Cihampelas, Jl. Riau, Rumah Mode, PVJ','Tempat oleh-oleh: Kartika Sari, Brownies Amanda, Bolu Susu Lembang'],en:['Free city tour: Gedung Sate, Alun-Alun Bandung, Braga, on request','Shopping stops: factory outlets, Jl. Cihampelas, Jl. Riau, Rumah Mode, PVJ','Local treats: Kartika Sari, Brownies Amanda, Bolu Susu Lembang']}))+
   (p.eat?'<h4>'+L({id:'3. Makan dengan pemandangan (opsional)',en:'3. Dinner with a view (optional)'})+'</h4><p class="dm-sub">'+L({id:'Kami antar ke restoran pilihan Anda. Biaya makan tidak termasuk.',en:'We drive you to the restaurant of your choice. Meals are not included.'})+'</p>'+dmList(p.eat):'')+
   '<h4>'+L({id:'Sudah termasuk',en:'Included'})+'</h4>'+dmList(pkInc(p))+
   '<div class="dm-two"><div><h4>'+L({id:'Tidak termasuk',en:'Not included'})+'</h4><p>'+L(TEXC)+'</p></div><div><h4>'+L({id:'Durasi',en:'Duration'})+'</h4><p>'+L({id:'Maksimal 12 jam sejak penjemputan. Setelah tur selesai, Anda diantar kembali ke area Bandung sesuai permintaan.',en:'Up to 12 hours from pick-up. When the tour ends, we drop you anywhere in Bandung you like.'})+'</p></div></div>'+
   '<p class="dm-note">'+L({id:'Urutan kunjungan menyesuaikan waktu dan jarak antar lokasi, karena waktu tugas sopir maksimal 12 jam per hari.',en:'The order of stops follows time and distance between places, as our driver’s working day is limited to 12 hours.'})+'</p>'+
   '<div class="dm-cta"><button type="button" class="btn btn-primary" onclick="dmClose();tourPick(\'pkg:'+p.id+'\')">'+L({id:'Dapatkan Penawaran',en:'Get a Quote'})+'</button><button type="button" class="btn btn-out" onclick="tourAsk(\''+p.name+'\')">'+L({id:'Tanya via WhatsApp',en:'Ask on WhatsApp'})+'</button></div></div>';
  dmOpen(h,p.name);
}
function destDetail(id){
  var d=destById(id); if(!d) return;
  var pk=TPKGS.filter(function(p){return p.pick.indexOf(id)>-1;})[0];
  var h='<div class="dm-hero crs-ph-bg"><span class="dm-ph">'+d.short+'</span>'+(d.img?'<img src="assets/tour/'+d.img+'.jpg" alt="'+d.name+'" onerror="this.remove()">':'')+'<span class="gpk2-dur">'+dRegionLabel(d.region)+'</span></div>'+
   '<div class="dm-in"><span class="dm-kick">'+L({id:'Destinasi satuan',en:'Single destination'})+'</span><h3>'+d.name+'</h3><p class="dm-lead">'+L(d.desc)+'</p>'+
   '<h4>'+L({id:'Sorotan',en:'Highlights'})+'</h4>'+dmList(L(d.hl))+
   '<div class="dm-price q"><b>'+L({id:'Harga menyusul',en:'Price coming soon'})+'</b><p>'+L({id:'Sudah termasuk transport pulang-pergi dari area Bandung dan tiket masuk.',en:'Includes return transport from Bandung and the entrance ticket.'})+'</p></div>'+
   '<h4>'+L({id:'Sudah termasuk',en:'Included'})+'</h4>'+dmList(L({id:['Kendaraan, sopir, BBM, dan parkir','Tiket masuk '+d.name,'Jemput dan antar di area Bandung'],en:['Vehicle, driver, fuel and parking','Entrance ticket to '+d.name,'Pick-up and drop-off within Bandung']}))+
   (pk?'<p class="dm-note">'+L({id:'Ingin 2 destinasi sekaligus? Destinasi ini juga ada di paket ',en:'Want 2 destinations in one day? This place is also part of the '})+'<a href="#paket" onclick="dmClose();tourDetail(\''+pk.id+'\');return false">'+pk.name+'</a>.</p>':'')+
   '<div class="dm-cta"><button type="button" class="btn btn-primary" onclick="dmClose();tourPick(\'dst:'+d.id+'\')">'+L({id:'Pesan destinasi ini',en:'Book this destination'})+'</button><button type="button" class="btn btn-out" onclick="tourAsk(\''+d.name.replace(/'/g,"\\'")+'\')">'+L({id:'Tanya via WhatsApp',en:'Ask on WhatsApp'})+'</button></div></div>';
  dmOpen(h,d.name);
}
function fillTour(){
  var s=$('tPick'); if(!s) return; var v=s.value;
  s.innerHTML='<optgroup label="'+L({id:'Paket tour',en:'Tour packages'})+'">'+TPKGS.map(function(p){return opt('pkg:'+p.id,p.name,v==='pkg:'+p.id);}).join('')+'</optgroup>'+
   '<optgroup label="'+L({id:'Destinasi satuan',en:'Single destinations'})+'">'+DESTS.map(function(d){return opt('dst:'+d.id,d.name,v==='dst:'+d.id);}).join('')+'</optgroup>';
}
function tourPick(v){var s=$('tPick');if(!s)return;s.value=v;nav('pesan-tour');}
function tourAsk(name){window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(L({id:'Halo Cabin Trans, saya ingin tanya tentang tur ',en:'Hello Cabin Trans, I would like to ask about the tour '})+name+'.'),'_blank','noopener');return false;}
function tourSubmit(ev){
  ev.preventDefault();
  var d=$('tDate'),n=$('tName'),p=$('tPhone'),okp=p.value.replace(/[^0-9]/g,'').length>=9;
  d.parentNode.classList.toggle('err',!d.value);n.parentNode.classList.toggle('err',!n.value.trim());p.parentNode.classList.toggle('err',!okp);
  if(!d.value||!n.value.trim()||!okp){toast(L({id:'Lengkapi tanggal, nama, dan nomor WhatsApp',en:'Please fill in the date, name and WhatsApp number'}));return;}
  var M=[L({id:'Halo Cabin Trans, saya ingin memesan tur:',en:'Hello Cabin Trans, I would like to book a tour:'}),'',
   '*'+L({id:'Pilihan',en:'Choice'})+':* '+selText('tPick'),'*'+L({id:'Tanggal',en:'Date'})+':* '+fmtDate(d.value),'*'+L({id:'Peserta',en:'Travellers'})+':* '+selText('tPax'),
   '*'+L({id:'Titik jemput',en:'Pick-up'})+':* '+($('tPickup').value.trim()||'-')];
  var note=$('tNote').value.trim(); if(note) M.push('*'+L({id:'Catatan',en:'Note'})+':* '+note);
  M.push('','*'+L({id:'Nama',en:'Name'})+':* '+n.value.trim(),'*WhatsApp:* '+p.value.trim());
  try{window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(M.join('\n')),'_blank','noopener');}catch(e){}
}
function renderTourPage(){renderCurBars();renderTourPkgs();renderDestFilters();renderDests();fillTour();renderTourDetail();}
/* ===== TOUR DETAIL PAGE (draft, Viator-style) ===== */
var TPX={lembang:{gal:['assets/tour/pkg-lembang.jpg','assets/tour/dd/tangkuban/1.jpg','assets/tour/dd/lembang-park-zoo/2.jpg','assets/tour/dd/farmhouse/3.jpg','assets/tour/dd/floating-market/2.jpg','assets/tour/dd/great-asia-africa/3.jpg','assets/tour/dd/dusun-bambu/4.jpg','assets/tour/dd/lodge-maribaya/4.jpg','assets/tour/gedung-sate.jpg','assets/tour/cihampelas.jpg'],
  hl:{id:['Kawah gunung api Tangkuban Parahu dari bibir kawah','Pilih 2 dari 8 destinasi favorit Lembang','City tour, belanja, dan oleh-oleh tanpa biaya tambahan','Dijemput dan diantar kembali di area Bandung'],en:['Look into the Tangkuban Parahu volcano crater from its rim','Pick 2 of 8 favourite Lembang destinations','City tour, shopping and local treats at no extra cost','Pick-up and drop-off anywhere in Bandung']},
  bring:{id:['Jaket tipis, udara Lembang sejuk','Sepatu nyaman untuk berjalan','Uang tunai untuk makan dan jajan'],en:['A light jacket, Lembang is cool','Comfortable walking shoes','Cash for meals and snacks']}},
 city:{gal:['assets/tour/pkg-city.jpg','assets/tour/dd/trans-studio/1.jpg','assets/tour/dd/trans-studio/4.jpg','assets/tour/dd/udjo/3.jpg','assets/tour/dd/udjo/6.jpg','assets/tour/dd/skyward/2.jpg','assets/tour/dd/skyward/1.jpg','assets/tour/braga.jpg','assets/tour/gedung-sate.jpg','assets/tour/cihampelas.jpg'],
  hl:{id:['Wahana seru Trans Studio atau Skyward Project','Pertunjukan angklung interaktif di Saung Udjo','Makan malam dengan pemandangan lampu kota (opsional)','City tour, belanja, dan oleh-oleh tanpa biaya tambahan'],en:['Thrill rides at Trans Studio or Skyward Project','Interactive angklung show at Saung Udjo','Dinner with a city-lights view (optional)','City tour, shopping and local treats at no extra cost']},
  bring:{id:['Pakaian santai dan nyaman','Uang tunai untuk makan dan belanja','Kamera atau ponsel untuk foto'],en:['Comfortable casual clothes','Cash for meals and shopping','A camera or phone for photos']}},
 village:{gal:['assets/tour/dd/dusun-bambu/4.jpg','assets/tour/dd/farmhouse/5.jpg','assets/tour/dd/great-asia-africa/1.jpg','assets/tour/dd/dusun-bambu/1.jpg','assets/tour/dd/farmhouse/4.jpg','assets/tour/dd/great-asia-africa/3.jpg','assets/tour/dd/farmhouse/2.jpg','assets/tour/dd/great-asia-africa/5.jpg','assets/tour/dd/dusun-bambu/5.jpg','assets/tour/gedung-sate.jpg'],
  hl:{id:['Taman bergaya desa Eropa di Farmhouse Lembang','Miniatur budaya Asia dan Afrika dalam satu taman','Danau dan taman bunga di Dusun Bambu','Rute paling santai, cocok untuk semua usia'],en:['A European-style village park at Farmhouse Lembang','Asian and African cultures in one park','The lake and flower gardens at Dusun Bambu','Our most relaxed route, good for all ages']},
  bring:{id:['Jaket tipis, udara Lembang sejuk','Sepatu nyaman untuk berjalan','Uang tunai untuk makan dan jajan'],en:['A light jacket, Lembang is cool','Comfortable walking shoes','Cash for meals and snacks']}},
 zoo:{gal:['assets/tour/dd/lembang-park-zoo/2.jpg','assets/tour/dd/lodge-maribaya/4.jpg','assets/tour/dd/floating-market/2.jpg','assets/tour/dd/lembang-park-zoo/5.jpg','assets/tour/dd/lodge-maribaya/3.jpg','assets/tour/dd/floating-market/1.jpg','assets/tour/dd/lembang-park-zoo/9.jpg','assets/tour/dd/lodge-maribaya/7.jpg','assets/tour/dd/floating-market/3.jpg','assets/tour/cihampelas.jpg'],
  hl:{id:['Melihat dan berinteraksi dengan satwa di Lembang Park & Zoo','Pemandangan lembah dan hutan pinus di The Lodge Maribaya','Jajan dari perahu di Floating Market Lembang','City tour dan belanja di Kota Bandung'],en:['See and meet the animals at Lembang Park & Zoo','Valley and pine forest views at The Lodge Maribaya','Snacks sold from boats at Floating Market Lembang','City tour and shopping in Bandung']},
  bring:{id:['Jaket tipis, udara Lembang sejuk','Sepatu nyaman untuk berjalan','Topi atau tabir surya','Uang tunai untuk makan dan jajan'],en:['A light jacket, Lembang is cool','Comfortable walking shoes','A hat or sunscreen','Cash for meals and snacks']}},
 volcano:{gal:['assets/tour/dd/tangkuban/2.jpg','assets/tour/dd/orchid-forest/5.jpg','assets/tour/dd/lodge-maribaya/1.jpg','assets/tour/dd/tangkuban/1.jpg','assets/tour/dd/orchid-forest/7.jpg','assets/tour/dd/lodge-maribaya/7.jpg','assets/tour/dd/tangkuban/3.jpg','assets/tour/dd/orchid-forest/4.jpg','assets/tour/dd/lodge-maribaya/8.jpg'],
  hl:{id:['Kawah gunung api Tangkuban Parahu dari bibir kawah','Hutan pinus dan anggrek di Orchid Forest Cikole','Pemandangan lembah di The Lodge Maribaya','Kafe dengan pemandangan kota di Imago Hills'],en:['The Tangkuban Parahu crater seen from its rim','Pines and orchids at Orchid Forest Cikole','Valley views at The Lodge Maribaya','A café with a city view at Imago Hills']},
  bring:{id:['Jaket, udara di kawah dingin','Sepatu nyaman untuk berjalan','Masker, ada aroma belerang di kawah','Uang tunai untuk makan dan jajan'],en:['A jacket, it is cold at the crater','Comfortable walking shoes','A mask for the sulphur smell at the crater','Cash for meals and snacks']}}};
var TDS={pax:2,kid:0,inf:0,sel:[]};
function tdq(k){var m=new RegExp('[?&#]'+k+'=([^&]+)').exec(location.hash+'&'+location.search);return m?decodeURIComponent(m[1]):'';}
window.addEventListener('hashchange',function(){if($('tdp')){tdGi=0;TDS.sel=[];renderTourDetail();window.scrollTo(0,0);}});
function tdItem(){var p=tdq('p'),d=tdq('d');
  if(p){var x=TPKGS.filter(function(z){return z.id===p;})[0];if(x)return {kind:'pkg',o:x,x:TPX[x.id]};}
  if(d){var y=destById(d);if(y)return {kind:'dst',o:y,x:{gal:(y.gal&&y.gal.length?y.gal:['assets/tour/pkg-lembang.jpg']),hl:y.hl,bring:y.raft?{id:['Pakaian ganti dan handuk','Sandal gunung atau sepatu air','Tabir surya dan obat pribadi','Uang tunai untuk makan dan jajan'],en:['Change of clothes and a towel','Strap sandals or water shoes','Sunscreen and personal medicine','Cash for meals and snacks']}:{id:['Pakaian dan sepatu nyaman','Uang tunai untuk makan dan jajan'],en:['Comfortable clothes and shoes','Cash for meals and snacks']}}};}
  return {kind:'pkg',o:TPKGS[0],x:TPX[TPKGS[0].id]};}
var IC_={clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 car:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17l1.5-6h9L18 17"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/></svg>',
 tix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/></svg>',
 grp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'};
var tdGi=0;
function tdGal(g){var el=$('tdGal');if(!el)return;
  el.innerHTML='<div class="tdg-thumbs">'+g.map(function(s,i){return '<button type="button" class="tdg-t'+(i===tdGi?' on':'')+'" onclick="tdGo('+i+')"><img src="'+s+'" alt=""></button>';}).join('')+'</div>'+
   '<div class="tdg-main"><img src="'+g[tdGi]+'" alt="'+tdItem().o.name+'">'+pcr(g[tdGi])+'<button type="button" class="tdg-nav prev" aria-label="Sebelumnya" onclick="tdGo('+((tdGi-1+g.length)%g.length)+')">‹</button><button type="button" class="tdg-nav next" aria-label="Berikutnya" onclick="tdGo('+((tdGi+1)%g.length)+')">›</button><span class="tdg-n">'+(tdGi+1)+' / '+g.length+'</span></div>';}
function tdGo(i){tdGi=i;tdGal(tdItem().x.gal);}
function tdTab(t){document.querySelectorAll('.tdp-tabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-t')===t);});document.querySelectorAll('.tdp-pane').forEach(function(p){p.hidden=p.getAttribute('data-t')!==t;});}
function tdToggle(id){var it=tdItem();if(it.kind!=='pkg'||it.o.fix)return;var i=TDS.sel.indexOf(id);if(i>-1)TDS.sel.splice(i,1);else{if(TDS.sel.length>=2){toast(L({id:'Maksimal 2 destinasi. Hapus salah satu dulu.',en:'Up to 2 destinations. Remove one first.'}));return;}TDS.sel.push(id);}tdBook();}
var TMIN=2; // minimal peserta semua layanan tour (rafting punya batas sendiri di DESTS)
function tdMin(){var o=tdItem().o;return o.min||TMIN;}
function kidLbl(o){return o.raft?{id:'anak '+o.age+'–17 th',en:''+(TDS.kid===1?'kid':'kids')+' '+o.age+'–17 yo'}:{id:'anak >3 th',en:(TDS.kid===1?'kid':'kids')+' >3 yo'};}
function tdStep(k,d){if(d<0&&TDS[k]>0&&TDS.pax+TDS.kid<=tdMin()){toast(L({id:'Minimal '+tdMin()+' peserta per pemesanan',en:'Minimum '+tdMin()+' people per booking'}));return;}TDS[k]=Math.max(k==='pax'?1:0,Math.min(40,TDS[k]+d));tdBook();}
function tdBook(){var el=$('tdBook');if(!el)return;var it=tdItem(),o=it.o,isP=it.kind==='pkg';
  if(TDS.pax+TDS.kid<tdMin())TDS.pax=tdMin()-TDS.kid;
  var dv=($('tdDate')||{}).value||'',pu=($('tdPick')||{}).value||'',nm=($('tdName')||{}).value||'',ph=($('tdPhone')||{}).value||'';
  var tomorrow=new Date(Date.now()+864e5).toISOString().slice(0,10);
  var pd=tPrDay(it.kind,o.id,dv),ppl=TDS.pax+TDS.kid;
  var h='<div class="tdb-price">'+curSel()+'<span>'+L({id:'Harga',en:'Price'})+'</span><b>'+(pd?mny(pd.usd):'–')+'</b>'+(pd?'<span class="usd">'+mny2(pd.usd)+'</span>':'')+'<small>'+L({id:'per orang',en:'per person'})+' · '+minPax(o)+(dv&&pd&&pd.we?' · '+L({id:'akhir pekan & libur',en:'weekends & holidays'}):'')+'</small>'+(pd?'<em class="tdb-est">'+L({id:'Estimasi',en:'Estimate'})+': '+mny(pd.usd)+' × '+ppl+' = <b>'+mny(pd.usd,ppl)+'</b> <span class="usd">('+mny2(pd.usd,ppl)+')</span></em>':'')+'</div>'+
   '<div class="tdb-row"><label class="tdb-f"><span>'+L({id:'Tanggal',en:'Date'})+'</span><input type="date" id="tdDate" min="'+tomorrow+'" value="'+dv+'" onchange="tdBook()"></label>'+
   '<div class="tdb-f"><span>'+L({id:'Peserta',en:'Travellers'})+'</span><div class="tdb-step"><button type="button" onclick="tdStep(\'pax\',-1)" aria-label="-">−</button><b>'+TDS.pax+' '+L({id:'dewasa',en:TDS.pax===1?'adult':'adults'})+'</b><button type="button" onclick="tdStep(\'pax\',1)" aria-label="+">+</button></div>'+
   '<div class="tdb-step sm"><button type="button" onclick="tdStep(\'kid\',-1)" aria-label="-">−</button><b>'+TDS.kid+' '+L(kidLbl(o))+'</b><button type="button" onclick="tdStep(\'kid\',1)" aria-label="+">+</button></div>'+'</div></div>';
  if(isP&&!o.fix){h+='<div class="tdb-f"><span>'+L({id:'Pilih 2 destinasi',en:'Choose 2 destinations'})+' <em>('+TDS.sel.length+'/2)</em></span><div class="tdb-picks">'+o.pick.map(function(id){var d=destById(id),on=TDS.sel.indexOf(id)>-1;return '<button type="button" class="tdb-pk'+(on?' on':'')+'" onclick="tdToggle(\''+id+'\')">'+(on?'✓ ':'')+d.name+'</button>';}).join('')+'</div></div>';}
  h+='<label class="tdb-f"><span>'+L({id:'Titik jemput di Bandung',en:'Pick-up point in Bandung'})+'</span><input id="tdPick" value="'+pu.replace(/"/g,'&quot;')+'" placeholder="'+L({id:'Nama hotel / stasiun / alamat',en:'Hotel / station / address'})+'"></label>'+
   '<div class="tdb-row"><label class="tdb-f"><span>'+L({id:'Nama',en:'Name'})+'</span><input id="tdName" value="'+nm.replace(/"/g,'&quot;')+'" autocomplete="name"></label><label class="tdb-f"><span>WhatsApp</span><input id="tdPhone" value="'+ph.replace(/"/g,'&quot;')+'" inputmode="tel" placeholder="+62 / +65 / +60"></label></div>'+
   '<button type="button" class="btn btn-primary btn-lg tdb-go" onclick="tdOrder()">'+L({id:'Pesan Sekarang',en:'Book Now'})+'</button>'+
   '<ul class="tdb-ok"><li>'+I.check+'<span>'+L({id:'Pesan sekarang, bayar setelah dikonfirmasi admin',en:'Book now, pay once our team confirms'})+'</span></li><li>'+I.check+'<span>'+L({id:'Konfirmasi ketersediaan via WhatsApp',en:'Availability confirmed on WhatsApp'})+'</span></li></ul>'+
   '<button type="button" class="tdb-ask" onclick="tourAsk(\''+o.name.replace(/'/g,"\\'")+'\')">'+IC_.wa+L({id:'Tanya dulu via WhatsApp',en:'Ask us first on WhatsApp'})+'</button>';
  el.innerHTML=h;
  var bar=$('tdBar');if(bar)bar.innerHTML='<div><small>'+(isP?L({id:'Harga mulai',en:'From'}):L({id:'Per orang',en:'Per person'}))+' · '+minPax(o)+'</small><b>'+mny(tPrFrom(it.kind,o.id))+'</b> <span class="usd">'+mny2(tPrFrom(it.kind,o.id))+'</span></div><button type="button" class="btn btn-primary" onclick="document.getElementById(\'tdBook\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">'+L({id:'Pesan',en:'Book'})+'</button>';
}
function tdOrder(){var it=tdItem(),o=it.o,d=$('tdDate'),n=$('tdName'),p=$('tdPhone'),okp=p.value.replace(/[^0-9]/g,'').length>=9;
  if(!d.value){toast(L({id:'Pilih tanggal tur dulu',en:'Please choose a tour date'}));d.focus();return;}
  if(it.kind==='pkg'&&!o.fix&&TDS.sel.length<2){toast(L({id:'Pilih 2 destinasi dulu',en:'Please choose 2 destinations'}));return;}
  if(!n.value.trim()||!okp){toast(L({id:'Isi nama dan nomor WhatsApp',en:'Please fill in your name and WhatsApp number'}));return;}
  var M=[L({id:'Halo Cabin Trans, saya ingin memesan:',en:'Hello Cabin Trans, I would like to book:'}),'','*'+o.name+'*',
   '*'+L({id:'Tanggal',en:'Date'})+':* '+fmtDate(d.value),'*'+L({id:'Peserta',en:'Travellers'})+':* '+TDS.pax+' '+L({id:'dewasa',en:TDS.pax===1?'adult':'adults'})+(TDS.kid?', '+TDS.kid+' '+L(o.raft?kidLbl(o):{id:'anak > 3 th',en:(TDS.kid===1?'child':'children')+' > 3 yo'}):'')];
  if(it.kind==='pkg')M.push('*'+L({id:'Destinasi',en:'Destinations'})+':* '+(o.fix?o.pick:TDS.sel).map(function(id){return destById(id).name;}).join(' + '));
  var pe=tPrDay(it.kind,o.id,d.value);if(pe)M.push('*'+L({id:'Estimasi harga',en:'Estimated price'})+':* '+mny(pe.usd)+' × '+(TDS.pax+TDS.kid)+' = '+mny(pe.usd,TDS.pax+TDS.kid)+' ('+mnyWa(pe.usd,TDS.pax+TDS.kid)+', '+L({id:'final dikonfirmasi admin',en:'final price confirmed by our team'})+')');
  M.push('*'+L({id:'Titik jemput',en:'Pick-up'})+':* '+($('tdPick').value.trim()||'-'),'','*'+L({id:'Nama',en:'Name'})+':* '+n.value.trim(),'*WhatsApp:* '+p.value.trim());
  ctTrack('Lead',{content_name:'Tour '+o.name,content_category:'tour'});
  window.open('https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent(M.join('\n')),'_blank','noopener');}
function tdHM(m){var h=Math.floor(m/60),n=m%60;return (h<10?'0':'')+h+'.'+(n<10?'0':'')+n;}
function tdItinD(o){var st=8*60,dr=o.drive||60,end=st+dHrs(o)*60;return [
 ['',L({id:'Penjemputan',en:'Pick-up'}),L({id:'Dijemput di hotel, stasiun, atau alamat Anda di area Bandung.',en:'Pick-up at your hotel, station or address in Bandung.'})],
 ['',o.name,L(o.act||o.desc)+' ('+L(dOnsite(o))+')'],
 ['',L({id:'Perjalanan pulang',en:'Head back'}),L({id:'Kembali ke Bandung. Bisa mampir oleh-oleh bila searah.',en:'Back to Bandung, with a quick stop for local treats if it is on the way.'})],
 ['',L({id:'Diantar kembali',en:'Drop-off'}),L({id:'Diantar ke titik mana pun di area Bandung, '+dHrs(o)+' jam sejak penjemputan.',en:'Dropped anywhere in Bandung, '+dHrs(o)+' hours after pick-up.'})]];}
var TLB={id:'',i:0};
function tdLb(id){var d=destById(id);if(!d)return;TLB.id=id;TLB.i=0;var el=$('tdLb');
 if(!el){el=document.createElement('div');el.id='tdLb';el.className='tdlb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.innerHTML='<div class="tdlb-bg" onclick="tdLbX()"></div><div class="tdlb-in"><div class="tdlb-top"><div><b id="tdLbT"></b><small id="tdLbS"></small></div><button type="button" class="tdlb-x" onclick="tdLbX()" aria-label="Close">&times;</button></div><div class="tdlb-stage"><button type="button" class="tdlb-nav p" onclick="tdLbGo(-1)" aria-label="Previous">&#8249;</button><img id="tdLbI" alt=""><button type="button" class="tdlb-nav n" onclick="tdLbGo(1)" aria-label="Next">&#8250;</button><span class="tdlb-c" id="tdLbC"></span></div><div class="tdlb-th" id="tdLbTh"></div></div>';
  document.body.appendChild(el);
  var sx=0;el.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});el.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)tdLbGo(dx<0?1:-1);});
  document.addEventListener('keydown',function(e){if(!$('tdLb')||!$('tdLb').classList.contains('on'))return;if(e.key==='Escape')tdLbX();if(e.key==='ArrowRight')tdLbGo(1);if(e.key==='ArrowLeft')tdLbGo(-1);});}
 $('tdLbT').textContent=d.name;$('tdLbS').textContent=dLoc(d);
 var g=d.gal&&d.gal.length?d.gal:['assets/tour/pkg-lembang.jpg'];
 $('tdLbTh').innerHTML=g.map(function(s,i){return '<button type="button" onclick="tdLbShow('+i+')"><img src="'+s+'" alt="" loading="lazy"></button>';}).join('');
 tdLbShow(0);el.classList.add('on');document.documentElement.style.overflow='hidden';}
function tdLbShow(i){var d=destById(TLB.id),g=d.gal&&d.gal.length?d.gal:['assets/tour/pkg-lembang.jpg'];TLB.i=(i+g.length)%g.length;$('tdLbI').src=g[TLB.i];$('tdLbI').alt=d.name;$('tdLbC').textContent=(TLB.i+1)+' / '+g.length;
 [].forEach.call($('tdLbTh').children,function(b,k){b.classList.toggle('on',k===TLB.i);if(k===TLB.i&&b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'center'});});}
function tdLbGo(n){tdLbShow(TLB.i+n);}
function tdLbX(){var el=$('tdLb');if(el)el.classList.remove('on');document.documentElement.style.overflow='';}
function tdPriceTbl(it,o){var th='<table class="tdp-tbl"><thead><tr>';
 if(it.kind==='pkg'){var p=TPR.pkg[o.id];if(!p)return '';
  return '<p class="tdp-note">'+L({id:'Harga per orang, minimal 2 orang per pemesanan. Harga tidak berubah berapa pun jumlah peserta. Anak di atas 3 tahun harga normal, usia 3 tahun ke bawah gratis.',en:'Per-person price, minimum 2 people per booking. The same price whatever your group size. Children over 3 pay the full price; ages 3 and under go free.'})+L({id:' Harga acuan dalam USD, mata uang lain mengikuti kurs pasar harian.',en:' Prices are set in USD; other currencies follow the daily market rate.'})+'</p>'+th+'<th>'+L({id:'Hari',en:'Day'})+'</th><th>'+L({id:'Harga per orang',en:'Price per person'})+'</th></tr></thead><tbody>'+
  '<tr><td>'+L({id:'Hari kerja (Senin–Jumat)',en:'Weekdays (Mon–Fri)'})+'</td><td><b>'+mny(p.wd)+'</b> <span class="usd">'+mny2(p.wd)+'</span></td></tr>'+
  '<tr><td>'+L({id:'Akhir pekan & libur',en:'Weekends & holidays'})+'</td><td><b>'+mny(p.we)+'</b> <span class="usd">'+mny2(p.we)+'</span></td></tr></tbody></table>';}
 var d=TPR.dst[o.id];if(!d)return '';
 return '<p class="tdp-note">'+L(o.raft?{id:'Harga per orang, sudah termasuk transport pulang-pergi, parkir, tiket, perlengkapan, dan pemandu rafting. Tidak berubah berapa pun jumlah peserta, minimal '+o.min+' orang. Harga sama untuk semua peserta usia '+o.age+' tahun ke atas.',en:'Per-person price including return transport, parking, rafting ticket, gear and guide. The same whatever your group size, from '+o.min+' people. One price for everyone aged '+o.age+' and over.'}:{id:'Harga per orang, sudah termasuk transport pulang-pergi, sopir, parkir, dan tiket masuk. Minimal 2 orang per pemesanan, harga tidak berubah berapa pun jumlah peserta. Anak di atas 3 tahun harga normal, usia 3 tahun ke bawah gratis.',en:'Per-person price including return transport, driver, parking and entrance ticket. Minimum 2 people per booking, the same price whatever your group size. Children over 3 pay the full price; ages 3 and under go free.'})+L({id:' Harga acuan dalam USD, mata uang lain mengikuti kurs pasar harian.',en:' Prices are set in USD; other currencies follow the daily market rate.'})+'</p>'+th+'<th>'+L({id:'Hari',en:'Day'})+'</th><th>'+L({id:'Harga per orang',en:'Price per person'})+'</th></tr></thead><tbody>'+
  '<tr><td>'+L({id:'Hari kerja (Senin–Jumat)',en:'Weekdays (Mon–Fri)'})+'</td><td><b>'+mny(d.wd)+'</b> <span class="usd">'+mny2(d.wd)+'</span></td></tr><tr><td>'+L({id:'Akhir pekan & libur',en:'Weekends & holidays'})+'</td><td><b>'+mny(d.we)+'</b> <span class="usd">'+mny2(d.we)+'</span></td></tr></tbody></table>';}
function renderTourDetail(){
  if(!$('tdp'))return; var it=tdItem(),o=it.o,x=it.x,isP=it.kind==='pkg';
  document.title=o.name+' · Cabin Trans';
  $('tdCrumb').innerHTML='<a href="index.html">'+L({id:'Beranda',en:'Home'})+'</a> / <a href="tour.html">Tour</a> / <a href="tour.html#'+(isP?'paket':'destinasi')+'">'+(isP?L({id:'Paket Tour',en:'Tour Packages'}):L({id:'Destinasi Satuan',en:'Single Destinations'}))+'</a> / <span>'+o.name+'</span>';
  $('tdTitle').textContent=o.name;
  $('tdMeta').innerHTML='<span>'+IC_.pin+(isP?L(o.loc):dLoc(o))+'</span><span class="tdm-b">'+L(o.raft?{id:'Usia '+o.age+'+ · min. '+o.min+' orang',en:'Ages '+o.age+'+ · min. '+o.min+' people'}:{id:'Tiket masuk termasuk',en:'Entrance tickets included'})+'</span><span class="tdm-b">'+L({id:'Jemput di hotel',en:'Hotel pick-up'})+'</span>';
  tdGal(x.gal);
  var facts=[[IC_.clock,isP?L({id:'Maks. 12 jam',en:'Up to 12 hours'}):L(dDurLbl(o))]].concat(isP?[]:[[IC_.pin,L(dOnsite(o))]]).concat([[IC_.car,L({id:'Jemput & antar di Bandung',en:'Bandung pick-up & drop-off'})],[IC_.tix,L(o.raft?{id:'Tiket & perlengkapan rafting termasuk',en:'Rafting ticket & gear included'}:{id:'Tiket masuk termasuk',en:'Entrance tickets included'})],[IC_.grp,L({id:'Minimal '+tdMin()+' orang, transport khusus untuk grup Anda',en:'Minimum '+tdMin()+' people, transport for your group only'})]]);
  $('tdFacts').innerHTML=facts.map(function(f){return '<li>'+f[0]+'<span>'+f[1]+'</span></li>';}).join('');
  var picks=isP?o.pick.map(function(id){var d=destById(id);return '<li class="tpk-o" onclick="tdLb(\''+d.id+'\')" role="button" tabindex="0">'+(d.img?'<img src="assets/tour/'+d.img+'.jpg" alt="">':'<span class="tpk-ph">'+d.short+'</span>')+'<span><b>'+d.name+'</b></span></li>';}).join(''):'';
  var PU=['08.00',L({id:'Penjemputan',en:'Pick-up'}),L({id:'Dijemput di hotel, stasiun, atau alamat Anda di area Bandung.',en:'Pick-up at your hotel, station or address in Bandung.'})],
    DO=['20.00',L({id:'Diantar kembali',en:'Drop-off'}),L({id:'Diantar ke titik mana pun di area Bandung. Maksimal 12 jam sejak penjemputan.',en:'Dropped anywhere in Bandung. Up to 12 hours from pick-up.'})],
    LU=['',L({id:'Makan siang',en:'Lunch'}),L({id:'Kami antar ke restoran pilihan Anda (biaya makan sendiri).',en:'We drive you to the restaurant of your choice (meals at your own cost).'})];
  function stop(id){var d=destById(id);return ['',d.name,L(d.desc)];}
  var itin=isP&&o.fix?[PU].concat(o.pick.slice(0,2).map(stop),[LU],o.pick.slice(2).map(stop),o.end.map(function(e){return ['',L(e.t),L(e.d)];}),[DO]):isP?[[ '08.00',L({id:'Penjemputan',en:'Pick-up'}),L({id:'Dijemput di hotel, stasiun, atau alamat Anda di area Bandung.',en:'Pick-up at your hotel, station or address in Bandung.'})],
    ['',L({id:'Destinasi pilihan 1',en:'Your destination 1'}),L({id:'Destinasi pertama dari 2 pilihan Anda. Tiket masuk sudah termasuk.',en:'The first of your 2 picks. Entrance ticket included.'})],
    ['',L({id:'Makan siang',en:'Lunch'}),L({id:'Kami antar ke restoran pilihan Anda (biaya makan sendiri).',en:'We drive you to the restaurant of your choice (meals at your own cost).'})],
    ['',L({id:'Destinasi pilihan 2',en:'Your destination 2'}),L({id:'Destinasi kedua dari pilihan Anda. Tiket masuk sudah termasuk.',en:'The second of your picks. Entrance ticket included.'})],
    ['',L({id:'Bonus bila waktu tersedia',en:'Extras if time allows'}),L({id:'City tour (Gedung Sate, Alun-Alun, Braga), belanja di factory outlet atau Cihampelas, dan oleh-oleh.',en:'City tour (Gedung Sate, Alun-Alun, Braga), shopping at factory outlets or Cihampelas, and local treats.'})+(o.eat?' '+L({id:'Opsional makan malam dengan pemandangan kota.',en:'Optional dinner with a city view.'}):'')],
    ['20.00',L({id:'Diantar kembali',en:'Drop-off'}),L({id:'Diantar ke titik mana pun di area Bandung. Maksimal 12 jam sejak penjemputan.',en:'Dropped anywhere in Bandung. Up to 12 hours from pick-up.'})]]
   :tdItinD(o);
  var tiers=['1–3','4–6','7–10','11–14'];
  var b='<div class="tdp-tabs"><button type="button" class="on" data-t="ov" onclick="tdTab(\'ov\')">'+L({id:'Deskripsi',en:'Overview'})+'</button><button type="button" data-t="it" onclick="tdTab(\'it\')">Itinerary</button><button type="button" data-t="pr" onclick="tdTab(\'pr\')">'+L({id:'Harga',en:'Prices'})+'</button><button type="button" data-t="ga" onclick="tdTab(\'ga\')">'+L({id:'Galeri',en:'Gallery'})+'</button></div>'+
   '<div class="tdp-pane" data-t="ov"><p class="tdp-lead">'+L(o.desc)+'</p><h3>'+L({id:'Sorotan',en:'Highlights'})+'</h3>'+dmList(L(x.hl))+
   (isP?'<h3>'+L(o.fix?{id:'Destinasi yang dikunjungi',en:'Places you will visit'}:{id:'Pilih 2 dari destinasi berikut',en:'Choose 2 of these destinations'})+'</h3><ul class="tpk-opts">'+picks+'</ul>':'')+
   (o.eat?'<h3>'+L({id:'Makan dengan pemandangan (opsional)',en:'Dinner with a view (optional)'})+'</h3>'+dmList(o.eat):'')+
   '<div class="tdp-two"><div><h3>'+L({id:'Sudah termasuk',en:"What's included"})+'</h3>'+dmList(isP?pkInc(o):L(o.raft?RINC:TINC).concat(o.plus?[L(o.plus)]:[]))+'</div><div><h3>'+L({id:'Tidak termasuk',en:'Not included'})+'</h3><ul class="dm-list tdx">'+L({id:[isP?'Makan siang dan makan malam':'Makan dan minum','Belanja pribadi','Tiket destinasi tambahan','Tips sopir (sukarela)'],en:[isP?'Lunch and dinner':'Meals and drinks','Personal shopping','Extra destination tickets','Driver tips (optional)']}).map(function(s){return '<li><span class="tdx-i">×</span><span>'+s+'</span></li>';}).join('')+'</ul></div></div>'+
   '<h3>'+L({id:'Yang perlu dibawa',en:'What to bring'})+'</h3>'+dmList(L(x.bring))+
   (o.raft?'<h3>'+L({id:'Syarat ikut rafting',en:'Rafting requirements'})+'</h3>'+dmList(L(raftInfo(o))):'')+'<h3>'+L({id:'Informasi tambahan',en:'Additional info'})+'</h3>'+dmList(L(isP?{id:['Konfirmasi dan harga final dikirim admin via WhatsApp','Durasi maksimal 12 jam sejak penjemputan','Urutan kunjungan menyesuaikan waktu dan jarak antar lokasi','Kebijakan pembatalan dan pembayaran disampaikan saat konfirmasi'],en:['Confirmation and final price sent by our team on WhatsApp','Up to 12 hours from pick-up','The order of stops follows time and distance between places','Cancellation and payment terms are shared at confirmation']}:{id:['Konfirmasi dan harga final dikirim admin via WhatsApp','Durasi '+dHrs(o)+' jam sejak penjemputan, sudah termasuk perjalanan pulang-pergi','Perjalanan dari pusat Bandung '+L(dDrive(o))+' sekali jalan; bisa lebih lama saat akhir pekan dan musim libur','Kebijakan pembatalan dan pembayaran disampaikan saat konfirmasi'],en:['Confirmation and final price sent by our team on WhatsApp',dHrs(o)+' hours from pick-up, including the drive there and back','Drive from central Bandung is '+L(dDrive(o)).toLowerCase()+' each way, longer on weekends and holidays','Cancellation and payment terms are shared at confirmation']}))+'</div>'+
   '<div class="tdp-pane" data-t="it" hidden><p class="tdp-note">'+(isP?L(o.fix?{id:'Urutan kunjungan bisa berubah mengikuti lalu lintas, cuaca, dan waktu yang tersedia.',en:'The order of stops may change with traffic, weather and the time available.'}:{id:'Contoh itinerary. Urutan dan jam menyesuaikan pilihan Anda, bukan jadwal tetap.',en:'Sample itinerary. Order and times follow your choices; it is not a fixed schedule.'}):L({id:'Gambaran alur perjalanan, menyesuaikan waktu penjemputan Anda.',en:'An outline of your day, arranged around your pick-up time.'}))+'</p><ol class="tdp-tl'+(isP?'':' no-t')+'">'+itin.map(function(s){return '<li><span class="tl-t">'+s[0]+'</span><div><b>'+s[1]+'</b><p>'+s[2]+'</p></div></li>';}).join('')+'</ol></div>'+
   '<div class="tdp-pane" data-t="pr" hidden>'+tdPriceTbl(it,o)+'</div>'+
   '<div class="tdp-pane" data-t="ga" hidden><div class="tdp-galgrid">'+x.gal.map(function(s,i){return '<button type="button" onclick="tdGo('+i+');window.scrollTo({top:0,behavior:\'smooth\'})"><img src="'+s+'" alt="" loading="lazy"></button>';}).join('')+'</div></div>';
  $('tdBody').innerHTML=b;
  tdBook();
}
curInit();
(function(){var l='en';try{l=localStorage.getItem('ct-lang')||'en';}catch(e){}setLang(l,true);})();
if($('qDate')){$('qDate').value=today();$('qDate').min=today();}
if($('gDate')){$('gDate').min=today();}
if($('bStart')){$('bStart').addEventListener('change',updateDurNote);$('bEnd').addEventListener('change',updateDurNote);}
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.getAttribute&&e.target.getAttribute('role')==='button'){e.preventDefault();e.target.click();}});
watchSections();
(function(){var h=(location.hash||'').replace('#','');if(!h)return;
  if(h==='reservasi'||SECTIONS.indexOf(h)>-1){setTimeout(function(){nav(h);},60);return;}
  var el=$(h); if(el) setTimeout(function(){el.scrollIntoView({block:'start'});},120);})();
/* header: transparan di atas hero landing, solid saat scroll */
(function(){var hd=$('siteHeader'); if(!hd||PAGE!=='landing') return;
  var f=function(){hd.classList.toggle('scrolled', window.scrollY>40 || $('mobileMenu').classList.contains('open'));};
  window.addEventListener('scroll',f,{passive:true}); document.addEventListener('click',function(){setTimeout(f,0);}); f();})();
/* landing: slideshow lambat, sinkron dengan pintu Golf / Tour / Rental */
(function(){if(PAGE!=='landing')return;var box=$('lpSlides');if(!box)return;
  var sl=box.querySelectorAll('.lp-slide'),doors=document.querySelectorAll('.lpa-door'),nav_=document.querySelector('.lpa-doors');
  var DUR=5500,cur=0,t=null,paused=false,
      still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(nav_)nav_.style.setProperty('--lp-dur',DUR+'ms');
  function show(i){if(i===cur)return;var old=sl[cur];
    old.classList.remove('is-on');old.classList.add('leaving');setTimeout(function(){old.classList.remove('leaving');},1500);
    sl[i].classList.add('is-on');
    for(var k=0;k<doors.length;k++)doors[k].classList.toggle('on',k===i);
    document.querySelectorAll('.lp-rot').forEach(function(r){var it=r.querySelectorAll('.lp-ri');
      for(var k=0;k<it.length;k++){it[k].classList.toggle('is-on',k===i);if(r.tagName==='H1'){if(k===i)it[k].removeAttribute('aria-hidden');else it[k].setAttribute('aria-hidden','true');}}});
    cur=i;}
  function restartBar(){var d=doors[cur];if(!d)return;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');}
  function tick(){clearTimeout(t);if(still||paused||document.hidden)return;
    t=setTimeout(function(){show((cur+1)%sl.length);tick();},DUR);}
  for(var k=0;k<doors.length;k++)(function(i){var d=doors[i];
    d.addEventListener('mouseenter',function(){paused=true;nav_.classList.add('paused');clearTimeout(t);show(i);});
    d.addEventListener('focus',function(){paused=true;nav_.classList.add('paused');clearTimeout(t);show(i);});
  })(k);
  if(nav_){nav_.addEventListener('mouseleave',function(){paused=false;nav_.classList.remove('paused');restartBar();tick();});}
  document.addEventListener('visibilitychange',function(){if(!document.hidden){restartBar();tick();}else clearTimeout(t);});
  if(still&&nav_)nav_.classList.add('paused');
  tick();})();

/* Tracking: Meta Pixel (Lead = form golf/booking rental, Contact = klik WhatsApp lain) */
var __ctLeadAt=0;
function ctTrack(ev,p){try{if(ev==='Lead')__ctLeadAt=Date.now();if(window.fbq)fbq('track',ev,p||{});if(window.dataLayer)dataLayer.push({event:'ct_'+ev.toLowerCase(),ct_params:p||{}});}catch(e){}}
(function(){var o=window.open;window.open=function(u){try{if(typeof u==='string'&&u.indexOf('wa.me/')>-1&&Date.now()-__ctLeadAt>1500)ctTrack('Contact',{content_name:'WhatsApp',page:PAGE});}catch(e){}return o.apply(window,arguments);};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a)ctTrack('Contact',{content_name:'WhatsApp',page:PAGE});},true);})();
