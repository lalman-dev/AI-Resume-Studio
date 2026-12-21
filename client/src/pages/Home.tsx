import Feature from "../components/feature/Feature";
import Footer from "../components/footer/Footer";
import Banner from "../components/home/Banner";
import Hero from "../components/home/Hero";
import Testimonial from "../components/testimonial/Testimonial";
const Home = () => (
  <>
    <Banner />
    <Hero />
    <section id="approach" className="workflow-band">
      <div className="workflow-inner">
        <div>
          <div className="eyebrow" style={{ color: "var(--lime)" }}>
            A simple, considered process
          </div>
          <h2>From blank page to next opportunity.</h2>
          <p>
            Bring what you have. Shape what matters. Leave with a document that
            feels ready to represent you.
          </p>
        </div>
        <div className="workflow-steps">
          <div className="workflow-step">
            <span>01</span>
            <h3>Bring your story</h3>
            <p>Start fresh or upload an existing resume to build from.</p>
          </div>
          <div className="workflow-step">
            <span>02</span>
            <h3>Find the shape</h3>
            <p>Organise your experience in a layout that fits your goals.</p>
          </div>
          <div className="workflow-step">
            <span>03</span>
            <h3>Refine with AI</h3>
            <p>Get focused suggestions while keeping every detail truthful.</p>
          </div>
          <div className="workflow-step">
            <span>04</span>
            <h3>Make your move</h3>
            <p>Export a polished document and put your best foot forward.</p>
          </div>
        </div>
      </div>
    </section>
    <Feature />
    <Testimonial />
    <Footer />
  </>
);
export default Home;
