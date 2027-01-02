/* ============================================================
   CRE8 STOREFRONT — DEMO DATA LAYER
   Replace PRODUCTS with your real catalog. Each product supports
   optional material/color variants which adjust price.
   ============================================================ */
const PRODUCTS = [
    {
    id:'concho-frog-01', category:'Home & Desk', name:'Concho The Frog',
    slug:'concho-the-frog', seoTitle:'Concho the Frog 3D Printed Desk Figurine | WeTheCre8ers',
    seoDesc:'Concho the Frog is a small 3D printed desk companion figurine with clean lines and a friendly presence, made by Cre8 for any workspace.',
    price:29.99, desc:'A small desk companion figurine, designed with clean lines and a friendly presence for any workspace.',
    icon:'frog', images:['/images/products/concho-frog-1.jpg','/images/products/concho-frog-2.jpg','/images/products/concho-frog-3.jpg'], asIs:true, materials:[], colors:[], featured:1,
    details:[
      'Concho the Frog is a full-color 3D printed figurine that stands 8.19 inches tall and 5.60 inches wide. The frog wears a blue button-up jacket with a cream chest pocket, red drawstring pants with white cuffs, and blue slippers with white stars on the toes, and holds up a peace sign.',
      'Turn Concho around and the back of the jacket carries the words "Voy a mimir" in script lettering.',
      'Concho is printed in PLA with the colors built into the print, so it ships exactly as shown, with no material or color options to choose. Concho stands on its own with no stand or base needed, and the clean lines and friendly look suit a desk, shelf, or bookcase.',
      'Every Concho is 3D printed to order in the USA. Layer lines and slight color variation are a normal part of a printed figurine.'
    ],
    specs:[['Height','8.19 inches'],['Width','5.60 inches'],['Material','PLA'],['Colors','Printed in full color'],['Options','None, ships as shown'],['Stands','On its own, no base needed']]
  },
  {
    id:'minipallets-01', category:'Home & Desk', name:'Mini Pallets (3-Pack)',
    slug:'mini-pallets-3-pack', seoTitle:'Mini Pallets 3-Pack Desk Organizer | WeTheCre8ers',
    seoDesc:'A set of three stackable mini pallets, sized to hold a stack of sticky notes or small desk items. 3D printed by Cre8, with a color choice for each pallet.',
    price:9.99, desc:'A set of three stackable mini pallets, sized to hold a stack of sticky notes or small desk items.',
    icon:'pallet', images:['/images/products/minipallets-1.jpg','/images/products/minipallets-2.jpg'], colorSlots:3, slotName:'pallet', materials:['PLA Matte'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'These mini pallets are small 3D printed versions of the wooden shipping pallets used in warehouses, with the same slatted top and open sides. Each set includes three pallets, and you choose a color for every one of them: black, orange, red, brown, blue, green, white, or Legacy Gold.',
      'Each pallet measures 3 1/8 inches long, 3 1/4 inches wide, and 9/16 inch tall. A standard 3 by 3 inch sticky note pad fits on top of a pallet, which is one of the fun ways to use them. They also hold small desk items, and they stack neatly on top of each other, so you can keep all three together on a shelf or desk.',
      'The pallets are printed in PLA Matte, which gives them a flat, non-glossy finish.',
      'Every set is made to order in the USA, so your color picks are printed for you. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Length','3 1/8 inches'],['Width','3 1/4 inches'],['Height','9/16 inch'],['Material','PLA Matte'],['Colors','Choose a color for each pallet'],['In each set','3 pallets that stack']]
  },
  {
    id:'dumpling-01', category:'Halloween', name:'Mini Clicker Dumpling (2-Pack)',
    slug:'mini-clicker-dumpling-2-pack', seoTitle:'Mini Clicker Dumpling 2-Pack | WeTheCre8ers',
    seoDesc:'A pair of mini clicker dumplings: press one and it clicks into its base. Sized for a desk or shelf. 3D printed by Cre8, with a color choice for each.',
    price:10.99, desc:'A pair of clicker dumpling figures with a friendly face: press a dumpling and it clicks into its base. Sized for a desk or shelf.',
    icon:'dumpling', images:['/images/products/dumpling-1.jpg','/images/products/dumpling-2.jpg','/images/products/dumpling-3.jpg'], colorSlots:2, slotName:'dumpling', materials:['PLA Matte'], colors:['Black','Orange','Red','Brown','Blue','White','Legacy Gold'],
    details:[
      'The Mini Clicker Dumpling is a small 3D printed dumpling with a pleated top and a smiling face with black eyes and rosy cheeks. Press the dumpling and it clicks as it goes down into its base.',
      'Together, the dumpling and its base measure 2 inches wide and 1.25 inches tall, so it is sized for a desk or shelf. Each pack comes with two complete dumplings, and they are available all year.',
      'You choose a color for each of the two dumplings from black, orange, red, brown, blue, white, or Legacy Gold, so a pack can have two different colors. The bases stay black. They are printed in PLA Matte.',
      'Every pack is made to order in the USA. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Size','2 inches wide, 1.25 inches tall'],['Action','Press the dumpling and it clicks into its base'],['In each pack','2 complete dumplings'],['Material','PLA Matte'],['Colors','Choose a color for each dumpling; bases stay black'],['Available','All year']]
  },
  {
    id:'minicrates-01', category:'Home & Desk', name:'Mini Crates (2-Pack)',
    slug:'mini-crates-2-pack', seoTitle:'Mini Crates 2-Pack Stackable Desk Totes | WeTheCre8ers',
    seoDesc:'A pair of stackable milk-crate-style mini totes, sized for small desk items, wrapped candy, or trinkets. 3D printed by Cre8, with a color choice for each crate.',
    price:10.99, desc:'A pair of stackable milk-crate-style totes, sized for small desk items, wrapped candy, or trinkets.',
    icon:'crate', images:['/images/products/minicrates-1.jpg','/images/products/minicrates-2.jpg'], colorSlots:2, slotName:'crate', materials:['PLA Matte'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'These mini crates are small 3D printed versions of the milk crates found in stores and garages, with a lattice pattern on the sides and cut-out handles. Each pack includes two crates that stack on top of each other, and you choose a color for each one: black, orange, red, brown, blue, green, white, or Legacy Gold.',
      'Each crate measures 1.25 inches wide, 1.25 inches deep, and 1.25 inches tall. They are sized for small desk items, wrapped candy, or trinkets, and they stack neatly so you can keep both together on a desk or shelf.',
      'The crates are printed in PLA Matte.',
      'Every pack is made to order in the USA, so your color picks are printed for you. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Width','1.25 inches'],['Depth','1.25 inches'],['Height','1.25 inches'],['Material','PLA Matte'],['Colors','Choose a color for each crate'],['In each pack','2 crates that stack']]
  },
  {
    id:'flexiturtle-01', category:'Home & Desk', name:'Flexi Turtle',
    slug:'flexi-turtle', seoTitle:'Flexi Turtle Poseable 3D Printed Fidget | WeTheCre8ers',
    seoDesc:'A hand-sized, poseable 3D printed turtle with a flexible design, made by Cre8 as a fun fidget or shelf piece.',
    price:10.99, desc:'A hand-sized, poseable turtle figure with a flexible design — a fun fidget or shelf piece.',
    icon:'turtle', images:['/images/products/flexiturtle-1.jpg','/images/products/flexiturtle-2.jpg'], asIs:true, materials:[], colors:[],
    details:[
      'The Flexi Turtle is a small 3D printed sea turtle with a tan segmented shell, a green head and flippers, and black eyes. It measures 2 inches long and 2 inches wide at its widest point, and it is 5/8 inch tall at the shell, so it is hand-sized. One of our photos shows it resting in an adult palm.',
      'Its flexible design lets the head and front flippers move, so you can pose the turtle and use it as a fun fidget at your desk, or set it on a shelf as a small display piece.',
      'The turtle is printed in PLA with the colors built into the print, so it ships exactly as shown, with no color or material options to choose.',
      'Every Flexi Turtle is made to order in the USA. The ridged texture you can see on the shell and flippers comes from the layer-by-layer printing process, and slight color variation is normal.'
    ],
    specs:[['Length','2 inches'],['Width','2 inches at the widest point'],['Height','5/8 inch at the shell'],['Material','PLA'],['Moves','Head and front flippers'],['Colors','Fixed, ships as shown']]
  },
  {
    id:'pumpkinspinner-01', category:'Halloween', name:'Pumpkin Spinner',
    slug:'pumpkin-spinner', seoTitle:'Pumpkin Spinner Jack-o-Lantern Figure | WeTheCre8ers',
    seoDesc:'A 3D printed jack-o-lantern figure that spins while you hold its stem and bottom, sized for a desk or seasonal display. Made by Cre8.',
    price:12.99, desc:'A jack-o-lantern figure that spins while you hold its stem and bottom, sized for a desk or seasonal display.',
    icon:'pumpkin', images:['/images/products/pumpkinspinner-1.jpg','/images/products/pumpkinspinner-2.jpg'], asIs:true, materials:[], colors:[],
    details:[
      'The Pumpkin Spinner is a 3D printed jack-o-lantern that measures 2 inches tall and 2 inches wide. It has ridged orange sides, a carved face with angled eyes and jagged teeth, and a green stem on top.',
      'Hold the stem and the bottom of the pumpkin, and the pumpkin itself spins. The inside is semi-hollow and the pumpkin sits flat on its own, so it is sized for a desk or a seasonal display when you are not spinning it.',
      'It is printed in PLA with the colors built into the print, so it ships exactly as shown, with no material or color options to choose.',
      'Every Pumpkin Spinner is made to order in the USA. The fine ridges on the surface come from the layer-by-layer printing process.'
    ],
    specs:[['Height','2 inches'],['Width','2 inches'],['Material','PLA'],['Spins','Held by the stem and bottom'],['Inside','Semi-hollow, sits flat'],['Colors','Fixed, ships as shown']]
  },
  {
    id:'skullplanter-01', category:'Halloween', name:'Skull Planter',
    slug:'skull-planter', seoTitle:'3D Printed Skull Planter for Succulents | WeTheCre8ers',
    seoDesc:'A carved skull-and-vine planter, designed to hold a small succulent or cutting. 3D printed by Cre8 in your choice of color.',
    price:15.99, desc:'A carved skull-and-vine planter, designed to hold a small succulent or cutting.',
    icon:'skull', images:['/images/products/skullplanter-1.jpg','/images/products/skullplanter-2.jpg','/images/products/skullplanter-3.jpg'], materials:['PLA Matte'], colors:['Black','Orange','Red','Brown','Tan','Blue','Green','White','Legacy Gold'],
    details:[
      'The Skull Planter is a 3D printed skull with an open top that forms the planting bowl. A vine with leaves wraps around one side of the skull, and the skull rests on a faceted, rock-like base. It stands 4.75 inches tall and 5.25 inches wide.',
      'It is designed to hold a small succulent or cutting. The bowl has a small drainage hole. This planter is for indoor use only.',
      'Choose your color from black, orange, red, brown, tan, blue, green, white, or Legacy Gold. It is printed in PLA Matte.',
      'Every planter is made to order in the USA. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Height','4.75 inches'],['Width','5.25 inches'],['Drainage','Small drainage hole'],['Use','Indoor only'],['Material','PLA Matte'],['Colors','9 colors to choose from']]
  },
  {
    id:'halloweenblackcat-01', category:'Halloween', name:'Halloween Black Cat Lithophane Panel',
    slug:'halloween-black-cat-lithophane', seoTitle:'Halloween Black Cat Lithophane Panel | WeTheCre8ers',
    seoDesc:'A "Happy Halloween" lithophane panel featuring a black cat, jack-o-lanterns, and a "Trick or Treat" sign. Ships ready to display.',
    price:39.99, desc:'A "Happy Halloween" lithophane panel featuring a black cat, jack-o-lanterns, and a "Trick or Treat" sign — a clean engraved scene that catches the light beautifully. Ships ready to display.',
    icon:'sign', images:['/images/products/halloweenblackcat-1.jpg','/images/products/halloweenblackcat-2.jpg','/images/products/halloweenblackcat-3.jpg'], asIs:true, materials:[], colors:[],
    details:[
      'This lithophane panel shows a Halloween porch scene: a black cat sitting beside a jack-o-lantern and a lantern, a "Trick or Treat" sign, autumn trees, a house with a white picket fence, bats, and a spiderweb under "Happy Halloween" lettering.',
      'A lithophane is a thin 3D printed panel with a relief surface. Thicker areas block more light and thinner areas let more light through, so the picture appears when the panel is lit from behind. Unlit, it looks like a pale engraved relief, as shown in our second photo. Lit, the scene glows in full color, as shown in our comparison photo.',
      'The panel measures 6.14 inches by 6.14 inches and is 1.37 inches deep in its black frame, which is included. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'The panel is printed in PLA. Each panel is made to order in the USA.'
    ],
    specs:[['Size','6.14 x 6.14 inches'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'halloweenskeletoncouple-01', category:'Halloween', name:'Halloween Skeleton Couple Lithophane Panel',
    slug:'halloween-skeleton-couple-lithophane', seoTitle:'Halloween Skeleton Couple Lithophane | WeTheCre8ers',
    seoDesc:'A Halloween lithophane panel of two skeletons on a bench forming a heart with their hands, with a "Till Death Do Us Part" sign. Ships ready to display.',
    price:39.99, desc:'A lithophane panel featuring two skeletons on a bench forming a heart with their joined hands, a "Till Death Do Us Part" sign, a black cat, jack-o-lanterns, and a full moon — a charming engraved scene that catches the light beautifully. Ships ready to display.',
    icon:'sign', images:['/images/products/halloweenskeletoncouple-1.jpg','/images/products/halloweenskeletoncouple-2.jpg','/images/products/halloweenskeletoncouple-3.jpg'], asIs:true, materials:[], colors:[],
    details:[
      'This lithophane panel shows two skeletons sitting side by side on a bench with their hands joined to form a heart. One wears a flowered witch hat. Around them are a "Till Death Do Us Part" sign, a black cat, two jack-o-lanterns, a lantern hanging from a tree, a full moon, and bats.',
      'A lithophane is a thin 3D printed panel with a relief surface. Thicker areas block more light and thinner areas let more light through, so the picture appears when the panel is lit from behind. Unlit, it looks like a pale engraved relief, as shown in our second photo. Lit, the scene glows in full color, as shown in our comparison photo.',
      'The panel measures 6.14 inches by 6.14 inches and is 1.37 inches deep in its black frame, which is included. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'The panel is printed in PLA. Each panel is made to order in the USA.'
    ],
    specs:[['Size','6.14 x 6.14 inches'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'namedisplay-01', category:'Personalized', name:'Name Display',
    slug:'name-display', seoTitle:'Personalized Name Display Sign | WeTheCre8ers',
    seoDesc:'A clean standing name sign for a desk, shelf, or door, made to order with the name of your choice. 3D printed by Cre8.',
    price:8.99, desc:'A clean standing name sign for a desk, shelf, or door. Made to order in the name of your choice.',
    icon:'plate', images:['/images/products/namedisplay-1.jpg','/images/products/namedisplay-2.jpg','/images/products/namedisplay-3.jpg'], needsPhoto:true, colorSlots:2, slotLabels:['First initial','Full name'], featured:8,
    madeToOrderNote:'after checkout, email the name you\'d like on your Name Display to support@wethecre8ers.com along with your order confirmation so we can get started. We can also make it in other sizes — email us for a quote.',
    materials:['PLA Matte'], colors:['Black','Orange','Red','Brown','Blue','White','Legacy Gold'],
    details:[
      'The Name Display is a 3D printed name sign made from the name you choose. Our sample shows the name "Mulconrey" in flowing script, layered in front of a large first initial, and it measures 4.50 inches wide and 2.50 inches tall. The size adjusts slightly for each name. It can stand upright or lie flat.',
      'You choose two colors: one for the first initial and one for the full name. The colors are black, orange, red, brown, blue, white, or Legacy Gold, and the sign is printed in PLA Matte.',
      'After checkout, email the name you\'d like to support@wethecre8ers.com along with your order confirmation, and we\'ll get started. The lettering is in the script shown. If you want a custom script, please fill out a custom request on our [Contact page](/contact.html). We can also make it in other sizes. Email us for a quote.',
      'Each Name Display is made to order in the USA from the details you send us. Personalized items are final sale unless they arrive damaged or incorrect, so please double-check the spelling before you send it.'
    ],
    specs:[['Sample size','4.50 x 2.50 inches'],['Colors','Two: first initial and full name'],['Lettering','Script shown; custom on request'],['Display','Stands or lies flat'],['Material','PLA Matte'],['Ordering','Email your name after checkout']]
  },
  {
    id:'photolightbox-01', category:'Personalized', name:'Customized Photo Light Box',
    slug:'custom-photo-light-box', seoTitle:'Custom Photo Light Box | WeTheCre8ers',
    seoDesc:'A backlit photo panel made from your own picture, engraved so it glows when lit. Made to order: email your photo after checkout.',
    price:34.99, desc:'A backlit photo panel made from your own picture, engraved so it glows when lit. Made to order — after checkout, email your photo to support@wethecre8ers.com with your order confirmation.',
    icon:'lightbox', images:['/images/products/photolightbox-1.jpg','/images/products/photolightbox-2.jpg','/images/products/photolightbox-3.jpg','/images/products/photolightbox-movie.mp4','/images/products/photolightbox-4.jpg','/images/products/photolightbox-5.jpg','/images/products/photolightbox-6.jpg'], asIs:true, needsPhoto:true, materials:[], colors:[], featured:6,
    details:[
      'The Customized Photo Light Box turns your own picture into a backlit photo panel in a black frame. Our sample panel is 6 inches tall and 4 inches wide, and it is 1.37 inches deep in the frame. It can be made in either orientation, upright or sideways, to suit your photo. The picture is engraved into the panel, so it appears in color when the box is lit from behind and reads as a pale, textured relief when it is off. Our photos show sample pictures lit and unlit, and our video shows what a real light box looks like lit up.',
      'The light box stands on a desk and plugs into a USB outlet for power.',
      'To order, check out, then email your photo to support@wethecre8ers.com with your order confirmation. We use your photo only to make your light box, as described in our [Privacy Policy](/privacy-policy.html).',
      'The light box is printed in PLA. Each one is made to order in the USA from the photo you send us. Because it is made from your picture, it is final sale unless it arrives damaged or incorrect.'
    ],
    specs:[['Sample size','6 x 4 inches'],['Depth','1.37 inches, in the frame'],['Orientation','Upright or sideways'],['Frame','Black'],['Power','Plugs into a USB outlet'],['Display','Stands on a desk'],['Material','PLA'],['Ordering','Email your photo after checkout']]
  },
  {
    id:'training-glock19-01', category:'Tactical Training', name:'Training Pistol Replica (Glock 19 profile)',
    slug:'training-glock-19-replica', seoTitle:'Training Pistol Replica (Glock 19 Profile) | WeTheCre8ers',
    seoDesc:'A solid, non-functional training pistol replica in the Glock 19 profile, for holster fit, draw practice, and handling drills. Inert plastic that cannot fire.',
    price:23.99, desc:'A solid, non-functional training pistol replica in the Glock 19 profile, for holster fit, draw practice, and handling drills. Inert plastic — no moving parts and cannot fire.',
    icon:'pistol', images:['/images/products/training-glock19-1.jpg','/images/products/training-glock19-2.jpg'], materials:['PLA Matte'], colors:['Blue','Red','Yellow','Green'],
    details:[
      'This training pistol replica is a full-size, solid, non-functional replica made in the profile of a Glock 19, 3D printed in plastic. It is one solid piece with no moving parts, and it cannot fire. It is made for holster fit, draw practice, and handling drills.',
      'Choose your color from blue, red, yellow, or green. It is printed in PLA Matte.',
      'This item is an inert training replica, not a firearm, and we recommend it for adults only. Use it safely and follow the laws and rules that apply where you live and train.',
      'Every replica is made to order in the USA. Layer lines are a normal part of a 3D printed piece.'
    ],
    specs:[['Scale','Full size'],['Build','One solid piece'],['Function','Inert: no moving parts, cannot fire'],['Material','PLA Matte'],['Colors','Blue, red, yellow, or green'],['Recommended for','Adults only']]
  },
  {
    id:'training-glock17-mag-01', category:'Tactical Training', name:'Training Pistol Magazine (Glock 17 profile)',
    slug:'training-glock-17-magazine', seoTitle:'Training Pistol Magazine (Glock 17 Profile) | WeTheCre8ers',
    seoDesc:'Hollow plastic dummy magazine in the Glock 17 profile, for reload and malfunction drills. Non-functioning: cannot feed ammunition or be used to fire.',
    price:10.99, desc:'A hollow plastic dummy magazine in the Glock 17 profile, for reload and malfunction drills. Non-functioning training replica: with no spring or follower, it cannot feed ammunition or be used to fire.',
    icon:'magazine', images:['/images/products/training-glock17-mag-1.jpg'], materials:['PLA Matte'], colors:['Blue','Red','Yellow'],
    details:[
      'This training pistol magazine is a full-size, hollow dummy magazine made in the profile of a Glock 17 magazine, 3D printed in plastic. It is made for reload and malfunction drills. It is non-functioning: with no spring or follower, it cannot feed ammunition or be used to fire.',
      'Choose your color from blue, red, or yellow. It is printed in PLA Matte.',
      'This item is an inert training replica, and we recommend it for adults only. Use it safely and follow the laws and rules that apply where you live and train.',
      'Every magazine is made to order in the USA. Layer lines are a normal part of a 3D printed piece.'
    ],
    specs:[['Scale','Full size'],['Use','Reload and malfunction drills'],['Function','Non-functioning: no spring or follower, cannot feed ammunition or be used to fire'],['Material','PLA Matte'],['Colors','Blue, red, or yellow'],['Recommended for','Adults only']]
  },
  {
    id:'training-karambit-01', category:'Tactical Training', name:'Training Karambit Replica',
    slug:'training-karambit-replica', seoTitle:'Blunt Karambit Training Replica | WeTheCre8ers',
    seoDesc:'A solid, blunt karambit-profile trainer for grip, retention, and flow drills. Inert training replica with no cutting edge or point.',
    price:10.99, desc:'A solid, blunt karambit-profile trainer for grip, retention, and flow drills. Inert training replica — no cutting edge or point.',
    icon:'karambit', images:['/images/products/training-karambit-1.jpg'], materials:['PLA Matte'], colors:['Red','Blue','Yellow'],
    details:[
      'This training replica is a full-size, solid, blunt replica in the shape of a karambit, a curved knife with a finger ring at the end of the handle. It is one piece, with the ring, finger grooves, and curved blade of the original shape. It is not sharp: it has no cutting edge and no point, and it cannot cut. It is made for grip, retention, and flow drills.',
      'Choose your color from red, blue, or yellow. It is printed in PLA Matte.',
      'This item is an inert training replica, not a knife, and we recommend it for adults only. Use it safely and follow the laws and rules that apply where you live and train.',
      'Every replica is made to order in the USA. Layer lines are a normal part of a 3D printed piece.'
    ],
    specs:[['Scale','Full size'],['Build','One solid piece'],['Blade','Blunt: no edge, no point, cannot cut'],['Material','PLA Matte'],['Colors','Red, blue, or yellow'],['Recommended for','Adults only']]
  },
  {
    id:'anyway-mother-teresa-01', category:'Inspirational Signs & Light Boards', name:'Anyway - Mother Teresa',
    slug:'anyway-mother-teresa', seoTitle:'Mother Teresa Anyway Lighted Sign | WeTheCre8ers',
    seoDesc:'A backlit light board engraved with the "Anyway" poem attributed to Mother Teresa. A clean frosted panel when off, a warm glow when lit. Ships ready to display.',
    price:39.99, sizes:[{label:'4.5 x 6.5 in', price:29.99}, {label:'6 x 9 in', price:39.99}, {label:'8 x 10 in', price:49.99}], desc:'A backlit light board engraved with the "Anyway" poem attributed to Mother Teresa — the words glow warmly when lit and read as a clean frosted panel when off. Ships ready to display. Want a different quote or saying? Contact us for a custom quote.',
    icon:'sign', images:['/images/products/anyway-mother-teresa-1.jpg','/images/products/anyway-mother-teresa-2.jpg','/images/products/anyway-mother-teresa-3.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:3,
    details:[
      'This backlit light board comes in three sizes, 4.5 x 6.5 inches, 6 x 9 inches or 8 x 10 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It is engraved with the "Anyway" poem attributed to Mother Teresa. The poem is set in rows, with a bold line ending in "anyway" after each stanza, and a credit line at the bottom reads "Mother Teresa."',
      'Unlit, the panel reads as a clean frosted panel with engraved lettering, as shown in our second photo. Lit, the words glow warmly, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'Want a different quote or saying? Contact us for a custom quote on our [Contact page](/contact.html).',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','4.5 x 6.5 in, 6 x 9 in or 8 x 10 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'mjquote-01', category:'Inspirational Signs & Light Boards', name:'Michael Jordan Lighted Quote',
    slug:'michael-jordan-lighted-quote', seoTitle:'Michael Jordan Lighted Quote Sign | WeTheCre8ers',
    seoDesc:'A backlit sign featuring Michael Jordan\'s "I\'ve missed more than 9000 shots" quote: bold when lit, a clean frosted panel when off. Ships ready to display.',
    price:39.99, sizes:[{label:'4.5 x 6.5 in', price:29.99}, {label:'6 x 8 in', price:39.99}, {label:'8 x 10 in', price:49.99}], desc:'A backlit motivational light board featuring Michael Jordan\'s "I\'ve missed more than 9000 shots" quote — bold when lit, a clean frosted panel when off. Ships ready to display. Want a different quote or saying? Contact us for a custom quote.',
    icon:'sign', images:['/images/products/mjquote-1.jpg','/images/products/mjquote-2.jpg','/images/products/mjquote-3.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:2,
    details:[
      'This backlit light board comes in three sizes, 4.5 x 6.5 inches, 6 x 8 inches or 8 x 10 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It features Michael Jordan\'s "I\'ve missed more than 9000 shots" quote. The quote is about learning from failure, and the panel pairs it with an image of a basketball player in a red jersey going up for a shot.',
      'Unlit, the panel reads as a pale engraved panel, as shown in our second photo. Lit, the quote and image glow in full color, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'Want a different quote or saying? Contact us for a custom quote on our [Contact page](/contact.html).',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','4.5 x 6.5 in, 6 x 8 in or 8 x 10 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'aikmanquote-01', category:'Inspirational Signs & Light Boards', name:'Troy Aikman Lighted Quote',
    slug:'troy-aikman-lighted-quote', seoTitle:'Troy Aikman Lighted Quote Sign | WeTheCre8ers',
    seoDesc:'A backlit sign with Troy Aikman\'s "I don\'t try to please anybody. I try to win." quote: bold when lit, a clean frosted panel when off. Ships ready to display.',
    price:39.99, sizes:[{label:'6.5 x 4.5 in', price:29.99}, {label:'8 x 6 in', price:39.99}, {label:'10 x 8 in', price:49.99}], desc:'A backlit motivational light board featuring Troy Aikman\'s "I don\'t try to please anybody. I try to win." quote — bold when lit, a clean frosted panel when off. Ships ready to display. Want a different quote or saying? Contact us for a custom quote.',
    icon:'sign', images:['/images/products/aikmanquote-1.jpg','/images/products/aikmanquote-2.jpg','/images/products/aikmanquote-3.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:4,
    details:[
      'This backlit light board comes in three sizes, 6.5 x 4.5 inches, 8 x 6 inches or 10 x 8 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It features Troy Aikman\'s quote "I don\'t try to please anybody. I try to win." The panel shows a football player seen from behind, looking out at a stadium, and a line on the left reads "Same effort, a higher standard, every day."',
      'Unlit, the panel reads as a pale engraved panel, as shown in our second photo. Lit, the quote and image glow in full color, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'Want a different quote or saying? Contact us for a custom quote on our [Contact page](/contact.html).',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','6.5 x 4.5 in, 8 x 6 in or 10 x 8 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'lionsheep-01', category:'Inspirational Signs & Light Boards', name:'Lion vs. Sheep',
    slug:'lion-vs-sheep', seoTitle:'Lion vs. Sheep Lighted Quote Sign | WeTheCre8ers',
    seoDesc:'A backlit sign reading "A lion does not concern himself with the opinions of sheep." Bold when lit, a pale engraved panel when off. Three sizes.',
    price:39.99, sizes:[{label:'4.5 x 6.5 in', price:29.99}, {label:'6 x 8 in', price:39.99}, {label:'8 x 10 in', price:49.99}], desc:'A backlit motivational light board reading "A lion does not concern himself with the opinions of sheep." Bold when lit. Ships ready to display. Want a different quote or saying? Contact us for a custom quote.',
    icon:'sign', images:['/images/products/lionsheep-1.jpg','/images/products/lionsheep-2.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:4.5,
    details:[
      'This backlit light board comes in three sizes, 4.5 x 6.5 inches, 6 x 8 inches or 8 x 10 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It pairs a lion with the words "A lion does not concern himself with the opinions of sheep."',
      'Unlit, the panel reads as a pale engraved panel, as shown in our second photo. Lit, the lion and words glow in full color, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'Want a different quote or saying? Contact us for a custom quote on our [Contact page](/contact.html).',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','4.5 x 6.5 in, 6 x 8 in or 8 x 10 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'lockedin-01', category:'Inspirational Signs & Light Boards', name:'Locked In',
    slug:'locked-in', seoTitle:'Locked In Lighted Basketball Sign | WeTheCre8ers',
    seoDesc:'A backlit basketball sign with the words "lock in.": a player face to face with the ball. Bold when lit, a pale engraved panel when off. Three sizes.',
    price:39.99, sizes:[{label:'4.5 x 6.5 in', price:29.99}, {label:'6 x 8 in', price:39.99}, {label:'8 x 10 in', price:49.99}], desc:'A backlit motivational light board with the words "lock in." and a basketball player face to face with the ball. Ships ready to display.',
    icon:'sign', images:['/images/products/lockedin-1.jpg','/images/products/lockedin-2.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:4.6,
    details:[
      'This backlit light board comes in three sizes, 4.5 x 6.5 inches, 6 x 8 inches or 8 x 10 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It shows a basketball player face to face with the ball and the words "lock in." The signature in the corner is a printed part of the artwork, not a hand-signed autograph.',
      'Unlit, the panel reads as a pale engraved panel, as shown in our second photo. Lit, the artwork glows, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','4.5 x 6.5 in, 6 x 8 in or 8 x 10 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'perseverance-01', category:'Inspirational Signs & Light Boards', name:'Perseverance: Portrait of an Achiever',
    slug:'perseverance-portrait-of-an-achiever', seoTitle:'Lincoln Perseverance Lighted Sign | WeTheCre8ers',
    seoDesc:'A backlit sign tracing Abraham Lincoln\'s setbacks on the way to the presidency. Bold when lit, a pale engraved panel when off. Three sizes.',
    price:39.99, sizes:[{label:'4.5 x 6.5 in', price:29.99}, {label:'6 x 8 in', price:39.99}, {label:'8 x 10 in', price:49.99}], desc:'A backlit motivational light board tracing Abraham Lincoln\'s setbacks, from losing his mother to lost elections, before he was elected President in 1860. The photo shows a square version for illustration; yours is printed in the size you choose.',
    icon:'sign', images:['/images/products/perseverance-1.jpg','/images/products/perseverance-2.jpg'], asIs:true, zoom:true, materials:[], colors:[], featured:4.7,
    details:[
      'This backlit light board comes in three sizes, 4.5 x 6.5 inches, 6 x 8 inches or 8 x 10 inches (width by height), and is 1.37 inches deep in its black frame, which is included. It shows a portrait of Abraham Lincoln beside a timeline of his setbacks, ending with "1860 Elected President."',
      'Unlit, the panel reads as a pale engraved panel, as shown in our second photo. Lit, the portrait and timeline glow in full color, as shown in our first photo. It stands on a desk, plugs into a USB outlet for power, and ships ready to display.',
      'Want a different quote or saying? Contact us for a custom quote on our [Contact page](/contact.html).',
      'The light board is printed in PLA. Every light board is made to order in the USA.'
    ],
    specs:[['Size','4.5 x 6.5 in, 6 x 8 in or 8 x 10 in (width x height)'],['Depth','1.37 inches, in the frame'],['Frame','Black, included'],['Display','Stands on a desk'],['Power','Plugs into a USB outlet'],['Material','PLA']]
  },
  {
    id:'nobodycares-01', category:'Inspirational Signs & Light Boards', name:'Nobody Cares',
    slug:'nobody-cares', seoTitle:'Nobody Cares Work Harder Motivational Sign | WeTheCre8ers',
    seoDesc:'A "Nobody Cares — Work Harder" motivational panel. Choose your word color, with an optional frame.',
    price:5.99, desc:'A "Nobody Cares — Work Harder" motivational panel. Choose your word color; a frame is optional.',
    icon:'sign', images:['/images/products/nobodycares-1.jpg'], asIs:true, featured:5,
    wordColors:['Red','Grey','Green','White'],
    frameAddon:8.99, frameColors:['Black','Brown','Grey'],
    materials:[], colors:[],
    details:[
      'The Nobody Cares panel is a textured 3D printed panel that carries the words "Nobody Cares. Work Harder." in rough, brush-style lettering, with a small mountain and moon scene between the lines. It measures 8 inches by 6 inches. It does not light up.',
      'You choose the color of the words: red, grey, green, or white. The panel is thin and does not stand on its own. If you want, you can stick it to a wall or a fridge, but magnets and adhesive are not included.',
      'A frame is optional: add one for $8.99 in black, brown, or grey. The frame is not 3D printed.',
      'The panel is printed in PLA. Every panel is made to order in the USA.'
    ],
    specs:[['Size','8 x 6 inches'],['Surface','Textured, does not light up'],['Word colors','Red, grey, green, or white'],['Display','Stick to a wall or fridge; no adhesive included'],['Frame','Optional add-on, not 3D printed'],['Material','PLA (the panel)']]
  },
  {
    id:'dragonfidget-01', category:'Fidgets', name:'Crystal Spine Dragon Fidget',
    slug:'crystal-spine-dragon-fidget', seoTitle:'Crystal Spine Articulated Dragon Fidget | WeTheCre8ers',
    seoDesc:'A fully articulated dragon fidget covered in crystal-like spikes, flexible from head to tail. About 2ft long, in your choice of color; pictured in Pink/Green.',
    price:15.99, desc:'A fully articulated dragon fidget covered in crystal-like spikes — flexible from head to tail for satisfying twisting, coiling, and stress relief. Pictured in Pink/Green; choose your color below. Approximately 2ft long.',
    icon:'dragon', images:['/images/products/dragonfidget-1.jpg','/images/products/dragonfidget-2.jpg'],
    materials:['PLA'], colors:['Pink/Green','Black','Orange','Red','Brown','Blue','White','Legacy Gold'],
    details:[
      'The Crystal Spine Dragon Fidget is a fully articulated 3D printed dragon about 2 feet long. Its head and body are covered in sharp, crystal-like spikes, and its joints let it flex from head to tail. It moves like a snake, so you can twist it, coil it into a spiral like the one in our photos, or pose it across a desk.',
      'Our photos show the dragon in pink and green, and you can order that look as Pink/Green. You can also choose black, orange, red, brown, blue, white, or Legacy Gold. The dragon is printed in PLA.',
      'The dragon has no small parts, and we recommend it for ages 8 and up.',
      'Every dragon is made to order in the USA. Layer lines and slight color variation are a normal part of a 3D printed piece.'
    ],
    specs:[['Length','About 2 feet'],['Movement','Flexes head to tail, like a snake'],['Material','PLA'],['Colors','8, including Pink/Green'],['Small parts','None'],['Recommended age','8 and up']]
  },
  {
    id:'christmasfrog-01', category:'Christmas', name:'Christmas Frog',
    slug:'christmas-frog', seoTitle:'Christmas Frog Santa Figurine | WeTheCre8ers',
    seoDesc:'A 3D printed Christmas frog figurine in a Santa suit and hat, holding up a peace sign. 4 inches tall, made to order by Cre8 in the USA.',
    price:24.99, desc:'A 3D printed frog figurine dressed as Santa Claus, with a red suit and hat and a peace sign. 4 inches tall.',
    icon:'frog', images:['/images/products/christmasfrog-1.jpg','/images/products/christmasfrog-2.jpg','/images/products/christmasfrog-3.jpg'], asIs:true, materials:[], colors:[],
    details:[
      'Christmas Frog is a 3D printed figurine of a frog dressed as Santa Claus. It wears a red Santa hat with white trim and a pom-pom, a red suit with white trim and a black belt with a gold buckle, and blue slippers with white stars, and it holds up a peace sign. The figurine is 4.00 inches tall, 2.54 inches wide, and 1.58 inches deep.',
      'Christmas Frog is printed in PLA and ships exactly as shown, with no color or material options to choose. It stands on its own, with no stand or base needed.',
      'Every Christmas Frog is 3D printed to order in the USA. Layer lines and slight color variation are a normal part of a printed figurine.'
    ],
    specs:[['Height','4.00 inches'],['Width','2.54 inches'],['Depth','1.58 inches'],['Material','PLA'],['Stands','On its own, no base needed']]
  },
  {
    id:'christmastree-01', category:'Christmas', name:'Frosted Tabletop Christmas Tree',
    slug:'frosted-tabletop-christmas-tree', seoTitle:'Frosted Tabletop Christmas Tree, 3D Printed | WeTheCre8ers',
    seoDesc:'A 3D printed tabletop Christmas tree with frosted green branches on a gold base. 5 inches tall, made to order by Cre8 in the USA.',
    price:9.99, desc:'A 3D printed tabletop Christmas tree with frosted green branches on a gold base. 5 inches tall.',
    icon:'ornament', images:['/images/products/christmastree-1.jpg','/images/products/christmastree-2.jpg','/images/products/christmastree-movie.mp4'], asIs:true, materials:[], colors:[],
    details:[
      'The Frosted Tabletop Christmas Tree is a small 3D printed Christmas tree with bushy green branches, frosted tips, and a round gold base. It is 5 inches tall, including the base, and 3.5 inches wide.',
      'The whole tree is 3D printed, including the base. It ships as shown, with no color options to choose.',
      'Every tree is made to order in the USA. Fine loose strands and slight variation in the branches are a normal part of a printed tree.'
    ],
    specs:[['Height','5 inches, including the base'],['Width','3.5 inches'],['Colors','Green with frosted tips, gold base']]
  },
  {
    id:'curlytoptree-01', category:'Christmas', name:'Whimsical Curly-Top Christmas Tree',
    slug:'whimsical-curly-top-christmas-tree', seoTitle:'Whimsical Curly-Top Christmas Tree, 3D Printed | WeTheCre8ers',
    seoDesc:'A 9-inch 3D printed tabletop Christmas tree with a curly top, a brown pot, and an ornament in the color you choose. Made to order in the USA.',
    price:14.99, desc:'A 3D printed tabletop Christmas tree with a curly top, a brown pot, and one hanging ornament in the color you choose. 9 inches tall.',
    icon:'ornament', images:['/images/products/curlytoptree-1.jpg','/images/products/curlytoptree-2.jpg','/images/products/curlytoptree-movie.mp4'], asIs:true, materials:[], colors:[],
    wordColors:['Red','Black','Orange','Brown','Blue','Green','White','Legacy Gold'], wordColorLabel:'Ornament Color', wordColorPrefix:'Ornament: ',
    details:[
      'The Whimsical Curly-Top Christmas Tree is a 3D printed tree with layered green branches that curl over at the top to hold a single round ornament. It sits in a brown pot. It is 9 inches tall, including the pot, and 3.5 inches wide.',
      'The tree, pot, and ornament are 3D printed. The ornament hangs from a small metal connector.',
      'You choose the ornament color: red, black, orange, brown, blue, green, white, or Legacy Gold. The tree and pot come as shown. Our photos show a red ornament.',
      'Every tree is made to order in the USA. Layer lines and slight color variation are a normal part of a printed tree.'
    ],
    specs:[['Height','9 inches, including the pot'],['Width','3.5 inches'],['Ornament','One, in your choice of 8 colors'],['Tree and pot','Green tree, brown pot']]
  },
  {
    id:'petstatue-01', category:'Personalized', alsoIn:['Christmas'], name:'Personalized Pet Statue',
    slug:'personalized-pet-statue', seoTitle:'Personalized Pet Statue From Your Photo | WeTheCre8ers',
    seoDesc:'A 3D printed statue or ornament of your own pet, made from your photo and touched up by hand with paint. Made to order in the USA.',
    price:19.99, desc:'A 3D printed statue or ornament of your own pet, made from your photo and touched up by hand with paint. Roughly 3 x 3 inches. Made to order: after checkout, email your pet\'s photo to support@wethecre8ers.com with your order confirmation.',
    icon:'frog', images:['/images/products/petstatue-1.jpg','/images/products/petstatue-4.jpg','/images/products/petstatue-movie.mp4','/images/products/petstatue-2.jpg','/images/products/petstatue-3.jpg'], asIs:true, needsPhoto:true, materials:[], colors:[], featured:7,
    wordColors:['Statue','Statue with Santa hat','Ornament','Ornament with Santa hat'], wordColorLabel:'Style', wordColorPrefix:'Style: ', noXmasPromise:true,
    madeToOrderNote:'after checkout, email your pet\'s photo to support@wethecre8ers.com along with your order confirmation so we can get started. Clear photos from more than one angle help.',
    details:[
      'The Personalized Pet Statue is a 3D printed figure of your own pet, made from a photo you send us. Any pet is welcome. Each statue is roughly 3 x 3 inches. Want it bigger? Email support@wethecre8ers.com before you order and we will quote a larger size.',
      'Each statue is 3D printed and then touched up by hand with paint. The price is for one statue of one pet, so for two pets, order two.',
      'Choose a statue to set on a shelf or an ornament to hang on your tree. Either one can have a Santa hat added.',
      'After checkout, email your pet\'s photo to support@wethecre8ers.com along with your order confirmation so we can get started. Clear photos from more than one angle help.',
      'Our pictures show statues of two dogs, Tink and Tuck, Tink as an ornament on a tree, and photos of the real dogs. Details are finished by hand, so a statue is a likeness rather than an exact copy.',
      'Every statue is made to order in the USA. Personalized items are final sale unless they arrive damaged or incorrect.'
    ],
    specs:[['Size','Roughly 3 x 3 inches; larger by request'],['Finish','3D printed, touched up by hand with paint'],['Pets','Any pet'],['Styles','Statue or ornament'],['Santa hat','Optional'],['Ordering','Email your photo after checkout']]
  },
  {
    id:'christmascookiecutters-01', category:'Christmas', name:'Christmas Cookie Cutters',
    slug:'christmas-cookie-cutters', seoTitle:'Christmas Cookie Cutters, 6-Piece 3D Printed Set | WeTheCre8ers',
    seoDesc:'A set of six 3D printed Christmas cookie cutters: snowman, gingerbread man, reindeer, snowflake, tree, and bell. Choose your color. Made to order in the USA.',
    price:9.99, desc:'A set of six 3D printed Christmas cookie cutters: a snowman, gingerbread man, reindeer, snowflake, Christmas tree, and bell. Choose your color.',
    icon:'ornament', images:['/images/products/christmascookiecutters-1.jpg','/images/products/christmascookiecutters-2.jpg'],
    materials:['PLA'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'Christmas Cookie Cutters is a set of six 3D printed cookie cutters in holiday shapes: a snowman, a gingerbread man, a reindeer, a snowflake, a Christmas tree, and a bell. The snowman cutter measures 3.55 inches tall, 2.38 inches wide, and 0.79 inch deep, and the other five cutters are about the same size.',
      'The whole set is printed in one color, which you choose from black, orange, red, brown, blue, green, white, or Legacy Gold. Our photos show the set in red. The cutters are printed in PLA.',
      'To clean the cutters, wash them by hand in lukewarm water. Please do not use hot water, and do not put them in the dishwasher. We recommend them for ages 8 and up.',
      'Every set is made to order in the USA. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Set','6 cutters'],['Shapes','Snowman, gingerbread man, reindeer, snowflake, tree, bell'],['Snowman size','3.55 x 2.38 x 0.79 inches'],['Other cutters','About the same size'],['Material','PLA'],['Colors','8 colors; one color per set'],['Care','Hand wash in lukewarm water'],['Recommended age','8 and up']]
  },
  {
    id:'christmasimprintcutters-01', category:'Christmas', name:'Christmas Imprintable Cookie Cutters',
    slug:'christmas-imprintable-cookie-cutters', seoTitle:'Imprintable Christmas Cookie Cutters, 7-Design Set | WeTheCre8ers',
    seoDesc:'A set of seven 3D printed Christmas cookie cutters with matching imprint stamps: Santa, Mrs. Claus, snowman, reindeer and more. Choose your color.',
    price:19.99, desc:'A set of seven 3D printed Christmas cookie cutters with matching imprint stamps: Santa, Mrs. Claus, snowman, reindeer, gingerbread man, ornament, and tree. Choose your color.',
    icon:'ornament', images:['/images/products/christmasimprintcutters-1.jpg','/images/products/christmasimprintcutters-2.jpg','/images/products/christmasimprintcutters-3.jpg'],
    materials:['PLA'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'Christmas Imprintable Cookie Cutters is a set of seven Christmas designs, and each design comes as a pair: an imprint stamp and a matching cutter. The designs are Santa, Mrs. Claus, a snowman, a reindeer, a gingerbread man, an ornament, and a Christmas tree with gifts, so the set has 14 pieces in all.',
      'To use a pair, press the imprint stamp into rolled dough to mark the design, then cut around it with the matching cutter. The Santa piece in our dimensions photo is 3.09 inches tall, 2.46 inches wide, and 0.63 inch deep, and the other designs are about the same size.',
      'The whole set is printed in one color, which you choose from black, orange, red, brown, blue, green, white, or Legacy Gold. Our photos show the set in green. The pieces are printed in PLA.',
      'To clean the pieces, wash them by hand in lukewarm water. Please do not use hot water, and do not put them in the dishwasher. We recommend them for ages 8 and up.',
      'Every set is made to order in the USA. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Set','7 designs, 14 pieces (a stamp and a cutter for each)'],['Designs','Santa, Mrs. Claus, snowman, reindeer, gingerbread man, ornament, tree'],['Santa size','3.09 x 2.46 x 0.63 inches'],['Other designs','About the same size'],['Material','PLA'],['Colors','8 colors; one color per set'],['Care','Hand wash in lukewarm water'],['Recommended age','8 and up']]
  },
  {
    id:'proteincup-01', category:'Health & Fitness', name:'Protein Cup',
    slug:'protein-cup', seoTitle:'Protein Cup, 3D Printed Powder Container | WeTheCre8ers',
    seoDesc:'A small 3D printed protein cup that holds about 2 scoops of powder, with a screw-on lid and a small vitamin cap. Choose your color. Made in the USA.',
    price:9.99, desc:'A small 3D printed cup that holds about 2 scoops of protein powder, with a screw-on lid, a carrying handle, and a small cap for vitamins. Choose your color.',
    icon:'cup', images:['/images/products/proteincup-1.jpg','/images/products/proteincup-2.jpg','/images/products/proteincup-3.jpg'],
    materials:['PLA'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'The Protein Cup is a small 3D printed container that holds about 2 scoops of protein powder. It is 2.56 inches (65 mm) wide and 2.95 inches (75 mm) tall with the lid on. The word PROTEIN is embossed on the side of the cup, and the lid has a carrying handle.',
      'The black lid screws onto the cup. The small cap on top of the lid is a second, smaller container that holds a small amount of vitamins.',
      'You choose the color of the cup from black, orange, red, brown, blue, green, white, or Legacy Gold. The lid and cap are black. Our photos show blue and brown cups. The cup is printed in PLA.',
      'The cup is for dry powder only. To clean it, wash it by hand in lukewarm water. Please do not use hot water, and do not put it in the dishwasher. We recommend it for ages 8 and up.',
      'Every Protein Cup is made to order in the USA. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Holds','About 2 scoops of powder'],['Width','2.56 inches (65 mm)'],['Height','2.95 inches (75 mm), with the lid on'],['Lid','Screws on; black, with a carrying handle'],['Vitamin cap','Small cap on the lid holds a small amount of vitamins'],['Material','PLA'],['Colors','8 colors for the cup; lid and cap are black'],['Use','Dry powder only'],['Care','Hand wash in lukewarm water'],['Recommended age','8 and up']]
  },
  {
    id:'vitamincontainer-01', category:'Health & Fitness', name:'Vitamin Container (2-Pack)',
    slug:'vitamin-container-2-pack', seoTitle:'Vitamin Container 2-Pack, 3D Printed Hinged Case | WeTheCre8ers',
    seoDesc:'A 2-pack of small 3D printed hinged vitamin containers with a snap latch. Choose a color for each container. Made to order in the USA.',
    price:9.99, desc:'A pair of small 3D printed hinged containers for carrying vitamins, with a latch that snaps shut. Choose a color for each container.',
    icon:'capsule', images:['/images/products/vitamincontainer-1.jpg','/images/products/vitamincontainer-2.jpg','/images/products/vitamincontainer-3.jpg'], colorSlots:2, slotName:'container', materials:['PLA'], colors:['Black','Orange','Red','Brown','Blue','Green','White','Legacy Gold'],
    details:[
      'The Vitamin Container is a small 3D printed hinged case for carrying vitamins. It opens like a clamshell into two sections and snaps shut with a latch on the front, and a capsule icon is on the lid. Each pack includes two containers, and you choose a color for each one: black, orange, red, brown, blue, green, white, or Legacy Gold.',
      'A container is 1.75 inches wide when closed, and its total length, including the hinges, is 2.5 inches. It is 1 inch tall. Inside, the chamber measures 1.5 by 1.5 inches and is 0.75 inch deep.',
      'The containers are printed in PLA. To clean one, wash it by hand in lukewarm water. Please do not use hot water, and do not put it in the dishwasher. We recommend them for ages 8 and up, and please keep them out of reach of young children.',
      'Every pack is made to order in the USA, so your color picks are printed for you. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['In each pack','2 containers'],['Width (closed)','1.75 inches (44.5 mm)'],['Total length','2.5 inches (63.5 mm), including the hinges'],['Height','1 inch (25.4 mm)'],['Chamber','1.5 x 1.5 inches, 0.75 inch deep'],['Closure','Hinged, with a snap latch'],['Material','PLA'],['Colors','Choose a color for each container'],['Care','Hand wash in lukewarm water'],['Recommended age','8 and up']]
  },
  {
    id:'estax-01', category:'Health & Fitness', name:'E-STAX Stackable Can Holder',
    slug:'e-stax-stackable-can-holder', seoTitle:'E-STAX Stackable Holder for 16 oz Cans | WeTheCre8ers',
    seoDesc:'A 3D printed stackable holder for two 16 oz energy drink cans, with screw-together sections that help drinks stay cool longer. Drinks not included.',
    price:24.99, desc:'A stackable 3D printed holder that carries two 16 oz cans and helps them stay cool longer. The sections screw together. Drinks not included.',
    icon:'cup', images:['/images/products/estax-1.jpg','/images/products/estax-2.jpg','/images/products/estax-3.jpg'], zoom:true, featured:5.5,
    materials:['PETG'], colors:['Grey','Black','White'],
    details:[
      'E-STAX is a stackable holder for 16 oz cans. Its sections screw together to carry two cans, or one when you want to go smaller, and it helps your drinks stay cool longer.',
      'The top of the upper can sticks out a little, so you can drink from it while it stays in the holder. E-STAX is made for 16 oz cans only.',
      'With two cans it stands 12 inches tall (12.37 inches to the rim of the top can). With one can it stands 5.94 inches tall (6.32 inches to the can rim). It is 3.24 inches wide, narrowing to 2.62 inches at the top.',
      'Choose grey, black, or white. For other color options, email support@wethecre8ers.com before you order. Our photos show grey. Drinks are not included.',
      'Made to order in the USA from PETG. Wash by hand in lukewarm water and do not put it in the dishwasher. Layer lines and slight color variation are a normal part of 3D printed pieces.'
    ],
    specs:[['Fits','16 oz cans only'],['Holds','2 cans, or 1 in single-can mode'],['Height, 2 cans','12 in (12.37 in to the can rim)'],['Height, 1 can','5.94 in (6.32 in to the can rim)'],['Width','3.24 in, narrowing to 2.62 in at the top'],['Assembly','Sections screw together'],['Material','PETG'],['Drinks','Not included']]
  }
];

/* ---- Gift guide (/gift-guide.html) -------------------------------------
   Sections in page order; each item is [product id, blurb]. The blurb is
   shown on the card INSTEAD of the product's own `desc` (render-time only;
   the catalog is untouched). Names, prices, photos, and cart behavior all
   come from PRODUCTS above. The headings and lead sentences live in
   gift-guide.html (the `title` here must match the page's <h2>; the generator
   checks). scripts/build-products.py reads this list for the page's
   no-JavaScript links, JSON-LD, and sitemap entry. Use curly quotes in
   blurbs (no straight apostrophes) so the generator can parse them. */
const GIFT_GUIDE = [
  { id:'stocking-stuffers', title:'Stocking Stuffers Under $15', items:[
    ['minipallets-01', 'For someone who keeps sticky notes or small items on their desk. This set of three stackable mini pallets holds a stack of notes or other little desk things.'],
    ['minicrates-01', 'A good fit for a tidy desk or a candy dish. The two milk-crate-style totes stack and hold small items, wrapped candy, or trinkets.'],
    ['nobodycares-01', 'For someone who likes a short, direct reminder at their desk. This small “Nobody Cares — Work Harder” panel comes in the word color you choose, and a frame is optional.'],
    ['proteincup-01', 'For anyone who packs protein powder on the go. The cup holds about two scoops, with a screw-on lid, a carrying handle, and a small cap for vitamins.'],
    ['vitamincontainer-01', 'For someone who likes to keep vitamins in a bag or at a desk. This is a two-pack of small hinged containers with a latch that snaps shut, in the colors you choose.']
  ]},
  { id:'gifts-for-bakers', title:'Gifts for Bakers', items:[
    ['christmascookiecutters-01', 'For the person who bakes at the holidays. This set includes six shapes — a snowman, gingerbread man, reindeer, snowflake, Christmas tree, and bell — in the color you choose.'],
    ['christmasimprintcutters-01', 'For a baker who wants designs on the cookies, not just the shape. The set has seven cutters with matching imprint stamps, including Santa, Mrs. Claus, a snowman, reindeer, gingerbread man, an ornament, and a tree.']
  ]},
  { id:'desk-office', title:'Desk & Office Gifts', items:[
    ['christmasfrog-01', 'A holiday figurine for a desk, shelf, or mantel. This 4-inch frog is dressed as Santa Claus, with a red suit and hat, and holds up a peace sign.'],
    ['concho-frog-01', 'A friendly desk or shelf figurine for someone who likes a little character in their workspace. Concho stands just over 8 inches tall and ships as shown, in full color.'],
    ['anyway-mother-teresa-01', 'For someone who would like a lighted quote on a desk or wall. This backlit board is engraved with the “Anyway” poem attributed to Mother Teresa, and it ships ready to display.'],
    ['mjquote-01', 'A good desk or office gift for a basketball fan. The board lights up Michael Jordan’s “I’ve missed more than 9,000 shots” quote, and it ships ready to display.'],
    ['aikmanquote-01', 'For a football fan, or anyone who likes a short competitive quote at their desk. The board lights up Troy Aikman’s “I don’t try to please anybody. I try to win.” line, and it ships ready to display.']
  ]},
  { id:'gifts-for-fidgeters', title:'Gifts for Fidgeters', items:[
    ['dragonfidget-01', 'For someone who likes a fidget they can twist and coil. This articulated dragon is covered in crystal-like spikes and flexes from head to tail. Choose your color.'],
    ['flexiturtle-01', 'A smaller, hand-sized option for a fidget or a shelf. The turtle is poseable, with a flexible design.']
  ]},
  { id:'personalized-gifts', title:'Personalized Gifts', items:[
    ['namedisplay-01', 'A made-to-order standing name sign for a desk, shelf, or door, printed in the name you choose.'],
    ['photolightbox-01', 'A backlit panel made from a photo you send after checkout. The picture is engraved so it glows when the box is lit.']
  ]}
];

const ICONS = {
  cup:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="26" width="44" height="12" rx="2" stroke="#B7B9BC" stroke-width="2.5"/><path d="M32 38 L32 74 Q32 80 38 80 L62 80 Q68 80 68 74 L68 38" stroke="#C8953D" stroke-width="2.5"/><path d="M38 54 L62 54" stroke="#8A5B1E" stroke-width="2"/><path d="M42 26 C42 14 58 14 58 26" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  capsule:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="30" width="48" height="40" rx="6" stroke="#C8953D" stroke-width="2.5"/><line x1="26" y1="50" x2="74" y2="50" stroke="#B7B9BC" stroke-width="2"/><rect x="40" y="36" width="20" height="8" rx="4" stroke="#8A5B1E" stroke-width="2"/><path d="M44 50 L44 56 Q50 62 56 56 L56 50" stroke="#B7B9BC" stroke-width="2"/></svg>`,
  plate:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="40" width="72" height="26" rx="3" stroke="#C8953D" stroke-width="2.5"/><text x="50" y="58" font-family="Cinzel, serif" font-size="16" fill="#B7B9BC" text-anchor="middle">Cre8</text><line x1="14" y1="70" x2="86" y2="70" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  planter:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 40 L72 40 L64 82 L36 82 Z" stroke="#C8953D" stroke-width="2.5" stroke-linejoin="round"/><line x1="24" y1="40" x2="76" y2="40" stroke="#B7B9BC" stroke-width="2.5"/><path d="M40 40 C40 24 60 24 60 40" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  stand:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 78 L78 78 L70 46 L30 46 Z" stroke="#B7B9BC" stroke-width="2.5" stroke-linejoin="round"/><rect x="38" y="20" width="24" height="34" rx="2" stroke="#C8953D" stroke-width="2.5" transform="rotate(-8 50 37)"/></svg>`,
  key:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="34" cy="40" r="14" stroke="#C8953D" stroke-width="2.5"/><line x1="46" y1="50" x2="78" y2="82" stroke="#B7B9BC" stroke-width="2.5"/><line x1="66" y1="70" x2="76" y2="60" stroke="#B7B9BC" stroke-width="2.5"/><line x1="72" y1="76" x2="82" y2="66" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  topper:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><text x="50" y="46" font-family="Cinzel, serif" font-size="22" fill="#C8953D" text-anchor="middle">C8</text><line x1="30" y1="60" x2="30" y2="86" stroke="#B7B9BC" stroke-width="2.5"/><line x1="70" y1="60" x2="70" y2="86" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  ornament:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="58" r="26" stroke="#C8953D" stroke-width="2.5"/><rect x="44" y="24" width="12" height="12" rx="2" stroke="#B7B9BC" stroke-width="2.5"/><line x1="50" y1="36" x2="50" y2="32" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  terrain:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="56" width="24" height="24" stroke="#B7B9BC" stroke-width="2.5"/><rect x="44" y="44" width="24" height="36" stroke="#C8953D" stroke-width="2.5"/><rect x="72" y="60" width="16" height="20" stroke="#8A5B1E" stroke-width="2.5"/></svg>`,
  tower:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38 20 L62 20 L68 70 L32 70 Z" stroke="#C8953D" stroke-width="2.5" stroke-linejoin="round"/><rect x="24" y="70" width="52" height="14" rx="2" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  tray:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="32" width="68" height="40" rx="3" stroke="#C8953D" stroke-width="2.5"/><line x1="40" y1="32" x2="40" y2="72" stroke="#B7B9BC" stroke-width="2"/><line x1="64" y1="32" x2="64" y2="72" stroke="#B7B9BC" stroke-width="2"/></svg>`,
  frog:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="60" rx="28" ry="20" stroke="#C8953D" stroke-width="2.5"/><circle cx="36" cy="38" r="8" stroke="#B7B9BC" stroke-width="2.5"/><circle cx="64" cy="38" r="8" stroke="#B7B9BC" stroke-width="2.5"/><circle cx="36" cy="38" r="2.5" fill="#8A5B1E"/><circle cx="64" cy="38" r="2.5" fill="#8A5B1E"/><path d="M38 66 Q50 74 62 66" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  pallet:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="60" width="60" height="14" rx="2" stroke="#B7B9BC" stroke-width="2.5"/><rect x="20" y="42" width="60" height="14" rx="2" stroke="#C8953D" stroke-width="2.5"/><rect x="20" y="24" width="60" height="14" rx="2" stroke="#8A5B1E" stroke-width="2.5"/></svg>`,
  dumpling:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 30 C68 30 78 46 78 62 C78 72 65 76 50 76 C35 76 22 72 22 62 C22 46 32 30 50 30 Z" stroke="#C8953D" stroke-width="2.5"/><circle cx="42" cy="58" r="2.5" fill="#8A5B1E"/><circle cx="58" cy="58" r="2.5" fill="#8A5B1E"/><path d="M42 66 Q50 71 58 66" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  crate:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="30" width="52" height="46" stroke="#C8953D" stroke-width="2.5"/><line x1="24" y1="44" x2="76" y2="44" stroke="#B7B9BC" stroke-width="1.5"/><line x1="24" y1="58" x2="76" y2="58" stroke="#B7B9BC" stroke-width="1.5"/><line x1="38" y1="30" x2="38" y2="76" stroke="#B7B9BC" stroke-width="1.5"/><line x1="52" y1="30" x2="52" y2="76" stroke="#B7B9BC" stroke-width="1.5"/><line x1="66" y1="30" x2="66" y2="76" stroke="#B7B9BC" stroke-width="1.5"/></svg>`,
  turtle:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="54" rx="22" ry="18" stroke="#C8953D" stroke-width="2.5"/><circle cx="74" cy="52" r="9" stroke="#B7B9BC" stroke-width="2.5"/><circle cx="78" cy="50" r="1.8" fill="#8A5B1E"/><path d="M30 42 Q22 38 18 44" stroke="#B7B9BC" stroke-width="2.5"/><path d="M30 66 Q22 70 18 64" stroke="#B7B9BC" stroke-width="2.5"/><path d="M58 40 Q64 32 72 36" stroke="#B7B9BC" stroke-width="2.5"/><path d="M58 68 Q64 76 70 72" stroke="#B7B9BC" stroke-width="2.5"/></svg>`,
  pumpkin:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 40 Q30 40 26 60 Q30 80 50 80 Q70 80 74 60 Q70 40 50 40 Z" stroke="#C8953D" stroke-width="2.5"/><path d="M50 40 L50 28" stroke="#8A5B1E" stroke-width="2.5"/><line x1="38" y1="42" x2="38" y2="78" stroke="#B7B9BC" stroke-width="1.5"/><line x1="62" y1="42" x2="62" y2="78" stroke="#B7B9BC" stroke-width="1.5"/></svg>`,
  skull:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 34 L32 60 Q32 70 50 70 Q68 70 68 60 L68 34" stroke="#C8953D" stroke-width="2.5"/><circle cx="42" cy="46" r="6" stroke="#B7B9BC" stroke-width="2"/><circle cx="58" cy="46" r="6" stroke="#B7B9BC" stroke-width="2"/><path d="M40 62 L44 62 M48 62 L52 62 M56 62 L60 62" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  lightbox:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="22" width="48" height="60" rx="2" stroke="#C8953D" stroke-width="2.5"/><circle cx="50" cy="46" r="10" stroke="#B7B9BC" stroke-width="2"/><path d="M32 68 L42 56 L52 66 L60 54 L68 68" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  pistol:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 30 L84 30 L84 42 L52 42 L58 72 L40 72 L40 48 L32 48 L32 42 L16 42 Z" stroke="#C8953D" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 48 Q46 60 52 48" stroke="#B7B9BC" stroke-width="2.5"/><line x1="74" y1="32" x2="74" y2="40" stroke="#8A5B1E" stroke-width="2"/><line x1="78" y1="32" x2="78" y2="40" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  magazine:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42 16 L60 16 L62 78 L40 78 Z" stroke="#C8953D" stroke-width="2.5" stroke-linejoin="round"/><rect x="36" y="78" width="30" height="8" rx="2" stroke="#B7B9BC" stroke-width="2.5"/><line x1="43" y1="30" x2="59" y2="30" stroke="#8A5B1E" stroke-width="2"/><line x1="44" y1="44" x2="60" y2="44" stroke="#8A5B1E" stroke-width="2"/><line x1="45" y1="58" x2="61" y2="58" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  karambit:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="36" cy="26" r="8" stroke="#B7B9BC" stroke-width="2.5"/><path d="M44 30 C66 34 78 54 72 74 C67 90 50 92 38 82" stroke="#C8953D" stroke-width="2.5" stroke-linecap="round"/><path d="M45 35 C58 41 65 53 63 66" stroke="#8A5B1E" stroke-width="2" stroke-linecap="round"/></svg>`,
  sign:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="16" width="48" height="68" rx="3" stroke="#C8953D" stroke-width="2.5"/><line x1="35" y1="32" x2="65" y2="32" stroke="#B7B9BC" stroke-width="3.5"/><line x1="35" y1="43" x2="59" y2="43" stroke="#8A5B1E" stroke-width="2"/><line x1="35" y1="54" x2="65" y2="54" stroke="#B7B9BC" stroke-width="3.5"/><line x1="35" y1="65" x2="55" y2="65" stroke="#8A5B1E" stroke-width="2"/></svg>`,
  dragon:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 70 C30 74 40 70 46 60 C52 50 60 52 64 46 C68 40 66 34 72 30" stroke="#C8953D" stroke-width="2.5" stroke-linecap="round"/><path d="M14 62 L20 70 L14 74" stroke="#B7B9BC" stroke-width="2.5" stroke-linejoin="round"/><circle cx="76" cy="26" r="1.8" fill="#8A5B1E"/><path d="M30 64 L26 56 M38 64 L36 54 M46 60 L46 50 M54 54 L56 44 M62 48 L66 40" stroke="#B7B9BC" stroke-width="2"/></svg>`
};

/* ============================================================
   PRODUCT DISPLAY — catalog filters, product grid, and the
   product detail modal. Shared by the home page and every
   category page.
   ============================================================ */
let activeFilter = 'All';

function money(n){ return '$' + n.toFixed(2); }

function renderFilters(){
  const row = document.getElementById('filterRow');
  if (!row) return;
  const cats = ['All', ...new Set(PRODUCTS.map(p=>p.category))].sort((a,b) => a==='All' ? -1 : b==='All' ? 1 : a.localeCompare(b));
  row.innerHTML = cats.map(c => `<button class="chip ${c===activeFilter?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join('');
}
function setFilter(c){ activeFilter = c; renderFilters(); renderGrid(); }

// A product's `images` array may also contain a video (.mp4/.mov/...).
// On cards it shows as its poster still; the real player lives in the
// product modal. Poster convention: "foo.mp4" -> "foo-poster.jpg".
function isVideoSrc(src){ return /\.(mp4|mov|webm|m4v)$/i.test(src); }
function posterFor(src){ return src.replace(/\.(mp4|mov|webm|m4v)$/i, '-poster.jpg'); }
function primaryPhoto(p){
  if (!p.images || !p.images.length) return null;
  return p.images.find(s => !isVideoSrc(s)) || p.images[0];
}
// Signs sold in two sizes list them in `sizes`, smallest first. `price` is what
// a line with no size recorded costs (carts saved before sizes existed).
function sizeFor(p, label){
  if (!p.sizes) return null;
  return p.sizes.find(s => s.label === label) || p.sizes.find(s => s.price === p.price);
}
// The price shown before a size is chosen.
function startPrice(p){ return p.sizes ? p.sizes[0].price : p.price; }
// Price of one cart line: price for its size plus the optional frame add-on.
// A cart item's `frame` is '' (no frame) or the chosen frame color.
function linePrice(c){
  const p = PRODUCTS.find(x => x.id === c.productId);
  if (!p) return 0;
  const size = sizeFor(p, c.size);
  return (size ? size.price : p.price) + (c.frame && p.frameAddon ? p.frameAddon : 0);
}
// Human-readable option summary for a cart line (drawer + checkout).
function optSummary(c){
  const parts = [];
  const p = PRODUCTS.find(x => x.id === c.productId);
  if (p && p.sizes) parts.push(sizeFor(p, c.size).label);
  if (c.material && c.material !== 'As-is') parts.push(c.material);
  if (c.color && c.color !== 'As-is') parts.push(c.color);
  if (c.frame) parts.push(`${c.frame} frame`);
  return parts.length ? parts.join(' · ') : 'Ships as shown';
}

// A real link to the product's own page. A plain left-click still opens the
// quick-view modal; modified clicks (new tab/window, middle click) and
// no-JS visitors get the normal page navigation.
function productLinkHTML(p, inner, cls){
  if (!p.slug) return inner;
  return `<a${cls ? ` class="${cls}"` : ''} href="/products/${p.slug}.html" onclick="return productLinkClick(event,'${p.id}')">${inner}</a>`;
}
function productLinkClick(e, id){
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return true;
  e.preventDefault();
  openProduct(id);
  return false;
}

function productCardHTML(p){
  let thumbInner;
  if (p.images && p.images.length > 1) {
    // Multi-photo: swipeable gallery right on the card, before "Details".
    thumbInner = `
        <div class="cardGallery">${p.images.map((src, i) => {
          const a = i === 0 ? ' class="active"' : '';
          return isVideoSrc(src)
            ? `<img${a} src="${posterFor(src)}" alt="${p.name} video" data-video="1">`
            : `<img${a} src="${src}" alt="${p.name}">`;
        }).join('')}</div>
        <div class="galPlay"${isVideoSrc(p.images[0]) ? '' : ' hidden'} aria-hidden="true">&#9658;</div>
        <button class="galNav prev" type="button" onclick="cardGalleryStep(event,this,-1)" aria-label="Previous photo">&#8249;</button>
        <button class="galNav next" type="button" onclick="cardGalleryStep(event,this,1)" aria-label="Next photo">&#8250;</button>
        <div class="galDots">${p.images.map((_, i) => `<span${i === 0 ? ' class="on"' : ''}></span>`).join('')}</div>`;
  } else if (p.images && p.images.length) {
    thumbInner = `<img src="${primaryPhoto(p)}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain;padding:14px;box-sizing:border-box;">`;
  } else {
    thumbInner = ICONS[p.icon];
  }
  return `
    <div class="card">
      <div class="thumb" onclick="openProduct('${p.id}')" style="cursor:pointer;">
        <span class="badge">${p.category}</span>
        ${thumbInner}
      </div>
      <div class="body">
        <h3>${productLinkHTML(p, p.name)}</h3>
        <p class="desc">${p.desc}</p>
        <div class="metaRow">
          <span class="price">${p.sizes ? 'From ' : ''}${money(startPrice(p))}</span>
          <span class="fromTag">${(p.materials.length>1 || p.frameAddon)?'From':''}</span>
        </div>
        <div class="actions">
          ${p.slug
            ? productLinkHTML(p, 'Details', 'miniBtn')
            : `<button class="miniBtn" onclick="openProduct('${p.id}')">Details</button>`}
          <button class="miniBtn solid" onclick="quickAdd('${p.id}')">${p.sizes ? 'Choose Size' : 'Add to Cart'}</button>
        </div>
      </div>
    </div>
  `;
}

/* ---- On-card photo gallery (swipe / arrows / dots) ---- */
function setCardGalleryImage(thumb, n){
  const imgs = [...thumb.querySelectorAll('.cardGallery img')];
  const dots = [...thumb.querySelectorAll('.galDots span')];
  if (!imgs.length) return;
  const i = (n % imgs.length + imgs.length) % imgs.length;
  imgs.forEach((im, k) => im.classList.toggle('active', k === i));
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
  const play = thumb.querySelector('.galPlay');
  if (play) play.hidden = !imgs[i].dataset.video;
}
function currentCardGalleryIndex(thumb){
  const i = [...thumb.querySelectorAll('.cardGallery img')].findIndex(im => im.classList.contains('active'));
  return i < 0 ? 0 : i;
}
// Called by the prev/next arrow buttons. stopPropagation keeps the click
// off the thumb (which would otherwise open the product modal).
function cardGalleryStep(e, btn, dir){
  e.stopPropagation();
  const thumb = btn.closest('.thumb');
  setCardGalleryImage(thumb, currentCardGalleryIndex(thumb) + dir);
}
// Wires touch/pointer swiping on each card gallery. Idempotent — safe to
// call again after a re-render.
function initCardGalleries(){
  document.querySelectorAll('.thumb .cardGallery').forEach(gal => {
    if (gal.dataset.wired || gal.querySelectorAll('img').length < 2) return;
    gal.dataset.wired = '1';
    const thumb = gal.closest('.thumb');
    let sx = 0, sy = 0, tracking = false;
    gal.addEventListener('pointerdown', e => {
      sx = e.clientX; sy = e.clientY; tracking = true;
      try { gal.setPointerCapture(e.pointerId); } catch (_) {}
    });
    gal.addEventListener('pointercancel', () => { tracking = false; });
    gal.addEventListener('pointerup', e => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
        setCardGalleryImage(thumb, currentCardGalleryIndex(thumb) + (dx < 0 ? 1 : -1));
        // Swallow the click that follows this swipe so it doesn't open the modal.
        const block = ev => { ev.stopPropagation(); ev.preventDefault(); };
        thumb.addEventListener('click', block, true);
        setTimeout(() => thumb.removeEventListener('click', block, true), 350);
      }
    });
  });
}

// A product has one main `category`; `alsoIn` lists extra pages it also shows on.
function inCategory(p, category){
  return p.category === category || (p.alsoIn || []).includes(category);
}

// Home page / all-products grid (filtered by the chip row).
function renderGrid(){
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const items = PRODUCTS.filter(p => activeFilter==='All' || inCategory(p, activeFilter));
  grid.innerHTML = items.map(productCardHTML).join('');
  initCardGalleries();
}

// Category page grid — one fixed category, no filter row.
function renderCategoryGrid(category){
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.filter(p => inCategory(p, category)).map(productCardHTML).join('');
  initCardGalleries();
}

// Gift guide: fill each section's grid (#gg-<section id>) with the normal
// product cards, swapping in the guide's blurb for the description. A
// product id that isn't in PRODUCTS is skipped, never invented.
function renderGiftGuide(){
  GIFT_GUIDE.forEach(section => {
    const grid = document.getElementById('gg-' + section.id);
    if (!grid) return;
    grid.innerHTML = section.items
      .map(([id, blurb]) => {
        const p = PRODUCTS.find(x => x.id === id);
        return p ? productCardHTML({ ...p, desc: blurb }) : '';
      })
      .join('');
  });
  initCardGalleries();
}

// Compact card for the home-page featured strip. Opens the product modal.
function featuredCardHTML(p){
  const inner = `
      <span class="fThumb">${primaryPhoto(p) ? `<img src="${primaryPhoto(p)}" alt="${p.name}">` : ICONS[p.icon]}</span>
      <span class="fBody">
        <span class="fName">${p.name}</span>
        <span class="price">${p.materials.length > 1 || p.sizes ? 'From ' : ''}${money(startPrice(p))}</span>
      </span>`;
  if (p.slug) {
    return `<a class="featuredCard" href="/products/${p.slug}.html" onclick="return productLinkClick(event,'${p.id}')" aria-label="${p.name}">${inner}
    </a>`;
  }
  return `<button class="featuredCard" type="button" onclick="openProduct('${p.id}')" aria-label="${p.name}">${inner}
    </button>`;
}

// Horizontal-scrolling strip of featured products. A product joins the
// strip by having a truthy `featured` value; set it to a NUMBER to place
// it — lower numbers show first (e.g. featured:1 is leftmost). `true` (no
// number) sorts after the numbered ones, in catalog order. If nothing is
// featured, the whole section removes itself.
function renderFeatured(){
  const strip = document.getElementById('featuredStrip');
  if (!strip) return;
  const rank = p => (typeof p.featured === 'number' ? p.featured : 999);
  const items = PRODUCTS.filter(p => p.featured).sort((a, b) => rank(a) - rank(b));
  if (!items.length) { strip.closest('.featured')?.remove(); return; }
  strip.innerHTML = items.map(featuredCardHTML).join('');
  if (!strip.dataset.navWired) {
    strip.dataset.navWired = '1';
    strip.addEventListener('scroll', updateFeaturedNav, { passive: true });
    window.addEventListener('resize', updateFeaturedNav);
  }
  updateFeaturedNav();
}

// Scroll the featured strip by ~1.5 cards. Wired to the prev/next arrows.
function scrollFeatured(dir){
  const strip = document.getElementById('featuredStrip');
  if (!strip) return;
  const card = strip.querySelector('.featuredCard');
  const step = (card ? card.getBoundingClientRect().width + 20 : 256) * 1.5;
  strip.scrollBy({ left: dir * step, behavior: 'smooth' });
}

// Hide each arrow when there's nothing more to scroll that way.
function updateFeaturedNav(){
  const strip = document.getElementById('featuredStrip');
  const wrap = strip && strip.closest('.featStripWrap');
  if (!wrap) return;
  const max = strip.scrollWidth - strip.clientWidth;
  const prev = wrap.querySelector('.featNav.prev');
  const next = wrap.querySelector('.featNav.next');
  if (prev) prev.hidden = max <= 4 || strip.scrollLeft <= 4;
  if (next) next.hidden = max <= 4 || strip.scrollLeft >= max - 4;
}

function quickAdd(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if (p.sizes) { openProduct(id); return; } // the buyer picks a size first
  const material = p.asIs ? 'As-is' : p.materials[0];
  let color;
  if (p.wordColors) {
    color = (p.wordColorPrefix || '') + p.wordColors[0];
  } else if (p.asIs) {
    color = 'As-is';
  } else if (p.colorSlots && p.colorSlots > 1) {
    color = slotColorString(p, Array.from({length:p.colorSlots}).map((_,i)=>p.colors[i % p.colors.length]));
  } else {
    color = p.colors[0];
  }
  addToCart(id, 1, material, color);
  showToast(`${p.name} added to cart`);
}

// Option controls + Add to Cart button + trailing note for one product.
// Shared by the quick-view modal and the standalone product pages.
// Color string for a cart line with several color slots. Products that name
// their slots (slotLabels) record which color is which, e.g. "First initial: Black, Full name: Legacy Gold".
function slotColorString(p, values){
  return p.slotLabels ? values.map((v,i)=>`${p.slotLabels[i]}: ${v}`).join(', ') : values.join(', ');
}

function productPurchaseHTML(p){
  const slotName = p.slotName || 'item';
  const slotLabel = slotName.charAt(0).toUpperCase() + slotName.slice(1);
  const colorBlockHtml = p.colorSlots && p.colorSlots > 1 ? `
    <div class="optGroup">
      <label>Choose ${p.colorSlots} Colors (${p.slotLabels ? p.slotLabels.join(' and ').toLowerCase() : 'one per ' + slotName})</label>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${Array.from({length:p.colorSlots}).map((_,i)=>`
          <select id="colorSlot${i}" style="width:100%;background:var(--charcoal-2);border:1px solid rgba(183,185,188,.25);color:var(--ivory);padding:11px 12px;border-radius:var(--radius);font-family:var(--sans);font-size:13.5px;">
            ${p.colors.map((c,ci)=>`<option value="${c}" ${ci===(i % p.colors.length)?'selected':''}>${p.slotLabels ? p.slotLabels[i] : slotLabel + ' ' + (i+1)}: ${c}</option>`).join('')}
          </select>
        `).join('')}
      </div>
    </div>
  ` : `
    <div class="optGroup">
      <label>Color</label>
      <div class="swatches" id="colSwatches">
        ${p.colors.map((c,i)=>`<button class="swatch ${i===0?'active':''}" data-val="${c}" onclick="selectSwatch(this,'col')">${c}</button>`).join('')}
      </div>
    </div>
  `;
  const madeToOrderNote = p.needsPhoto
    ? `<div class="noteBox" style="margin-top:18px;margin-bottom:0;border-color:rgba(200,149,61,.5);"><b style="color:var(--gold);">Made to order:</b> ${p.madeToOrderNote || 'after checkout, email your photo to support@wethecre8ers.com along with your order confirmation so we can get started.'}${p.noXmasPromise && Date.now() < Date.parse('2026-12-26T05:00:00Z') ? ' Custom statues cannot be promised by Christmas.' : ''}</div>`
    : '';
  const selStyle = 'width:100%;background:var(--charcoal-2);border:1px solid rgba(183,185,188,.25);color:var(--ivory);padding:11px 12px;border-radius:var(--radius);font-family:var(--sans);font-size:13.5px;';
  const wordColorHtml = p.wordColors ? `
    <div class="optGroup">
      <label>${p.wordColorLabel || 'Word Color'}</label>
      <select id="wordColorChoice" style="${selStyle}">
        ${p.wordColors.map(c=>`<option value="${p.wordColorPrefix || ''}${c}">${c}</option>`).join('')}
      </select>
    </div>
  ` : '';
  const sizeHtml = p.sizes ? `
    <div class="optGroup">
      <label>Size</label>
      <select id="sizeChoice" onchange="onSizeChange('${p.id}')" style="${selStyle}">
        ${p.sizes.map(s=>`<option value="${s.label}">${s.label} — ${money(s.price)}</option>`).join('')}
      </select>
    </div>
  ` : '';
  const frameHtml = p.frameAddon ? `
    <div class="optGroup">
      <label>Frame</label>
      <select id="frameChoice" onchange="onFrameChange('${p.id}')" style="${selStyle}">
        <option value="no">No frame</option>
        <option value="yes">Add a frame (+${money(p.frameAddon)})</option>
      </select>
    </div>
    <div class="optGroup" id="frameColorGroup" hidden>
      <label>Frame Color</label>
      <select id="frameColorChoice" style="${selStyle}">
        ${(p.frameColors || ['Black']).map(c=>`<option value="${c}">${c}</option>`).join('')}
      </select>
    </div>
  ` : '';
  const noOptionsNote = (p.wordColors || p.frameAddon)
    ? ''
    : `<div class="noteBox" style="margin-top:0;margin-bottom:20px;">This piece ships exactly as shown, with no material or color options.</div>`;
  const optionsHtml = p.asIs ? `
    ${sizeHtml}
    ${wordColorHtml}
    ${frameHtml}
    ${madeToOrderNote || noOptionsNote}
  ` : `
    <div class="optGroup">
      <label>Material</label>
      <div class="swatches" id="matSwatches">
        ${p.materials.map((m,i)=>`<button class="swatch ${i===0?'active':''}" data-val="${m}" onclick="selectSwatch(this,'mat')">${m}</button>`).join('')}
      </div>
    </div>
    ${colorBlockHtml}
    ${wordColorHtml}
    ${frameHtml}
    ${madeToOrderNote}
  `;
  return `
        ${optionsHtml}
        <button class="btn btn-gold btn-block" id="pmAddBtn" onclick="addFromModal('${p.id}')">Add to Cart — ${money(startPrice(p))}</button>
        ${p.asIs ? '' : '<div class="noteBox">Layer lines and slight color variation are part of how this piece is made. We\'ll flag anything unusual before it ships.</div>'}
  `;
}

// Standalone product page: the crawlable content is static HTML; this fills
// in the interactive option controls and Add to Cart button.
function renderProductPage(){
  const el = document.getElementById('ppPurchase');
  if (!el) return;
  const p = PRODUCTS.find(x => x.id === el.dataset.productId);
  if (!p) return;
  el.innerHTML = productPurchaseHTML(p);
  // The static page says "From $X"; show the price of the selected size instead.
  if (p.sizes) onSizeChange(p.id);
}
// Size selector: updates the displayed price and Add-to-Cart button.
function onSizeChange(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const price = sizeFor(p, document.getElementById('sizeChoice').value).price;
  const priceEl = document.getElementById('pmPrice');
  const btn = document.getElementById('pmAddBtn');
  if (priceEl) priceEl.textContent = money(price);
  if (btn) btn.textContent = `Add to Cart — ${money(price)}`;
}

function openProduct(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const modal = document.getElementById('productModal');
  const hasImages = p.images && p.images.length;
  const mainImg = hasImages ? p.images[0] : null;
  const galleryHtml = hasImages && p.images.length > 1 ? `
    <div id="galleryThumbs" style="display:flex; gap:8px; padding:12px; justify-content:center; flex-wrap:wrap;">
      ${p.images.map((img,i)=>{
        const vid = isVideoSrc(img);
        return `<button onclick="switchGalleryImage(this,'${img}')" style="position:relative;width:52px;height:52px;padding:0;border-radius:4px;overflow:hidden;border:1px solid ${i===0?'var(--gold)':'rgba(183,185,188,.3)'};background:none;cursor:pointer;"><img src="${vid?posterFor(img):img}" style="width:100%;height:100%;object-fit:cover;">${vid?'<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;text-shadow:0 1px 4px #000;">&#9658;</span>':''}</button>`;
      }).join('')}
    </div>` : '';
  modal.innerHTML = `
    <button class="modalClose" onclick="closeModal('productModalOverlay')">&times;</button>
    <div class="productModalGrid">
      <div>
        <div class="thumb" id="mainProductImg">${mainImg ? (isVideoSrc(mainImg) ? `<video src="${mainImg}" poster="${posterFor(mainImg)}" controls loop muted playsinline style="width:100%;height:100%;object-fit:contain;background:#000;"></video>` : `<img src="${mainImg}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain;padding:24px;box-sizing:border-box;">`) : ICONS[p.icon]}</div>
        ${galleryHtml}
      </div>
      <div class="pmBody">
        <span class="eyebrow">${p.category}</span>
        <h3>${p.name}</h3>
        <span class="price" id="pmPrice">${money(startPrice(p))}</span>
        <p class="desc">${p.desc}</p>
        ${productPurchaseHTML(p)}
        ${p.slug ? `<a class="pmFull" href="/products/${p.slug}.html">View full page &rarr;</a>` : ''}
      </div>
    </div>
  `;
  openModal('productModalOverlay');
}
function switchGalleryImage(btn, src){
  const main = document.getElementById('mainProductImg');
  main.innerHTML = isVideoSrc(src)
    ? `<video src="${src}" poster="${posterFor(src)}" controls autoplay loop muted playsinline style="width:100%;height:100%;object-fit:contain;background:#000;"></video>`
    : `<img src="${src}" alt="${btn.dataset.alt || ''}" style="width:100%;height:100%;object-fit:contain;padding:24px;box-sizing:border-box;">`;
  const parent = btn.parentElement;
  [...parent.children].forEach(c => c.style.border = '1px solid rgba(183,185,188,.3)');
  btn.style.border = '1px solid var(--gold)';
}
function selectSwatch(btn, group){
  const parent = btn.parentElement;
  [...parent.children].forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
}
// Frame yes/no selector in the modal: toggles the frame-color dropdown
// and updates the displayed price + Add-to-Cart button.
function onFrameChange(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const withFrame = document.getElementById('frameChoice').value === 'yes';
  const grp = document.getElementById('frameColorGroup');
  if (grp) grp.hidden = !withFrame;
  const total = p.price + (withFrame ? (p.frameAddon || 0) : 0);
  const priceEl = document.getElementById('pmPrice');
  const btn = document.getElementById('pmAddBtn');
  if (priceEl) priceEl.textContent = money(total);
  if (btn) btn.textContent = `Add to Cart — ${money(total)}`;
}
function addFromModal(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const mat = p.asIs ? 'As-is' : document.querySelector('#matSwatches .active').dataset.val;
  let col;
  if (p.wordColors) {
    col = document.getElementById('wordColorChoice').value;
  } else if (p.asIs) {
    col = 'As-is';
  } else if (p.colorSlots && p.colorSlots > 1) {
    col = slotColorString(p, Array.from({length:p.colorSlots}).map((_,i)=>document.getElementById(`colorSlot${i}`).value));
  } else {
    col = document.querySelector('#colSwatches .active').dataset.val;
  }
  let frame = '';
  if (p.frameAddon) {
    const fc = document.getElementById('frameChoice');
    if (fc && fc.value === 'yes') frame = document.getElementById('frameColorChoice').value;
  }
  const size = p.sizes ? document.getElementById('sizeChoice').value : '';
  addToCart(id, 1, mat, col, frame, size);
  closeModal('productModalOverlay');
  showToast(`${p.name} added to cart`);
}
