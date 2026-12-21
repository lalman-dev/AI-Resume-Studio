import { motion } from "framer-motion";
const principles = [
  {
    title: "Clarity over cleverness",
    copy: "A recruiter should understand your strengths quickly. Structure and hierarchy make the important details easier to find.",
    tag: "01 / READABILITY",
  },
  {
    title: "Your experience stays yours",
    copy: "AI can help refine language and surface relevant details. It should never manufacture roles, skills or achievements.",
    tag: "02 / INTEGRITY",
  },
  {
    title: "One story, many directions",
    copy: "Keep a strong professional foundation, then tailor the emphasis to the opportunity in front of you.",
    tag: "03 / FLEXIBILITY",
  },
];
const Testimonial = () => (
  <section id="testimonial" className="section-wrap" style={{ paddingTop: 30 }}>
    <div className="section-heading">
      <div>
        <div className="eyebrow">The principles</div>
        <h2>
          Confidence comes
          <br />
          <em style={{ color: "var(--green)" }}>from clarity.</em>
        </h2>
      </div>
      <p>
        A good resume doesn't need inflated claims or decoration for its own
        sake. It needs a clear point of view and the details to support it.
      </p>
    </div>
    <div className="testimonial-grid">
      {principles.map((item, i) => (
        <motion.article
          key={item.title}
          className="quote-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="eyebrow" style={{ fontSize: 8 }}>
            {item.tag}
          </div>
          <h3
            style={{
              margin: "27px 0 13px",
              fontFamily: "var(--serif)",
              fontSize: 25,
              fontWeight: 400,
            }}
          >
            {item.title}
          </h3>
          <p
            style={{
              margin: 0,
              color: "#77776e",
              fontSize: 12,
              lineHeight: 1.85,
            }}
          >
            {item.copy}
          </p>
        </motion.article>
      ))}
    </div>
  </section>
);
export default Testimonial;
