import { motion } from 'framer-motion'
import { Calendar, MapPin, Ticket, ExternalLink } from 'lucide-react'

const Tours = () => {
  const concerts = [
    {
      id: 1,
      date: '2024-11-15',
      city: 'Москва',
      venue: 'Клуб "16 Тонн"',
      status: 'available',
      ticketLink: '#'
    },
    {
      id: 2,
      date: '2024-11-22',
      city: 'Санкт-Петербург',
      venue: 'Aurora Hall',
      status: 'available',
      ticketLink: '#'
    },
    {
      id: 3,
      date: '2024-12-05',
      city: 'Екатеринбург',
      venue: 'Свобода',
      status: 'limited',
      ticketLink: '#'
    },
    {
      id: 4,
      date: '2024-12-12',
      city: 'Новосибирск',
      venue: 'Подземка',
      status: 'soldout',
      ticketLink: null
    },
    {
      id: 5,
      date: '2025-01-20',
      city: 'Казань',
      venue: 'Big Twin Arena',
      status: 'available',
      ticketLink: '#'
    },
    {
      id: 6,
      date: '2025-02-14',
      city: 'Нижний Новгород',
      venue: 'Milky Way',
      status: 'available',
      ticketLink: '#'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'text-neon-blue'
      case 'limited':
        return 'text-neon-red'
      case 'soldout':
        return 'text-gray-500'
      default:
        return 'text-gray-300'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'В ПРОДАЖЕ'
      case 'limited':
        return 'ОСТАЛОСЬ МАЛО'
      case 'soldout':
        return 'SOLD OUT'
      default:
        return ''
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const day = date.getDate()
    const month = date.toLocaleDateString('ru-RU', { month: 'long' })
    const weekday = date.toLocaleDateString('ru-RU', { weekday: 'short' })
    return { day, month, weekday }
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center relative px-4 overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-neon-red/10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative z-10"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 glitch-text" data-text="ТУРЫ">
            <span className="neon-glow">ТУРЫ 2024-2025</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Лови нас в своём городе. Живой звук. Чистая энергия.
          </p>
        </motion.div>
      </section>

      {/* Concerts List - Horizontal Scroll on Mobile */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="horizontal-scroll md:block">
            <div className="flex md:grid md:grid-cols-1 gap-4 min-w-max md:min-w-0">
              {concerts.map((concert, index) => {
                const { day, month, weekday } = formatDate(concert.date)
                
                return (
                  <motion.div
                    key={concert.id}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="bg-grunge-gray p-6 border-l-4 border-neon-red hover:border-neon-blue transition-colors min-w-[320px] md:min-w-0 flex md:flex-row flex-col md:items-center justify-between gap-4"
                  >
                    {/* Date */}
                    <div className="flex items-center space-x-4">
                      <div className="text-center bg-dark-bg p-4 border border-neon-red/30">
                        <span className="block text-3xl font-display font-bold text-neon-red">{day}</span>
                        <span className="block text-sm text-gray-400 uppercase">{month}</span>
                        <span className="block text-xs text-neon-blue">{weekday}</span>
                      </div>
                      
                      <div>
                        <h3 className="font-display text-2xl font-bold">{concert.city}</h3>
                        <div className="flex items-center text-gray-400 text-sm mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          {concert.venue}
                        </div>
                      </div>
                    </div>

                    {/* Status & CTA */}
                    <div className="flex items-center space-x-4">
                      <span className={`font-bold text-sm ${getStatusColor(concert.status)}`}>
                        {getStatusText(concert.status)}
                      </span>
                      
                      {concert.status !== 'soldout' ? (
                        <a
                          href={concert.ticketLink}
                          className="btn-rock flex items-center px-6 py-3 bg-neon-red text-white font-bold"
                        >
                          <Ticket className="w-5 h-5 mr-2" />
                          БИЛЕТЫ
                        </a>
                      ) : (
                        <button
                          disabled
                          className="px-6 py-3 bg-gray-700 text-gray-500 font-bold cursor-not-allowed"
                        >
                          SOLD OUT
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tour Poster / Visual */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            {/* Tour Poster Placeholder */}
            <motion.div
              whileHover={{ rotate: 2, scale: 1.02 }}
              className="aspect-[3/4] bg-gradient-to-br from-neon-red via-accent-purple to-dark-bg relative overflow-hidden flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-center p-8">
                <Calendar className="w-24 h-24 text-white/80 mx-auto mb-4" />
                <h3 className="font-display text-4xl font-bold text-white mb-2">TOUR 2024-2025</h3>
                <p className="text-white/70">ЭЛЕКТРИЧЕСКИЕ СНЫ</p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full border-8 border-white/10 m-4"></div>
            </motion.div>

            {/* Info */}
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                <span className="neon-glow-blue">НОВЫЙ ТУР</span>
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Мы отправляемся в большой тур с новым альбомом «Электрические сны». 
                Это будет не просто концерт — это полноценное шоу с новым светом, 
                звуком и специальной сет-лист-программой.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Вас ждут как новые треки, так и проверенные хиты из предыдущих альбомов. 
                Готовьте голосовые связки — будем петь вместе!
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-4">
                  <Calendar className="w-6 h-6 text-neon-red mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Даты тура</h4>
                    <p className="text-gray-400 text-sm">Ноябрь 2024 — Февраль 2025</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-neon-blue mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Города</h4>
                    <p className="text-gray-400 text-sm">Москва, СПб, Екатеринбург, Новосибирск, Казань, Н.Новгород</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Ticket className="w-6 h-6 text-accent-purple mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Билеты</h4>
                    <p className="text-gray-400 text-sm">От 1500₽ | VIP от 5000₽</p>
                  </div>
                </div>
              </div>

              <a
                href="#concerts"
                className="inline-block btn-rock px-8 py-4 bg-neon-blue text-dark-bg font-bold mt-4"
              >
                <ExternalLink className="inline-block w-5 h-5 mr-2" />
                ВЫБРАТЬ КОНЦЕРТ
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VIP Experience */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-8"
          >
            <span className="neon-glow">VIP EXPERIENCE</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'MEET & GREET',
                desc: 'Встреча с группой после концерта, фото, автографы'
              },
              {
                title: 'EARLY ENTRY',
                desc: 'Вход в клуб за 30 минут до начала для лучших мест'
              },
              {
                title: 'EXCLUSIVE MERCH',
                desc: 'Лимитированный мерч только для VIP-билетов'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-grunge-gray p-6 border-t-2 border-neon-blue"
              >
                <h3 className="font-display text-xl font-bold mb-2 text-neon-blue">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Tours
