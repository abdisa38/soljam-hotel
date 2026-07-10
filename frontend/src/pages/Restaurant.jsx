import { motion } from 'framer-motion'
import { Utensils, Coffee } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { menuCategories } from '../constants/hotelData'

const Restaurant = () => {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Restaurant"
        subtitle="Savor authentic Ethiopian cuisine and international flavors"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070"
      />

      {/* Intro */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Utensils className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-4xl font-playfair font-bold text-primary mb-6">
              A Culinary Journey
            </h2>
            <p className="text-gray leading-relaxed text-lg">
              Experience the finest dining in Asella at Soljam Hotel's restaurant. Our expert chefs blend 
              traditional Ethiopian recipes with international cuisine, using fresh local ingredients to create 
              unforgettable flavors. From breakfast to dinner, every meal is a celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Categories */}
      {menuCategories.map((category, categoryIndex) => (
        <section
          key={categoryIndex}
          className={`py-16 px-4 ${categoryIndex % 2 === 0 ? 'bg-white' : ''}`}
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-4">
                {category.title}
              </h2>
              <p className="text-gray">{category.description}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: itemIndex * 0.05 }}
                  className="bg-background rounded-luxury p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-playfair font-semibold text-primary">
                      {item.name}
                    </h3>
                    <span className="text-gold font-semibold text-lg">
                      ETB {item.price}
                    </span>
                  </div>
                  <p className="text-gray text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Coffee Section */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Coffee className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-4xl font-playfair font-bold mb-6">
              Ethiopian Coffee Ceremony
            </h2>
            <p className="text-white text-opacity-90 leading-relaxed text-lg">
              Experience the traditional Ethiopian coffee ceremony, a cultural ritual that has been passed down 
              through generations. Watch as our staff roasts, grinds, and brews fresh coffee beans, creating an 
              aromatic and flavorful cup that embodies Ethiopian hospitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-playfair font-bold text-primary mb-4">
              Dining Experience
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAEMxxEqVuH9dyE12VTzudM2RUacLyWlUZxgv2wA6pmOMfU40f41--Doaip_GgwZK866mpv2ggT4NP1q7LnFAGoCMEleAdbuS98rSBBW8QcB-OIIx25G6BKYJSIT3LiRntO7saPV=s680-w680-h510-rw',
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFc-FXDwIuzCVzaWw7eRChFgs627nH1ehEYCOWDUWXY4WqJmrNWvS23OhCo4lextpoM8WV2zsrnIpchMGFSnesma3rhr3nF4lxFkJBN9512Gdj8YJWwtTASoWnzWKrEdgENY3AC=s680-w680-h510-rw',
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAEidrh-HBK3HuesoXOTN2yi6rMb3tkk-c2zXGg6uUExQg6pwwsXfobJHFWSuxUwqUARoWnMXvWcsm1D0k-oAQPzvwae0tKaFSFMSDbZzMAKr298W9ZN_AK5XwfRronrB7Ea02F0=s680-w680-h510-rw',
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAHfWMmWCIdJgFa8GQei0Qt01dWVnYCGKWI5F64uK20hLIWQY7hhrS_zx9ZVw1Sp2tspln1yAxG73cZgERGUDl2RqEcCUhNaeOQKScit7B1mmzDvO6NdNKbpnzus8kYYngO67yJt=s680-w680-h510-rw',
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFCvlfkzJF7lTvLRkRgcqcrULEOivbRJKKQrnuwtV3evbLg7eqSbAkjFryr_2oEhauRZuHdiM4upnQGRNkjdIsI2p_1c88eHythklj_lU7RXEergAauL7EN5UzN14ZhHn0P13r-=s680-w680-h510-rw',
              'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFWynGdNb2FBG6mLqQ3i28TlL4CO2QqVAT83U28QnKqaOm-jlyNFcm8AUcbuftT6wKFjy2a9Lbr7Gn-8ErEVT7X2cJGRghnN1Bvd2gNWwR2pQoHoVKyM7bzIsQMjxvRa91i1fcy=s680-w680-h510-rw',
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative h-64 rounded-luxury overflow-hidden shadow-lg cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Restaurant ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Restaurant
