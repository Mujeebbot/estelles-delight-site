import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { ItemRows, ChinChinPanel, Accordion, Stepper, MoqNotice, DessertBuilder, isWide } from './OrderParts.jsx'
import { CATALOGUE, MOQ_RULES, money } from '../data/menu.js'
import { goShop } from '../lib/route.js'

// photos
import shopBg from '../assets/images/shop-bg.webp'
import pies1 from '../assets/images/pie-mini-new.webp'
import pies2 from '../assets/images/pie-medium-new.webp'
import pies3 from '../assets/images/pie-large-new.webp'
import bites from '../assets/images/IMG-20260927-WA0281.jpg'
import grills from '../assets/images/IMG-20260927-WA0277.jpg'
import classic from '../assets/images/puffpuff-plain.webp'
import sweet from '../assets/images/puffpuff-strawberry.webp'
import cc100 from '../assets/images/cc-100g-four.webp'
import cc800 from '../assets/images/cc-800g-new.webp'
import cc2l from '../assets/images/cc-2l-new.webp'
import cc35 from '../assets/images/IMG-20260927-WA0303.jpg'
import cc51 from '../assets/images/IMG-20260927-WA0287.jpg'
import dTropical from '../assets/images/drink-tropical-glow.webp'
import dApricot from '../assets/images/drink-apricot-blush.webp'
import dPeach from '../assets/images/drink-peach-whisper.webp'
import dJade from '../assets/images/drink-jade-rush.webp'
import dViolet from '../assets/images/drink-violet-bloom.webp'
import dZobo from '../assets/images/drink-zobo.webp'
import dPouch from '../assets/images/drink-pouch-5l.webp'
import drinksLineup from '../assets/images/drinks-lineup.webp'
import platterDelight from '../assets/images/platter-delight.webp'
import platterMega from '../assets/images/platter-mega.webp'
import evNibbles from '../assets/images/event-nibbles.webp'
import evMunchies from '../assets/images/event-munchies.webp'
import evAddons from '../assets/images/event-addons.webp'
import pack1 from '../assets/images/pack-1.webp'
import pack2 from '../assets/images/pack-2.webp'
import pack3 from '../assets/images/pack-3.webp'
import pack4 from '../assets/images/pack-4.webp'
import pack5 from '../assets/images/pack-5.webp'
import dessert from '../assets/images/puff-dessert-box.webp'
import dessert2 from '../assets/images/puff-dessert-full.webp'

const PHOTO = { p1: pies1, p2: pies2, p3: pies3, bites, grills, classic, sweet, addons: evAddons }
const ITEM_IMG = {
  tropical: dTropical, apricot: dApricot, peach: dPeach, jade: dJade, violet: dViolet, zobo: dZobo, pouch: dPouch,
  delight: platterDelight, mega: platterMega, nibbles: evNibbles, munchies: evMunchies,
  pack1, pack2, pack3, pack4, pack5, dessert, dessert2,
}
const CAN_KEYS = ['tropical', 'apricot', 'peach', 'jade', 'violet']
const BANNER = { drinks: { img: drinksLineup, alt: 'The REFRESH range: Tropical Glow, Apricot Blush, Peach Whisper, Jade Rush and Violet Bloom' } }
const CC_PHOTOS = { '100g': cc100, '800g': cc800, '2L': cc2l, '3.5L': cc35, '5.1L': cc51 }

const TABS = [
  { key: 'all',        label: 'All',                icon: 'sparkle' },
  { key: 'chinchin',   label: 'Chin-Chin',          icon: 'cookie' },
  { key: 'pies',       label: 'Meat Pies',          icon: 'pie' },
  { key: 'smallchops', label: 'Small Chops & Grills', icon: 'box' },
  { key: 'puffpuff',   label: 'Puff-Puff',          icon: 'ball' },
  { key: 'drinks',     label: 'Drinks',             icon: 'cup' },
  { key: 'platters',   label: 'Platters',           icon: 'box' },
  { key: 'events',     label: 'Events',             icon: 'gift' },
]

/** Rows with a photo each: drinks, platters, event packs, add-ons. Same cart rules as every other item. */
function ProductTable({ group, catTitle, cart }) {
  const hasImg = group.items.some(it => it.img)
  return (
    <div className="ptable">
      <div className="ptable-top">
        <div>
          <h3>{group.title}</h3>
          {group.note && <p className="ptable-note">{group.note}</p>}
        </div>
        {group.photo && <img className="ptable-photo" src={PHOTO[group.photo]} alt="" loading="lazy" decoding="async" />}
      </div>
      <ul className={`ptable-rows${hasImg ? '' : ' no-img'}`}>
        <li className="ptable-head" aria-hidden="true">
          {hasImg && <span />}<span>Item</span><span>Price</span><span>Minimum</span><span />
        </li>
        {group.items.map(it => {
          const line = cart.lines[it.id]
          return (
            <li key={it.id} className={line ? 'sel' : ''}>
              {hasImg && <div className={`pt-img${CAN_KEYS.includes(it.img) ? ' tall' : ''}`}>{it.img && <img src={ITEM_IMG[it.img]} alt="" loading="lazy" decoding="async" />}</div>}
              <div className="pt-info">
                <strong>{it.name}</strong>
                {it.desc && <p>{it.desc}</p>}
              </div>
              <div className="pt-price"><b>{money(it.price)}</b><span>{it.unit || 'each'}</span></div>
              <div className="pt-min">{it.moqKey ? `${MOQ_RULES[it.moqKey].total} in total` : it.min > 1 ? `${it.min}` : 'None'}</div>
              <div className="pt-act">
                {line ? (
                  <Stepper qty={line.qty} label={it.name} onDec={() => cart.dec(it.id)} onInc={() => cart.add(it, catTitle)} />
                ) : (
                  <button type="button" className="row-add" onClick={() => cart.add(it, catTitle)}>
                    <Icon name="plus" size={14} stroke={2.6} /> Add {it.min > 1 ? it.min : ''}
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Card({ img, title, sub, children, collapsible = false, defaultOpen = true, count = 0 }) {
  return (
    <article className="shop-card picker">
      <div className="shop-photo"><img src={img} alt="" loading="lazy" decoding="async" /></div>
      <div className="shop-card-body">
        {collapsible ? (
          <Accordion level="h3" title={title} count={count} defaultOpen={defaultOpen}>{children}</Accordion>
        ) : (
          <>
            <h3>{title}</h3>
            {sub && <p>{sub}</p>}
            {children}
          </>
        )}
      </div>
    </article>
  )
}

export default function Shop({ cat, cart, onCart }) {
  const show = (k) => cat === 'all' || cat === k || !TABS.some(t => t.key === cat)
  const top = useRef(null)
  const [stuck, setStuck] = useState(false)
  const bgRef = useRef(null)

  // The tab bar sits on the hero artwork; once it pins under the nav it gets a solid backdrop
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      if (top.current) setStuck(top.current.getBoundingClientRect().top <= 70)
      // The artwork softens as the page scrolls over it
      if (bgRef.current) bgRef.current.style.setProperty('--bg-blur', `${Math.min(10, window.scrollY / 45).toFixed(1)}px`)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  // Jump to the products when arriving via a category link
  useEffect(() => {
    if (cat !== 'all' && top.current) {
      const y = top.current.getBoundingClientRect().top + window.scrollY - 76
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, [cat])

  return (
    <main className="shop">
      <header className="shop-hero">
        <div className="shop-hero-bg" ref={bgRef} aria-hidden="true">
          <img src={shopBg} alt="" decoding="async" fetchpriority="high" />
        </div>
        <div className="wrap shop-hero-in">
          <p className="kicker">The shop</p>
          <h1><span>Fresh from our kitchen.</span></h1>
          <p>Handmade in Perth. Add what you like to your cart, then check out and we will confirm everything within 24 hours.</p>
          <ul className="shop-facts">
            <li><Icon name="clock" size={16} /> Confirmed within 24 hours</li>
            <li><Icon name="truck" size={16} /> Delivery or pickup</li>
            <li><Icon name="leaf" size={16} /> Minimums shown per item</li>
          </ul>
        </div>
      </header>

      <div className={`shop-tabs${stuck ? ' is-stuck' : ''}`} ref={top}>
        <div className="wrap">
          <div className="shop-tabs-row" role="tablist" aria-label="Shop categories">
            {TABS.map(t => (
              <button key={t.key} role="tab" aria-selected={cat === t.key || (t.key === 'all' && !TABS.some(x => x.key === cat))}
                      className={cat === t.key ? 'on' : ''} onClick={() => goShop(t.key === 'all' ? '' : t.key)}>
                <Icon name={t.icon} size={17} /><span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="shop-sheet">
      <div className="wrap shop-body">
        {show('chinchin') && (
          <Reveal as="section" className="shop-sec picker">
            <div className="shop-sec-head">
              <h2>Chin-Chin</h2>
              <p>Crunchy, buttery and made in 30 flavours. Same price for every flavour.</p>
            </div>
            <div className="shop-cc"><ChinChinPanel cart={cart} photos={CC_PHOTOS} /></div>
          </Reveal>
        )}

        {CATALOGUE.filter(c => show(c.key)).map(c => {
          const cards = c.groups.filter(g => g.display !== 'table' && !g.builder)
          const tables = c.groups.filter(g => g.display === 'table')
          const builders = c.groups.filter(g => g.builder)
          const banner = BANNER[c.key]
          return (
            <Reveal as="section" key={c.key} className="shop-sec">
              <div className="shop-sec-head"><h2>{c.title}</h2><p>{c.blurb}</p></div>
              {c.moq && <MoqNotice cart={cart} rule={c.moq} />}
              {banner && <img className="shop-banner" src={banner.img} alt={banner.alt} loading="lazy" decoding="async" />}
              {cards.length > 0 && (
                <div className="shop-grid">
                  {cards.map((g, i) => (
                    <Card key={g.title} img={PHOTO[g.photo]} title={g.title} collapsible
                          defaultOpen={i === 0 || isWide()}
                          count={g.items.filter(it => cart.lines[it.id]).length}>
                      <ItemRows group={g} catTitle={c.title} cart={cart} />
                    </Card>
                  ))}
                </div>
              )}
              {tables.map(g => <ProductTable key={g.title} group={g} catTitle={c.title} cart={cart} />)}
              {builders.map(g => (
                <div key={g.title} className="ptable">
                  <div className="ptable-top"><div><h3>{g.title}</h3><p className="ptable-note">{g.note}</p></div></div>
                  <DessertBuilder cart={cart} catTitle={c.title} images={{ 'pp-box30': dessert, 'pp-box60': dessert2 }} />
                </div>
              ))}
              {c.footnote && <p className="shop-note">{c.footnote}</p>}
            </Reveal>
          )
        })}
      </div>
      </div>

      <div className={`shop-bar${cart.list.length ? ' show' : ''}`}>
        <div><small>{cart.list.length} {cart.list.length === 1 ? 'item' : 'items'} in your cart</small><b>{money(cart.total)}</b></div>
        <button type="button" onClick={onCart}>View cart <Icon name="arrow" size={16} /></button>
      </div>
    </main>
  )
}
