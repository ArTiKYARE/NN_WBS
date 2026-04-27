import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc, Download } from 'lucide-react'

const Releases = () => {
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const albums = [
    {
      id: 1,
      title: 'ЭЛЕКТРИЧЕСКИЕ СНЫ',
      year: '2024',
      type: 'Альбом',
      tracks: 10,
      cover: 'from-neon-red to-accent-purple',
      description: 'Наш последний альбом. 10 треков чистого драйва.',
      tracklist: [
        'Вступление (Гром)',
        'Электрические сны',
        'Разбитый город',
        'Ночь в гараже',
        'Неоновый дождь',
        'Без тормозов',
        'Тени на стене',
        'Последний аккорд',
        'Тишина после бури',
        'Финал (Затухание)'
      ]
    },
    {
      id: 2,
      title: 'РАЗБИТЫЕ НОТЫ',
      year: '2021',
      type: 'Альбом',
      tracks: 8,
      cover: 'from-neon-blue to-dark-bg',
      description: 'Дебютный полноформатник. Гаражный звук с душой.',
      tracklist: [
        'Интро',
        'Разбитые ноты',
        'Грязный звук',
        'Бетонные джунгли',
        'Крик в пустоту',
        'Подземка',
        'Ржавые струны',
        'Аутро'
      ]
    },
    {
      id: 3,
      title: 'НЕНОРМАЛЬНЫЕ',
      year: '2020',
      type: 'EP',
      tracks: 4,
      cover: 'from-accent-purple to-neon-red',
      description: 'Первый релиз. Сырой и честный.',
      tracklist: [
        'Ненормальные',
        'Первый шаг',
        'В темноте',
        'Выход есть'
      ]
    }
  ]

  const handlePlay = (albumId, trackIndex) => {
    if (currentTrack?.albumId === albumId && currentTrack?.trackIndex === trackIndex) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentTrack({ albumId, trackIndex })
      setIsPlaying(true)
    }
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center relative px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 glitch-text" data-text="РЕЛИЗЫ">
            <span className="neon-glow">РЕЛИЗЫ</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Слушай наши альбомы. Почувствуй каждую ноту.
          </p>
        </motion.div>
      </section>

      {/* Albums Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto space-y-20">
          {albums.map((album, albumIndex) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: albumIndex * 0.2 }}
              className="grid md:grid-cols-2 gap-8 items-start"
            >
              {/* Album Cover */}
              <motion.div
                whileHover={{ scale: 1.02, rotate: 1 }}
                className={`aspect-square bg-gradient-to-br ${album.cover} relative overflow-hidden flex items-center justify-center`}
              >
                <div className="absolute inset-0 bg-black/30"></div>
                <Disc className="w-32 h-32 text-white/50 vinyl-spin" />
                
                {/* Vinyl effect */}
                <div className="absolute inset-0 border-8 border-black/20 rounded-full m-8"></div>
                <div className="absolute w-16 h-16 bg-dark-bg rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-neon-red rounded-full"></div>
                </div>
              </motion.div>

              {/* Album Info */}
              <div className="space-y-6">
                <div>
                  <span className="text-neon-blue text-sm font-bold">{album.year} • {album.type}</span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">{album.title}</h2>
                  <p className="text-gray-400">{album.description}</p>
                </div>

                {/* Tracklist */}
                <div className="bg-grunge-gray p-6">
                  <h3 className="font-display text-xl font-bold mb-4 text-neon-red">ТРЕКЛИСТ</h3>
                  <div className="space-y-2">
                    {album.tracklist.map((track, trackIndex) => (
                      <motion.div
                        key={trackIndex}
                        whileHover={{ x: 5 }}
                        className={`flex items-center justify-between p-3 cursor-pointer transition-colors ${
                          currentTrack?.albumId === album.id && currentTrack?.trackIndex === trackIndex
                            ? 'bg-neon-red/20 border-l-2 border-neon-red'
                            : 'hover:bg-white/5'
                        }`}
                        onClick={() => handlePlay(album.id, trackIndex)}
                      >
                        <div className="flex items-center space-x-4">
                          <span className="text-gray-500 text-sm w-6">{String(trackIndex + 1).padStart(2, '0')}</span>
                          <span className={currentTrack?.albumId === album.id && currentTrack?.trackIndex === trackIndex ? 'text-neon-red' : 'text-gray-300'}>
                            {track}
                          </span>
                        </div>
                        {currentTrack?.albumId === album.id && currentTrack?.trackIndex === trackIndex && isPlaying ? (
                          <Pause className="w-5 h-5 text-neon-red" />
                        ) : (
                          <Play className="w-5 h-5 text-gray-500 hover:text-neon-red" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button className="btn-rock flex items-center px-6 py-3 bg-neon-red text-white font-bold">
                    <Play className="w-5 h-5 mr-2" />
                    СЛУШАТЬ АЛЬБОМ
                  </button>
                  <button className="btn-rock flex items-center px-6 py-3 border-2 border-neon-blue text-neon-blue font-bold hover:bg-neon-blue hover:text-dark-bg transition-all">
                    <Download className="w-5 h-5 mr-2" />
                    СКАЧАТЬ
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Player Bar (Fixed at bottom when playing) */}
      {currentTrack && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-dark-bg/95 backdrop-blur-md border-t border-neon-red z-50"
        >
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Track Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-neon-red to-accent-purple rounded flex items-center justify-center">
                  <Disc className="w-6 h-6 text-white vinyl-spin" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">
                    {albums.find(a => a.id === currentTrack.albumId)?.tracklist[currentTrack.trackIndex]}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {albums.find(a => a.id === currentTrack.albumId)?.title}
                  </p>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handlePlay(currentTrack.albumId, Math.max(0, currentTrack.trackIndex - 1))}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3 bg-neon-red rounded-full text-white hover:bg-neon-red/80 transition-colors"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => {
                    const album = albums.find(a => a.id === currentTrack.albumId)
                    if (currentTrack.trackIndex < album.tracklist.length - 1) {
                      handlePlay(currentTrack.albumId, currentTrack.trackIndex + 1)
                    }
                  }}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              {/* Volume */}
              <div className="hidden md:flex items-center space-x-2">
                <Volume2 className="w-5 h-5 text-gray-400" />
                <div className="w-24 h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-neon-red"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Streaming Platforms */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-8"
          >
            <span className="neon-glow-blue">СЛУШАЙТЕ ТАКЖЕ НА</span>
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-6">
            {['Spotify', 'Apple Music', 'Yandex Music', 'VK Music', 'YouTube Music'].map((platform, index) => (
              <motion.button
                key={platform}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="px-6 py-3 bg-grunge-gray border border-gray-700 hover:border-neon-blue text-gray-300 hover:text-neon-blue font-bold transition-all"
              >
                {platform}
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Releases
