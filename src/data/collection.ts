import type { Category, Item } from "../lib/rewards"

const items: Item[] = []
function group(
  category: Category,
  slot: string,
  entries: [string, string, number, string, string?, string?][],
) {
  for (const [id, name, price, icon, tint, word] of entries)
    items.push({ id, name, price, category, slot, icon, tint, word })
}
group("Outfits", "hat", [
  ["sprout", "Little sprout", 5, "🌱"],
  ["beret", "Artist beret", 15, "🎨", "#df455e"],
  ["rain", "Rain hat", 30, "🌦️", "#ffcc38"],
  ["beanie", "Snow beanie", 35, "❄️", "#50a6ec"],
  ["ball", "Ball cap", 45, "⚾", "#4c70e2"],
  ["chef", "Chef’s toque", 85, "🥐", "#fff9e7"],
  ["grad", "Graduation cap", 120, "🎓", "#403562"],
  ["frog", "Frog bucket hat", 95, "🐸", "#70cd66"],
])
group("Outfits", "eyes", [
  ["spec", "Honey frames", 10, "🍯", "#a95718"],
  ["cat", "Cat eyes", 30, "🐈", "#a82d6a"],
  ["shades", "Midnight shades", 60, "🌃", "#261d49"],
  ["heart", "Heart shades", 90, "💗", "#e74274"],
  ["ski", "Snow goggles", 110, "⛷️", "#156b96"],
])
group("Outfits", "tie", [
  ["lemon", "Lemon scarf", 5, "🍋", "#ffcf34"],
  ["ocean", "Ocean stripes", 20, "🌊", "#2776de"],
  ["plum", "Plum check", 35, "🍇", "#964dbb"],
  ["mint", "Mint polka dots", 45, "🍬", "#51ce93"],
  ["autumn", "Maple scarf", 60, "🍁", "#d95222"],
  ["royal", "Royal silk", 90, "👑", "#332286"],
  ["galaxy", "Starry night", 125, "✨", "#28376e"],
])
group("Room", "plant", [
  ["cactus", "Tiny cactus", 5, "🌵"],
  ["tulip", "Pink tulip", 10, "🌷"],
  ["sunflower", "Sunflower", 15, "🌻"],
  ["bamboo", "Lucky bamboo", 25, "🎋"],
  ["bouquet", "Fresh flowers", 35, "💐"],
  ["pine", "Evergreen", 50, "🌲"],
  ["bonsai", "Potted pine", 95, "🌳"],
])
group("Room", "books", [
  ["cup", "Green tea", 5, "🍵"],
  ["journal", "Journal", 10, "📔"],
  ["crayons", "Art supplies", 20, "🎨"],
  ["camera", "Film camera", 30, "📷"],
  ["radio", "Vintage radio", 50, "📻"],
  ["laptop", "Study laptop", 85, "💻"],
  ["piano", "Mini piano", 120, "🎹"],
])
group("Room", "lamp", [
  ["candle", "Candlelight", 10, "🕯️"],
  ["clock", "Alarm clock", 15, "⏰"],
  ["lantern", "Paper lantern", 25, "🏮"],
  ["globe", "World globe", 40, "🌏"],
  ["teddy", "Teddy bear", 60, "🧸"],
  ["crystal", "Crystal ball", 95, "🔮"],
  ["telescope", "Telescope", 125, "🔭"],
])
group("Themes", "theme", [
  ["leaf", "Green tea", 10, "🍵", "#427028"],
  ["peach", "Peach soda", 15, "🍑", "#b24420"],
  ["cloud", "Cloud blue", 15, "☁️", "#30619d"],
  ["honey", "Honey toast", 25, "🍯", "#925800"],
  ["grape", "Grape pop", 30, "🍇", "#8232a5"],
  ["pinewood", "Pine forest", 40, "🌲", "#186747"],
  ["latte", "Seoul café", 45, "☕", "#825038"],
  ["indigo", "Midnight ink", 50, "🌌", "#394297"],
  ["ruby", "Ruby lantern", 85, "🏮", "#b3213b"],
  ["aurora", "Northern lights", 100, "🌠", "#00756d"],
  ["orchid", "Orchid garden", 110, "🌺", "#a42884"],
  ["royalsky", "Royal sky", 140, "👑", "#2344ac"],
])
group("Displays", "shelf", [
  ["wood", "Warm oak", 5, "🪵", "#9e5c35"],
  ["ink", "Ink brush", 10, "🖋️", "#2c3040"],
  ["pink", "Bubblegum", 15, "🍬", "#d65790"],
  ["breeze", "Blue glass", 20, "🫧", "#299bcf"],
  ["coral", "Coral reef", 30, "🪸", "#d9534c"],
  ["silver", "Silver lining", 40, "🥈", "#9aa9c5"],
  ["garden", "Flower box", 45, "🌼", "#519247"],
  ["retro", "Arcade", 55, "👾", "#6e35bd"],
  ["clouds", "Cloud shelf", 80, "☁️", "#659eda"],
  ["diamond", "Diamond case", 95, "💎", "#39c0da"],
  ["starlit", "Constellation", 115, "⭐", "#373790"],
  ["imperial", "Palace lacquer", 150, "🏯", "#9a2544"],
])
group("Postcards", "pin", [
  ["spring", "Spring", 5, "🌸", "#d15385", "봄"],
  ["summer", "Summer", 10, "🏖️", "#0085aa", "여름"],
  ["fall", "Autumn", 15, "🍁", "#b34b25", "가을"],
  ["moon", "Moon", 10, "🌙", "#303d80", "달"],
  ["star", "Star", 5, "⭐", "#43257f", "별"],
  ["rainbow", "Rainbow", 25, "🌈", "#297ead", "무지개"],
  ["forest", "Forest", 20, "🌲", "#15744c", "숲"],
  ["lake", "Lake", 30, "🛶", "#226a89", "호수"],
  ["train", "Train", 15, "🚆", "#48639c", "기차"],
  ["bike", "Bicycle", 20, "🚲", "#327266", "자전거"],
  ["plane", "Airplane", 30, "✈️", "#2062b0", "비행기"],
  ["school", "School", 10, "🏫", "#a24b47", "학교"],
  ["park", "Park", 20, "⛲", "#52752d", "공원"],
  ["museum", "Museum", 45, "🏛️", "#84523e", "박물관"],
  ["hotel", "Hotel", 40, "🏨", "#504780", "호텔"],
  ["castle", "Mountain", 55, "⛰️", "#30706a", "산"],
  ["rice", "Cooked rice", 5, "🍚", "#a85434", "밥"],
  ["melon", "Watermelon", 15, "🍉", "#18776f", "수박"],
  ["strawberry", "Strawberry", 30, "🍓", "#c23c61", "딸기"],
  ["noodle", "Instant noodles", 45, "🍜", "#ad4523", "라면"],
  ["whale", "Whale", 80, "🐳", "#175998", "고래"],
  ["bunny", "Rabbit", 85, "🐇", "#91499d", "토끼"],
  ["fox", "Fox", 95, "🦊", "#ad4e22", "여우"],
  ["tiger", "Tiger", 120, "🐯", "#462886", "호랑이"],
])
group("Outfits", "top", [
  ["tee", "Sky tee", 5, "👕", "#429dda"],
  ["sailor", "Sailor stripes", 20, "⚓", "#234ba2"],
  ["sweater", "Berry sweater", 35, "🍓", "#c93465"],
  ["varsity", "Varsity jacket", 55, "🏀", "#294774"],
  ["hanbok", "Festive hanbok", 100, "🎀", "#11896e"],
  ["space", "Space suit", 125, "🚀", "#a3b5df"],
])
group("Outfits", "feet", [
  ["kicks", "Red sneakers", 10, "👟", "#e44441"],
  ["boots", "Rain boots", 30, "🌧️", "#ffbd19"],
  ["hi", "High tops", 60, "🏀", "#5e45c7"],
  ["goldshoes", "Gold runners", 95, "🏅", "#ec9822"],
])
group("Outfits", "top", [
  ["hood", "Grape hoodie", 20, "", "#7335bd"],
  ["stripe", "Candy stripes", 25, "", "#c33c58"],
  ["jacket", "Racing jacket", 40, "", "#ca3820"],
  ["knit", "Matcha knit", 15, "", "#61934a"],
  ["robe", "Moon robe", 70, "", "#6144ae"],
  ["suit", "Dinner jacket", 110, "", "#302842"],
])
group("Outfits", "hat", [
  ["panda", "Panda beanie", 50, "", "#fff8ef"],
  ["captain", "Captain’s cap", 90, "", "#f4f3e8"],
  ["melonhat", "Watermelon cap", 25, "", "#66be72"],
  ["peachhat", "Peach beret", 15, "", "#ff967c"],
  ["wizard", "Wizard hat", 130, "", "#5f48a2"],
])
group("Outfits", "feet", [
  ["mintfeet", "Mint trainers", 25, "", "#22b699"],
  ["pinkfeet", "Blossom boots", 45, "", "#ef729d"],
])
group("Outfits", "eyes", [
  ["amber", "Sunset shades", 40, "", "#c96916"],
  ["round", "Rose frames", 15, "", "#cb4770"],
  ["ice", "Ice goggles", 70, "", "#8794d7"],
])
group("Postcards", "pin", [
  ["dog", "Puppy", 10, "🐶", "#926041", "강아지"],
  ["catcard", "Cat", 10, "🐱", "#8f5376", "고양이"],
  ["bear", "Bear", 20, "🐻", "#99612f", "곰"],
  ["giraffe", "Giraffe", 15, "🦒", "#b47324", "기린"],
  ["duck", "Duck", 15, "🦆", "#366b72", "오리"],
  ["frogcard", "Frog", 30, "🐸", "#437026", "개구리"],
  ["deer", "Deer", 40, "🦌", "#85534b", "사슴"],
  ["turtle", "Turtle", 40, "🐢", "#327c79", "거북이"],
  ["fish", "Fish", 25, "🐟", "#376c9c", "물고기"],
  ["squirrel", "Squirrel", 95, "🐿️", "#975622", "다람쥐"],
  ["elephant", "Elephant", 100, "🐘", "#5962a1", "코끼리"],
  ["grapes", "Grapes", 5, "🍇", "#6a408d", "포도"],
  ["apple", "Apple", 5, "🍎", "#b2363a", "사과"],
  ["banana", "Banana", 10, "🍌", "#936634", "바나나"],
  ["pizza", "Pizza", 20, "🍕", "#98373e", "피자"],
  ["cake", "Cake", 35, "🍰", "#ab487c", "케이크"],
  ["coffee", "Coffee", 50, "☕", "#69443c", "커피"],
  ["milk", "Milk", 15, "🥛", "#4d6cb2", "우유"],
  ["bread", "Bread", 20, "🍞", "#a36031", "빵"],
  ["choco", "Chocolate", 25, "🍫", "#6c3737", "초콜릿"],
  ["peachcard", "Peach", 15, "🍑", "#bf5266", "복숭아"],
  ["bubble", "Soap", 15, "🧼", "#34798a", "비누"],
])
const palettes = [
  "Citrus grove",
  "Apricot jam",
  "Persimmon",
  "Scarlet dusk",
  "Red velvet",
  "Mulberry",
  "Wild rose",
  "Pink lemonade",
  "Lotus pond",
  "Lavender mist",
  "Lilac milk",
  "Blueberry",
  "Amethyst",
  "Cosmic violet",
  "Dusk",
  "Deep space",
  "Han River",
  "Denim",
  "Winter sky",
  "Glacier",
  "Jeju coast",
  "Lagoon",
  "Robin’s egg",
  "Celadon",
  "Mint tea",
  "Emerald",
  "Bamboo",
  "Matcha milk",
  "Olive grove",
  "Lime zest",
  "Moss garden",
  "Ginkgo",
  "Sandstone",
  "Caramel",
  "Cocoa",
  "Copper",
]
const frames = [
  "Pine cabin",
  "Desert bronze",
  "Peach velvet",
  "Red silk",
  "Festival lights",
  "Plum blossom",
  "Rose quartz",
  "Candy stripe",
  "Lotus",
  "Violet mist",
  "Lilac ribbons",
  "Grape jelly",
  "Prism",
  "Galaxy",
  "Dusk clouds",
  "Star trail",
  "Blue porcelain",
  "Denim patch",
  "Snow globe",
  "Ice palace",
  "Ocean pearl",
  "Turquoise tile",
  "Sky ribbon",
  "Celadon tile",
  "Mint glass",
  "Emerald cut",
  "Bamboo grove",
  "Green velvet",
  "Olive leaf",
  "Citrus pop",
  "Forest moss",
  "Ginkgo leaf",
  "Sand castle",
  "Maple trim",
  "Dark espresso",
  "Copper tubing",
]
const hues = [
  38, 25, 15, 6, 350, 333, 341, 325, 312, 290, 276, 249, 266, 257, 233, 224, 213, 208, 203, 193, 198, 183,
  178, 166, 159, 148, 127, 104, 83, 69, 94, 48, 35, 31, 18, 20,
]
for (const [i, hue] of hues.entries()) {
  const tint =
    "hsl(" +
    hue +
    " " +
    (i % 2 ? 58 : 73) +
    "% " +
    (hue >= 42 && hue < 195 ? (i % 2 ? 23 : 21) : i % 3 === 0 ? 27 : i % 3 === 1 ? 32 : 24) +
    "%)"
  const price = [5, 10, 15, 25, 35, 50, 75, 95, 120][i % 9]
  items.push({
    id: "palette" + i,
    name: palettes[i],
    price,
    category: "Themes",
    slot: "theme",
    tint,
    icon: ["petals", "stars", "stripes", "dots", "waves", "tiles"][i % 6],
  })
  items.push({
    id: "case" + i,
    name: frames[i],
    price,
    category: "Displays",
    slot: "shelf",
    tint,
    icon: String(i % 9),
  })
}
const props = [
  "Succulent",
  "Daisies",
  "Cherry tree",
  "Mushroom garden",
  "Palm tree",
  "Lavender pot",
  "Desert rose",
  "Potted fern",
  "Snowy pine",
  "Terrarium",
  "Pencil cup",
  "Storybook",
  "Matcha cake",
  "Bubble tea",
  "Record player",
  "Gift box",
  "Sketch pad",
  "Retro TV",
  "Blue teapot",
  "Star lamp",
  "Rocket",
  "Snowman",
  "Robot",
  "Desk fan",
  "Reading light",
  "Mini castle",
]
for (const [i, name] of props.entries())
  items.push({
    id: "prop" + i,
    name,
    category: "Room",
    slot: i < 10 ? "plant" : i < 19 ? "books" : "lamp",
    price: [5, 15, 30, 55, 85, 120][i % 6],
  })
export const additions = items
