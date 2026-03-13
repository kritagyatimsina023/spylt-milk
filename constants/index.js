const flavorlists = [
  {
    name: "Chocolate Milk",
    color: "brown",
    rotation: "md:rotate-[-8deg] rotate-0",
    slug: "/chocolate-milk",
  },
  {
    name: "Stawberry Milk",
    color: "red",
    rotation: "md:rotate-[8deg] rotate-0",
    slug: "/strawberry-milk",
  },
  {
    name: "Cookies & Cream",
    color: "blue",
    rotation: "md:rotate-[-8deg] rotate-0",
    slug: "/cookies-cream",
  },
  {
    name: "Peanut Butter Chocolate",
    color: "orange",
    rotation: "md:rotate-[8deg] rotate-0",
    slug: "/peanut-butter-chocolate",
  },
  {
    name: "Vanilla Milkshake",
    color: "white",
    rotation: "md:rotate-[-8deg] rotate-0",
    slug: "/vanilla-milkshake",
  },
  {
    name: "Max Chocolate Milk",
    color: "black",
    rotation: "md:rotate-[8deg] rotate-0",
    slug: "/max-chocolate-milk",
  },
];

const nutrientLists = [
  { label: "Potassium", amount: "245mg" },
  { label: "Calcium", amount: "500mg" },
  { label: "Vitamin A", amount: "176mcg" },
  { label: "Vitamin D", amount: "5mcg" },
  { label: "Iron", amount: "1mg" },
];

const cards = [
  {
    src: "/videos/f1.mp4",
    rotation: "rotate-z-[-10deg]",
    name: "Madison",
    img: "/images/p1.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/f2.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Alexander",
    img: "/images/p2.png",
  },
  {
    src: "/videos/f3.mp4",
    rotation: "rotate-z-[-4deg]",
    name: "Andrew",
    img: "/images/p3.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/f4.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Bryan",
    img: "/images/p4.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/f5.mp4",
    rotation: "rotate-z-[-10deg]",
    name: "Chris",
    img: "/images/p5.png",
  },
  {
    src: "/videos/f6.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Devante",
    img: "/images/p6.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/f7.mp4",
    rotation: "rotate-z-[-3deg]",
    name: "Melisa",
    img: "/images/p7.png",
    translation: "translate-y-[10%]",
  },
];

const flavorData = [
  {
    id: 1,
    title: "chocolate milk",
    subTitle:
      "SPYLT Chocolate Milk is a sweet (but not too sweet) pick-me-up with 60mg of caffeine. Chug up morning, noon, or whenever you need a chocolatey kick in the",
    links: "chocolate-milk",
    miniPic: "/images/chocolates/chocoMini.webp",
    videosMain: "/videos/chocolates/chocolate-vid.mp4",
    videosSub: "/images/chocolates/chocolate2.mp4",
    ingradients: "/images/chocolates/chocolate-details.webp",
    cans: "/images/chocolates/can.webp",
    bgIngredients: "#E9AA56",
    chugColor: "#9D6533",
    delightColor: "#9D6533",
    bgFlavorColor: "#553424",
    bgImageFlavor: "/images/chocolates/chocolateBack.svg",
  },
  {
    id: 2,
    title: "Stawberry milk",
    subTitle:
      "Well hellooo, creamy dreamy strawberry milk. This nostalgic drink is like your favorite childhood sweet treat… without loads of sugar. But now it’s caffeinated, filled with nutrients, and packed with protein.",
    links: "strawberry-milk",
    miniPic: "/images/strawberry/strawMini.webp",
    videosMain: "/videos/strawberry/StrawberryMain.mp4",
    videosSub: "/videos/strawberry/StrawberrySub.mp4",
    ingradients: "/images/strawberry/berry-ingradients.webp",
    cans: "/images/strawberry/berry-can.webp",
    bgIngredients: "#89171F",
    chugColor: "#F7ADA7",
    delightColor: "#F7ADA7",
    bgFlavorColor: "#631117",
    bgImageFlavor: "/images/strawberry/bgFlavor.svg",
  },
  {
    id: 3,
    title: "cookies & cream",
    subTitle:
      "This lavish and oh-so-creamy Spylt is bursting with vanilla flavor. Made to provide a sweet, satisfying, and protein-packed caffeinated boost without all the sugar",
    links: "cookies-cream",
    miniPic: "/images/CookiesCream/cookiesmini.webp",
    videosMain: "/videos/CookiesCream/CookiesMain.mp4",
    videosSub: "/videos/CookiesCream/CookiesSub.mp4",
    ingradients: "/images/CookiesCream/cookiesDetails.webp",
    cans: "/images/CookiesCream/can.webp",
    bgIngredients: "#1D4A9A",
    chugColor: "#3384C6",
    delightColor: "#3384C6",
    bgFlavorColor: "#123166",
    bgImageFlavor: "/images/CookiesCream/bgFlavor.svg",
  },
  {
    id: 4,
    title: "Peanut Butter chocolate",
    subTitle:
      "This lavish and oh-so-creamy Spylt is bursting with vanilla flavor. Made to provide a sweet, satisfying, and protein-packed caffeinated boost without all the sugar.",
    links: "peanut-butter-chocolate",
    miniPic: "/images/PeanutButter/peanutMini.webp",
    videosMain: "/videos/PeanutCream/PeanutButterMain.mp4",
    videosSub: "/videos/PeanutCream/PeanutButterSub.mp4",
    ingradients: "/images/PeanutButter/peanutDetails.webp",
    cans: "/images/PeanutButter/PeanutCan.webp",
    bgIngredients: "#F04F22",
    chugColor: "#F47C37",
    delightColor: "#F47C37",
    bgFlavorColor: "#7C3C1A",
    bgImageFlavor: "/images/PeanutButter/bgFlavor.svg",
  },
  {
    id: 5,
    title: "vanila milkshake",
    subTitle:
      "This lavish and oh-so-creamy Spylt is bursting with vanilla flavor. Made to provide a sweet, satisfying, and protein-packed caffeinated boost without all the sugar.",
    links: "vanilla-milkshake",
    miniPic: "/images/Vanilla/vanillaMini.webp",
    videosMain: "/videos/Vanilla/VanillaMain.mp4",
    videosSub: "/videos/Vanilla/VanillaSub.mp4",
    ingradients: "/images/Vanilla/vanillaDetails.webp",
    cans: "/images/Vanilla/cans.webp",
    bgIngredients: "#C28C42",
    chugColor: "#FACD75",
    delightColor: "#FACD75",
    bgFlavorColor: "#865720",
    bgImageFlavor: "/images/Vanilla/bgFlavor.svg",
  },
  {
    id: 6,
    title: "max chocolate milk",
    subTitle:
      "Chocolate milk with a giant kick. Rich, creamy and smooth, SPYLT Max is your caffeinated compadre. Chug up first thing in the morning, post-workout, or afternoons when those eyelids get heavy.",

    links: "max-chocolate-milk",
    miniPic: "/images/MaxChocolate/Maxmini.webp",
    videosMain: "/videos/MaxChocolate/MAXMain.mp4",
    videosSub: "/videos/MaxChocolate/MAXSub.mp4",
    ingradients: "/images/MaxChocolate/maxDetails.webp",
    cans: "/images/MaxChocolate/Cans.webp",
    bgIngredients: "#E9AA56",
    chugColor: "#C88E64",
    delightColor: "#C88E64",
    bgFlavorColor: "#5E382E",
    bgImageFlavor: "/images/MaxChocolate/bgFlavor.svg",
  },
];
const availableLinks = [
  "chocolate-milk",
  "strawberry-milk",
  "cookies-cream",
  "peanut-butter-chocolate",
  "vanilla-milkshake",
  "max-chocolate-milk",
];

const NavBarData = [
  {
    title: "",
    linkImg: "/images/Nav/image-1.webp",
  },
  {
    title: "Shop",
    linkImg: "/images/Nav/shop.png",
    linkSrc: "/shops",
  },
  {
    title: "find in stories",
    linkImg: "/images/Nav/cans.png",
  },
  {
    title: "about us",
    linkImg: "/images/Nav/aboutUs.png",
    linkSrc: "/about-us",
  },
  {
    title: "Testy Talks",
    linkImg: "/images/Nav/testyTalks.png",
  },
  {
    title: "Programs",
    linkImg: "/images/Nav/Programs.png",
    linkSrc: "/programs",
  },
  {
    title: "contacts",
    linkImg: "/images/Nav/contacts.png",
  },
];

const cardData = [
  {
    name: "chocolate Milk",
    bg: "/images/brown-bg.svg",
    cans: "/images/chocolates/can.webp",
    cansPart: "/images/black-elements.webp",
    links: "chocolate-milk",
  },
  {
    name: "strawberry Milk",
    bg: "/images/red-bg.svg",
    cans: "/images/strawberry/berry-can.webp",
    cansPart: "/images/red-elements.webp",
    links: "strawberry-milk",
  },
  {
    name: "cookies & cream",
    bg: "/images/blue-bg.svg",
    cans: "/images/CookiesCream/can.webp",
    cansPart: "/images/blue-elements.webp",
    links: "cookies-cream",
  },
  {
    name: "Peanut Butter chocolate",
    bg: "/images/orange-bg.svg",
    cans: "/images/PeanutButter/PeanutCan.webp",
    cansPart: "/images/orange-elements.webp",
    links: "peanut-butter-chocolate",
  },
  {
    name: "Vanilla Milkshake",
    bg: "/images/white-bg.svg",
    cans: "/images/Vanilla/cans.webp",
    cansPart: "/images/white-elements.webp",
    links: "vanilla-milkshake",
  },
  {
    name: "Max Chocolate Milk",
    bg: "/images/black-bg.svg",
    cans: "/images/MaxChocolate/Cans.webp",
    cansPart: "/images/black-elements.webp",
    links: "max-chocolate-milk",
  },
];
const ProgramArr = [
  {
    name: "Chug Club",
    linkSrc: "/chug-club",
  },
  {
    name: "Dairy Dealers",
    linkSrc: "/dairy-dealers",
  },
  {
    name: "Spylt Acedemy",
    linkSrc: "/spylt-academy",
  },
  {
    name: "Student Marketing",
    linkSrc: "/student-marketing",
  },
];

export {
  flavorlists,
  nutrientLists,
  cards,
  flavorData,
  availableLinks,
  NavBarData,
  cardData,
  ProgramArr,
};
