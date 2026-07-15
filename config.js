// ABC Mobiles Site Configuration Module
const STORE_CONFIG = {
  // Store Branding & Identity
  brandName: {
    firstWord: "ABC",     // e.g., "ABC"
    secondWord: "MOBILES"  // e.g., "MOBILES"
  },
  eyebrowText: "Pulayanarkotta · Thiruvananthapuram",
  taglineHtml: "<b>Sales</b><b>Service</b><b>Accessories</b>",
  descriptionText: "Your complete mobile solution — genuine accessories, expert repairs, and everyday mobile services, all under one roof. Walk in or reach us on WhatsApp for a quick quote.",

  // Contact Information
  whatsAppNumber: "917994937233",             // WhatsApp API routing number (include country code, e.g. 91 for India)
  whatsAppLabel: "+91 79949 37233",           // Display format for WhatsApp
  phoneNumber: "+91 79949 37233",             // Display phone number
  phoneNumberLink: "tel:+917994937233",       // Link href for direct calls
  locationAddress: "Pulayanarkotta, Thiruvananthapuram, Kerala",
  workingHours: "Monday – Saturday, 9:00 AM – 9:00 PM",

  // Social Links
  instagramUrl: "https://instagram.com/abcmobiles_",
  instagramLabel: "@abcmobiles_",

  // Location Map Iframe Embed URL
  mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.7766023249767!2d76.9141976!3d8.5230991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bd00734b2fc3%3A0x24078203c605a3eb!2sABC%20MOBILES!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",

  // Catalog data
  repairServices: [
    { icon: "🖥️", name: "Display Replacement", searchTerms: "screen display touch glass replacement lcd folder broke cracked" },
    { icon: "🔋", name: "Battery Replacement", searchTerms: "battery charge drain power life die backup replacement" },
    { icon: "⚡", name: "Charging Issues", searchTerms: "charging port charge cable connection slow loose adapter type-c" },
    { icon: "🔘", name: "Power & Volume Buttons", searchTerms: "buttons power volume switch lock key press click stuck repair" },
    { icon: "🔓", name: "FRP & Screen Unlocking", searchTerms: "unlock lock frp google bypass passcode pin pattern restore" },
    { icon: "🖐️", name: "Touch Glass Replacement", searchTerms: "touch glass screen front glass crack shattered scratch separation" },
    { icon: "📷", name: "Camera & Lens Repair", searchTerms: "camera lens back front blurry crack photo video black focused" },
    { icon: "🛠️", name: "General Diagnosis", searchTerms: "diagnostic check dead inspect sound speaker mic water damage logic board" },
  ],

  accessories: [
    { icon: "🛡️", name: "Tempered Glass", category: "protection", desc: "Precision-cut screen protection fitted perfect on site. Available for all popular curved and flat displays." },
    { icon: "📱", name: "Mobile Covers & Cases", category: "protection", desc: "A wide variety of phone covers from slim transparent to rugged military-grade protective cases." },
    { icon: "🎨", name: "Premium Mobile Skins", category: "customization", desc: "Stylish custom-cut wraps and skins. Upgrade the look and texture of your device with rich textures." },
    { icon: "🔌", name: "Fast Chargers & Cables", category: "power", desc: "Quality high-speed chargers, Type-C/Lightning cables, wireless charging pads, and power banks." },
    { icon: "📶", name: "Instant Recharge Services", category: "services", desc: "Prepaid, postpaid mobile recharges and DTH subscription plans instantly topped up at our counter." },
    { icon: "💳", name: "Quick Money Transfer", category: "services", desc: "Fast and highly secure domestic money transfer facilities handled directly by our store cashiers." },
  ]
};
