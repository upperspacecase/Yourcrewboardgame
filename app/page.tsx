export default function Home() {
  return (
    <>
      <section className="hero" aria-label="Hero">
        <div
          className="hero__image"
          role="img"
          aria-label="A premium rigid box on a wooden table revealing a stack of square photo cards, with handwritten prompt cards beside it."
        />

        <div className="hero__inner">
          <header className="hero__nav">
            <a href="/" className="hero__brand" aria-label="ROSTER — home">
              ROSTER
            </a>
          </header>

          <div className="hero__content">
            <h1 className="hero__headline">
              Your team,
              <br />
              as a <em>playable</em>
              <br />
              system.
            </h1>

            <p className="hero__lede">
              A premium social game for remote teams, offsites, and onboarding.
              Built from your actual people.
            </p>
            <p className="hero__lede hero__lede--accent">
              Designed to compress months of social familiarity into 45 minutes.
            </p>

            <form
              className="hero__form"
              action="#"
              method="post"
              noValidate
            >
              <label className="hero__field">
                <span className="hero__label">Team size</span>
                <select name="team_size" required defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  <option value="5-15">5–15</option>
                  <option value="16-30">16–30</option>
                  <option value="31-50">31–50</option>
                  <option value="51-100">51–100</option>
                  <option value="100+">100+</option>
                </select>
              </label>
              <label className="hero__field">
                <span className="hero__label">Work email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <button type="submit" className="hero__submit">
                Build a set <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="beats" aria-label="What makes this different">
        <div className="container beats__grid">
          <article className="beat">
            <h3 className="beat__title">One kit per teammate.</h3>
            <p className="beat__body">
              Everyone gets the full deck — your whole team&apos;s faces, in
              their hands.
            </p>
          </article>
          <article className="beat">
            <h3 className="beat__title">Modular by design.</h3>
            <p className="beat__body">
              New hire joins? We ship them a starter kit and an add-on card to
              everyone else. Your team stays current as it grows.
            </p>
          </article>
          <article className="beat">
            <h3 className="beat__title">Designed to be kept.</h3>
            <p className="beat__body">
              Wood boards, archival prints, a bag worth setting on the shelf.
              Not another swag box destined for the bin.
            </p>
          </article>
          <article className="beat">
            <h3 className="beat__title">Co-branded with your logo.</h3>
            <p className="beat__body">
              Your mark on the board, the bag, and the box. A kit that looks
              like it came from your company — because it did.
            </p>
          </article>
        </div>
      </section>

      <section className="questions" aria-labelledby="questions-heading">
        <div className="container container--narrow">
          <p className="eyebrow">The game</p>
          <h2 className="section-head__title" id="questions-heading">
            The questions are the game.
            <br />
            Not the faces.
          </h2>

          <ul className="questions__list">
            <li>&ldquo;Who replies instantly?&rdquo;</li>
            <li>&ldquo;Who says &lsquo;quick call?&rsquo;&rdquo;</li>
            <li>&ldquo;Who would survive a startup apocalypse?&rdquo;</li>
            <li>&ldquo;Who has strong opinions about coffee?&rdquo;</li>
            <li>&ldquo;Who accidentally becomes the trip planner?&rdquo;</li>
          </ul>

          <div className="questions__payoff">
            <p>The best rounds become conversations.</p>
            <p>Then stories.</p>
            <p>Then team lore.</p>
          </div>
        </div>
      </section>

      <section className="distributed" aria-labelledby="distributed-heading">
        <div className="container container--split">
          <div>
            <p className="eyebrow">For</p>
            <h2 className="section-head__title" id="distributed-heading">
              Built for distributed teams.
            </h2>
          </div>
          <div className="distributed__lists">
            <div className="distributed__group">
              <p className="distributed__label">Perfect for</p>
              <ul className="distributed__list">
                <li>Remote startups</li>
                <li>Creative studios</li>
                <li>DAOs</li>
                <li>Accelerators</li>
                <li>Fellowships</li>
                <li>Leadership retreats</li>
                <li>Onboarding cohorts</li>
                <li>Offsites</li>
              </ul>
            </div>
            <div className="distributed__group">
              <p className="distributed__label">Especially teams who</p>
              <ul className="distributed__list">
                <li>Work asynchronously</li>
                <li>Rarely meet in person</li>
                <li>Hire globally</li>
                <li>Want stronger culture without forced culture</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="arrives" aria-labelledby="arrives-heading">
        <div className="container container--split">
          <div>
            <p className="eyebrow">The kit</p>
            <h2 className="section-head__title" id="arrives-heading">
              What arrives.
            </h2>
            <p className="arrives__intro">
              A premium boxed set designed to live on a shelf, not disappear
              into swag.
            </p>
          </div>
          <div>
            <p className="arrives__label">Inside</p>
            <ul className="arrives__list">
              <li>Two folding game boards</li>
              <li>Portrait card decks</li>
              <li>Social prompt cards</li>
              <li>Onboarding guide</li>
              <li>Team lore booklet</li>
              <li>Linen storage pouch</li>
            </ul>
            <p className="arrives__note">
              Printed on heavyweight textured stock with a rigid setup box.
              Designed more like a design object than a party game.
            </p>
          </div>
        </div>
      </section>

      <section className="pricing" aria-labelledby="pricing-heading">
        <div className="container">
          <header className="section-head section-head--center">
            <p className="eyebrow">Pricing</p>
            <h2 className="section-head__title" id="pricing-heading">
              Pick your set.
            </h2>
            <p className="section-head__sub">
              Placeholder pricing. Final numbers at checkout.
            </p>
          </header>

          <div className="pricing__grid">
            <article className="tier">
              <header className="tier__head">
                <h3 className="tier__name">The Set</h3>
                <p className="tier__sub">2 boards, 24 people</p>
              </header>
              <p className="tier__price">$XXX</p>
              <ul className="tier__list">
                <li>2 × A3 mounted boards</li>
                <li>2 × 24-card decks</li>
                <li>Linen pouch + rulebook</li>
              </ul>
              <a className="tier__cta" href="#build">
                Build the Set →
              </a>
            </article>

            <article className="tier tier--featured">
              <header className="tier__head">
                <span className="tier__badge">Most popular</span>
                <h3 className="tier__name">The Mini</h3>
                <p className="tier__sub">1 board, 12 people</p>
              </header>
              <p className="tier__price">$XX</p>
              <ul className="tier__list">
                <li>1 × A3 mounted board</li>
                <li>1 × 12-card deck</li>
                <li>Linen pouch + rulebook</li>
              </ul>
              <a className="tier__cta" href="#build">
                Build the Mini →
              </a>
            </article>

            <article className="tier">
              <header className="tier__head">
                <h3 className="tier__name">Add a friend</h3>
                <p className="tier__sub">Extra card, any time</p>
              </header>
              <p className="tier__price">
                $X<span className="tier__per">/card</span>
              </p>
              <ul className="tier__list">
                <li>Single extra card</li>
                <li>Matched to your existing set</li>
                <li>Order whenever the crew grows</li>
              </ul>
              <a className="tier__cta" href="#build">
                Add a card →
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <div className="container container--narrow">
          <header className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-head__title" id="faq-heading">
              A few things people ask.
            </h2>
          </header>

          <div className="faq__list">
            <details className="faq__item">
              <summary>Can the photos be candid?</summary>
              <p>
                Yes. The more <em>them</em>, the better.
              </p>
            </details>
            <details className="faq__item">
              <summary>Someone joins the crew later?</summary>
              <p>Order an extra card any time. It&apos;ll match your existing set.</p>
            </details>
            <details className="faq__item">
              <summary>International shipping?</summary>
              <p>[yes/no — placeholder]</p>
            </details>
            <details className="faq__item">
              <summary>Is this Guess Who?</summary>
              <p>It&apos;s a love letter to it. Not affiliated with Hasbro.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-heading">
        <div className="container container--narrow final-cta__inner">
          <h2 className="final-cta__title" id="final-cta-heading">
            Your crew deserves a relic.
          </h2>
          <a className="hero__cta final-cta__btn" href="#build">
            Build your set <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <footer className="site-foot">
        <div className="container site-foot__inner">
          <span className="site-foot__brand">ROSTER</span>
          <span className="site-foot__note">
            Custom people. Real connection. © 2026.
          </span>
        </div>
      </footer>
    </>
  );
}
