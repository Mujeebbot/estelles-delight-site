import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

/** A bold, hard-to-miss strip that points people at the pack builder. */
export default function PackBanner({ onBuild, count }) {
  return (
    <section className="pack-banner" aria-label="Build your own pack">
      <Reveal className="wrap pack-banner-in">
        <span className="pack-banner-badge" aria-hidden="true"><Icon name="box" size={30} stroke={2} /></span>
        <div className="pack-banner-text">
          <p className="pack-banner-kicker">Mix and match</p>
          <h2>Build your own pack</h2>
          <p>Pick small chops, grills, pies, puff-puff and drinks in one order. Watch the total add up, then send it to us in a tap.</p>
        </div>
        <button type="button" className="pack-banner-cta" onClick={onBuild}>
          {count > 0 ? 'Continue your pack' : 'Start building'} <Icon name="arrow" size={20} />
        </button>
      </Reveal>
    </section>
  )
}
