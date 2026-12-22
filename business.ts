/* Facts from the client brief. Stage 4 moves the editable ones into Supabase. */
export const business = {
  name: "Dee & Noe Butchery Deli & Grill",
  slogan: "Nothing but the best farm meat",
  whatsapp: "263783631844",
  whatsappDisplay: "+263 78 363 1844",
  whatsappAlt: "+263 78 075 8757",
  email: "butcherydeenoe@gmail.com",
  instagram: "https://www.instagram.com/deeandnoe_butchery/",
  hours: ["Monday to Saturday, 8:30 AM to 8:00 PM", "Sunday, 9:30 AM to 8:00 PM"],
} as const;

export const branches = [
  { name: "Town", address: "No. 125, corner 12th Avenue and Jason Moyo Street", phone: "+263 29 2261129" },
  { name: "eMarket", address: "Jason Moyo Street, between 4th and 5th Avenue", phone: null },
  { name: "Luveve", address: "Chigumira Shopping Centre, behind Puma Garage", phone: "+263 29 2521359" },
] as const;

export const categories = ["Beef", "Goat and mutton", "Chicken", "Fish", "Processed meat", "Offals and extras"] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* Set to "/images/hero.jpg" once a licensed photo of meat on a table is in public/images. */
export const heroImage: string | null = null;
