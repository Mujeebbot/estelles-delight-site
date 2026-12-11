import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon.jsx'
import { CATALOGUE, CHINCHIN_SIZES, CHINCHIN_CATEGORIES, SOLD_OUT_FLAVOURS, MOQ_RULES, DESSERT, money } from '../data/menu.js'
import { flavours } from '../data/flavours.js'

/** Open/close section with a chevron. Shows a small count when something inside is in the cart. */
export function Accordion({ title, meta, count = 0, defaultOpen = true, level = 'h4', className = '', children }) {
  const [open, setOpen] = useState(defaultOpen)
  const Tag = level
  const id = useId()
  return (
    <div className={`acc ${className}${open ? ' open' : ''}`}>
      <Tag className="acc-title">
        <button type="button" className="acc-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
          <span className="acc-name">{title}{meta && <small>{meta}</small>}</span>
          {count > 0 && <em className="acc-count">{count} added</em>}
          <span className="acc-chev" aria-hidden="true"><Icon name="chevD" size={18} stroke={2.4} /></span>
        </button>
      </Tag>
      <div className="acc-body" id={id}><div className="acc-inner">{children}</div></div>
    </div>
  )
}

const isWide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 621px)').matches
export { isWide }

/** "x each" / "x per pack", plus the item's own minimum when it has one. */
export const priceText = (it) => `${money(it.price)} ${it.unit || 'each'}${!it.moqKey && it.min > 1 ? `, minimum ${it.min}` : ''}`

/** Live progress toward a minimum that spans several items ("6 cans, any mix"). */
export function MoqNotice({ cart, rule }) {
  const r = MOQ_RULES[rule]
  if (!r) return null
  const have = cart.list.filter(l => l.moqKey === rule).reduce((n, l) => n + l.qty, 0)
  const ok = have >= r.total
  return (
    <p className={`moq-notice${ok ? ' ok' : have > 0 ? ' warn' : ''}`} role="status">
      <Icon name={ok ? 'check' : 'clock'} size={16} stroke={2.4} />
      {ok ? `Minimum reached: ${have} ${r.noun}.`
        : have > 0 ? `${have} of ${r.total} ${r.noun} added. Add ${r.total - have} more to order.`
        : `Minimum order is ${r.total} ${r.noun}, any combination.`}
    </p>
  )
}

/** Quantity stepper used for every line. */
export function Stepper({ qty, onDec, onInc, label }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={onDec} aria-label={`Fewer ${label}`}><Icon name="minus" size={14} stroke={2.4} /></button>
      <output>{qty}</output>
      <button type="button" onClick={onInc} aria-label={`More ${label}`}><Icon name="plus" size={14} stroke={2.4} /></button>
    </div>
  )
}

/** Rows of items inside one group (pies, small chops, drinks...). */
export function ItemRows({ group, catTitle, cart }) {
  return (
    <ul className="rows">
      {group.items.map(it => {
        const line = cart.lines[it.id]
        return (
          <li key={it.id} className={line ? 'sel' : it.soldOut ? 'out' : ''}>
            <div className="row-text">
              <strong>{it.name}</strong>
              <small>{priceText(it)}</small>
              {it.desc && <small className="row-desc">{it.desc}</small>}
            </div>
            {line ? (
              <Stepper qty={line.qty} label={it.name} onDec={() => cart.dec(it.id)} onInc={() => cart.add(it, catTitle)} />
            ) : it.soldOut ? (
              <span className="row-out">Sold out</span>
            ) : (
              <button type="button" className="row-add" onClick={() => cart.add(it, catTitle)}>
                <Icon name="plus" size={14} stroke={2.6} /> Add {it.min > 1 ? it.min : ''}
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Chin-Chin: choose a size, then tap flavours. When `photos` is given (shop page)
 * the sizes are shown as photo cards, otherwise as compact buttons.
 */
export function ChinChinPanel({ cart, photos }) {
  const [size, setSize] = useState(CHINCHIN_SIZES[0])
  const line = (f) => cart.lines[`cc-${f}-${size.key}`]
  const add = (f) => cart.add({
    id: `cc-${f}-${size.key}`, name: `${f} Chin-Chin, ${size.label}`,
    price: size.price, min: size.min, step: 1,
  }, 'Chin-Chin')

  const chipsFor = (cat) => (
    <div className="chips">
      {cat.items.map(f => {
        const l = line(f)
        return (
          <div key={f} className={`chip${l ? ' sel' : ''}`}>
            <button type="button" disabled={SOLD_OUT_FLAVOURS.includes(f) && !l} onClick={() => !l && add(f)} aria-pressed={!!l}>
              {l && <Icon name="check" size={14} stroke={2.6} />}{f}
            </button>
            {l && (
              <span className="chip-qty">
                <button type="button" onClick={() => cart.dec(l.id)} aria-label={`Fewer ${f}`}><Icon name="minus" size={12} stroke={3} /></button>
                <output>{l.qty}</output>
                <button type="button" onClick={() => add(f)} aria-label={`More ${f}`}><Icon name="plus" size={12} stroke={3} /></button>
              </span>
            )}
          </div>
        )
      })}
    </div>
  )

  const [catKey, setCatKey] = useState(CHINCHIN_CATEGORIES[0].key)
  const activeCat = CHINCHIN_CATEGORIES.find(c => c.key === catKey) || CHINCHIN_CATEGORIES[0]
  const activeMeta = flavours.find(f => f.key === activeCat.key)

  return (
    <>
      <p className="picker-blurb">Pick a size, then tap the flavours you want. Mix and match across all four families.</p>

      {photos ? (
        <div className="size-cards" role="radiogroup" aria-label="Chin-Chin size">
          {CHINCHIN_SIZES.map(s => (
            <button key={s.key} type="button" role="radio" aria-checked={size.key === s.key}
                    className={size.key === s.key ? 'on' : ''} onClick={() => setSize(s)}>
              <img src={photos[s.key]} alt="" loading="lazy" decoding="async" />
              <b>{s.label}</b>
              <span>{money(s.price)}</span>
              {size.key === s.key && <i><Icon name="check" size={14} stroke={3} /></i>}
            </button>
          ))}
        </div>
      ) : (
        <div className="size-row" role="radiogroup" aria-label="Chin-Chin size">
          {CHINCHIN_SIZES.map(s => (
            <button key={s.key} type="button" role="radio" aria-checked={size.key === s.key}
                    className={size.key === s.key ? 'on' : ''} onClick={() => setSize(s)}>
              <b>{s.label}</b><span>{money(s.price)}</span>
            </button>
          ))}
        </div>
      )}
      <p className="picker-note">
        {size.note ? `${size.note}. ` : ''}Baileys carries a small extra charge, we will confirm it with you.
      </p>

      {photos ? (
        <div className="flavour-grid cc-browser">
          <div className="flavour-tabs">
            {CHINCHIN_CATEGORIES.map(cat => {
              const meta = flavours.find(f => f.key === cat.key)
              const on = cat.key === catKey
              const picked = cat.items.filter(f => line(f)).length
              return (
                <div key={cat.key} className={`flavour-tab${on ? ' active' : ''}`}>
                  <button type="button" className="ft-head" aria-expanded={on} onClick={() => setCatKey(cat.key)}>
                    <span className="ft-icon"><Icon name={meta?.icon === 'nut' ? 'sparkle' : (meta?.icon || 'cookie')} size={20} /></span>
                    <h3>{cat.name}</h3>
                    {picked > 0 && <em className="acc-count">{picked} added</em>}
                    <span className="ft-count">{cat.items.length} flavours</span>
                  </button>
                  <div className="ft-thumb"><img src={meta?.image} alt="" loading="lazy" decoding="async" /></div>
                  <div className="ft-pick">{chipsFor(cat)}</div>
                </div>
              )
            })}
            <div className="flavour-price-badge">
              <span>{activeCat.name}</span><span style={{ opacity: 0.3 }}>·</span><strong>from $10</strong>
            </div>
          </div>
          <div className="flavour-visual">
            <AnimatePresence mode="wait">
              <motion.img key={activeCat.key} src={activeMeta?.image} alt={activeMeta?.alt || activeCat.name}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.32, ease: [0.2, 0.7, 0.3, 1] }} />
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <>
      {CHINCHIN_CATEGORIES.map((cat, i) => {
        const picked = cat.items.filter(f => line(f)).length
        return (
          <Accordion key={cat.key} className="flavour-block" title={cat.name} meta={`${cat.items.length} flavours`}
                     count={picked} defaultOpen={i === 0 || isWide()}>
            <div className="chips">
              {cat.items.map(f => {
                const l = line(f)
                return (
                  <div key={f} className={`chip${l ? ' sel' : ''}`}>
                    <button type="button" disabled={SOLD_OUT_FLAVOURS.includes(f) && !l} onClick={() => !l && add(f)} aria-pressed={!!l}>
                      {l && <Icon name="check" size={14} stroke={2.6} />}{f}
                    </button>
                    {l && (
                      <span className="chip-qty">
                        <button type="button" onClick={() => cart.dec(l.id)} aria-label={`Fewer ${f}`}><Icon name="minus" size={12} stroke={3} /></button>
                        <output>{l.qty}</output>
                        <button type="button" onClick={() => add(f)} aria-label={`More ${f}`}><Icon name="plus" size={12} stroke={3} /></button>
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </Accordion>
        )
      })}
        </>
      )}
    </>
  )
}

/** Tabbed picker used in the order wizard and the Build Your Pack section. */
export function ItemPicker({ cart, only, dark = false }) {
  const cats = [{ key: 'chinchin', title: 'Chin-Chin', icon: 'cookie' }, ...CATALOGUE]
    .filter(c => !only || only.includes(c.key))
  const [tab, setTab] = useState(cats[0].key)
  const active = cats.find(c => c.key === tab) || cats[0]

  return (
    <div className={`picker${dark ? ' picker-dark' : ''}`}>
      <div className="picker-tabs" role="tablist">
        {cats.map(c => {
          const n = cart.list.filter(l => l.group === (c.key === 'chinchin' ? 'Chin-Chin' : c.title)).length
          return (
            <button key={c.key} role="tab" aria-selected={tab === c.key}
                    className={tab === c.key ? 'on' : ''} onClick={() => setTab(c.key)} type="button">
              <Icon name={c.icon} size={18} />
              <span>{c.title}</span>
              {n > 0 && <i>{n}</i>}
            </button>
          )
        })}
      </div>

      <div className="picker-panel" key={tab}>
        {active.key === 'chinchin' ? <ChinChinPanel cart={cart} /> : (
          <>
            <p className="picker-blurb">{active.blurb}</p>
            {active.moq && <MoqNotice cart={cart} rule={active.moq} />}
            {active.groups.map(g => (
              <div key={g.title} className="flavour-block">
                <h4>{g.title}</h4>
                {g.note && <p className="picker-note">{g.note}</p>}
                {g.builder ? <DessertBuilder cart={cart} catTitle={active.title} /> : <ItemRows group={g} catTitle={active.title} cart={cart} />}
              </div>
            ))}
            {active.options && <PuffOptions options={active.options} />}
            {active.footnote && <p className="picker-note">{active.footnote}</p>}
          </>
        )}
      </div>
    </div>
  )
}

const hashCode = (str) => { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36) }

/** Puff-puff dessert boxes: the customer chooses a glaze or dusting and a topping for every variety. */
export function DessertBuilder({ cart, catTitle, images = {} }) {
  const [boxId, setBoxId] = useState(DESSERT.boxes[0].id)
  const [modeIdx, setModeIdx] = useState(0)
  const [picks, setPicks] = useState([])
  const [added, setAdded] = useState(false)
  const box = DESSERT.boxes.find(b => b.id === boxId)
  const mode = box.modes[Math.min(modeIdx, box.modes.length - 1)]
  const slots = Array.from({ length: mode.varieties }, (_, i) => picks[i] || {})
  const combos = slots.map(s => (s.base && s.top ? `${s.base} + ${s.top}` : null))
  const complete = combos.every(Boolean)
  const dupes = complete && new Set(combos).size < combos.length
  const pick = (i, key, val) => { setAdded(false); setPicks(p => { const n = [...p]; n[i] = { ...(n[i] || {}), [key]: val }; return n }) }
  const chooseBox = (id) => { setBoxId(id); setModeIdx(0); setPicks([]); setAdded(false) }

  const addBox = () => {
    if (!complete || dupes) return
    const detail = combos.map((c, i) => `Variety ${i + 1}: ${c}`)
    const id = `${box.id}~${hashCode([mode.varieties, ...combos].join('|'))}`
    cart.add({ id, name: `${box.name}, ${mode.varieties} varieties (${mode.each} of each)`, price: box.price, min: 1, step: 1, detail }, catTitle)
    setPicks([]); setAdded(true)
  }

  return (
    <div className="dessert-builder">
      <p className="db-label"><b>1</b> Choose your box</p>
      <div className="db-boxes">
        {DESSERT.boxes.map(b => (
          <button key={b.id} type="button" className={`db-box${b.id === boxId ? ' on' : ''}`} aria-pressed={b.id === boxId} onClick={() => chooseBox(b.id)}>
            {images[b.id] && <img src={images[b.id]} alt="" loading="lazy" decoding="async" />}
            <span><strong>{b.name}</strong><em>{money(b.price)}</em></span>
          </button>
        ))}
      </div>

      {box.modes.length > 1 && (
        <>
          <p className="db-label"><b>2</b> How many varieties?</p>
          <div className="opt-chips">
            {box.modes.map((m, i) => (
              <button key={m.varieties} type="button" className={`opt-chip${i === modeIdx ? ' on' : ''}`} aria-pressed={i === modeIdx}
                      onClick={() => { setModeIdx(i); setPicks([]); setAdded(false) }}>
                {m.varieties} varieties, {m.each} of each
              </button>
            ))}
          </div>
        </>
      )}

      <p className="db-label"><b>{box.modes.length > 1 ? 3 : 2}</b> Build each variety ({mode.each} pieces each)</p>
      <div className="db-varieties">
        {slots.map((s, i) => (
          <fieldset key={i} className="db-variety">
            <legend>Variety {i + 1}</legend>
            {DESSERT.bases.map(group => (
              <div key={group.label} className="db-row">
                <span>{group.label}</span>
                <div className="opt-chips">
                  {group.items.map(o => (
                    <button key={o} type="button" className={`opt-chip${s.base === o ? ' on' : ''}`} aria-pressed={s.base === o} onClick={() => pick(i, 'base', o)}>{o}</button>
                  ))}
                </div>
              </div>
            ))}
            <div className="db-row">
              <span>Topping</span>
              <div className="opt-chips">
                {DESSERT.toppings.map(o => (
                  <button key={o} type="button" className={`opt-chip${s.top === o ? ' on' : ''}`} aria-pressed={s.top === o} onClick={() => pick(i, 'top', o)}>{o}</button>
                ))}
              </div>
            </div>
          </fieldset>
        ))}
      </div>

      {dupes && <p className="moq-notice warn" role="alert"><Icon name="clock" size={16} stroke={2.4} /> Each variety should be different. Change one of your combinations.</p>}
      <div className="db-foot">
        <button type="button" className="db-add" onClick={addBox} disabled={!complete || dupes}>
          <Icon name="plus" size={16} stroke={2.6} /> Add {box.name} to your order, {money(box.price)}
        </button>
        {!complete && <small>Choose a glaze or dusting and a topping for every variety.</small>}
        {added && <small className="db-ok"><Icon name="check" size={14} stroke={2.6} /> Added. Build another, or open your cart.</small>}
      </div>
    </div>
  )
}

export function PuffOptions({ options }) {
  return (
    <div className="pp-options">
      {options.map(o => (
        <p key={o.label}><b>{o.label}:</b> {o.items.join(', ')}</p>
      ))}
    </div>
  )
}

export function CartSummary({ cart, empty = 'Nothing added yet.' }) {
  if (!cart.list.length) return <p className="cart-empty">{empty}</p>
  return (
    <>
    {cart.shortfalls.map(f => (
      <p key={f.key} className="moq-notice warn" role="alert">
        <Icon name="clock" size={16} stroke={2.4} /> Add {f.need} more {f.noun} to reach the minimum of {f.total}.
      </p>
    ))}
    <ul className="cart-lines">
      {cart.list.map(l => (
        <li key={l.id}>
          <div className="cl-main">
            <strong>{l.name}</strong>
            <small>{l.qty} × {money(l.price)}</small>
            {l.detail && <small className="cl-detail">{l.detail.join(' · ')}</small>}
          </div>
          <Stepper qty={l.qty} label={l.name} onDec={() => cart.dec(l.id)} onInc={() => cart.add(l, l.group)} />
          <b className="cl-total">{money(l.qty * l.price)}</b>
          <button type="button" className="cl-x" onClick={() => cart.remove(l.id)} aria-label={`Remove ${l.name}`}><Icon name="x" size={14} /></button>
        </li>
      ))}
    </ul>
    </>
  )
}
