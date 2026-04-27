import { motion } from 'framer-motion'
import { Music, Mic, Guitar, Drumstick } from 'lucide-react'

const About = () => {
  const members = [
    {
      name: 'Алекс "Шторм"',
      role: 'Вокал / Гитара',
      icon: Mic,
      bio: 'Основатель группы. Пишет тексты о том, что действительно важно.'
    },
    {
      name: 'Макс "Бас"',
      role: 'Бас-гитара',
      icon: Guitar,
      bio: 'Создаёт тот самый жирный звук, от которого дрожат стены.'
    },
    {
      name: 'Дима "Гром"',
      role: 'Ударные',
      icon: Drumstick,
      bio: 'Ритм-секция в чистом виде. Играет так, будто барабаны ему должны.'
    },
    {
      name: 'Катя "Искра"',
      role: 'Соло-гитара',
      icon: Music,
      bio: 'Её соло режут воздух как бритва. Виртуоз с характером.'
    }
  ]

  const timeline = [
    { year: '2019', event: 'Образование группы в гараже Алекса' },
    { year: '2020', event: 'Первый EP "Ненормальные"' },
    { year: '2021', event: 'Дебютный альбом "Разбитые ноты"' },
    { year: '2022', event: 'Первый большой тур по России' },
    { year: '2023', event: 'Фестивальное лето: Park Live, Nashestvie' },
    { year: '2024', event: 'Новый альбом "Электрические сны"' }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6 glitch-text"
            data-text="О ГРУППЕ"
          >
            <span className="neon-glow">О ГРУППЕ</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto"
          >
            Мы не нормальные. И это нормально.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-neon-red">
              НАША ИСТОРИЯ
            </h2>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                Всё началось в 2019 году в обычном гараже на окраине города. Алекс собрал старых друзей 
                и сказал: «Давайте сделаем что-то настоящее». Без пафоса, без компромиссов — только чистая энергия рока.
              </p>
              <p>
                Название «Нот Нормал» родилось случайно. Кто-то из соседей пожаловался, что мы 
                «не нормально» громко играем. А мы взяли и сделали это нашим манифестом. 
                Потому что быть нормальным — скучно. Быть «нот нормал» — наше кредо.
              </p>
              <p>
                За пять лет мы прошли путь от гаражных репетиций до больших фестивалей. 
                Но главное не изменилось: мы всё ещё играем ту музыку, которую хотим играть. 
                Без оглядки на тренды и ожидания.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Members Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            <span className="neon-glow-blue">СОСТАВ ГРУППЫ</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-grunge-gray p-6 border-t-2 border-neon-red hover:border-neon-blue transition-colors group"
              >
                <member.icon className="w-12 h-12 text-neon-red mb-4 group-hover:text-neon-blue transition-colors" />
                <h3 className="font-display text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-neon-blue text-sm mb-4">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            <span className="neon-glow">ХРОНИКА СОБЫТИЙ</span>
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-neon-red/50 transform md:-translate-x-1/2"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-8 ${index % 2 === 0 ? 'md:text-right md:pr-8 md:ml-0 md:mr-auto md:w-1/2' : 'md:text-left md:pl-8 md:ml-auto md:w-1/2'} pl-8 md:pl-0`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-auto md:right-0 top-1 w-4 h-4 bg-neon-red rounded-full transform md:translate-x-1/2 md:-right-2 border-4 border-dark-bg"></div>
                
                <div className="bg-grunge-gray p-4 border-l-2 md:border-l-0 md:border-r-2 border-neon-red hover:border-neon-blue transition-colors">
                  <span className="text-neon-blue font-bold text-lg">{item.year}</span>
                  <p className="text-gray-300 mt-2">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
              <span className="neon-glow-blue">НАША ФИЛОСОФИЯ</span>
            </h2>
            <blockquote className="text-2xl md:text-3xl italic text-gray-300 border-l-4 border-neon-red pl-6 py-4 my-8">
              «Музыка должна бить по чувствам, а не гладить по ушам»
            </blockquote>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Мы верим в живой звук, в настоящие инструменты и в эмоции, которые нельзя подделать. 
              Каждый наш концерт — это диалог со зрителем. Каждая песня — история, которую мы рассказываем вместе.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
