type Testimonial = { quote: string; author: string; company: string };

export default function Testimonials({ entries = [] }: { entries?: Testimonial[] }) {
  if (!entries.length) return null;
  return (
    <section className="container-custom section-padding">
      <h2 className="text-3xl font-bold">Depoimentos</h2>
      {entries.map(({ quote, author, company }) => (
        <figure key={author + company} className="mt-6">
          <blockquote>{quote}</blockquote>
          <figcaption>{author} · {company}</figcaption>
        </figure>
      ))}
    </section>
  );
}
