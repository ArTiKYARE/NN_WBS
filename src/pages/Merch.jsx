import { motion } from 'framer-motion'
import { ShoppingBag, Shirt, Disc, Image as ImageIcon, ExternalLink } from 'lucide-react'

const Merch = () => {
  const products = [
    {
      id: 1,
      name: 'ФУТБОЛКА "ЭЛЕКТРИЧЕСКИЕ СНЫ"',
      category: 'Одежда',
      price: 2500,
      image: 'from-neon-red to-accent-purple',
      icon: Shirt,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      description: '100% хлопок, плотность 180 г/м². Принт устойчив к стирке.'
    },
    {
      id: 2,
      name: 'ВИНИЛ "РАЗБИТЫЕ НОТЫ"',
      category: 'Музыка',
      price: 4500,
      image: 'from-neon-blue to-dark-bg',
      icon: Disc,
      sizes: null,
      description: 'Лимитированное издание на цветном виниле (500 копий).'
    },
    {
      id: 3,
      name: 'ПОСТЕР A2 "ТУР 2024"',
      category: 'Постеры',
      price: 800,
      image: 'from-accent-purple to-neon-red',
      icon: ImageIcon,
      sizes: null,
      description: 'Глянцевая бумага 200 г/м². Размер 42x59 см.'
    },
    {
      id: 4,
      name: 'ХОДИ "НОТ НОРМАЛ"',
      category: 'Одежда',
      price: 4500,
      image: 'from-dark-bg to-grunge-gray',
      icon: Shirt,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      description: 'Плотный хлопок с начёсом. Капюшон на подкладке.'
    },
    {
      id: 5,
      name: 'CD "НЕНОРМАЛЬНЫЕ EP"',
      category: 'Музыка',
      price: 1200,
      image: 'from-neon-red to-dark-bg',
      icon: Disc,
      sizes: null,
      description: 'Диджипак с буклетом. Тираж распродаётся.'
    },
    {
      id: 6,
      name: 'ШОППЕР "LOGO"',
      category: 'Аксессуары',
      price: 1000,
      image: 'from-grunge-gray to-neon-blue',
      icon: ShoppingBag,
      sizes: null,
      description: 'Прочная хлопковая ткань. Внутренний карман.'
    }
  ]

  const categories = ['Все', 'Одежда', 'Музыка', 'Постеры', 'Аксессуары']

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center relative px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 glitch-text" data-text="МЕРЧ">
            <span className="neon-glow">МЕРЧ</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Носи наш стиль. Слушай на виниле. Украшай стену.
          </p>
        </motion.div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 px-4 sticky top-20 z-40 bg-dark-bg/90 backdrop-blur-md border-y border-grunge-gray">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 border border-gray-700 hover:border-neon-red text-gray-300 hover:text-neon-red font-bold transition-all"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-grunge-gray overflow-hidden group"
              >
                {/* Product Image */}
                <div className={`aspect-square bg-gradient-to-br ${product.image} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                  <product.icon className="w-24 h-24 text-white/50 group-hover:scale-110 transition-transform duration-300" />
                  
                  {/* Quick Add Button */}
                  <button className="absolute bottom-4 right-4 w-12 h-12 bg-neon-red rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neon-red/80">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <span className="text-xs text-neon-blue font-bold uppercase">{product.category}</span>
                  <h3 className="font-display text-xl font-bold mt-2 mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  
                  {/* Sizes */}
                  {product.sizes && (
                    <div className="flex gap-2 mb-4">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          className="w-10 h-10 border border-gray-700 hover:border-neon-red text-gray-400 hover:text-neon-red text-sm font-bold transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-neon-red">{product.price} ₽</span>
                    <button className="btn-rock px-6 py-2 bg-neon-red text-white font-bold text-sm">
                      В КОРЗИНУ
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Edition Banner */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-neon-red/20 via-accent-purple/20 to-neon-blue/20 p-8 md:p-12 border border-neon-red/30"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 neon-glow">
            ЛИМИТИРОВАННАЯ КОЛЛЕКЦИЯ
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Виниловое издание альбома «Разбитые ноты» доступно только в 500 копиях. 
            Каждая копия пронумерована и подписана группой.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-rock px-8 py-4 bg-neon-red text-white font-bold">
              ЗАКАЗАТЬ ВИНИЛ
            </button>
            <a
              href="/releases"
              className="btn-rock px-8 py-4 border-2 border-neon-blue text-neon-blue font-bold hover:bg-neon-blue hover:text-dark-bg transition-all"
            >
              <ExternalLink className="inline-block w-5 h-5 mr-2" />
              СЛУШАТЬ ЦИФРУ
            </a>
          </div>
        </motion.div>
      </section>

      {/* Shipping Info */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            <span className="neon-glow-blue">ДОСТАВКА И ОПЛАТА</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'ПО РОССИИ',
                desc: 'СДЭК, Почта России, Boxberry',
                price: 'от 350 ₽',
                time: '3-10 дней'
              },
              {
                title: 'МОСКВА / СПБ',
                desc: 'Курьерская доставка до двери',
                price: 'от 500 ₽',
                time: '1-3 дня'
              },
              {
                title: 'САМОВЫВОЗ',
                desc: 'Забирай на концертах бесплатно',
                price: '0 ₽',
                time: 'По расписанию тура'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-grunge-gray p-6 border-t-2 border-neon-blue text-center"
              >
                <h3 className="font-display text-xl font-bold mb-2 text-neon-blue">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{item.desc}</p>
                <p className="text-neon-red font-bold">{item.price}</p>
                <p className="text-gray-500 text-xs">{item.time}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Wholesale */}
      <section className="py-20 px-4 bg-grunge-gray/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              <span className="neon-glow">ОПТОВЫМ ПОКУПАТЕЛЯМ</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Хотите продавать наш мерч в вашем магазине? Напишите нам!
            </p>
            <a
              href="mailto:merch@notnormal.band"
              className="btn-rock inline-block px-8 py-4 border-2 border-neon-red text-neon-red font-bold hover:bg-neon-red hover:text-white transition-all"
            >
              merch@notnormal.band
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Merch
