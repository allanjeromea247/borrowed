const batch1 = [
    {
        name: "Casio fx-991EX ClassWiz Scientific Calculator",
        category: "Study",
        description: "Non-programmable scientific calculator with a high-resolution display that shows fractions and roots as they appear in textbooks. It includes spreadsheet, matrix, vector and statistics modes, and has a slide-on hard case. The keys are clean and the case has a few scuffs. Casio lists it as permitted in GCSE/AS/A Level exams, so check your own exam rules before relying on it.",
        imageUrl: "https://www.casio.com/content/dam/casio/product-info/locales/intl/en/calc/product/scientific/F/FX/FX9/fx-991EX/assets/fx-991EX_F.png",
        available: true,
        owner: "Community"
    },
    {
        name: "Arduino Uno R3 Board",
        category: "Electronics",
        description: "Arduino Uno R3 microcontroller board (ATmega328P, 16 MHz, 32 KB flash) that has been used for a few classroom sensor projects. The board is bare, with no cable, breadboard or sensors, so bring your own USB-B cable. It is a good fit for first-year embedded or IoT assignments. Please store it in an anti-static bag.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Arduino-uno-perspective.jpg/1280px-Arduino-uno-perspective.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Claw Hammer",
        category: "Tools",
        description: "Standard claw hammer for driving nails and pulling bent ones out of wood. It has a few paint splashes on the head and the handle is still solid. It suits hanging frames, assembling flat-pack furniture and small repairs. It is not meant for demolition work or striking masonry.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/84/Claw-hammer.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Household Pliers",
        category: "Tools",
        description: "General-purpose hand pliers for gripping, bending and holding small hardware. The jaws are slightly worn, but they still grip well. Useful for wire, small nuts, and holding parts while you tighten them with a wrench. Please wipe off any oil before returning them.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/Tool-pliers.jpg",
        available: false,
        owner: "Community"
    },
    {
        name: "Squash Racquet with Ball",
        category: "Sports",
        description: "Adult squash racquet with a single squash ball, lent for casual court sessions. The strings have some wear but are intact, and the grip is a little worn. It is not a competition racquet. Please bring your own eye protection, which many courts require.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Squash-racquet-and-ball.jpg/220px-Squash-racquet-and-ball.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Non-Slip Yoga Mat",
        category: "Sports",
        description: "Rollable exercise mat that has been used for home yoga and stretching and is in good shape apart from a small crease at one corner. It works for floor exercises, physio routines and light workouts. It is lent without a strap or bag, and I'd appreciate it being wiped down and rolled up loosely before it comes back.",
        imageUrl: "https://www.therange.co.uk/media/5/2/1729761151_9419.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Introduction to Algorithms (CLRS), 4th Edition",
        category: "Books",
        description: "Hardcover copy of the standard algorithms textbook by Cormen, Leiserson, Rivest and Stein, published by MIT Press. It has light pencil notes in the early chapters on sorting and graph algorithms, and the spine is intact. It is useful for data structures and algorithms courses. Please borrow it for one semester or less so others can have a turn.",
        imageUrl: "https://images.thalia.media/-/BF2000-2000/8818ef0fcee1447abaacd4ba818dbf85/introduction-to-algorithms-gebundene-ausgabe-thomas-h-cormen-englisch.jpeg",
        available: false,
        owner: "Community"
    },
    {
        name: "Python Crash Course by Eric Matthes",
        category: "Books",
        description: "Paperback copy of the beginner Python book from No Starch Press, with no highlighting and a lightly creased cover. It covers core language basics and includes guided projects. It is a good companion for an introductory programming course. Please don't write in it.",
        imageUrl: "https://images.pangobooks.com/images/5c234feb-640e-42e5-a6e3-e0aa170188f4?crop=1%3A1&quality=85&width=800",
        available: true,
        owner: "Community"
    },
    {
        name: "10,000 mAh Portable Power Bank",
        category: "Electronics",
        description: "Pocket-sized power bank that has been used for phone charging on long commutes and day trips, with one small scratch on the casing. It is lent with a short charging cable. It can top up a phone a few times but is not meant for laptops. Please return it charged.",
        imageUrl: "https://productimages.biltema.com/v1/Image/product/xlarge/2000044213/1",
        available: true,
        owner: "Community"
    },
    {
        name: "Winsor & Newton Cotman Pocket Watercolour Set",
        category: "Art",
        description: "Compact pocket watercolour box from the Cotman student range, with several pans partly used and a few colours nearly gone. It is good for sketching on the go or trying watercolours before buying your own set. Brushes and paper are not included, so bring your own. Please let the pans dry before closing the lid.",
        imageUrl: "https://penstore.se/bilder/artiklar/zoom/107243_1.jpg?m=1650984157",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable watercolour paint pans get used up"
    },
    {
        name: "Graphite Drawing Pencil Set (2H to 6B)",
        category: "Art",
        description: "Tin of graphite pencils in assorted grades from hard to soft, with some partly sharpened and a few worn down to about half length. Suitable for sketching, shading and technical drawing practice. A kneaded eraser is included. Please bring a sharpener, since only a couple of the pencils are fresh.",
        imageUrl: "https://cf.shopee.vn/file/c9a72b44d551d40e3b9c68ca8102a909",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable pencils and eraser wear down with use"
    },
    {
        name: "Instant Pot Duo 6-Quart Multi-Cooker",
        category: "Kitchen",
        description: "6-quart electric pressure cooker that works well for rice, dal, soups and stews. It comes with the inner steel pot and lid, and the sealing ring has been washed and is in good condition. The outer body has a few cosmetic scratches. Please return it clean and dry, with the lid ring removed.",
        imageUrl: "https://www.kroger.com/product/images/xlarge/front/0081002858520",
        available: false,
        owner: "Community"
    },
    {
        name: "Pre-Seasoned Cast Iron Skillet, 10 Inch",
        category: "Kitchen",
        description: "Well-used cast iron skillet with a dark, even seasoning and no rust. It is good for searing, shallow frying, and baking cornbread or skillet cakes. It is heavy and holds heat for a long time. Please hand wash only, dry it fully, and rub a little oil on it before you return it.",
        imageUrl: "https://i5.walmartimages.com/seo/Lodge-Cast-Iron-Inoxidable-10-Inch_50d4e335-fdac-4c9a-82f8-dc5ca0031494.e737235b951799bcbbf771c805e0d677.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
        available: true,
        owner: "Community"
    },
    {
        name: "Two-Person Dome Tent",
        category: "Outdoor",
        description: "Two-person dome tent that has been used on a handful of weekend trips, with poles and pegs complete. The inner mesh has one small stitched repair near the door. It suits mild-weather camping and is not meant for heavy rain or snow. Please dry it completely before packing it away.",
        imageUrl: "https://keplin-online.com/cdn/shop/files/Pic_0_Square_Navy_1444fed9-316b-4121-8156-519e3b7f9fa9.jpg?v=1771943678&width=2048",
        available: true,
        owner: "Community"
    },
    {
        name: "Folding Trekking Poles (Pair)",
        category: "Outdoor",
        description: "Pair of adjustable aluminium trekking poles with foam grips and wrist straps. They have rubber tips, and the foam is slightly worn near the top. Helpful for long hikes with uneven or downhill sections. Please check that the locks tighten properly before you set off.",
        imageUrl: "https://cdn1-next.cybassets.com/s/files/16142/ckeditor/pictures/content_703d69c7-ce35-4eaa-8d6e-673baac2b3fe.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "LED Headlamp",
        category: "Outdoor",
        description: "Adjustable-strap LED headlamp with a few brightness settings, suited to night walks, camping and power-cut situations. It takes standard AAA batteries, which are not included. The head strap is stretched but still holds firmly. Please return it with the batteries removed.",
        imageUrl: "https://cdn.manomano.com/images/images_products/24636306/P/151680892_1.jpg",
        available: false,
        owner: "Community"
    },
    {
        name: "A3 Magnetic Whiteboard with Markers",
        category: "Study",
        description: "Slim A3 whiteboard with three dry-erase markers and a small eraser. It has faint ghosting in one corner but is otherwise easy to wipe clean. Handy for group study sessions, working through derivations and planning project timelines. It does not have a stand, so lean it against a wall or table.",
        imageUrl: "https://static.wixstatic.com/media/39ee1f_7ddb8c1fefdd49d4b41bb0e60223aa3e~mv2.jpg/v1/fill/w_560%2Ch_560%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/39ee1f_7ddb8c1fefdd49d4b41bb0e60223aa3e~mv2.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Digital Multimeter",
        category: "Electronics",
        description: "Handheld digital multimeter for checking voltage, resistance and continuity, with red and black test leads. The leads are slightly frayed near the plugs, so please check them before use. It suits basic circuit debugging and battery testing. Do not use it on mains electricity unless you are qualified to do so.",
        imageUrl: "https://pyrodrone.com/cdn/shop/products/5_1800x1800_346747d6-b6b3-4b82-80c7-0ae42cb78c28_700x700.jpg?v=1587747603",
        available: true,
        owner: "Community"
    },
    {
        name: "Atomic Habits by James Clear",
        category: "Books",
        description: "Paperback copy of the Avery edition in good condition, with a bent top corner on the cover and no highlighting. It is a readable self-improvement book on habit formation, and it is popular among people building study routines. Please return it within two weeks if possible, since others are waiting for it.",
        imageUrl: "https://cdn.media.amplience.net/s/mardel/3967338-3967338-IMGSET",
        available: false,
        owner: "Community"
    }
];
const batch2 = [
    {
        name: "Retractable Steel Tape Measure",
        category: "Tools",
        description: "Pocket tape measure with a locking blade and belt clip, with some scuffing on the case. The blade is marked in both metric and imperial. It suits furniture assembly, room measuring and craft projects. Please retract it slowly so the blade doesn't whip back.",
        imageUrl: "https://image.made-in-china.com/2f0j00IgNMlkzKCRqL/Manual-Measuring-Tool-Tape-Measure-Retractable-Steel-Tape-Measure.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Cordless Drill/Driver",
        category: "Tools",
        description: "Cordless drill/driver with a battery and charger, suitable for light drilling and driving screws into wood and plasterboard. It is lent without drill bits, so bring your own. Please return it with the battery charged and the chuck loosened. Wear eye protection when drilling.",
        imageUrl: "https://www.campbellmillertools.co.uk/cdn/shop/products/06019g9000_first.png?v=1709828913",
        available: false,
        owner: "Community"
    },
    {
        name: "Adjustable Wrench",
        category: "Tools",
        description: "Adjustable spanner for nuts and bolts, handy for bike adjustments, plumbing fittings and flat-pack furniture. The jaw moves smoothly but the finish is worn in places. It is not suited to very tight or rusted bolts.",
        imageUrl: "https://media.bunnings.com.au/api/public/content/418e3c34d42e4a7cab3ff5a3612cb195?t=w1200&v=f188da53",
        available: true,
        owner: "Community"
    },
    {
        name: "Basic Soldering Iron Kit",
        category: "Electronics",
        description: "Mains-powered soldering iron with a stand and a small reel of solder, intended for beginner circuit work and repairing loose wires. The tip is a little blackened from use. Please let it cool completely before packing it away, and work in a ventilated space. Only borrow it if you are comfortable with basic safety around hot tools.",
        imageUrl: "https://static.plusivo.cn/340-large_default/basic-soldering-kit-for-electronics-220-230-v-plug-type-a.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Raspberry Pi 4 Model B",
        category: "Electronics",
        description: "Raspberry Pi 4 Model B board that has been used for a media centre and a small web-server project. It is lent as a bare board, without a power supply, case, microSD card or HDMI cable, so bring your own. Please wipe any personal data from the card you use.",
        imageUrl: "https://img.pccomponentes.com/articles/1103/11030306/1938-placa-base-raspberry-pi-4-model-b-4gb-wi-fi-bluetooth-usb-30-gigabit-ethernet-mejor-precio.jpg",
        available: false,
        owner: "Community"
    },
    {
        name: "Portable Bluetooth Speaker",
        category: "Electronics",
        description: "Compact Bluetooth speaker that works well for small gatherings, study-group playlists and picnics. The casing is scuffed, but the sound is clear at moderate volumes. A charging cable is included. Please return it charged and keep it away from water.",
        imageUrl: "https://www.gca-global.com/smart_editor/upload/202604171651362029299041.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Geometry and Compass Set",
        category: "Study",
        description: "Metal-tipped compass, protractor, set squares and ruler in a hinged tin, suitable for technical drawing and geometry coursework. The protractor is slightly scratched but the markings are readable. There is no spare lead for the compass, so bring your own.",
        imageUrl: "https://bu-cdn.tiendup.com/business/6255/products/pVdR49_613a55ff688f3_large.png",
        available: true,
        owner: "Community"
    },
    {
        name: "Clamp-On LED Desk Lamp",
        category: "Study",
        description: "Adjustable LED desk lamp that clamps onto the edge of a table, good for late-night study sessions. The arm holds its position, and the clamp fits most desks up to a modest thickness. It comes with a mains adapter. Please check the clamp fits your desk before taking it.",
        imageUrl: "https://ledlightdepot.co.uk/wp-content/uploads/2020/12/31JmsZIvAwL.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Stapler and Hole Punch Set",
        category: "Study",
        description: "Heavy-duty stapler with a box of staples and a two-hole punch, useful for assembling reports, portfolios and printed handouts. The punch handles a modest number of sheets at once. The stapler's spring is a little stiff, but it works reliably.",
        imageUrl: "https://www.cuttingedgecrafts.co.uk/images/product/stapler.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "The Pragmatic Programmer by Hunt and Thomas",
        category: "Books",
        description: "Paperback copy of the software craftsmanship book by Andrew Hunt and David Thomas, with light pencil underlining in a couple of chapters. A useful read for internship preparation and code-quality discussions. Please return it within three weeks.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Thinking, Fast and Slow by Daniel Kahneman",
        category: "Books",
        description: "Paperback of Daniel Kahneman's book on judgement and decision-making, with a worn spine and some folded page corners. It is useful for psychology, economics and behavioural science coursework. It is lent as-is with no annotations beyond a few sticky tabs.",
        imageUrl: "https://shop.nypl.org/cdn/shop/files/thinkingfastandslowbook_1024x1024.jpg?v=1774031588",
        available: false,
        owner: "Community"
    },
    {
        name: "Cracking the Coding Interview by Gayle Laakmann McDowell",
        category: "Books",
        description: "Interview-preparation book with problem walkthroughs, in good condition apart from a cracked back cover. It covers common data-structure and algorithm questions. Pencil marks appear beside some practice problems. Please erase any additions you make.",
        imageUrl: "https://files.selar.co/product-images/2024/products/hirely-nigeria1/cracking-the-coding-inter-selar.co-66fad6954e480.png",
        available: true,
        owner: "Community"
    },
    {
        name: "Size 5 Football",
        category: "Sports",
        description: "Standard adult-size football for casual kickabouts and five-a-side games. The panels are scuffed, but it holds air well. It is lent inflated, with no pump, so bring one if you need to top it up. Please keep it away from sharp or rough surfaces.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Resistance Band Set",
        category: "Sports",
        description: "Set of looped resistance bands in several tension levels, suitable for stretching, mobility work and light strength training at home. One of the bands has a small surface crease. Please inspect the bands for cracks before each use, and return them with the carry pouch.",
        imageUrl: "https://idemandfitness.com/cdn/shop/products/small-loop-colord-bands-01_800x.jpg?v=1615320882",
        available: false,
        owner: "Community"
    },
    {
        name: "Acrylic Paint Starter Set",
        category: "Art",
        description: "Set of small acrylic paint tubes in basic colours, with several tubes partly used. Good for trying acrylics before committing to your own supplies. Brushes, palette and canvas are not included. Please close the caps firmly, since dried paint cannot be reused.",
        imageUrl: "https://th-live-01.slatic.net/p/34160b111ad89f835e963f25d52ec0f1.jpg",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable paint tubes get used up per project"
    },
    {
        name: "Calligraphy Pen Set",
        category: "Art",
        description: "Dip-style calligraphy set with a holder, a few spare nibs and a small bottle of ink. Suitable for learning basic lettering and addressing invitations. A couple of the nibs are slightly worn. Please wash the nibs after use to prevent rust.",
        imageUrl: "https://www.penheaven.co.uk/media/catalog/product/m/a/manuscript-calligraphy-sets-chrome-classic-hero-image.jpg?bg-color=255%2C255%2C255&canvas=575%3A550&fit=bounds&height=550&quality=80&width=575",
        available: false,
        owner: "Community"
    },
    {
        name: "Electric Hand Mixer",
        category: "Kitchen",
        description: "Hand-held electric mixer with two beaters, suitable for whisking batters, whipping cream and mixing cake mixes. The speed switch works, though one setting is a little noisy. Please wash and dry the beaters thoroughly before returning it.",
        imageUrl: "https://mobileimages.lowes.com/productimages/ab83b179-635e-441a-9fac-7abe9ea7852e/18136852.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Rolling Pin and Baking Tray Set",
        category: "Kitchen",
        description: "Wooden rolling pin with two metal baking trays, useful for making flatbreads, cookies and small batches of pastry. The trays are discoloured from use but still flat, and the rolling pin has a few shallow marks. Please hand wash and dry everything fully.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Single-Burner Camping Stove",
        category: "Outdoor",
        description: "Compact single-burner camping stove with a carry case, suitable for boiling water and cooking simple meals on trips. It takes a gas canister, which is not included. Please check connections in a ventilated outdoor area before lighting it, and never use it inside a tent.",
        imageUrl: "https://media.e.leclerc/3663936037211_4?fit=fit&fmt=pjpeg&hei=450&op_sharpen=1&qlt=85&resmode=bilin&trim=0.5&wid=450",
        available: true,
        owner: "Community"
    },
    {
        name: "Hiking Daypack",
        category: "Outdoor",
        description: "Padded-strap daypack with a main compartment and two side pockets, suited to day hikes and short trips. A zipper pull is missing on one pocket, and the straps have a little fraying. It is not waterproof, so use a rain cover or dry bags if the weather turns.",
        imageUrl: "https://www.rei.com/media/e94263f1-ab06-44b5-add5-98205766b5a1/?size=440",
        available: true,
        owner: "Community"
    }
];
const batch3 = [
    {
        name: "Foldable Laptop Stand",
        category: "Study",
        description: "Lightweight foldable stand that raises a laptop to a more comfortable screen height for long study sessions. It has a few surface scratches, and the hinges hold firm at the angle you set. It folds flat for a backpack. Please check that it fits your laptop's size and weight before taking it.",
        imageUrl: "https://http2.mlstatic.com/D_Q_NP_722727-MLA100082944921_122025-O.webp",
        available: true,
        owner: "Community"
    },
    {
        name: "Highlighter and Sticky Note Bundle",
        category: "Study",
        description: "Pack of assorted highlighters and sticky notes put together for revision season, with a couple of the highlighters running low. Good for colour-coding textbook chapters and lecture notes. It is lent as a single bundle, and you are welcome to use up the sticky notes.",
        imageUrl: "",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable stationery (ink and sticky notes get used up)"
    },
    {
        name: "Analogue Study Timer",
        category: "Study",
        description: "Wind-up kitchen-style timer used for Pomodoro-style study blocks, with a noticeable tick and a loud bell. It works well for a few sessions at a time, though its accuracy is only approximate. It suits people who want a study timer with no phone screen involved.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Wired Over-Ear Headphones",
        category: "Electronics",
        description: "Over-ear headphones with a 3.5 mm cable and padded ear cups, handy for editing audio or studying in a noisy hostel. The ear padding is slightly flattened but still comfortable. Bring an adapter if your device has no headphone jack. Please wipe the ear cups before returning them.",
        imageUrl: "https://www.tehonline.co.uk/cdn/shop/files/Hama-Shell-Wired-Over-Ear-Headphones-2-Metre-Cable.jpg?v=1738169264&width=416",
        available: true,
        owner: "Community"
    },
    {
        name: "USB-C Hub with HDMI Output",
        category: "Electronics",
        description: "Compact USB-C hub that adds an HDMI output and extra USB ports to a laptop, useful for presentations and connecting a mouse. Please check that your laptop's USB-C port supports video output before relying on it. The cable is a little stiff but works.",
        imageUrl: "https://image.ceneostatic.pl/data/products/167281647/i-genius-usb-3-0-hub-5-port-uh-500-szary-genius-2x-usb-3-0-1x-hdmi-2x-usb-c-power-delivery-100w-31240003400.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "External Webcam",
        category: "Electronics",
        description: "Clip-on USB webcam that has been used for online interviews and group calls, with a built-in microphone. It comes with a lens cap. Image quality is fine in good lighting but grainy in dim rooms. Please do a test call before an important meeting.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Sapiens by Yuval Noah Harari",
        category: "Books",
        description: "Paperback copy of Harari's history of humankind, with a creased cover and a few earmarked pages. Useful for humanities electives and general reading. It is lent without annotations. Please keep it away from damp conditions.",
        imageUrl: "https://bookshop.arnolfini.org.uk/cdn/shop/products/Sapiens_1024x1024%402x.jpg?v=1612950498",
        available: true,
        owner: "Community"
    },
    {
        name: "Clean Code by Robert C. Martin",
        category: "Books",
        description: "Software engineering book on writing readable, maintainable code, in decent condition with light pencil marks in the margins. Helpful for internship prep and code reviews. Please erase any marks you add. Several people have asked about it, so it may be recalled early.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "The Design of Everyday Things by Don Norman",
        category: "Books",
        description: "Paperback on usability and product design by Don Norman, well suited to design and HCI coursework. The cover is lightly worn and the pages are clean. It is a good read for anyone building user interfaces. Please return it within three weeks.",
        imageUrl: "https://collections.designzig.com/images/books/the-design-of-everyday-things.png",
        available: true,
        owner: "Community"
    },
    {
        name: "Badminton Racket Pair with Shuttlecocks",
        category: "Sports",
        description: "Two badminton rackets with a tube of shuttlecocks, enough for a casual doubles game. The grips are worn but still usable, and the shuttlecocks have some bent feathers. There is no net, so bring your own or play at a court that provides one.",
        imageUrl: "https://i.ebayimg.com/images/g/LF0AAeSwb25o57ru/s-l1200.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Outdoor Basketball",
        category: "Sports",
        description: "Rubber basketball for outdoor courts, with worn grooves and a faded finish but good bounce. It is lent inflated, without a pump. Please keep it off wet ground, since that wears the surface faster.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Foam Roller",
        category: "Sports",
        description: "Cylindrical foam roller for stretching and post-workout muscle release, with a few dents in the foam. It is firm enough for back and leg work. Please wipe it down before returning it and avoid rolling directly over joints.",
        imageUrl: "https://static.wixstatic.com/media/8d3731_45ba0d3b338c410d84cf8f6ada8f30b5~mv2.jpg/v1/fill/w_980%2Ch_979%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/8d3731_45ba0d3b338c410d84cf8f6ada8f30b5~mv2.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Precision Screwdriver Set",
        category: "Tools",
        description: "Small screwdriver set with interchangeable bits for repairing glasses, laptops and small electronics. One of the bits is slightly rounded from use. It comes in a plastic case. Please check that all the bits are back in their slots before you return it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Hand Saw",
        category: "Tools",
        description: "General-purpose handsaw for cutting wood and plywood, with a blade that has some surface discolouration but still cuts cleanly. Suitable for small woodworking and crafting projects. It has no blade cover, so please handle it carefully. It is not intended for metal.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Spirit Level",
        category: "Tools",
        description: "Hand-held spirit level for hanging shelves, framing pictures and checking furniture is straight. The vial is easy to read and the edges are lightly nicked. Useful for room setup and small DIY jobs. Please don't use it as a hammer or a straight-edge for cutting.",
        imageUrl: "https://cdn.mountfield.cz/content/images/product/default/116723.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Charcoal Drawing Set",
        category: "Art",
        description: "Box of charcoal sticks and a couple of blending tools for sketching and tonal studies, with some sticks already broken into short pieces. It is lent without paper, so bring your own. The charcoal is messy, so protect your workspace and clothes.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Tabletop Easel",
        category: "Art",
        description: "Small wooden tabletop easel that folds for storage, used for display and light painting work. The wood is marked with paint splashes, and one leg joint is a little loose, so it works best on flat surfaces. It suits small canvases and posters.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Immersion Hand Blender",
        category: "Kitchen",
        description: "Stick-style hand blender for soups, sauces and smoothies, with a detachable blending shaft that is dishwasher-unfriendly, so please hand wash it. The cord is a little short. Be careful with hot liquids, and unplug it before you clean the blade.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Digital Kitchen Scale",
        category: "Kitchen",
        description: "Flat digital scale for weighing baking ingredients and portions, with a tare button and a clear display. It runs on batteries, which are fitted, and it reads sensibly with small amounts. Please wipe it clean with a damp cloth and avoid submerging it in water.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Compact Sleeping Bag",
        category: "Outdoor",
        description: "Lightweight sleeping bag with a stuff sack, suited to mild-weather camping and sleepovers. The zip catches occasionally, and there is a small repaired patch near the foot. It is not designed for cold nights. Please air it out and return it dry.",
        imageUrl: "",
        available: false,
        owner: "Community"
    }
];
const batch4 = [
    {
        name: "Index Card Flashcard Box",
        category: "Study",
        description: "Plastic box of blank ruled index cards with a few dividers, set up for spaced-repetition revision. Roughly half the cards are unused and the rest have light pencil notes that erase easily. Good for vocabulary, formulas and exam definitions. Please keep any cards you write on, or erase them before returning.",
        imageUrl: "https://m.media-amazon.com/images/I/51e52uONKBL._AC_SL1200_.jpg",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable paper flashcards once written on"
    },
    {
        name: "Adjustable Book Stand",
        category: "Study",
        description: "Foldable reading stand that holds a textbook or tablet upright at a few different angles, with page clips that keep pages open. The hinge is a bit stiff but holds position. It suits large reference books and cookbooks, but very heavy volumes may slip, so keep an eye on it.",
        imageUrl: "https://images-cdn.ubuy.co.in/635011f554264e6ff12c3efc-book-stand-for-reading-height.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Compact Point-and-Shoot Camera",
        category: "Electronics",
        description: "Pocket digital camera that has been used for travel snapshots and club events, with a small scratch on the lens cover. It comes with a wrist strap and a battery, though the battery life is limited, so charge it beforehand. The memory card is not included, so bring your own. Please keep it in a padded pouch.",
        imageUrl: "https://i5.walmartimages.com/seo/Canon-PowerShot-ELPH-360-HS-A-Digital-Camera-Black-international-Version_825202a2-9c1c-4cd1-a2ca-22b1c45f5298.a6c0bb39835c7c947dd6f0164f54da9b.jpeg",
        available: false,
        owner: "Community"
    },
    {
        name: "Surge-Protected Power Strip",
        category: "Electronics",
        description: "Multi-socket extension strip with a switch and an indicator light, useful for hostel desks, events and workshop setups. The cable is a couple of metres long and slightly kinked. Please do not daisy-chain other power strips to it or run heavy appliances through it.",
        imageUrl: "https://www.megatool.hu/img/75908/1951140300/1951140300.webp",
        available: true,
        owner: "Community"
    },
    {
        name: "Wireless Mouse",
        category: "Electronics",
        description: "Compact wireless mouse with a USB receiver stored in the battery compartment, handy for laptops without a trackpad you like. The scroll wheel clicks softly and one side is a little smudged. It takes a single AA battery, which is not included.",
        imageUrl: "https://dealcliq.com/cdn/shop/files/ZESS2.jpg?v=1749814452&width=1946",
        available: true,
        owner: "Community"
    },
    {
        name: "Full-Size Mechanical Keyboard",
        category: "Electronics",
        description: "Wired USB mechanical keyboard with a number pad, used for programming and typing-heavy assignments. A couple of keycaps have shiny patches from use. The cable is detachable and included. It is fairly loud, so it may not suit shared rooms. Please wipe it down before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Deep Work by Cal Newport",
        category: "Books",
        description: "Paperback on focused work and distraction-free study habits, in good shape with a lightly bent cover. It has no highlighting inside. It is a quick read for anyone planning a revision schedule. Please return it within two weeks.",
        imageUrl: "https://leadershipispractice.com/cdn/shop/products/S55b1b0eec6944e359f34a865de50389bN.jpg?v=1676860373",
        available: true,
        owner: "Community"
    },
    {
        name: "The Art of Electronics by Horowitz and Hill",
        category: "Books",
        description: "Large hardcover reference for analogue and digital electronics, with a slightly scuffed dust jacket and clean pages. It is heavy, so plan how to carry it. It suits circuits and embedded-systems coursework. Please keep it away from liquids and return it within a month.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Stewart Calculus Textbook",
        category: "Books",
        description: "Hardcover calculus textbook by James Stewart, used for first-year maths. The binding is intact, though there is some pencil working in the exercise margins. The edition may differ from your course's recommended one, so please check the syllabus before borrowing. Odd-numbered answers are in the back.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Cricket Bat and Tennis Ball Set",
        category: "Sports",
        description: "Wooden cricket bat with a couple of tennis balls and a set of stumps for relaxed street-style games. The bat has the usual dents and a worn handle grip. It is meant for casual play only, not hard leather balls. Please bring your own protective gear if you want it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Speed Skipping Rope",
        category: "Sports",
        description: "Adjustable skipping rope with plastic handles, suitable for warm-ups and cardio sessions. The rope length can be shortened by trimming or knotting, so please check the length before taking it. The handles have a bit of surface wear. Use it on a flat, non-slip floor.",
        imageUrl: "https://m.media-amazon.com/images/I/91V0cepXVCL._AC_SL1500_.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Table Tennis Paddles and Balls",
        category: "Sports",
        description: "Two table tennis paddles with a small pack of balls for common-room games. One paddle has a peeling edge strip, and some of the balls are slightly dented. There is no net or table included. Please return the balls even if they are cracked, so they can be thrown out properly.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Bicycle Pump and Puncture Repair Kit",
        category: "Tools",
        description: "Hand pump with a patch kit and a couple of tyre levers, enough for a roadside puncture fix on a standard bicycle. The pump head fits common valve types, though it may not suit all of them, so check yours first. The patch glue may be partly dried, so ask the owner if you need a fresh tube of it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Hot Glue Gun with Glue Sticks",
        category: "Tools",
        description: "Mains-powered glue gun for craft projects, prototyping and quick repairs, with a handful of glue sticks. The nozzle has some old glue residue. The tip gets very hot, so use the stand and let it cool fully before putting it away. Not recommended for young children.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Assorted Paintbrush Set",
        category: "Art",
        description: "Roll-up case of synthetic paintbrushes in mixed sizes, suitable for acrylic and watercolour work. A few brushes have slightly splayed bristles. Please clean them thoroughly before returning them, and don't leave them standing in water.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Clay Modelling Tool Set",
        category: "Art",
        description: "Small set of wooden and plastic sculpting tools for pottery and clay modelling, kept in a canvas pouch. A couple of the wooden tools have dried clay stuck on the ends. It is lent without clay. Please wash and dry the tools after use so the wood doesn't warp.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Stone Mortar and Pestle",
        category: "Kitchen",
        description: "Heavy stone mortar and pestle for grinding spices, crushing garlic and making pastes. The inside has a little residual spice colouring that does not wash out. It is heavy and can chip if dropped. Please rinse it with water only and let it air dry, without soap.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Electric Kettle",
        category: "Kitchen",
        description: "Cordless-base electric kettle for hot drinks and instant noodles, with some mineral scale inside from regular use. It switches off automatically when it boils. Please descale it lightly if you can, empty it before returning, and never immerse the base in water.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Springform Cake Tin",
        category: "Kitchen",
        description: "Round springform baking tin with a removable base and clasp, good for cheesecakes and layered cakes. The coating is slightly worn at the edges, though the clasp still closes securely. Please hand wash it and dry the base fully so it doesn't rust.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Folding Camping Chair",
        category: "Outdoor",
        description: "Lightweight folding chair with a carry bag, used on picnics, camping trips and outdoor events. The fabric has a small stain and the frame wobbles a little on uneven ground. Please check the frame is locked open before sitting, and don't exceed the weight limit printed on the chair.",
        imageUrl: "",
        available: true,
        owner: "Community"
    }
];
const batch5 = [
    {
        name: "Clipboard with Storage Compartment",
        category: "Study",
        description: "A4 clipboard with a hinged storage compartment under the writing surface, good for fieldwork, exams that allow one, and taking notes away from a desk. The clip is a little loose but still holds paper firmly. There is some pen scribble on the back that wipes off.",
        imageUrl: "https://niyoindiastore.com/cdn/shop/files/easy-to-use-clipboard-blue-with-tablet-holder.jpg?v=1745744903&width=1946",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Low-cost personal stationery item not suited for lending"
    },
    {
        name: "Portable Lap Desk",
        category: "Study",
        description: "Lightweight lap desk with a flat top and a cushioned underside, handy for working in bed or on a sofa. The surface has a few light scratches, and it is not wide enough for a large laptop with a separate mouse mat. Please wipe it clean before returning it.",
        imageUrl: "https://duronic.com/cdn/shop/products/81P_dTMQoJL_512x512.jpg?v=1710948431",
        available: true,
        owner: "Community"
    },
    {
        name: "Wireless Presentation Clicker",
        category: "Electronics",
        description: "Slide clicker with a USB receiver, used for class presentations and club talks. It has forward and back buttons and a laser pointer, which should never be aimed at people. It takes a small battery that is currently fitted. Please test it with your laptop beforehand.",
        imageUrl: "https://img.tvcmall.com/dynamic/uploads/details/400x400_6109000325A-2.webp",
        available: true,
        owner: "Community"
    },
    {
        name: "Phone Tripod with Bluetooth Shutter",
        category: "Electronics",
        description: "Small adjustable tripod with a phone clamp and a detachable Bluetooth remote, suitable for filming presentations and group photos. One leg is slightly loose and the remote battery may need a recharge. It supports phones, not heavy cameras.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "HDMI Cable, Two Metres",
        category: "Electronics",
        description: "Standard HDMI cable for connecting a laptop to a projector or TV, with a little wear on the connector housings. Useful for presentations and movie nights. Please check that your device has an HDMI port or bring an adapter. Keep the cable coiled loosely.",
        imageUrl: "https://www.robotics.org.za/image/cache/catalog/generic/HDMI-2M/HDMI-2M-000-500x500.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Gray's Anatomy for Students",
        category: "Books",
        description: "Large hardcover anatomy textbook with colour illustrations, in reasonable condition apart from a worn spine. It has light pencil marks on a few pages in the thorax chapter. It is heavy, so plan how to carry it. Please return it within a month, since medical students tend to need it around exam time.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "How to Win Friends and Influence People by Dale Carnegie",
        category: "Books",
        description: "Paperback of Dale Carnegie's classic on communication and relationships, with a creased cover and no annotations. It is a quick read for anyone preparing for interviews or team projects. Please return it within two weeks.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Pocket English Dictionary",
        category: "Books",
        description: "Small paperback English dictionary that fits in a bag, handy for essay writing and crosswords. The cover is bent at one corner and the pages are clean. It is not an exhaustive reference, so use a larger dictionary for rare words.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Tennis Racket with Ball Tube",
        category: "Sports",
        description: "Adult tennis racket with a tube of used tennis balls, suitable for casual rallies. The grip tape is worn and the strings have lost some tension, so it is not meant for competitive play. Please bring your own overgrip if you prefer a fresh one.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Pair of Hand Dumbbells",
        category: "Sports",
        description: "Pair of fixed-weight hand dumbbells for home workouts, with a little rust on the ends and a few chipped paint spots. They are heavy for their size, so carry them carefully. Please return them to the owner directly instead of leaving them at a pickup point.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Flying Disc",
        category: "Sports",
        description: "Plastic flying disc for casual games on campus lawns and beaches, with tooth marks on one edge and a faded design. It still flies straight. Please retrieve it if it lands somewhere awkward, since it is the only one the owner has.",
        imageUrl: "https://asset.action.com/image/upload/t_digital_product_image/w_1080/29494079.webp",
        available: true,
        owner: "Community"
    },
    {
        name: "Hex Key Set",
        category: "Tools",
        description: "Set of folding hex keys in several sizes, useful for flat-pack furniture and bicycle adjustments. One of the smaller keys is slightly bent, and the plastic holder is cracked but still holds them. Please check every key is back in the holder before returning it.",
        imageUrl: "https://www.cinestore.co.uk/cdn/shop/products/stanley8-piecehexkeyset-metric1.png?v=1649853088",
        available: true,
        owner: "Community"
    },
    {
        name: "Manual Staple Gun",
        category: "Tools",
        description: "Hand-squeeze staple gun for upholstery, posters and light fabric work, with a few staples left in it. The spring is firm and takes some hand strength. It is not suited to hard wood. Keep fingers clear of the front, and wear eye protection.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Wire Stripper and Cutter",
        category: "Tools",
        description: "Hand tool for stripping insulation and cutting thin electrical wire, with a spring return and a lock clip. The cutting edge is slightly nicked but still works on small-gauge wire. It is not suited to thick cables. Make sure all circuits are unpowered before working on them.",
        imageUrl: "https://in.stanleytools.global/ASIA/PRODUCT/IMAGES/HIRES/84-475-22/84-475-22_1.jpg?resize=530x530",
        available: true,
        owner: "Community"
    },
    {
        name: "A3 Sketching Drawing Board",
        category: "Art",
        description: "Lightweight drawing board with two spring clips and an elastic strap, used for sketching outdoors and in studio classes. A corner is chipped and the surface has pencil smudges. It takes A3 paper at most. Please wipe the surface before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Coloured Pencil Tin",
        category: "Art",
        description: "Tin of coloured pencils in a wide range of shades, with several of the popular colours worn down to short stubs. Good for illustration practice and colouring projects. It is lent without a sharpener, so bring your own. Please return every pencil to its slot.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Nesting Mixing Bowl Set",
        category: "Kitchen",
        description: "Set of stainless steel mixing bowls in graduated sizes that stack for storage, useful for baking and meal prep. One bowl has a small dent and another has faint scratches. They are not marked as microwave-safe, so keep them out of the microwave.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Compact Rice Cooker",
        category: "Kitchen",
        description: "Small electric rice cooker with a removable inner pot and a measuring cup, suitable for one to two people. The non-stick coating is slightly worn, and the lid has a small stain. Please wash the inner pot gently and wipe the heating plate dry before returning it.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Waterproof Picnic Blanket",
        category: "Outdoor",
        description: "Foldable picnic blanket with a water-resistant backing and a carry strap, suitable for park days and beach outings. It has some grass stains and a faded corner. Please shake out the sand and make sure it is completely dry before folding it away.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Compact Binoculars",
        category: "Outdoor",
        description: "Small pair of binoculars with a neck strap and lens caps, handy for bird watching and hiking views. The focus wheel is a little stiff and there is some dust between the lenses. They are not waterproof, so keep them away from rain. Please do not leave them in a hot car.",
        imageUrl: "",
        available: false,
        owner: "Community"
    }
];
const batch6 = [
    {
        name: "Ring Binder with Subject Dividers",
        category: "Study",
        description: "A4 lever-arch binder with a set of printed subject dividers, set up for sorting lecture notes and handouts. The spine label is worn and the cover has a few scuffs, but the mechanism closes firmly. Please remove any pages you add before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Desktop Organiser with Pen Holder",
        category: "Study",
        description: "Mesh desktop organiser with compartments for pens, notepads and loose paper, handy for tidying a small hostel desk. One corner is slightly bent, though it sits flat on a table. It is lent empty, so bring your own stationery.",
        imageUrl: "https://i5.walmartimages.com/seo/Deli-Mesh-Desktop-Organizer-Office-Supplies-7-Compartments-Black_e6b8fc9a-d065-403f-9bee-eccae7c3d227.aced616e7e7604f8fe107a52b82cf91d.jpeg?odnBg=FFFFFF&odnHeight=640&odnWidth=640",
        available: true,
        owner: "Community"
    },
    {
        name: "BBC micro:bit Board",
        category: "Electronics",
        description: "Pocket-sized educational microcontroller board with a built-in LED display, suitable for introductory coding projects. It is lent as a bare board with a USB cable. Batteries and add-on sensors are not included. Please clear your programs from it before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Clip-On Phone Ring Light",
        category: "Electronics",
        description: "Small ring light that clips onto a phone for better lighting during video calls, interviews and photos. It has a few brightness levels and charges over USB, with some wear around the clip. Please charge it before you borrow it and return it with its charging cable.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Ethernet Cable, Five Metres",
        category: "Electronics",
        description: "Flat network cable for a wired connection when Wi-Fi is unreliable, such as during online exams or large downloads. The clip on one connector is slightly worn, but it still seats securely. Please coil it loosely without sharp bends.",
        imageUrl: "https://i5.walmartimages.com/asr/9ea8de37-6b62-47ed-b0b4-7812936dc5ae.cd722793b49bb4e4952bd5147792163c.jpeg?odnBg=FFFFFF&odnHeight=612&odnWidth=612",
        available: true,
        owner: "Community"
    },
    {
        name: "The Elements of Style by Strunk and White",
        category: "Books",
        description: "Slim paperback guide to clear English writing, with a soft cover and clean pages. It is a quick reference for essay and report writing. Please return it within two weeks.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "A Brief History of Time by Stephen Hawking",
        category: "Books",
        description: "Paperback popular-science book on cosmology and black holes, with a cracked spine and a coffee ring on the back cover. The pages are readable and unmarked. It is a good introduction for non-specialists and physics beginners.",
        imageUrl: "https://images.pangobooks.com/images/fdb73481-523f-4525-86df-28ac41b62a09?crop=1%3A1&quality=85&width=800",
        available: false,
        owner: "Community"
    },
    {
        name: "Zero to One by Peter Thiel",
        category: "Books",
        description: "Paperback on startups and building new businesses, with light wear on the cover and no annotations. It suits students interested in entrepreneurship projects or pitch events. Please return it within three weeks.",
        imageUrl: "https://thebookshopccs.com/cdn/shop/products/40_f4b1731a-8dd1-49de-8476-842b78df41ed.png?v=1677721205&width=1080",
        available: true,
        owner: "Community"
    },
    {
        name: "Yoga Blocks and Strap Set",
        category: "Sports",
        description: "Pair of foam yoga blocks with a cotton strap, good for stretching, balance poses and flexibility work. The blocks have some surface dents and the strap buckle is slightly stiff. Please wipe the blocks down before returning them.",
        imageUrl: "https://arenade.com.ph/cdn/shop/files/040e9fce2fb649244773a61593375abf.png?v=1740035716&width=990",
        available: true,
        owner: "Community"
    },
    {
        name: "Adult Cycling Helmet",
        category: "Sports",
        description: "Ventilated cycling helmet with an adjustable dial and chin strap, used for commuting on campus. The shell has light scratches, and the padding is a little flattened. A helmet that has taken a heavy impact should be replaced, so ask the owner if you want to know its history before borrowing.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Indoor Volleyball",
        category: "Sports",
        description: "Standard volleyball for casual games and practice sessions, with scuffed panels but good shape. It is lent inflated, with no pump or net. Please keep it away from rough outdoor surfaces to protect the cover.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Rubber Mallet",
        category: "Tools",
        description: "Soft-faced mallet for tapping furniture joints, tent pegs and tile work without damaging surfaces. The rubber head has a few nicks, and the handle is firm. It is not suitable for driving nails.",
        imageUrl: "https://www.mitre10.co.nz/medias/sys_master/productimages/h47/hdd/8865186021406/Mitre10-1500x1500_399028xlg/Mitre10-1500x1500-399028xlg.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Retractable Utility Knife",
        category: "Tools",
        description: "Snap-blade utility knife for cutting cardboard, paper and craft materials, with a few spare blades in the handle. The slide lock holds the blade in position. The blade is sharp, so always retract it after use and keep it away from children.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Clear Safety Goggles",
        category: "Tools",
        description: "Wrap-around safety goggles for drilling, sawing and lab-style work, with a stretchy strap and mild scratching on one lens. They fit over most prescription glasses. Please wipe them with a soft cloth only and return them in a clean bag.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Soft Pastel Set",
        category: "Art",
        description: "Box of soft pastels in assorted colours for blending and tonal drawing work, with a few sticks snapped in half. The colours are still vibrant, though some are used down. It is lent without paper or fixative. Pastel dust is messy, so protect your workspace.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Block Printing Starter Kit",
        category: "Art",
        description: "Small kit with a carving handle, a few blades, a roller and a soft carving block, suitable for trying linocut-style printing. The blades are sharp and the roller has dried ink on it. Ink and paper are not included. Carve away from your body, and clean the tools afterwards.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Bamboo Chopping Board Set",
        category: "Kitchen",
        description: "Set of two bamboo chopping boards in different sizes, with knife marks and a slight stain on the larger one. Good for vegetable prep and bread. Please hand wash them and avoid soaking, which can cause warping.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Stainless Steel Colander",
        category: "Kitchen",
        description: "Footed metal colander for draining pasta and rinsing vegetables, with two handles and small perforations. There is a slight dent on one side, though the base stands level. It can go in the dishwasher, but hand washing is gentler.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "LED Camping Lantern",
        category: "Outdoor",
        description: "Compact lantern with a carry hook and a couple of brightness modes, suited to tents, power cuts and campsite evenings. The plastic casing has scuffs, and the batteries are not included. Please return it with the batteries removed.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Single Hammock with Tree Straps",
        category: "Outdoor",
        description: "Lightweight single hammock with two straps and carabiners, used for relaxing between trees at parks and campsites. The fabric has a small repaired seam near one end. Please check the straps, anchor points and weight limit before each use, and dry it fully before packing it away.",
        imageUrl: "",
        available: true,
        owner: "Community"
    }
];
const batch7 = [
    {
        name: "A4 Graph Paper Pad Bundle",
        category: "Study",
        description: "Two A4 graph paper pads for plotting data, sketching circuits and working through maths problems, with a few pages already torn out. The grid is light blue and prints clearly. You are welcome to use the remaining sheets, but please leave at least a few for the next person.",
        imageUrl: "https://i.etsystatic.com/9884327/r/il/c6e83c/5344555381/il_800x800.5344555381_psvb.jpg",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable paper sheets cannot be returned unused"
    },
    {
        name: "Noise-Reducing Earmuffs",
        category: "Study",
        description: "Padded earmuff-style hearing protectors that cut down background noise in busy libraries and shared hostels. They are not electronic and do not play audio. The headband is slightly loose and the ear cushions have a little wear. Please wipe the cushions before returning them.",
        imageUrl: "https://assets.dultmeier.com/assets/images/prodpage/Wl263-NP117_Hearing-Protector.jpg",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Personal hygiene item with direct ear-cushion contact"
    },
    {
        name: "Silent Analogue Desk Clock",
        category: "Study",
        description: "Small battery-powered desk clock with a non-ticking sweep hand, useful for timing practice papers without checking a phone. The face is clear and the case has a few scuffs. A battery is fitted, but it may need replacing soon, so check the time against another clock before relying on it.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Portable External Hard Drive",
        category: "Electronics",
        description: "Pocket-sized external hard drive for moving large project files or backing up coursework, lent with a short USB cable. It has been wiped and reformatted, and you should do the same before returning it. Be gentle, since moving hard drives can be damaged by drops while running.",
        imageUrl: "https://i5.walmartimages.com/asr/c1a22c58-df99-42d8-b519-1874941e96a4.4a8146ab152301bb2e658f5d6e17d1ca.jpeg",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Personal data, privacy, and hardware damage risks"
    },
    {
        name: "Breadboard and Jumper Wire Kit",
        category: "Electronics",
        description: "Solderless breadboard with a bundle of jumper wires, a few resistors and LEDs, enough for simple circuit experiments. Some of the wire ends are bent and a few LEDs may have been used before. Please count the components before returning the kit.",
        imageUrl: "https://m.media-amazon.com/images/I/71%2B-dsUNq1L.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Laptop Cooling Pad",
        category: "Electronics",
        description: "USB-powered cooling pad with built-in fans that sits under a laptop to reduce heat during long sessions. One fan is a little noisier than the other, and the rubber feet are worn. It fits many standard-size laptops, but check your laptop's size before borrowing.",
        imageUrl: "https://jola.vn/cdn/720/Product/HoQEPdV71/58959b432b1bf7b59a32ed9afdedcd71.jpg",
        available: false,
        owner: "Community"
    },
    {
        name: "The Lean Startup by Eric Ries",
        category: "Books",
        description: "Paperback on building and testing business ideas quickly, with a bent cover and light highlighting in two chapters. It is useful for entrepreneurship modules and pitch competitions. Please return it within three weeks.",
        imageUrl: "https://www.literatura.mk/files/images/slike_proizvoda/365383.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Surely You're Joking, Mr. Feynman!",
        category: "Books",
        description: "Paperback collection of Richard Feynman's anecdotes, in good condition with a lightly creased spine. It is an easy, entertaining read for science students between heavy textbooks. It is lent with no annotations inside.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Eloquent JavaScript by Marijn Haverbeke",
        category: "Books",
        description: "Programming book on JavaScript fundamentals and browser development, in fair condition with some pencil notes in the margins of the early chapters. Please check the edition against your course materials, since some details change between editions.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Swimming Goggles and Cap",
        category: "Sports",
        description: "Adjustable swimming goggles with an anti-fog coating that has worn off, and a silicone swim cap. Both are clean, and the goggle strap is stretched but still holds. Hygiene matters with shared swim gear, so please rinse them with fresh water and let them dry fully before returning them.",
        imageUrl: "https://slovic.com/cdn/shop/files/1st-Gen-Swimming-Googgle-and-Black-Basic-Adult-Cap.jpg?v=1710222580&width=2400",
        available: true,
        owner: "Community"
    },
    {
        name: "Ab Roller Wheel",
        category: "Sports",
        description: "Single-wheel ab roller with foam-covered handles for core workouts, with a slightly scuffed wheel. It is best used on a mat or carpet. Start with short rolls if you are new to it, and stop if you feel pain in your lower back.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "G-Clamp Pair",
        category: "Tools",
        description: "Two metal G-clamps for holding wood or boards steady while gluing or sawing, with some rust spots on the frames. The screw threads move smoothly. Please use scrap wood under the jaws to avoid marking your work, and wipe the clamps dry before returning them.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Hand File Set",
        category: "Tools",
        description: "Set of small metal files in different shapes for smoothing edges on metal, plastic and wood. The teeth are worn on one file. They are stored in a fabric roll with a few loose slots. Please brush them clean before returning them.",
        imageUrl: "https://products.blains.com/600/127/1275229.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Electronic Stud Finder",
        category: "Tools",
        description: "Hand-held stud finder for locating wooden studs behind plasterboard before hanging shelves or a TV bracket. It takes a 9-volt battery, which is fitted, though accuracy can vary, so confirm with a small test hole. It should not be relied on for locating electrical wiring or pipes.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Hardback A4 Sketchbook",
        category: "Art",
        description: "Hardback sketchbook with thick cream pages, around half of them filled with practice drawings by the owner. The remaining pages are blank and take pencil, pen and light washes well. Please do not tear out any existing pages.",
        imageUrl: "https://penstore.de/bilder/artiklar/zoom/101474_1.jpg?m=1732111064",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable sketchbook pages and existing owner artwork"
    },
    {
        name: "Craft Scissors and Cutting Mat",
        category: "Art",
        description: "Pair of sharp craft scissors with an A3 self-healing cutting mat, used for model making, collage and paper crafts. The mat has many knife lines but stays flat. Please keep the mat away from heat, and cap the scissors when you carry them.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Stainless Steel Box Grater",
        category: "Kitchen",
        description: "Four-sided box grater for cheese, vegetables and citrus zest, with a plastic base. The edges are still sharp, so take care. There is a little discolouration on one side. Please clean it with a brush and dry it fully before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Two-Slice Sandwich Toaster",
        category: "Kitchen",
        description: "Electric sandwich toaster with non-stick plates, good for quick toasties in a hostel kitchen. The coating is scratched in one corner, and the cord is short. Let it cool before wiping it, and never submerge it in water.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Foam Camping Mat",
        category: "Outdoor",
        description: "Roll-up closed-cell foam mat for sleeping on the ground or sitting at picnics, with a few compression marks and a small tear on one edge. It offers light insulation but is not meant for very cold conditions. Please wipe it clean and let it dry before rolling it up.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Waterproof Dry Bag",
        category: "Outdoor",
        description: "Roll-top dry bag for keeping clothes and electronics dry on boat trips, beach days and rainy hikes. The seams are intact, though the roll-top clip is a little stiff. It is not designed for submerging for long periods. Please rinse and dry it fully before returning it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    }
];
const batch8 = [
    {
        name: "Plastic Document Wallet Pack",
        category: "Study",
        description: "Pack of clear snap-button A4 wallets for keeping assignments, certificates and printouts flat and dry in a bag. A couple of the buttons are loose, and one wallet has a split corner. Please return the wallets empty.",
        imageUrl: "https://i.ebayimg.com/images/g/biQAAOSwmVZjFPbL/s-l1600.jpg",
        available: true,
        owner: "Community"
    },
    {
        name: "Semester Wall Planner Chart",
        category: "Study",
        description: "Large paper wall planner for mapping out exam dates and assignment deadlines across a semester, with a few penned entries that wipe off the laminated surface. It has adhesive putty marks on the corners. It is lent flat, so please roll or store it carefully.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Portable Mini Projector",
        category: "Electronics",
        description: "Small projector for movie nights and group presentations, with an HDMI input and a short power cable. The picture is best in a dim room, and the fan is audible. The remote is missing, so use the buttons on the unit. Please handle the lens gently and return it with its pouch.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "USB Flash Drive Pair",
        category: "Electronics",
        description: "Two USB flash drives for moving documents and presentations between machines, wiped before lending. One has a cracked cap. Please back up anything important elsewhere, and delete your files before returning them.",
        imageUrl: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/e5dece15-ec33-4ac0-bf3e-dbf20ed4e781.jpg%3BmaxHeight%3D828%3BmaxWidth%3D400?format=webp",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Personal data and security risks"
    },
    {
        name: "E-Reader with Cover",
        category: "Electronics",
        description: "Basic e-ink e-reader with a fabric cover, loaded with a few public-domain books and some study PDFs. The screen has a faint ghosting effect, but it is readable in daylight. It charges over USB, and no charger brick is included. Please sign out of any personal account before returning it.",
        imageUrl: "https://cdn-next.cybassets.com/media/W1siZiIsIjI4MDY3L3Byb2R1Y3RzLzQ0Nzg1Mzc1LzE3MjA0MjM5NzZfMWM3OGI3MTFkMDNjOTI4M2FhNGMuanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=bd1e2b39cd0ef8b6",
        available: true,
        owner: "Community"
    },
    {
        name: "Universal Travel Adapter",
        category: "Electronics",
        description: "Multi-region plug adapter with sliding pins and a couple of USB ports, handy for trips abroad or visiting students. It has some surface scratches, and the sliders are slightly stiff. Please check that it suits the voltage of your devices, since it does not convert voltage.",
        imageUrl: "https://i5.walmartimages.com/seo/Portable-Worldwide-Universal-Power-Adapter-Converter-All-One-International-Wall-Charger-Plug-Input-USA-EU-UK-France-Italy-Australia-India-Outlets-wit_4dbc7fea-45c1-4dc2-a65d-5337ecdf3921.06ced0575d5e3d3cad280a9650daaf87.jpeg",
        available: true,
        owner: "Community"
    },
    {
        name: "Man's Search for Meaning by Viktor Frankl",
        category: "Books",
        description: "Short paperback on psychology and finding purpose, with a soft cover and a creased spine. It has no underlining or notes. It deals with difficult subject matter, so it may not suit everyone. Please return it within two weeks.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Discrete Mathematics and Its Applications by Kenneth Rosen",
        category: "Books",
        description: "Large hardcover on logic, graphs and combinatorics, used for computer science coursework, with pencil working in some exercise margins. The binding is a little loose. Please check the edition against your syllabus, since exercise numbering can change between editions.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Cast Iron Kettlebell",
        category: "Sports",
        description: "Single cast iron kettlebell for swings and goblet squats, with a rough finish and a smooth handle. It is heavy, so lift with care and keep your back straight. Please set it down gently on a mat to protect floors.",
        imageUrl: "https://weightliftingsupplies.co.uk/cdn/shop/files/ULT-KETTLE-14KG.jpg?v=1779101763&width=1946",
        available: true,
        owner: "Community"
    },
    {
        name: "Carrom Board with Coins and Striker",
        category: "Sports",
        description: "Wooden carrom board with a full set of coins, a striker and a tin of boric powder for smooth play. A couple of the coins show wear and one pocket net is loose. It is bulky, so plan transport. Please store it flat and return all the coins.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Folding Step Ladder",
        category: "Tools",
        description: "Small folding step ladder for reaching high shelves and changing light bulbs, with a few paint drips on the steps. The locking brace works but is stiff. Always place it on level ground, and do not stand on the top step. Please check the feet for grip before use.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Paint Roller and Tray Set",
        category: "Tools",
        description: "Roller frame, a spare sleeve and a plastic tray for painting walls, with dried emulsion on the tray. The sleeve is lightly used. Paint, tape and dust sheets are not included. Please clean the tray and roller thoroughly before returning them.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Brush Pen Set",
        category: "Art",
        description: "Set of felt-tip brush pens in assorted colours for hand lettering and sketch journals, with a couple of tips that are slightly frayed and one pen that is running dry. Please cap each pen firmly after use. Practice paper is not included.",
        imageUrl: "https://i5.walmartimages.com/seo/Tombow-56185-Dual-Brush-Pen-10-Pack-Bright_69237844-2003-41ef-b3b4-d1d51983db73.be915cecf6c962d8d52da957f474a53a.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768",
        available: true,
        owner: "Community",
        borrowable: false,
        borrowabilityReason: "Consumable felt-tip ink pens wear down and dry out"
    },
    {
        name: "Origami Paper Pack",
        category: "Art",
        description: "Pack of coloured origami sheets for paper-folding projects and decorations, with roughly half the sheets used and a few creased. A good fit for craft workshops and small gifts. You may keep any sheets you fold, but please return the pack.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Stove-Top Pressure Cooker",
        category: "Kitchen",
        description: "Aluminium pressure cooker for rice, dal and curries, with a gasket and a weight-style whistle. The body has dents and discolouration, and the gasket is slightly stretched. Please check that the vent is clear and the lid is closed properly before heating, and let the pressure drop before opening it.",
        imageUrl: "https://cdn.mafrservices.com/pim-content/KEN/media/product/247582/1769702405/247582_main.jpg?im=Resize%3D400",
        available: true,
        owner: "Community"
    },
    {
        name: "Idli Steamer Stand",
        category: "Kitchen",
        description: "Multi-tier steel idli stand that fits a standard pressure cooker or large pot, with a few of the moulds slightly bent. It makes batches for a small group. It is lent without a batter container, so bring your own. Please wash it and dry it completely before returning it.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Measuring Cup and Spoon Set",
        category: "Kitchen",
        description: "Stacking measuring cups and spoons on a ring, useful for baking and following recipes. The printed markings have faded on one cup. Please return all pieces on the ring, since missing sizes are hard to replace.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Camping Mosquito Net",
        category: "Outdoor",
        description: "Hanging mosquito net for a single sleeper, with a few tiny repaired holes and a ceiling hook set. It is intended for warm-climate camping and hostel stays. Please check it for holes before you use it, and dry it fully before folding it.",
        imageUrl: "",
        available: true,
        owner: "Community"
    },
    {
        name: "Insulated Steel Water Bottle",
        category: "Outdoor",
        description: "Double-walled steel bottle that keeps drinks cold or hot for a while, with a few dents near the base and a slightly stained cap. It is lent clean. Please wash it thoroughly before returning it, and avoid putting fizzy drinks in it.",
        imageUrl: "",
        available: false,
        owner: "Community"
    },
    {
        name: "Portable Folding Stool",
        category: "Outdoor",
        description: "Small folding stool with a fabric seat and a shoulder strap, suited to field trips, sketching outdoors and queues. The seat fabric has a small fray. Please check that it is locked open before sitting down, and do not use it on very soft ground.",
        imageUrl: "",
        available: true,
        owner: "Community"
    }
];