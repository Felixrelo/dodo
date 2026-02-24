import { Star } from "lucide-react";
import brandConfig from "@/brand.json";

const defaultReviews = [
  { author: "Lukas M.", rating: 5, text: "Der Umzug mit DODO war schnell und stressfrei. Freundliches Team, tolle Arbeit und unschlagbare Preise. Kann ich nur weiterempfehlen!", date: "vor 2 Wochen" },
  { author: "Anna K.", rating: 5, text: "Haben schon mehrere Umzüge und Entrümpelungen mit Dodo gemacht. Beeindruckt von der Fairness der Kosten sowie der Spontanität und immer freundlichen Art des Chefs und der Mitarbeiter.", date: "vor 1 Monat" },
  { author: "Stefan R.", rating: 5, text: "Die Professionalität und Effizienz haben mich beeindruckt. Alles wurde sorgfältig verpackt und transportiert. Insgesamt eine rundum gelungene Erfahrung!", date: "vor 3 Wochen" },
];

export function Reviews() {
  const googleReviewsUrl = brandConfig.links?.googleReviews || "#";
  const reviewsConfig = (brandConfig as any).reviews;
  const averageRating = reviewsConfig?.averageRating || 5.0;
  const totalReviews = reviewsConfig?.totalReviews || 31;
  const reviews = reviewsConfig?.items || defaultReviews;

  return (
    <section id="reviews" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[1,2,3,4,5].map((i) => <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />)}
            </div>
            <span className="text-2xl font-bold text-white">{averageRating}</span>
            <span className="text-gray-500">/ 5</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Was unsere Kunden sagen</h2>
          <p className="text-lg text-gray-400">{totalReviews} zufriedene Kunden auf Google</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {reviews.slice(0, 3).map((review: any, i: number) => (
            <div key={i} className="bg-[#1a1a1a] rounded-xl p-6 border border-white/10">
              <div className="flex mb-3">
                {[1,2,3,4,5].map((s) => <Star key={s} className={`h-4 w-4 ${s <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}`} />)}
              </div>
              <p className="text-gray-300 mb-4">"{review.text}"</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white">{review.author}</span>
                <span className="text-gray-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-white">
            <span>Alle Bewertungen auf Google ansehen</span>
            <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
