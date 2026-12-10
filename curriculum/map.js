/* The 80-unit curriculum map. This file is the single source of truth for unit numbers, titles, phases and prerequisites.
   Application code reads titles from here; unit content lives in unitNN.js files that are registered by registry.js.
   Line format: title | concepts taught | concepts assumed (taught in an earlier unit, or in an earlier lesson of the same unit).
   Concept ids are plain words; tools/curriculum.js checks that every assumed concept is taught earlier. */
const PHASES = [
  'Investing Foundations', 'Understanding Financial Markets', 'Understanding Businesses', 'Fundamental Analysis and Valuation',
  'Market Mechanics and Technical Analysis', 'Portfolio Construction and Risk Management', 'Trading Knowledge and Strategies',
  'Advanced Investing and Professional Applications'];
const RAW = `
Introduction to Investing | investing,risk-return,asset-classes,compounding,real-return,eps-pe-basics | 
Financial Literacy and Money Management | income-cashflow,net-worth,financial-habits | investing
Budgeting, Saving, and Emergency Funds | budget,emergency-fund,savings-vehicles | income-cashflow
Banking and the Financial System | banks,deposit-insurance,payments | savings-vehicles
Understanding Interest Rates | interest-rates,apr-apy,yield-curve-basics | compounding,banks
Inflation and the Economy | inflation-causes,cpi,purchasing-power-policy | real-return,interest-rates
Financial Goals and Time Horizons | goal-setting,time-horizon-planning | risk-return,budget
Understanding Debt and Credit | debt,credit-score,loan-cost | interest-rates,budget
Retirement Accounts and Long-Term Planning | retirement-accounts,tax-advantaged,employer-match | goal-setting,compounding
Building Your Personal Financial Plan | financial-plan | goal-setting,debt,retirement-accounts,emergency-fund
How Financial Markets Work | primary-secondary-markets,market-participants | asset-classes
Stock Markets and Exchanges | exchanges,listing,market-hours | primary-secondary-markets
Understanding Stocks | common-stock,dividends,stock-returns | exchanges,eps-pe-basics
Bonds and Fixed Income | bond-pricing,duration-basics,credit-quality | interest-rates
ETFs and Mutual Funds | fund-structures,expense-ratio,nav | asset-classes
Index Funds and Market Benchmarks | indexes,passive-investing | fund-structures
Commodities and Precious Metals | commodities,futures-basics | asset-classes
Real Estate and REITs | real-estate,reits | asset-classes
Cryptocurrency and Digital Assets | digital-assets,custody-risk | risk-return
Comparing Investment Opportunities | comparison-framework | stock-returns,bond-pricing,fund-structures,real-estate
How Businesses Make Money | revenue-models,unit-economics | investing
Business Models and Competitive Advantages | business-models,advantage-basics | revenue-models
Revenue, Expenses, and Profit | revenue-expenses,margins | revenue-models
Understanding Financial Statements | statements-overview | revenue-expenses
Income Statements | income-statement | statements-overview,margins
Balance Sheets | balance-sheet | statements-overview
Cash Flow Statements | cash-flow-statement | statements-overview,income-statement
Financial Ratios and Business Performance | ratios | income-statement,balance-sheet
Management, Leadership, and Corporate Governance | governance | business-models
Evaluating a Company's Financial Health | financial-health | ratios,cash-flow-statement
Introduction to Fundamental Analysis | fundamental-analysis | financial-health
Earnings Per Share and Earnings Growth | eps-growth | income-statement
Price-to-Earnings Ratios | pe-ratio | eps-growth
Price-to-Sales and Other Valuation Ratios | other-multiples | pe-ratio
Intrinsic Value and Discounted Cash Flow | dcf | cash-flow-statement,compounding
Dividends and Shareholder Returns | dividend-policy,buybacks | dividends
Growth Stocks and Value Stocks | growth-value | pe-ratio,eps-growth
Competitive Advantages and Economic Moats | moats | advantage-basics
Industry and Sector Analysis | industry-analysis | business-models
Building a Complete Investment Thesis | investment-thesis | dcf,other-multiples,moats,industry-analysis
How Stock Prices Move | price-formation | exchanges
Supply, Demand, and Market Sentiment | sentiment | price-formation
Market Orders and Limit Orders | order-types | exchanges
Bid, Ask, and the Bid-Ask Spread | bid-ask | order-types
Trading Volume and Liquidity | volume-liquidity | bid-ask
Candlestick Charts | candlesticks | price-formation
Support and Resistance | support-resistance | candlesticks
Trends and Moving Averages | trends-ma | candlesticks
Technical Indicators | indicators | trends-ma,volume-liquidity
Combining Technical and Fundamental Analysis | combined-analysis | indicators,investment-thesis
Introduction to Portfolio Management | portfolio-management | investment-thesis
Diversification and Asset Allocation | allocation | portfolio-management
Risk and Return | risk-measures | allocation
Volatility and Market Risk | volatility | risk-measures
Position Sizing and Capital Allocation | position-sizing | risk-measures
Correlation and Portfolio Balance | correlation | volatility
Rebalancing a Portfolio | rebalancing | allocation
Behavioral Finance and Investor Psychology | behavioral-finance | portfolio-management
Managing Losses and Investment Risk | loss-management | position-sizing,behavioral-finance
Building a Long-Term Portfolio | long-term-portfolio | rebalancing,correlation,loss-management
Investing Versus Trading | investing-vs-trading | long-term-portfolio
Trading Styles and Time Horizons | trading-styles | investing-vs-trading
Swing Trading Concepts | swing-trading | trading-styles,indicators
Day Trading Concepts and Risks | day-trading | trading-styles,position-sizing
Momentum and Trend Following | momentum | trends-ma
Breakouts and Reversals | breakouts | support-resistance
Trading Plans and Rules | trading-plan | position-sizing,trading-styles
Backtesting and Strategy Evaluation | backtesting | trading-plan
Trading Psychology and Discipline | trading-psychology | behavioral-finance,trading-plan
Taxes and Investing | capital-gains-tax,tax-lots,wash-sale,tax-drag | tax-advantaged,dividends,trading-plan
Macroeconomics and Financial Markets | macro,fiscal-policy | inflation-causes,interest-rates
Federal Reserve Policy and Monetary Economics | monetary-policy | macro
Market History and Financial Crises | market-history,financial-crises | macro,monetary-policy
Global Markets and Currency Exchange | fx | macro
International Investing | international-investing | fx,allocation
Options and Derivatives: Concepts and Risks | options | volatility,risk-measures
Alternative Investments and Institutional Strategies | alternatives | allocation,real-estate
Portfolio Performance and Benchmarking | performance-measurement | indexes,risk-measures
Professional Investment Research | research-process | investment-thesis,performance-measurement
The TradeQuest Investment Capstone | capstone | investment-thesis,long-term-portfolio,research-process`;
const csv = s => s.split(',').map(x => x.trim()).filter(Boolean);
const units = RAW.trim().split('\n').map((line, i) => {
  const [title, teaches, uses] = line.split('|').map(x => x.trim());
  return {n: i + 1, index: i, title, phase: Math.floor(i / 10), teaches: csv(teaches), uses: csv(uses || '')};
});
module.exports = {PHASES, units, LESSONS_PER_UNIT: 10, UNIT_COUNT: 80};
