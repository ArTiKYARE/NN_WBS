import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play, ArrowRight, Music, Disc, Calendar } from 'lucide-react'

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-grunge-gray to-dark-bg"></div>
        
        {/* Animated circles */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-neon-red/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-neon-blue/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4"
        >
          {/* Band name with glitch effect */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-4 glitch-text"
            data-text="НОТ НОРМАЛ"
          >
            <span className="neon-glow">НОТ НОРМАЛ</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto"
          >
            Альтернативный рок с дерзким характером
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/releases"
              className="btn-rock px-8 py-4 bg-neon-red text-white font-bold text-lg rounded-none hover:bg-neon-red/80 transition-all"
            >
              <Play className="inline-block w-5 h-5 mr-2" />
              СЛУШАТЬ НОВОЕ
            </Link>
            <Link
              to="/tours"
              className="btn-rock px-8 py-4 border-2 border-neon-blue text-neon-blue font-bold text-lg rounded-none hover:bg-neon-blue hover:text-dark-bg transition-all"
            >
              <Calendar className="inline-block w-5 h-5 mr-2" />
              КОНЦЕРТЫ
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-neon-red mx-auto flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-3 bg-neon-red mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Links Section - Broken Grid Layout */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="neon-glow-blue">ВЫБЕРИ СВОЁ</span>
          </motion.h2>

          <div className="broken-grid">
            {/* About Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-12 md:col-span-7 bg-grunge-gray p-8 border-l-4 border-neon-red hover:border-neon-blue transition-colors cursor-pointer group"
            >
              <Link to="/about">
                <Music className="w-12 h-12 text-neon-red mb-4 group-hover:text-neon-blue transition-colors" />
                <h3 className="font-display text-3xl font-bold mb-2">О ГРУППЕ</h3>
                <p className="text-gray-400">Узнай нашу историю, состав и философию звука</p>
                <ArrowRight className="mt-4 text-neon-red group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Releases Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="col-span-12 md:col-span-5 bg-grunge-gray p-8 border-r-4 border-neon-blue hover:border-neon-red transition-colors cursor-pointer group md:mt-16"
            >
              <Link to="/releases">
                <Disc className="w-12 h-12 text-neon-blue mb-4 group-hover:text-neon-red transition-colors" />
                <h3 className="font-display text-3xl font-bold mb-2">РЕЛИЗЫ</h3>
                <p className="text-gray-400">Альбомы, синглы и эксклюзивный контент</p>
                <ArrowRight className="mt-4 text-neon-blue group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Tours Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="col-span-12 md:col-span-5 bg-grunge-gray p-8 border-l-4 border-neon-blue hover:border-neon-red transition-colors cursor-pointer group"
            >
              <Link to="/tours">
                <Calendar className="w-12 h-12 text-neon-blue mb-4 group-hover:text-neon-red transition-colors" />
                <h3 className="font-display text-3xl font-bold mb-2">ТУРЫ 2024</h3>
                <p className="text-gray-400">Даты концертов и билеты</p>
                <ArrowRight className="mt-4 text-neon-blue group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            {/* Merch Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="col-span-12 md:col-span-7 bg-grunge-gray p-8 border-r-4 border-neon-red hover:border-neon-blue transition-colors cursor-pointer group md:mt-16"
            >
              <Link to="/merch">
                <Music className="w-12 h-12 text-neon-red mb-4 group-hover:text-neon-blue transition-colors" />
                <h3 className="font-display text-3xl font-bold mb-2">МЕРЧ</h3>
                <p className="text-gray-400">Футболки, винил, постеры и эксклюзив</p>
                <ArrowRight className="mt-4 text-neon-red group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Release Preview */}
      <section className="py-20 px-4 bg-grunge-gray/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
              <span className="neon-glow">НОВЫЙ РЕЛИЗ</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Album Art Placeholder */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="aspect-square bg-gradient-to-br from-neon-red to-accent-purple flex items-center justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-black/30"></div>
                <Disc className="w-32 h-32 text-white/50 vinyl-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-20 h-20 bg-neon-red rounded-full flex items-center justify-center z-10"
                  >
                    <Play className="w-8 h-8 text-white ml-1" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Track Info */}
              <div className="text-left space-y-4">
                <h3 className="font-display text-3xl font-bold">ЭЛЕКТРИЧЕСКИЕ СНЫ</h3>
                <p className="text-gray-400">Новый альбом • 2024</p>
                <p className="text-gray-300">
                  10 треков чистого драйва и энергии. От гаражного панка до психоделического рока.
                </p>
                <Link
                  to="/releases"
                  className="inline-block btn-rock px-6 py-3 bg-neon-blue text-dark-bg font-bold mt-4"
                >
                  СЛУШАТЬ АЛЬБОМ
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter / Contact CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 neon-glow-blue">
              БУДЬ В КУРСЕ
            </h2>
            <p className="text-gray-400 mb-8">
              Подпишись на рассылку и узнавай первым о новых релизах и концертах
            </p>
            <Link
              to="/contact"
              className="btn-rock inline-block px-8 py-4 border-2 border-neon-red text-neon-red font-bold text-lg hover:bg-neon-red hover:text-white transition-all"
            >
              ПОДПИСАТЬСЯ
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
