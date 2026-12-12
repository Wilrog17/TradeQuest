/* Pages that work without signing in: the landing page, the legal summaries and the beta page. Also the feedback form.
   Plain-language summaries of the drafts in docs/legal/. Keep both in step. No claims about investment returns. */
(function (root) {
  const DRAFT = '<p class="note info" role="note"><b>Beta draft.</b> This page is a plain-language summary that is still being reviewed. The full drafts have not been reviewed by a lawyer yet; that review must happen before public launch.</p>';
  const back = signedIn => `<p><a class="back-link" href="#${signedIn ? 'profile' : ''}">← ${signedIn ? 'Back to Profile' : 'Back to TradeQuest'}</a></p>`;
  const links = () => `<div class="legal-links" role="navigation" aria-label="About TradeQuest"><a href="#beta">About the beta</a><a href="#disclaimer">Disclaimers</a><a href="#terms">Terms</a><a href="#privacy">Privacy</a></div>`;

  const PAGES = {
    disclaimer: {title: 'Disclaimers', body: `${DRAFT}
      <h2>Education, not advice</h2><p>TradeQuest explains how saving, investing, markets and taxes work, in general terms. It is <b>not investment, financial, tax or legal advice</b>, and it does not recommend any security, fund or strategy for you. Before deciding anything about your own money, use official sources such as Investor.gov, FINRA and IRS.gov (the lessons link to them) or talk to a qualified professional. Figures such as tax limits change; each lesson says which year its figures are for.</p>
      <h2>Simulated trading</h2><ul><li>Every balance, holding, trade, gain and loss is <b>simulated</b>. No real money is involved, and you cannot deposit, withdraw or win money.</li><li><b>No order is ever sent to a real market, broker or exchange.</b></li><li>Markets shows real Nasdaq-listed companies by name and ticker, plus fictional practice companies. <b>Every price, chart and volume figure comes from TradeQuest’s simulator.</b> They are not live, delayed or historical market data, and not any company’s actual share price.</li><li>Simulated results <b>do not predict real results</b>. Real investing involves risk, including losing money, plus costs and taxes a simulation cannot fully reproduce.</li><li>Simulator news is fictional and never about a real company. TradeQuest is not affiliated with Nasdaq or any listed company.</li><li>Extra simulated cash from level rewards is a learning reward, not earnings, and has no cash value.</li></ul>`},
    terms: {title: 'Terms of use', body: `${DRAFT}
      <ul><li><b>Age.</b> You must be 13 or older. If you are under 18, a parent or guardian must agree to these terms with you.</li><li><b>Education only.</b> Nothing in TradeQuest is advice or a recommendation. See <a href="#disclaimer">Disclaimers</a>.</li><li><b>Simulated trading only.</b> No real money, no real orders, and simulated prices for every company.</li><li><b>Free learning.</b> All 80 units, their lessons, checks and exams, and simulated trading are free. Premium ($4.99/month) is described in the app, but no payment can be made during the beta. The 7-day preview needs no payment details and ends by itself.</li><li><b>Your account.</b> Keep your password private. You can download your data or delete your account at any time from Profile.</li><li><b>Fair use.</b> Do not try to break or overload the service, create accounts automatically, or post anything harmful in feedback.</li><li><b>Beta.</b> Features may change or break while we test. Feedback you send helps improve TradeQuest.</li></ul>`},
    privacy: {title: 'Privacy', body: `${DRAFT}
      <h2>What we keep, and why</h2><ul><li><b>Email and a password hash</b>, to sign you in. We never store your password itself.</li><li><b>Age:</b> your date of birth is checked at sign-up. Adults: not kept. Ages 13 to 17: only the date you turn 18. Under 13: no account is created.</li><li><b>Your learning progress and simulated trades</b>, so you can pick up where you left off.</li><li><b>Activity days:</b> which days you used TradeQuest and which features (for example “opened a lesson” or “made a simulated trade”). It helps us see what works during the beta. No IP address, device details or page addresses are kept with it.</li><li><b>Abuse limits:</b> your network (IP) address, and the email typed into a failed sign-in, are kept for 10 minutes to stop password guessing and spam, then deleted.</li><li><b>Feedback you send</b>, and error messages if something breaks (without your account).</li></ul>
      <h2>What we do not do</h2><p>No ads, no third-party trackers, no selling or sharing of your information, and no public profiles or messaging.</p>
      <h2>Your choices</h2><p>Download everything we keep, or delete your account and all of its data, from Profile → Account.</p>`},
    beta: {title: 'About the TradeQuest beta', body: `<p>Thanks for helping test TradeQuest. Here is what to expect.</p>
      <h2>What to try</h2><ol><li>Finish the welcome steps and your first lesson, including its knowledge check.</li><li>Open Markets, search for a company, and make a simulated trade.</li><li>Check your Portfolio and trade history.</li><li>Come back on another day and continue where you left off.</li><li>Tell us what was confusing, broken or great, with <a href="#feedback">Send feedback</a>.</li></ol>
      <h2>Known limitations</h2><ul>
        <li><b>All prices are simulated.</b> There is no live, delayed or historical market data. Real company names and tickers, simulated prices.</li>
        <li><b>No email yet.</b> Confirmation and password-reset emails are not sent. If you forget your password, contact the person who invited you.</li>
        <li><b>No payments.</b> Premium can be previewed free for 7 days; it cannot be bought.</li>
        <li><b>Premium challenges and advanced scenarios</b> are planned, not built.</li>
        <li><b>Some quiz options</b> in later units are being reviewed and may read oddly. Please report any that do.</li>
        <li><b>Accessibility:</b> automated accessibility checks found no problems, but a full review with a screen reader is still to come.</li>
        <li><b>Rare resets:</b> during the beta we may need to reset data, though we work hard to avoid it.</li></ul>`},
  };

  const page = (key, signedIn) => { const p = PAGES[key]; return `${back(signedIn)}<h1>${p.title}</h1>${p.body}${links()}`; };

  /* The landing page. The sign-up form keeps the same field ids as before (#auth, #email, #pw, #birth). */
  const landing = form => `<div class="landing">
    <header class="lp-top"><div class="brand">TradeQuest</div><span class="tag">BETA</span></header>
    <section class="lp-hero"><div class="lp-copy"><h1>Learn investing. Practise with simulated money.</h1>
      <p class="lp-lead">Short lessons, quick checks and a practice market, for teens and adults who are new to investing. Free.</p>
      <ul class="lp-points"><li>80 units, from saving basics to reading a company’s numbers</li><li>A practice portfolio with simulated prices: no real money, ever</li><li>XP, levels and streaks for steady learning. Gains or losses in the practice market never earn XP</li></ul></div>
      <div class="lp-form">${form}</div></section>
    <section class="lp-grid">
      <div class="card"><h2>How learning works</h2><ol><li><b>Read</b> a short lesson, one idea per screen.</li><li><b>Check</b> yourself with a 5-question knowledge check.</li><li><b>Unlock</b> the next lesson, and a unit exam after ten lessons.</li></ol><p class="mut">Each lesson links to official sources such as Investor.gov and IRS.gov.</p></div>
      <div class="card"><h2>How the practice market works</h2><p>You start with <b>$1,000 of simulated cash</b> and unlock more as you level up. Buy and sell real Nasdaq-listed companies and fictional practice companies at <b>simulated prices</b> from TradeQuest’s simulator. They are not real market prices, and nothing you do can gain or lose real money.</p></div>
      <div class="card"><h2>Free and Premium</h2><p><b>Free, always:</b> all 80 units, every lesson, check and exam, simulated trading, your portfolio, XP and streaks.</p><p><b>Premium, $4.99/month:</b> extra practice drills, chart overlays and portfolio insights. Not available to buy during the beta; there is a free 7-day preview with no payment details.</p></div>
      <div class="card"><h2>Who it is for</h2><p>Anyone aged 13 or older who wants to understand money and markets before investing for real. Learners under 18 need a parent or guardian’s agreement.</p></div>
    </section>
    <p class="mut lp-disclaimer">TradeQuest is for education. It is not investment, tax or legal advice. All trading is simulated, and simulated results do not predict real results.</p>
    ${links()}</div>`;

  /* Feedback and bug reports. ref is the error reference shown on a failed request, if the learner came from one. */
  const feedback = (ref, screen) => `<p><a class="back-link" href="#profile">← Back to Profile</a></p><h1>Send feedback</h1>
    <p class="mut">Tell us what was confusing, broken or great. Please do not include personal details such as your full name, address or school. We read every message.</p>
    <form class="card form fb-form" id="feedbackForm"><fieldset class="fb-kind"><legend>What is it about?</legend>
      <label><input type="radio" name="fbkind" value="feedback" checked> General feedback</label><label><input type="radio" name="fbkind" value="bug"${ref?' checked':''}> Something is broken</label><label><input type="radio" name="fbkind" value="idea"> An idea</label></fieldset>
      <label for="fbtext">Your message</label><textarea id="fbtext" rows="6" maxlength="2000" required placeholder="What happened? What did you expect?"></textarea>
      <label for="fbrate">How is TradeQuest so far? (optional)</label><select id="fbrate"><option value="">No rating</option><option value="5">5, great</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1, not good</option></select>
      ${ref?`<p class="mut sm-note">Error reference <b>${ref}</b> will be included.</p>`:''}<input type="hidden" id="fbref" value="${ref||''}"><input type="hidden" id="fbscreen" value="${screen||''}">
      <button class="btn">Send</button></form><p><a href="#beta">About the beta and known limitations</a></p>`;

  root.TQPages = {PAGES, page, landing, feedback, links, keys: Object.keys(PAGES)};
})(typeof window !== 'undefined' ? window : globalThis);
