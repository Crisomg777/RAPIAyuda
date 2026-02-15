import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [{
    name: 'María González',
    location: 'Ciudad de México',
    rating: 5,
    text: 'Increíble servicio. Necesitaba dinero urgente para una emergencia y en menos de 10 minutos ya tenía la aprobación. ¡Totalmente recomendado!',
    image: 'https://ui-avatars.com/api/?name=Maria+Gonzalez&background=10B981&color=fff&size=128'
  }, {
    name: 'Carlos Ramírez',
    location: 'Guadalajara',
    rating: 5,
    text: 'El proceso es súper sencillo y rápido. Sin complicaciones ni papeleo interminable. La mejor opción para préstamos personales.',
    image: 'https://ui-avatars.com/api/?name=Carlos+Ramirez&background=2563EB&color=fff&size=128'
  }, {
    name: 'Ana Martínez',
    location: 'Monterrey',
    rating: 5,
    text: 'Me sorprendió la rapidez del servicio. Firmé digitalmente desde mi celular y el dinero llegó el mismo día. Excelente atención al cliente.',
    image: 'https://ui-avatars.com/api/?name=Ana+Martinez&background=10B981&color=fff&size=128'
  }];
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);
  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };
  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
  };
  return <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Cientos de personas confían en nosotros</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div key={currentIndex} initial={{
            opacity: 0,
            x: 100
          }} animate={{
            opacity: 1,
            x: 0
          }} exit={{
            opacity: 0,
            x: -100
          }} transition={{
            duration: 0.5
          }} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="w-20 h-20 rounded-full mb-6 shadow-lg" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => <Star key={i} className="w-6 h-6 fill-green-500 text-green-500" />)}
                </div>

                <p className="text-lg md:text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </p>

                <div>
                  <p className="font-bold text-xl text-gray-900">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button onClick={goToPrevious} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white hover:bg-gray-100 text-gray-800 p-3 rounded-full shadow-lg transition-all transform hover:scale-110" aria-label="Previous testimonial">
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button onClick={goToNext} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white hover:bg-gray-100 text-gray-800 p-3 rounded-full shadow-lg transition-all transform hover:scale-110" aria-label="Next testimonial">
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-green-500 w-8' : 'bg-gray-300'}`} aria-label={`Go to testimonial ${index + 1}`} />)}
          </div>
        </div>
      </div>
    </section>;
};
export default TestimonialsCarousel;