import { FadeIn } from "../FadeIn";
import { Star, Quote, ThumbsUp } from "lucide-react";

type Review = {
  name: string;
  date: string;
  text: string;
  short?: boolean;
};

const reviews: Review[] = [
  {
    name: "Susan Moore Oakley",
    date: "March 2026",
    text: "Brilliant, efficient and informative.",
    short: true,
  },
  {
    name: "Markus Wahl",
    date: "September 2023",
    text: "After a rewiring disaster from the previous electrician on a full house renovation, Taylor has been out to our property several times - and every time it's been a pleasure. We'll always reach out to him for future work, and have already contracted him for the full panel and extension.",
  },
  {
    name: "Lisa Machay",
    date: "July 2023",
    text: "Taylor has just finished a full rewire on our house. It's old, so it wasn't the easiest of jobs - but he was brilliant. Arrived when he said, worked hard all day, fantastic job at a great price. I wouldn't use anyone else.",
  },
  {
    name: "Tracy Hatton",
    date: "June 2023",
    text: "Professional, really helpful, and a brilliant electrician. Installed three ceiling fans - some of which needed extra work to fit. He knows exactly what he's doing and works extremely hard. Highly recommended.",
  },
  {
    name: "Bob Lamb",
    date: "June 2023",
    text: "Called to the house to sort a problem with my water heater. Arrived on time, fixed it quickly, at a reasonable cost. Highly recommend.",
    short: true,
  },
  {
    name: "Paul Cheetham",
    date: "May 2023",
    text: "Great work, communication and punctuality - which is rare! Highest recommendation for all electrical work.",
    short: true,
  },
  {
    name: "Chanelle Clark",
    date: "April 2023",
    text: "Installed internal and external lights and sockets at my parents' house. Very pleased with his work and would highly recommend - polite, professional and a fair price.",
  },
  {
    name: "Claire Barnes",
    date: "July 2022",
    text: "Excellent job installing my oven and adding new sockets to the conservatory. Turned up when he said he would, did a good job, at a fair price. Would highly recommend.",
  },
  {
    name: "Melvill Medcalf",
    date: "July 2022",
    text: "Taylor came to do all our electrics. Got straight on with it and it was a big job. Very friendly and professional, treated our home with the utmost respect. Prices are great - I'd definitely use him again.",
  },
  {
    name: "Beverly Ryan",
    date: "March 2022",
    text: "Fast and efficient service, reliable and pleasant. Diagnosed the fault and rectified it immediately. Would highly recommend and will use again.",
    short: true,
  },
];

function StarRow({ size = "w-4 h-4" }: { size?: string }) {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size} fill-amber-400 text-amber-400`} strokeWidth={1.5} />
      ))}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white p-7 md:p-8 rounded-2xl border border-border hover:border-teal-mid hover:shadow-md transition-all relative break-inside-avoid mb-6">
      <Quote
        className="absolute top-6 right-6 w-9 h-9 text-teal-pale"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <StarRow />
      <p className="text-text-body leading-relaxed my-5 relative z-10 text-[15px]">
        {review.text}
      </p>
      <div className="pt-5 border-t border-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-teal-pale flex items-center justify-center text-teal-deep font-semibold text-sm shrink-0">
          {initials(review.name)}
        </div>
        <div className="min-w-0">
          <div className="font-medium text-text-body text-sm truncate">{review.name}</div>
          <div className="text-xs text-text-muted">{review.date}</div>
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section className="bg-ivory py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-mid font-medium uppercase tracking-wide text-sm mb-4 block">
            What clients say
          </span>
          <h2 className="mb-6">100% recommend</h2>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-border shadow-sm mb-6">
            <StarRow size="w-5 h-5" />
            <span className="text-sm font-medium text-text-body">
              Based on {reviews.length} Facebook reviews
            </span>
          </div>
          <p className="text-lg text-text-muted">
            Homes and businesses across the Vega Baja keep coming back - and sending friends.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-text-muted">
            <ThumbsUp className="w-4 h-4 text-sage" strokeWidth={2} />
            <span>Reviews collected on Facebook - every one verified by a real client.</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
