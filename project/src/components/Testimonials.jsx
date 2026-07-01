import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote: "I never thought my CV could look this professional. Within weeks, I landed interviews and felt confident walking into them.",
    author: 'Satisfied Candidate',
    role: 'Candidate',
    type: 'candidate',
  },
  {
    id: 2,
    quote: "Working with Lumar Careers was seamless. They prepared candidates who were not only qualified but ready to add value from day one.",
    author: 'HR Manager',
    role: 'Partner Organization',
    type: 'employer',
  },
  {
    id: 3,
    quote: "The training sessions gave me confidence I didn't know I had. I walked into the job market prepared, and it made all the difference.",
    author: 'Placed Candidate',
    role: 'Candidate',
    type: 'candidate',
  },
  {
    id: 4,
    quote: "Transparent, professional, and impactful - that's how I'd describe their work. We've seen real results with the talent they've prepared.",
    author: 'Company Director',
    role: 'Partner Organization',
    type: 'employer',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials" ref={ref}>
      <div className="testimonials__container container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
        >
          <span className="testimonials__tag">What Our Clients Say</span>
          <h2 className="testimonials__title">
            Voices of
            <span className="testimonials__title-gradient"> Success</span>
          </h2>
          <p className="testimonials__description">
            The numbers tell our story, but the voices of those we've helped show the heart behind
            our work.
          </p>
        </motion.div>

        <div className="testimonials__grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="testimonials__featured"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
            >
              <div className="testimonials__featured-content">
                <div className="testimonials__featured-badge">
                  {testimonials[activeIndex].type === 'candidate' ? 'Candidate' : 'Employer'}
                </div>
                <blockquote className="testimonials__featured-quote">
                  &ldquo;{testimonials[activeIndex].quote}&rdquo;
                </blockquote>
                <div className="testimonials__featured-author">
                  <cite className="testimonials__featured-name">
                    {testimonials[activeIndex].author}
                  </cite>
                  <span className="testimonials__featured-role">
                    {testimonials[activeIndex].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="testimonials__list">
            {testimonials.map((t, index) => (
              <motion.button
                key={t.id}
                className={`testimonials__item ${index === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="testimonials__item-content">
                  <span className="testimonials__item-author">{t.author}</span>
                  <span className="testimonials__item-role">{t.role}</span>
                </div>
                <div className={`testimonials__item-indicator ${index === activeIndex ? 'active' : ''}`} />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testimonials__dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
