import { Ban } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";

const MENU_BG =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80";

type Category = "All" | "Coffee" | "Beverages" | "Snacks" | "Food";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  category: Category;
  image: string;
  isVeg: boolean;
}

const menuItems: MenuItem[] = [
  // Coffee
  {
    name: "Espresso",
    desc: "Classic double shot espresso, strong and bold — the purist's choice.",
    price: "₹80",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Cappuccino",
    desc: "Rich espresso with velvety steamed milk foam on top.",
    price: "₹130",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Cold Coffee",
    desc: "Chilled smooth brew topped with lush whipped cream.",
    price: "₹150",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Cafe Latte",
    desc: "Smooth espresso blended with silky steamed milk.",
    price: "₹140",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Signature Cold Coffee",
    desc: "Our house blend cold brew with a touch of vanilla cream.",
    price: "₹180",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1523094406737-9ae38ce0b72f?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  // Beverages
  {
    name: "Masala Chai Latte",
    desc: "Authentic Indian chai with a modern latte twist — warm and spiced.",
    price: "₹120",
    category: "Beverages",
    image:
      "https://images.unsplash.com/photo-1578020190125-f4f7c18bc9cb?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Mango Smoothie",
    desc: "Fresh Alphonso mango blended with creamy yogurt — tropical bliss.",
    price: "₹160",
    category: "Beverages",
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a90a3dc9?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Fresh Lime Soda",
    desc: "Zesty fresh lime with sparkling soda — sweet, salty, or mixed.",
    price: "₹90",
    category: "Beverages",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Oreo Milkshake",
    desc: "Creamy blended Oreo milkshake with a dollop of whipped cream.",
    price: "₹170",
    category: "Beverages",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Watermelon Juice",
    desc: "Chilled fresh watermelon juice — seasonal and refreshing.",
    price: "₹100",
    category: "Beverages",
    image:
      "https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  // Snacks
  {
    name: "Grilled Sandwich",
    desc: "Loaded with fresh veggies and melted cheese on golden sourdough.",
    price: "₹160",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Vada Pav",
    desc: "Classic Mumbai street-style vada pav with tangy chutneys.",
    price: "₹60",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "French Fries",
    desc: "Crispy golden fries served with house dipping sauce.",
    price: "₹120",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Nachos with Salsa",
    desc: "Crunchy seasoned nachos with vibrant fresh salsa and sour cream.",
    price: "₹140",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Cheese Toast",
    desc: "Thick-cut bread loaded with gooey melted cheese — ultimate comfort.",
    price: "₹110",
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  // Food
  {
    name: "Paneer Wrap",
    desc: "Grilled spiced paneer in a soft herbed wrap with fresh greens.",
    price: "₹180",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Veg Burger",
    desc: "Juicy vegetable patty in a brioche bun with all the fixings.",
    price: "₹160",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Pasta Arrabbiata",
    desc: "Penne tossed in a bold spicy tomato sauce with fresh herbs.",
    price: "₹200",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Chocolate Brownie",
    desc: "Warm fudgy brownie served with a scoop of vanilla ice cream.",
    price: "₹150",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
  {
    name: "Pancake Stack",
    desc: "Fluffy buttermilk pancakes stacked high with maple syrup and butter.",
    price: "₹170",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=400&q=80",
    isVeg: true,
  },
];

const categories: Category[] = ["All", "Coffee", "Beverages", "Snacks", "Food"];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${MENU_BG})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/60"
          aria-hidden="true"
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-cafe-gold/80 mb-3">
            Cafe Carissa
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cafe-gold">
            Our Menu
          </h1>
          <p className="font-sans text-cafe-offwhite/80 mt-3 text-sm">
            100% Vegetarian
          </p>
        </div>
      </section>

      {/* No Delivery Notice */}
      <div className="bg-cafe-peach py-3 px-4">
        <div className="container-cafe flex items-center justify-center gap-2 text-center">
          <Ban
            size={15}
            className="text-cafe-dark shrink-0"
            aria-hidden="true"
          />
          <p className="font-sans font-semibold text-cafe-dark text-sm">
            Dine-in &amp; Takeaway Only — No Home Delivery
          </p>
        </div>
      </div>

      {/* Sticky Filter Tabs */}
      <div className="sticky top-[72px] z-40 bg-cafe-cream/95 backdrop-blur-md border-b border-cafe-gold/15 shadow-xs">
        <div className="container-cafe">
          <div
            className="flex items-center gap-2 overflow-x-auto py-4"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-200 whitespace-nowrap min-h-[44px] ${
                  activeCategory === cat
                    ? "bg-cafe-gold border-cafe-gold text-cafe-dark"
                    : "border-cafe-gold/40 text-cafe-dark/70 hover:border-cafe-gold hover:text-cafe-dark"
                }`}
                data-ocid={`menu.${cat.toLowerCase()}.tab`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="section-padding bg-cafe-cream">
        <div className="container-cafe">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filtered.map((item, i) => (
              <motion.article
                key={item.name}
                variants={itemVariants}
                className="menu-card"
                data-ocid={`menu.item.${i + 1}`}
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.category}`}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-white ${
                      item.isVeg ? "bg-green-500" : "bg-red-500"
                    }`}
                    title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                    aria-label={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                  />
                  <span
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent h-12"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-serif text-base font-bold text-cafe-dark leading-tight">
                      {item.name}
                    </h3>
                    <span className="font-sans font-bold text-cafe-gold text-base shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-cafe-dark/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16" data-ocid="menu.empty_state">
              <p className="font-serif text-2xl text-cafe-dark/40">
                Nothing here yet
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
