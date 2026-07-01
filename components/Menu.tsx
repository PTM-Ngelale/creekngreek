'use client'

import { useState } from 'react'
import Image from 'next/image'

type MenuItem = { name: string; price: string }
type MenuData = Record<string, MenuItem[]>

const menuData: MenuData = {
  'The Main Act': [
    { name: 'Chicken Fried Rice', price: '₦7,000' },
    { name: 'Spicy Goat Meat Rice', price: '₦7,000' },
    { name: 'Native Rice', price: '₦7,000' },
    { name: 'Chicken Burger', price: '₦12,000' },
    { name: 'Beef Burger', price: '₦12,000' },
    { name: 'Chicken Steak', price: '₦18,000' },
    { name: 'Chicken Curry', price: '₦19,000' },
  ],
  'Flavoured Strands': [
    { name: 'Stir Fry Pasta', price: '₦13,000' },
    { name: 'Spaghetti Bolognese', price: '₦13,000' },
  ],
  'Noshes': [
    { name: 'Samosa', price: '₦11,000' },
    { name: 'Spring Rolls', price: '₦11,000' },
    { name: 'Samosa (Chilli)', price: '₦11,000' },
  ],
  'Add-ons': [
    { name: 'Yam Fries', price: '₦6,000' },
    { name: 'Potatoes Chops', price: '₦6,000' },
    { name: 'Plantain Chops', price: '₦6,000' },
    { name: 'French Fries', price: '₦6,000' },
    { name: 'Mashed Potatoes', price: '₦6,000' },
    { name: 'White Rice', price: '₦6,000' },
    { name: 'Creek Chicken Salad', price: '₦8,000' },
    { name: 'Causlaw', price: '₦4,000' },
    { name: 'Boiled Plantain', price: '₦5,000' },
    { name: 'Boiled Yam', price: '₦5,000' },
  ],
  'Peppered Delights': [
    { name: 'Peppered Snail (Spicy) / Jumbo Snail', price: '₦13,000' },
    { name: 'Peppered Goat Meat', price: '₦12,000' },
    { name: 'Peppered Gizzard', price: '₦12,000' },
    { name: 'Peppered Beef', price: '₦12,000' },
    { name: 'Peppered Wings', price: '₦12,000' },
    { name: 'Peppered Turkey', price: '₦17,000' },
    { name: 'Peppered Croaker Fish', price: '₦12,000' },
    { name: 'Goat Meat Pepper Soup', price: '₦10,000' },
    { name: 'Chicken Pepper Soup', price: '₦10,000' },
  ],
  'Creek Combo Platter': [
    { name: 'City Platter (Creek Combo)', price: '₦55,000' },
    { name: 'City Platter', price: '₦40,000' },
  ],
  'Prelude': [
    { name: 'Chicken Kebab', price: '₦17,000' },
    { name: 'Mushrooms in Barter', price: '₦9,500' },
    { name: 'Beef Kebab', price: '₦17,000' },
    { name: 'BTS Chicken', price: '₦14,500' },
    { name: 'Chicken Drumstick', price: '₦14,000' },
  ],
  'Cocktails': [
    { name: 'PornStar Martini', price: '₦18,500' },
    { name: 'Long Island Iced Tea', price: '₦13,500' },
    { name: 'Adios Cocktail', price: '₦13,000' },
    { name: 'Screaming Orgasm', price: '₦13,500' },
    { name: 'Strawberry Margarita', price: '₦13,000' },
    { name: 'Frozen Delight Concur', price: '₦11,000' },
    { name: 'Sex on the Beach', price: '₦11,000' },
    { name: 'Sex in the Driveway', price: '₦11,000' },
    { name: 'Liquid Marijuana', price: '₦11,500' },
    { name: 'Wild Thoughts', price: '₦11,000' },
    { name: 'Frozen Key Lime Pie', price: '₦11,000' },
    { name: 'Pinacolada', price: '₦10,500' },
    { name: 'Mojito', price: '₦10,500' },
    { name: 'Tequila Sunrise', price: '₦10,500' },
  ],
  'Sour Cocktails': [
    { name: 'French 75', price: '₦11,000' },
    { name: 'Cranberry Margarita', price: '₦10,500' },
    { name: 'Cosmopolitan', price: '₦10,500' },
    { name: 'Whisky Sour', price: '₦11,000' },
  ],
  'Strong Cocktails': [
    { name: 'Life After Death', price: '₦13,500' },
    { name: 'Greek Special', price: '₦13,000' },
    { name: 'Road to Hell', price: '₦10,500' },
    { name: 'Maitai', price: '₦13,500' },
    { name: 'Electric Island', price: '₦13,500' },
    { name: 'Desperado Martini', price: '₦13,500' },
    { name: 'Adios Motherfucker', price: '₦11,500' },
    { name: 'Old Fashioned', price: '₦11,500' },
    { name: 'White Russian', price: '₦12,000' },
    { name: 'Negroni', price: '₦12,000' },
    { name: 'Manhattan', price: '₦12,000' },
    { name: 'Boulevardier', price: '₦12,000' },
  ],
  'Mocktails': [
    { name: 'Wild Thought', price: '₦13,500' },
    { name: 'Rainbow Paradise', price: '₦13,500' },
    { name: 'Minted Bounty', price: '₦12,000' },
    { name: 'Peach Flamingo', price: '₦11,000' },
    { name: 'Blue Hawaii', price: '₦11,000' },
    { name: 'Blue Sky Coconut Mojito', price: '₦11,000' },
    { name: 'Chapman', price: '₦10,000' },
    { name: 'Virgin Sunrise', price: '₦10,000' },
  ],
  'Smoothies': [
    { name: 'Barman Special', price: '₦11,000' },
    { name: 'Coconut Paradise', price: '₦11,000' },
    { name: 'Special Smoothie', price: '₦11,000' },
    { name: 'Strawberry Fantasy', price: '₦11,000' },
    { name: 'Ginger Flame', price: '₦11,000' },
    { name: 'Bliss Special', price: '₦11,000' },
  ],
  'Milkshakes': [
    { name: 'Oreo Milkshake', price: '₦13,000' },
    { name: 'Vanilla Milkshake', price: '₦11,000' },
    { name: 'Strawberry Milkshake', price: '₦11,000' },
    { name: 'Chocolate Milkshake', price: '₦11,000' },
  ],
  'Fresh Juices': [
    { name: 'Pineapple Juice', price: '₦4,500' },
    { name: 'Watermelon', price: '₦4,500' },
    { name: 'Orange Juice', price: '₦4,500' },
    { name: 'Tigernut Drink', price: '₦4,500' },
    { name: 'Fruity Zobo', price: '₦3,500' },
    { name: 'Pineapple & Ginger Juice', price: '₦5,500' },
  ],
  'Combo Juices': [
    { name: 'Carrot, Ginger & Pineapple Juice', price: '₦6,500' },
    { name: 'Pineapple & Orange Juice', price: '₦6,500' },
    { name: 'Beetroot & Pineapple Juice', price: '₦6,500' },
    { name: 'Pineapple & Tigernut', price: '₦6,500' },
    { name: 'Pineapple, Watermelon & Carrot', price: '₦6,500' },
  ],
  'Jard Fresh Juice': [
    { name: '1.5 Litres', price: '₦14,000' },
    { name: '2 Litres', price: '₦19,500' },
  ],
  'Parfait & Yoghurt': [
    { name: '500ml Parfait', price: '₦7,500' },
    { name: '550ml Parfait', price: '₦9,500' },
    { name: 'Deluxe Parfait', price: '₦13,000' },
    { name: 'Coconut Yoghurt', price: '₦5,500' },
    { name: 'Strawberry Yoghurt', price: '₦5,500' },
    { name: 'Plain Yoghurt', price: '₦5,500' },
  ],
  'Beach Vibe': [
    { name: 'Ocean Breeze Coconut', price: '₦3,500' },
    { name: 'Island Breeze Coconut', price: '₦5,500' },
  ],
  'Coconut Water & Vodka': [
    { name: 'Tropical Pineapple', price: '₦8,500' },
    { name: 'Tropical Combo', price: '₦14,000' },
    { name: 'Tropical Splash', price: '₦19,500' },
  ],
  'Pineapple & Vodka': [
    { name: 'Watermelon Waves', price: '₦8,500' },
  ],
  'Soft Drinks': [
    { name: 'Cranberry', price: '₦15,000' },
    { name: 'Hollandia', price: '₦5,000' },
    { name: 'Chivita Active', price: '₦5,000' },
    { name: 'Chivita Exotic', price: '₦5,000' },
    { name: 'Coke / Sprite / Schweppes', price: '₦2,000' },
    { name: 'Water', price: '₦1,000' },
  ],
  'Energy Drinks': [
    { name: 'Red Bull', price: '₦3,000' },
  ],
  'Beer': [
    { name: 'Heineken', price: '₦3,500' },
  ],
  'Wine': [
    { name: 'Cooper & Thref', price: '₦100,000' },
    { name: 'Du Pape', price: '₦100,000' },
    { name: 'Thomas Barton', price: '₦70,000' },
    { name: 'Escudo Rojo', price: '₦50,000' },
    { name: 'Nederburg', price: '₦50,000' },
    { name: 'Silk & Spice', price: '₦40,000' },
    { name: 'Martinellis', price: '₦35,000' },
    { name: 'Lamorthe Parrot', price: '₦30,000' },
    { name: "Four Cousin's Red, Rose, White", price: '₦30,000' },
    { name: 'Sweet Kiss Red, Rose, White', price: '₦30,000' },
    { name: 'Carlo Rossi Red, Rose, White', price: '₦30,000' },
    { name: 'Drosty Hof', price: '₦30,000' },
    { name: 'Declan Red, Rose, White', price: '₦30,000' },
    { name: 'Ventiterre Merlot', price: '₦30,000' },
    { name: '4th Street', price: '₦25,000' },
    { name: 'Jarrow', price: '₦25,000' },
  ],
  'Champagne': [
    { name: 'Crystal Roederar', price: '₦1,100,000' },
    { name: 'Ace of Spade Brut', price: '₦1,100,000' },
    { name: 'Dom Perignon (Light Up)', price: '₦1,100,000' },
    { name: 'Veuve Clicquot Rich', price: '₦250,000' },
    { name: 'Moet & Chandon Rose', price: '₦250,000' },
    { name: 'Veuve Clicquot Brut', price: '₦200,000' },
    { name: 'Moet & Chandon Brut', price: '₦200,000' },
    { name: 'G.H Mumm', price: '₦150,000' },
    { name: 'Belarie', price: '₦120,000' },
    { name: 'Angelus Premium', price: '₦120,000' },
    { name: 'Laurent Perrier', price: '₦120,000' },
  ],
  'Cognac': [
    { name: 'Hennessy XO', price: '₦750,000' },
    { name: 'Martell XO', price: '₦750,000' },
    { name: 'Hennessy VSOP', price: '₦200,000' },
    { name: 'Martell Blue Swift', price: '₦200,000' },
    { name: 'Hennessy VS', price: '₦150,000' },
    { name: 'Martell VSSD', price: '₦150,000' },
  ],
  'Whisky': [
    { name: 'Glenfiddich 26 Years', price: '₦1,400,000' },
    { name: 'Glenfiddich 23 Years', price: '₦1,000,000' },
    { name: 'Johnnie Walker Blue Label', price: '₦900,000' },
    { name: 'Macallan Rare Cask', price: '₦900,000' },
    { name: 'Glenfiddich 21 Years', price: '₦700,000' },
    { name: 'Macallan 18 Years', price: '₦700,000' },
    { name: 'Macallan A Night on Earth', price: '₦650,000' },
    { name: 'Glenlivet 21 Years', price: '₦600,000' },
    { name: 'Glenfiddich 18 Years', price: '₦350,000' },
    { name: 'Macallan 15 Years', price: '₦350,000' },
    { name: 'Glenlivet 18 Years', price: '₦300,000' },
    { name: 'Singleton 18 Years', price: '₦300,000' },
    { name: 'Glenmorangie 18 Years', price: '₦300,000' },
    { name: 'Johnnie Walker 18 Years', price: '₦250,000' },
    { name: 'Gold Bar Original Gold Bottle', price: '₦220,000' },
    { name: 'Gold Bar Original Black Bottle', price: '₦220,000' },
    { name: 'Balvenie 14 Years', price: '₦220,000' },
    { name: 'Chivas Regal 18 Years', price: '₦200,000' },
    { name: 'Glenfiddich 15 Years', price: '₦200,000' },
    { name: 'Glenlivet 15 Years', price: '₦200,000' },
    { name: 'Singleton 15 Years', price: '₦200,000' },
    { name: 'Macallan 12 Years', price: '₦200,000' },
    { name: 'Teeling Single Malt', price: '₦150,000' },
    { name: 'Glenfiddich 12 Years', price: '₦150,000' },
    { name: 'Glenlivet 12 Years', price: '₦150,000' },
    { name: 'Chivas Regal 15 Years', price: '₦150,000' },
    { name: 'Glenmorangie 12 Years', price: '₦150,000' },
    { name: 'Observatory 20 Years', price: '₦130,000' },
    { name: 'Johnnie Walker Gold Label', price: '₦120,000' },
    { name: 'Mazzetti', price: '₦120,000' },
    { name: 'Singleton 12 Years', price: '₦120,000' },
    { name: 'Teeling Single Grain', price: '₦120,000' },
    { name: 'Johnnie Walker Black Label', price: '₦110,000' },
    { name: 'Monkey Shoulder', price: '₦110,000' },
    { name: 'Jack Daniels', price: '₦100,000' },
    { name: 'Jameson Black', price: '₦100,000' },
    { name: 'Chivas Regal 12 Years', price: '₦100,000' },
    { name: 'Glenmorangie 10 Years', price: '₦100,000' },
    { name: 'Teeling Small Batch', price: '₦80,000' },
    { name: 'Johnnie Walker Blonde', price: '₦60,000' },
    { name: 'Jameson Green', price: '₦60,000' },
    { name: 'American Honey', price: '₦55,000' },
  ],
  'Tequila': [
    { name: 'Don Julio 1942', price: '₦700,000' },
    { name: 'Aman Tequila Anejo', price: '₦600,000' },
    { name: 'Aman Tequila Cristalino', price: '₦600,000' },
    { name: 'Volcan XA', price: '₦750,000' },
    { name: 'Avion Cristalino', price: '₦530,000' },
    { name: 'Casamigo', price: '₦400,000' },
    { name: 'Don Julio Blanco', price: '₦300,000' },
    { name: 'Don Julio Reposado', price: '₦300,000' },
    { name: 'Aman Tequila Reposado', price: '₦250,000' },
    { name: 'Aman Tequila Blanco', price: '₦250,000' },
    { name: 'Volcan Blanco', price: '₦170,000' },
    { name: 'Sierra Tequila', price: '₦80,000' },
    { name: 'Buen Amigo', price: '₦75,000' },
    { name: 'Olmeca Silver', price: '₦75,000' },
    { name: 'Tequila Shoots', price: '₦3,000' },
  ],
  'Gin': [
    { name: 'Tanqueray No. Ten', price: '₦100,000' },
    { name: 'Bombay Sapphire', price: '₦45,000' },
  ],
  'Vodka': [
    { name: 'Absolute Vodka', price: '₦150,000' },
  ],
  'Cream': [
    { name: "Bailey's", price: '₦80,000' },
  ],
}

const categoryImage: Record<string, string> = {
  'The Main Act':        '/menu/main.webp',
  'Flavoured Strands':   '/menu/pasta.webp',
  'Noshes':              '/menu/noshes.webp',
  'Add-ons':             '/menu/addons.webp',
  'Peppered Delights':   '/menu/peppered.webp',
  'Creek Combo Platter': '/menu/naija.webp',
  'Prelude':             '/menu/prelude.webp',
  'Cocktails':           '/menu/cocktail.webp',
  'Sour Cocktails':      '/menu/sour.webp',
  'Strong Cocktails':    '/menu/cocktail2.webp',
  'Mocktails':           '/menu/mocktail.webp',
  'Smoothies':           '/menu/smoothies.webp',
  'Milkshakes':          '/menu/milkshake.webp',
  'Fresh Juices':        '/menu/juice.webp',
  'Combo Juices':        '/menu/juice2.webp',
  'Jard Fresh Juice':    '/menu/jard.webp',
  'Parfait & Yoghurt':   '/menu/parfait.webp',
  'Beach Vibe':          '/menu/beach.webp',
  'Coconut Water & Vodka': '/menu/coconut.webp',
  'Pineapple & Vodka':   '/menu/pineapple.webp',
  'Soft Drinks':         '/menu/soft.webp',
  'Energy Drinks':       '/menu/coke.webp',
  'Beer':                '/menu/beer.webp',
  'Wine':                '/menu/wine.webp',
  'Champagne':           '/menu/champagne.webp',
  'Cognac':              '/menu/cognac.webp',
  'Whisky':              '/menu/whiskey.webp',
  'Tequila':             '/menu/tequila.webp',
  'Gin':                 '/menu/gin.webp',
  'Vodka':               '/menu/vodka.webp',
  'Cream':               '/menu/cream.webp',
}

const categories = Object.keys(menuData)

export default function Menu() {
  const [active, setActive] = useState(categories[0])
  const items = menuData[active] ?? []
  const img = categoryImage[active]

  return (
    <section
      id="menu"
      style={{
        padding: 'clamp(64px,9vw,140px) clamp(20px,5vw,64px)',
        background: '#efe6d6',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 'clamp(32px,4vw,56px)',
          }}
        >
          <div style={{ maxWidth: '30ch' }}>
            <span
              style={{
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: 12,
                letterSpacing: '.3em',
                textTransform: 'uppercase',
                color: '#a9823a',
              }}
            >
              Our Menu
            </span>
            <h2
              style={{
                margin: '16px 0 0',
                fontFamily: 'var(--font-bodoni), serif',
                fontWeight: 500,
                fontSize: 'clamp(32px,4.6vw,58px)',
                lineHeight: 1.02,
                letterSpacing: '-.01em',
              }}
            >
              Culinary excellence,
              <br />
              <span style={{ fontStyle: 'italic' }}>every plate.</span>
            </h2>
          </div>
          <p
            style={{
              maxWidth: '40ch',
              fontFamily: 'var(--font-jost), sans-serif',
              fontWeight: 300,
              fontSize: 16,
              lineHeight: 1.75,
              color: '#6f6451',
              margin: 0,
            }}
          >
            From Delta-fresh mains to premium spirits — a full menu crafted for every
            moment at Creek&apos;n&apos;Greek.
          </p>
        </div>

        {/* Category tabs */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 4,
            marginBottom: 'clamp(28px,3.5vw,40px)',
            scrollbarWidth: 'none',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                flexShrink: 0,
                padding: '8px 18px',
                borderRadius: 999,
                border: active === cat ? '1px solid #a9823a' : '1px solid rgba(20,16,11,.15)',
                background: active === cat ? '#a9823a' : 'transparent',
                color: active === cat ? '#fff' : '#6f6451',
                fontFamily: 'var(--font-jost), sans-serif',
                fontSize: 13,
                fontWeight: active === cat ? 500 : 400,
                cursor: 'pointer',
                transition: 'all .2s',
                letterSpacing: '.02em',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Split: image + items */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,2fr) minmax(0,3fr)',
            gap: 'clamp(20px,3vw,40px)',
            alignItems: 'start',
          }}
        >
          {/* Category image */}
          <div
            style={{
              position: 'relative',
              aspectRatio: '3/4',
              borderRadius: 4,
              overflow: 'hidden',
              background: '#e0d5c1',
            }}
          >
            {img && (
              <Image
                key={img}
                src={img}
                alt={active}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 40vw"
                priority={active === categories[0]}
              />
            )}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(14,10,4,.55) 0%, transparent 50%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 24,
                left: 24,
                right: 24,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: 10,
                  letterSpacing: '.25em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,.6)',
                }}
              >
                [ {items.length} {items.length === 1 ? 'item' : 'items'} ]
              </p>
              <h3
                style={{
                  margin: '6px 0 0',
                  fontFamily: 'var(--font-bodoni), serif',
                  fontWeight: 500,
                  fontSize: 'clamp(18px,2.2vw,26px)',
                  color: '#fff',
                  lineHeight: 1.15,
                }}
              >
                {active}
              </h3>
            </div>
          </div>

          {/* Items list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {items.map(({ name, price }) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  padding: '14px 20px',
                  background: '#f6efe2',
                  borderRadius: 3,
                  borderBottom: '1px solid rgba(20,16,11,.05)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-bodoni), serif',
                    fontWeight: 500,
                    fontSize: 15,
                    lineHeight: 1.3,
                    color: '#14100b',
                  }}
                >
                  {name}
                </span>
                <span
                  style={{
                    flexShrink: 0,
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: 12,
                    color: '#a9823a',
                    letterSpacing: '.04em',
                  }}
                >
                  {price}
                </span>
              </div>
            ))}
            <p
              style={{
                marginTop: 16,
                fontFamily: 'var(--font-jost), sans-serif',
                fontSize: 11,
                color: '#9c8e7a',
                letterSpacing: '.05em',
              }}
            >
              Prices in Nigerian Naira (₦). Service charge may apply.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
