/* Outgoing email. No email provider is connected yet: choosing one (and its paid account) is a decision for the owner.
   Outside production, messages are written to the server log and kept in memory (outbox) so the flows can be tested.
   In production with no provider, nothing is sent and callers say so honestly. */
function createMailer({log = console.log, production = process.env.NODE_ENV === 'production'} = {}) {
  const outbox = [];
  return {
    outbox,
    available: !production,
    send(to, subject, text) {
      if (production) return {sent: false};
      const m = {to, subject, text, at: Date.now()}; outbox.push(m); if (outbox.length > 50) outbox.shift();
      log(`[mail, development only] to ${to}: ${subject}\n${text}`);
      return {sent: true};
    }
  };
}
module.exports = {createMailer};
