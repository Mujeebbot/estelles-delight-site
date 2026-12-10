import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { WHATSAPP, EMAIL } from '../data/menu.js'
import flyerCourse from '../assets/images/flyer-course.webp'
import flyerMentor from '../assets/images/flyer-mentorship.webp'
import flyerCutter from '../assets/images/flyer-cutter.webp'

const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const offers = [
  {
    key: 'course',
    flyer: flyerCourse,
    alt: 'Flyer: Turn your chin-chin into a profitable chin-chin business',
    tag: 'Online program',
    title: 'Chin-Chin Business Program',
    lead: 'Your complete guide to building, growing and scaling a profitable chin-chin business.',
    price: '$200', unit: 'USD, one-time payment',
    meta: 'Instant access. Learn at your pace, online on Telegram.',
    points: [
      'Complete business eBook, Mastering Chin-Chin Business, with 12+ chin-chin flavours',
      'Step-by-step training videos',
      'Costing and pricing templates, plus business tools and templates',
      'Vendor and supplier contacts and an equipment sourcing guide',
      'Lifetime access to all materials',
    ],
    learn: ['Produce high-quality chin-chin consistently', 'A proven pricing system for real profit', 'Packaging and branding that attract customers', 'Position your brand and scale for the long term'],
    cta: 'Enrol in the program',
    msg: "Hi Estelle's Delight, I'd like to enrol in the Chin-Chin Business Program.",
  },
  {
    key: 'mentor',
    flyer: flyerMentor,
    alt: 'Flyer: Food Brand Builder consultation and mentorship',
    tag: 'Consultation and mentorship',
    title: 'Food Brand Builder',
    lead: 'Build a profitable snacks and pastry brand with clarity and structure. Guided by Esther Onyeachu, Food Business Strategist.',
    tiers: [
      { name: 'Starter Clarity Session', price: '$150', what: '60 min private strategy call. Business structure, pricing clarity, packaging direction, target market insight and 7-day follow-up support.' },
      { name: 'Business Builder Session', price: '$200', what: '90 min advanced brand strategy. Full product and pricing review, positioning, packaging upgrade guidance and a social media page audit.' },
      { name: 'The Food Brand Accelerator', price: '$500', what: '4 weeks intensive. Four private sessions (one a week), profit system optimisation, packaging and supplier strategy, a scaling roadmap and ongoing support.' },
    ],
    meta: 'Prices in USD. Limited mentorship slots available monthly, for serious snack and pastry entrepreneurs only.',
    cta: 'Apply for mentorship',
    msg: "Hi Estelle's Delight, I'd like to apply for Food Brand Builder mentorship.",
  },
  {
    key: 'cutter',
    flyer: flyerCutter,
    alt: 'Flyer: Chin-chin cutter machine now available',
    tag: 'Equipment',
    title: 'Chin-Chin Cutter',
    lead: 'The same machine we use at Estelle\u2019s Delight, now available to order.',
    price: '$350', unit: 'USD, excluding shipping',
    meta: 'Worldwide shipping. Free logo customisation on your machine at no extra cost.',
    points: [
      'Saves time: cuts large quantities of chin-chin in minutes',
      'Uniform size and shape for consistent, professional results',
      'Easy to use, no special skills required',
      'Durable and reliable for home bakers and commercial use',
    ],
    cta: 'Order a cutter',
    msg: "Hi Estelle's Delight, I'd like to order the Chin-Chin Cutter machine.",
  },
]

export default function Training({ onImageClick }) {
  return (
    <section id="training" className="training-section section">
      <div className="wrap">
        <Reveal className="learn-head">
          <p className="kicker">Learn with us</p>
          <h2>Turn your passion into a profitable food business.</h2>
          <p>
            Learn the system behind Estelle&rsquo;s Delight. Train online at your own pace, get one-to-one
            mentorship, or start producing with the same chin-chin cutter we use.
          </p>
        </Reveal>

        <div className="learn-grid">
          {offers.map((o, i) => (
            <Reveal key={o.key} className="learn-card" delay={i * 0.08}>
              <button type="button" className="learn-flyer" onClick={() => onImageClick?.(o.flyer)} aria-label={`View the ${o.title} flyer`}>
                <img src={o.flyer} alt={o.alt} loading="lazy" decoding="async" />
                <span><Icon name="arrowUR" size={15} /> View flyer</span>
              </button>
              <div className="learn-body">
                <p className="learn-tag">{o.tag}</p>
                <h3>{o.title}</h3>
                <p className="learn-lead">{o.lead}</p>

                {o.price && (
                  <p className="learn-price"><b>{o.price}</b><span>{o.unit}</span></p>
                )}

                {o.points && (
                  <ul className="learn-points">
                    {o.points.map(p => <li key={p}><Icon name="check" size={15} stroke={2.6} /> {p}</li>)}
                  </ul>
                )}

                {o.learn && (
                  <>
                    <p className="learn-sub">You will learn</p>
                    <ul className="learn-points learn-points-soft">
                      {o.learn.map(p => <li key={p}><Icon name="check" size={15} stroke={2.6} /> {p}</li>)}
                    </ul>
                  </>
                )}

                {o.tiers && (
                  <ul className="learn-tiers">
                    {o.tiers.map(t => (
                      <li key={t.name}>
                        <div><strong>{t.name}</strong><b>{t.price}<small> USD</small></b></div>
                        <p>{t.what}</p>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="learn-meta">{o.meta}</p>
                <a className="btn btn-solid learn-cta" href={wa(o.msg)} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={18} /> {o.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="learn-foot">
          Prefer Instagram? Message <a href="https://instagram.com/estelles_delight" target="_blank" rel="noreferrer">@estelles_delight</a>,
          or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    </section>
  )
}
