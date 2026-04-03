// ============================================================
//  SAFFRON FEAST — DATA
//  data.js
// ============================================================

const SF_DATA = {

  dishes: [
    { id: 1,  name: "Paneer Makhani",       desc: "Creamy tomato-based curry with soft paneer cubes",      price: 280, type: "veg",    cat: "main",    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=75" },
    { id: 2,  name: "Butter Chicken",       desc: "Tender chicken in rich, velvety butter sauce",          price: 340, type: "nonveg", cat: "main",    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=75" },
    { id: 3,  name: "Dal Makhani",          desc: "Slow-cooked black lentils in buttery, smoky goodness",  price: 220, type: "veg",    cat: "main",    img: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&q=75" },
    { id: 4,  name: "Chicken Tikka",        desc: "Tandoor-grilled chicken marinated in spiced yoghurt",   price: 380, type: "nonveg", cat: "starter", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=75" },
    { id: 5,  name: "Veg Biryani",          desc: "Fragrant basmati rice with seasonal vegetables",         price: 260, type: "veg",    cat: "main",    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=75" },
    { id: 6,  name: "Gulab Jamun",          desc: "Soft milk dumplings soaked in rose & cardamom syrup",   price: 150, type: "veg",    cat: "dessert", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=75" },
    { id: 7,  name: "Mutton Rogan Josh",    desc: "Slow-cooked mutton in aromatic Kashmiri spices",        price: 480, type: "nonveg", cat: "main",    img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=75" },
    { id: 8,  name: "Rasmalai",             desc: "Soft paneer discs in saffron-infused sweetened milk",   price: 180, type: "veg",    cat: "dessert", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=75" },
    { id: 9,  name: "Seekh Kebab",          desc: "Minced lamb skewers with herbs, spices & mint chutney", price: 420, type: "nonveg", cat: "starter", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=75" },
    { id: 10, name: "Hara Bhara Kebab",     desc: "Vibrant green vegetable patties with mint chutney",     price: 200, type: "veg",    cat: "starter", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=75" },
    { id: 11, name: "Chicken Biryani",      desc: "Aromatic layered rice with tender chicken pieces",      price: 360, type: "nonveg", cat: "main",    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=75" },
    { id: 12, name: "Kheer",               desc: "Creamy rice pudding with cardamom, saffron & nuts",     price: 140, type: "veg",    cat: "dessert", img: "https://images.unsplash.com/photo-1605198858782-5f8c1d21d56b?w=400&q=75" },
    { id: 13, name: "Palak Paneer",        desc: "Spinach gravy with golden-fried paneer cubes",          price: 260, type: "veg",    cat: "main",    img: "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?w=400&q=75" },
    { id: 14, name: "Fish Curry",          desc: "Coastal-style curry with fresh fish and coconut milk",  price: 440, type: "nonveg", cat: "main",    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=75" },
    { id: 15, name: "Chole Bhature",       desc: "Spiced chickpeas with fluffy deep-fried bread",         price: 190, type: "veg",    cat: "main",    img: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&q=75" },
    { id: 16, name: "Tandoori Prawns",     desc: "Juicy prawns marinated and grilled in tandoor oven",    price: 520, type: "nonveg", cat: "starter", img: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=400&q=75" },
  ],

  services: [
    { id: 1, name: "Wedding Catering",   desc: "From traditional ceremonies to modern receptions — we create magical culinary moments for your big day.",          price: "₹850",  per: "per person", tag: "Most Popular",  icon: "💍", cat: "Wedding",    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=75" },
    { id: 2, name: "Birthday Party",    desc: "Make every birthday unforgettable with custom cakes, live food counters, and creatively themed menus.",            price: "₹450",  per: "per person", tag: "Fun Package",   icon: "🎂", cat: "Birthday",   img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=75" },
    { id: 3, name: "Corporate Events",  desc: "Professional catering for conferences, team lunches, product launches, and formal business dinners.",              price: "₹380",  per: "per person", tag: "Business",      icon: "💼", cat: "Corporate",  img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=75" },
    { id: 4, name: "Engagement Party",  desc: "Celebrate your love story with curated menus and elegant presentation for this once-in-a-lifetime milestone.",    price: "₹620",  per: "per person", tag: "Romantic",      icon: "💎", cat: "Engagement", img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=75" },
    { id: 5, name: "House Party",       desc: "Intimate gatherings made extraordinary with chef-quality food delivered and set up right at your doorstep.",       price: "₹320",  per: "per person", tag: "Homely",        icon: "🏠", cat: "Party",      img: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=75" },
    { id: 6, name: "Festival Catering", desc: "Celebrate Diwali, Holi, Pongal, and every festival with traditional recipes and grand community spreads.",         price: "₹290",  per: "per person", tag: "Festive",       icon: "🪔", cat: "Festival",   img: "https://images.unsplash.com/photo-1551446591-142875a901a1?w=600&q=75" },
  ],

  testimonials: [
    { name: "Priya Krishnamurthy", event: "Wedding Reception",   rating: 5, init: "PK", text: "Saffron Feast made our wedding absolutely magical. Every guest kept complimenting the food, and the live dosa counter was a massive hit! Professional, punctual, and perfect." },
    { name: "Arjun Mehta",         event: "Corporate Summit",    rating: 5, init: "AM", text: "We hired Saffron Feast for our 500-person conference. The team was incredibly professional and the cuisine was outstanding. Seamless execution from start to finish." },
    { name: "Sunita Rajan",        event: "Birthday Party",      rating: 5, init: "SR", text: "My daughter's 18th was unforgettable! Saffron Feast transformed the venue with beautiful food stations. The chocolate fountain alone made the whole night." },
    { name: "Vikram Nair",         event: "House Party",         rating: 4, init: "VN", text: "Ordered for a small gathering of 40 people. Absolutely worth every rupee. The mutton biryani was the best I've had outside a restaurant. Highly recommend!" },
    { name: "Deepa Sharma",        event: "Engagement Ceremony", rating: 5, init: "DS", text: "From planning to execution, everything was incredible. They suggested the perfect North-meets-South menu. Our families are still talking about the food." },
    { name: "Karan Patel",         event: "Diwali Party",        rating: 5, init: "KP", text: "The festive sweets and snacks platter was absolutely gorgeous. Presentation was stunning and the taste was authentic grandma-level goodness. Booked for next year already!" },
  ],

  trackingSteps: [
    { label: "Confirmed",  icon: "fas fa-check",      status: "done"   },
    { label: "Preparing",  icon: "fas fa-fire",        status: "done"   },
    { label: "On the Way", icon: "fas fa-truck",       status: "active" },
    { label: "Setting Up", icon: "fas fa-utensils",    status: ""       },
    { label: "Delivered",  icon: "fas fa-star",        status: ""       },
  ],
};