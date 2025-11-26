import Card from "./Card";
import card1 from "@/assets/card-1.jpg";
import card2 from "@/assets/card-2.jpg";
import card3 from "@/assets/card-3.jpg";
import card4 from "@/assets/card-4.jpg";
import card5 from "@/assets/card-5.jpg";
import card6 from "@/assets/card-6.jpg";

const cardData = [
  {
    id: 1,
    image: card1,
    title: "Modern Workspace",
    description: "A clean and minimalist workspace designed for productivity and creativity with natural lighting."
  },
  {
    id: 2,
    image: card2,
    title: "Digital Design",
    description: "Abstract geometric patterns that showcase modern design principles and vibrant color palettes."
  },
  {
    id: 3,
    image: card3,
    title: "Mountain Views",
    description: "Breathtaking mountain landscapes captured during golden hour, perfect for nature enthusiasts."
  },
  {
    id: 4,
    image: card4,
    title: "Urban Architecture",
    description: "Contemporary architecture featuring sleek glass facades and modern building design elements."
  },
  {
    id: 5,
    image: card5,
    title: "Tropical Paradise",
    description: "Pristine beaches with crystal-clear waters and swaying palm trees, the ultimate vacation destination."
  },
  {
    id: 6,
    image: card6,
    title: "City Lights",
    description: "Dynamic urban nightscapes with bokeh effects capturing the energy of city life after dark."
  }
];

const CardGallery = () => {
  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center animate-fade-up">
          <h2 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
            Discover Our Gallery
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore our curated collection of stunning visuals and inspiring designs
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cardData.map((card, index) => (
            <div
              key={card.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card
                image={card.image}
                title={card.title}
                description={card.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardGallery;
