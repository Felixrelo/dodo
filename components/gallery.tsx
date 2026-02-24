import Image from "next/image";

const galleryImages = [
  { src: "/images/boxes-inside-a-vehicle-5025512.jpeg", alt: "Umzugswagen beladen" },
  { src: "/images/boxes-leaning-on-cardboard-box-twwiq9mxprg.jpeg", alt: "Umzugskartons bereit" },
  { src: "/images/photo-of-an-abandoned-workspace-3359003.jpeg", alt: "Büroumzug" },
  { src: "/images/white-concrete-pillar-220506.jpeg", alt: "Neues Gebäude" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Unsere Arbeit</h2>
          <p className="text-lg text-gray-600">Einblicke in unsere tägliche Arbeit.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div key={index} className={`relative rounded-xl overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <div className={`relative ${index === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
