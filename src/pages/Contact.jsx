import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Instagram, Youtube, Music, Spotify } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const socialLinks = [
    { name: 'VK', icon: Music, url: '#', label: 'ВКонтакте' },
    { name: 'Telegram', icon: Send, url: '#', label: 'Telegram' },
    { name: 'YouTube', icon: Youtube, url: '#', label: 'YouTube' },
    { name: 'Spotify', icon: Spotify, url: '#', label: 'Spotify' }
  ]

  const contacts = [
    {
      icon: Mail,
      label: 'EMAIL',
      value: 'hello@notnormal.band',
      href: 'mailto:hello@notnormal.band'
    },
    {
      icon: Phone,
      label: 'ТЕЛЕФОН',
      value: '+7 (999) 000-00-00',
      href: 'tel:+79990000000'
    },
    {
      icon: MapPin,
      label: 'ЛОКАЦИЯ',
      value: 'Москва, Россия',
      href: null
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center relative px-4 overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-neon-blue/10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative z-10"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 glitch-text" data-text="КОНТАКТЫ">
            <span className="neon-glow">КОНТАКТЫ</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Свяжись с нами. Мы читаем все сообщения.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl font-bold mb-6 text-neon-red">НАПИСАТЬ НАМ</h2>
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-grunge-gray p-8 border-2 border-neon-blue text-center"
                >
                  <Send className="w-16 h-16 text-neon-blue mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold mb-2">СПАСИБО!</h3>
                  <p className="text-gray-400">Мы получили твоё сообщение и ответим в ближайшее время.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold mb-2 text-gray-300">
                      ИМЯ *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-bg border border-gray-700 focus:border-neon-red outline-none transition-colors text-white"
                      placeholder="Как к тебе обращаться?"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold mb-2 text-gray-300">
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-bg border border-gray-700 focus:border-neon-red outline-none transition-colors text-white"
                      placeholder="tvoj@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold mb-2 text-gray-300">
                      ТЕМА
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-bg border border-gray-700 focus:border-neon-red outline-none transition-colors text-white"
                    >
                      <option value="">Выбери тему</option>
                      <option value="booking">Букинг концертов</option>
                      <option value="press">Пресса / Интервью</option>
                      <option value="collab">Коллаборация</option>
                      <option value="fan">Просто хочу сказать привет</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold mb-2 text-gray-300">
                      СООБЩЕНИЕ *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-dark-bg border border-gray-700 focus:border-neon-red outline-none transition-colors text-white resize-none"
                      placeholder="Расскажи, что у тебя на уме..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-rock w-full py-4 bg-neon-red text-white font-bold text-lg flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    ОТПРАВИТЬ
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Info & Social */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Direct Contacts */}
              <div>
                <h2 className="font-display text-3xl font-bold mb-6 text-neon-blue">ПРЯМАЯ СВЯЗЬ</h2>
                <div className="space-y-6">
                  {contacts.map((contact) => (
                    <motion.a
                      key={contact.label}
                      href={contact.href}
                      whileHover={{ x: 10 }}
                      className={`flex items-start space-x-4 p-4 bg-grunge-gray border-l-4 border-neon-red hover:border-neon-blue transition-colors ${!contact.href ? 'cursor-default' : ''}`}
                    >
                      <contact.icon className="w-8 h-8 text-neon-red mt-1" />
                      <div>
                        <span className="block text-xs text-gray-500 font-bold">{contact.label}</span>
                        <span className="text-lg text-white">{contact.value}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h2 className="font-display text-3xl font-bold mb-6 text-accent-purple">МЫ В СОЦСЕТЯХ</h2>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-6 bg-grunge-gray border border-gray-700 hover:border-neon-blue text-center group"
                    >
                      <social.icon className="w-8 h-8 text-gray-400 group-hover:text-neon-blue mx-auto mb-2 transition-colors" />
                      <span className="block text-sm font-bold text-gray-300 group-hover:text-white">
                        {social.label}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Booking Info */}
              <div className="bg-gradient-to-br from-neon-red/10 to-accent-purple/10 p-6 border border-neon-red/30">
                <h3 className="font-display text-xl font-bold mb-4 text-neon-red">БУКИНГ КОНЦЕРТОВ</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Для организации концерта пишите на booking@notnormal.band или звоните нашему менеджеру.
                </p>
                <a
                  href="mailto:booking@notnormal.band"
                  className="text-neon-blue hover:text-neon-red font-bold transition-colors"
                >
                  booking@notnormal.band →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              <span className="neon-glow-blue">ПОДПИШИСЬ НА РАССЫЛКУ</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Узнавай первым о новых релизах, концертах и эксклюзивном мерче. 
              Никакого спама, только музыка.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="tvoj@email.com"
                className="flex-1 px-6 py-4 bg-dark-bg border border-gray-700 focus:border-neon-red outline-none transition-colors text-white"
              />
              <button
                type="submit"
                className="btn-rock px-8 py-4 bg-neon-red text-white font-bold whitespace-nowrap"
              >
                ПОДПИСАТЬСЯ
              </button>
            </form>
            
            <p className="text-gray-500 text-xs mt-4">
              Подписываясь, вы соглашаетесь с политикой конфиденциальности
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            <span className="neon-glow">ЧАСТЫЕ ВОПРОСЫ</span>
          </motion.h2>

          <div className="space-y-4">
            {[
              {
                q: 'Как пригласить группу на концерт?',
                a: 'Напишите на booking@notnormal.band с указанием даты, площадки и города. Мы рассмотрим ваше предложение и свяжемся для обсуждения деталей.'
              },
              {
                q: 'Можно ли использовать вашу музыку в видео?',
                a: 'Да, но пожалуйста согласуйте это заранее через форму связи. Для коммерческих проектов условия обсуждаются индивидуально.'
              },
              {
                q: 'Где купить мерч с доставкой в другой город?',
                a: 'Весь наш мерч доступен в разделе МЕРЧ на этом сайте. Отправляем по всей России и странам СНГ.'
              },
              {
                q: 'Будет ли новый альбом в этом году?',
                a: 'Следите за новостями в соцсетях! Мы уже работаем над новым материалом и скоро всё анонсируем.'
              }
            ].map((item, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-grunge-gray p-6 border-l-4 border-neon-red open:border-neon-blue"
              >
                <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <span className="text-neon-red group-open:rotate-45 transition-transform text-2xl">+</span>
                </summary>
                <p className="text-gray-400 mt-4 pl-4 border-l-2 border-gray-700">
                  {item.a}
                </p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
