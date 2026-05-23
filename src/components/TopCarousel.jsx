import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'

const TopCarousel = () => {
  const slides = [
    {
      image: 'https://images.pexels.com/photos/7792868/pexels-photo-7792868.jpeg',
      badge: 'Revenue Driven',
      title: 'Maximize Revenue With Expert RCM Solutions',
      text: 'Faster reimbursements, fewer denials, full transparency.'
    },
    {
      image: 'https://images.pexels.com/photos/7988688/pexels-photo-7988688.jpeg',
      badge: 'HIPAA Compliant',
      title: 'Comprehensive Medical Billing & RCM Services',
      text: 'Improve cash flow, reduce denials, and focus on patient care.'
    }
  ]

  return (
    <section className="top-carousel-section">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="top-carousel"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide
            key={idx}
            className="slide-bg"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="overlay"></div>
            <div className="container h-100">
              <div className="row h-100 align-items-center">
                <div className="col-lg-7 text-white">
                  <span className="badge-pill">{slide.badge}</span>
                  <h1 className="carousel-title">{slide.title}</h1>
                  <p className="carousel-text">{slide.text}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default TopCarousel
