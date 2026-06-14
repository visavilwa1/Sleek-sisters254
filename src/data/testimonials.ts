export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  text: string;
  product: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: "Amara Wanjiku",
    location: "Nairobi",
    rating: 5,
    text: "The Vitamin C Serum is absolutely life-changing. My dark spots have faded so much in just 3 weeks. My skin has never looked this radiant — I get compliments every day!",
    product: "Vitamin C Brightening Serum",
    avatar: "AW",
  },
  {
    id: "t2",
    author: "Fatuma Hassan",
    location: "Mombasa",
    rating: 5,
    text: "I've tried so many body butters but none compare to the African Shea Body Butter. It melts right in, doesn't feel greasy, and my skin stays moisturised all day long. The scent is divine.",
    product: "African Shea Body Butter",
    avatar: "FH",
  },
  {
    id: "t3",
    author: "Njeri Kamau",
    location: "Nakuru",
    rating: 5,
    text: "The Bakuchiol Face Oil is my holy grail. As someone with sensitive skin who can't use retinol, this is a dream. My skin texture has improved dramatically and I wake up glowing!",
    product: "Bakuchiol Renewal Face Oil",
    avatar: "NK",
  },
  {
    id: "t4",
    author: "Sonia Odhiambo",
    location: "Kisumu",
    rating: 5,
    text: "Sleek Sisters is the real deal. I ordered the Castor & Argan Hair Oil and my edges are literally growing back. My hair feels so much stronger and shinier. Will definitely reorder!",
    product: "Castor & Argan Hair Growth Oil",
    avatar: "SO",
  },
  {
    id: "t5",
    author: "Rehema Ali",
    location: "Nairobi",
    rating: 5,
    text: "The Rose & Honey Cleanser is so gentle yet so effective. My skin feels clean but never stripped. It's become the first step of my morning and night routine. Obsessed!",
    product: "Rose & Honey Gentle Cleanser",
    avatar: "RA",
  },
  {
    id: "t6",
    author: "Zawadi Mwangi",
    location: "Eldoret",
    rating: 5,
    text: "I bought the Coffee Body Scrub on a whim and now I'm hooked. My skin is so smooth and the scent is incredible — smells like a luxury spa. My husband keeps asking what I'm using!",
    product: "Coffee & Brown Sugar Body Scrub",
    avatar: "ZM",
  },
];
