window.COURSE_DAYS = window.COURSE_DAYS || [];
window.COURSE_DAYS[1] = {
  id: 2,
  title: 'Build the trade',
  subtitle: 'Turn a market opinion into a precise, affordable, testable decision.',
  outcomes: [
    'Write entry, invalidation, exit, and cancellation rules before a simulated trade.',
    'Size a linear long or short position with costs, quantity rounding, and capital constraints.',
    'Calculate net expectancy and distinguish initial price risk from margin and total estimated loss.',
    'Manage intraday and swing exposure with explicit rules instead of improvising around P&L.'
  ],
  lessons: [
    {
      id: 'd2-plan',
      title: 'From an opinion to a trade plan',
      summary: 'A useful plan specifies what must happen, what disproves the idea, and what makes you pass.',
      body: `
        <h3>Make the decision testable</h3>
        <p>“BTC looks strong” is an interpretation. A trade plan must translate it into actions that could be followed before the outcome is known. Write the instrument, direction, intended holding period, observable context, entry trigger, invalidation, exit rules, estimated costs, and cancellation conditions. Someone reading your plan should be able to distinguish an eligible setup from a similar-looking situation that does not qualify.</p>
        <p>Keep three sentences separate. <strong>Observation:</strong> the last two completed hourly pullbacks held above the previous swing lows. <strong>Hypothesis:</strong> another orderly pullback might attract buyers. <strong>Trigger:</strong> enter only if a specified completed candle and price condition occur. The hypothesis is uncertain even when the observations are accurate. More descriptive detail does not automatically make the hypothesis more predictive.</p>
        <h3>Start with invalidation, then consider entry</h3>
        <p>Invalidation is the evidence that makes the original trade idea no longer worth holding under its rules. It might be a price level, an elapsed time, or a defined event. A protective stop implements part of that plan. Its location should make sense relative to the setup and ordinary volatility. Selecting the tightest possible stop to produce an attractive reward-to-risk ratio changes the trade and may increase how often normal movement exits it.</p>
        <aside class="example"><h3>Worked example: a hypothetical intraday BTC pullback</h3>
        <p>Suppose the completed hourly chart shows rising swing lows. A pullback has paused above a previously identified area. For an educational experiment, specify an entry trigger at $50,000, a protective stop at $49,500, and a target at $51,000. The planned price risk is $500 per BTC and the potential price reward is $1,000 per BTC, giving 2:1 gross reward-to-risk. These numbers describe the proposed trade. They do not tell you its win probability.</p>
        <p>Require the entry trigger within the next two completed 15-minute candles. Cancel if the price first trades below $49,500, the spread exceeds your written limit, or a scheduled event begins before entry. Define an acceptable fill range before the trigger. A fill at $50,300 would leave $800 of price risk and only $700 to the original target, so it needs a fresh decision under the rules.</p></aside>
        <h3>Specify the exit path before you need it</h3>
        <p>A target is one possible exit method. Others include a trailing rule, a time stop, or an objective change in context. Choose one coherent primary method for the experiment and record any secondary rules. “Take profit when it feels right” produces observations that are difficult to compare. “Exit at the session deadline if neither price exit has occurred” is testable, even if further research eventually shows that the rule needs changing.</p>
        <p>Management affects the outcome distribution. Taking half off at +1R and half at +2R produces +1.5R gross if both targets fill. It does not produce +2R on the original position. Moving the remaining stop to entry may reduce some losses but may also remove trades that later recover. These are strategy choices to evaluate with records, not universal improvements.</p>
        <h3>Use setup names as shorthand, then write the rules</h3>
        <p>A <strong>trend pullback</strong> experiment attempts to enter after a retracement within a defined trend. A <strong>failed breakout</strong> experiment attempts to trade after price exceeds a reference level and returns through it. Both names hide important choices: which timeframe, which reference level, what counts as a return, how long entry remains valid, and how much execution friction is acceptable. Define those choices before looking at subsequent candles.</p>
        <p>For a hypothetical failed upside breakout, observe that price traded above $2,500 and a completed candle closed below it. A potential short rule might require a break of that candle's low, with invalidation above its high. If price never triggers, there was no entry. If it triggers and stops out, the setup still followed its specification. The example is an experimental rule, not evidence that failed breakouts earn positive returns.</p>
        <h3>Give waiting a clear meaning</h3>
        <p>Write at least three reasons to pass: missing trigger, unclear invalidation, excessive costs, upcoming event exposure, or insufficient available risk. A valid no-trade decision preserves your ability to act on a later opportunity. It should specify what new information would permit reconsideration. Record these decisions as carefully as entries so your review includes opportunities you rejected.</p>
        <p>Before moving on, describe the BTC example in your own words without looking at the numbers. If you cannot say when the idea expires or becomes wrong, the plan needs work before sizing begins.</p>
      `,
      takeaway: 'A complete plan defines action and inaction before the outcome is visible. A favorable target distance alone does not establish edge.',
      question: {
        id: 'd2-check-1',
        prompt: 'A hypothetical long planned at $50,000 has a $49,500 stop and a $51,000 target. The available fill becomes $50,300. What is the sound next step?',
        options: ['Keep the original size because the target is unchanged.', 'Move the stop farther away to avoid an immediate loss.', 'Recalculate the trade and apply the prewritten acceptable-fill or cancellation rule.', 'Enter immediately because the higher price confirms the hypothesis.'],
        correct: 2,
        explanation: 'At $50,300, risk to the original stop is $800 per BTC and reward to the target is $700. The original 2:1 geometry no longer applies. A changed fill requires updated sizing and eligibility, or a pass under the plan.',
        topic: 'structure',
        critical: false
      }
    },
    {
      id: 'd2-sizing',
      title: 'Size from risk, then check the instrument',
      summary: 'The stop distance, cost allowance, and available capital constrain quantity. Leverage is a separate question.',
      body: `
        <h3>Keep five different amounts separate</h3>
        <p><strong>Account equity</strong> is the account value used for your planning calculation. <strong>Risk budget</strong> is the estimated loss you allow for this proposed trade. <strong>Notional</strong> is quantity multiplied by price for a simple linear instrument. <strong>Initial margin</strong> is collateral required to support a leveraged position. <strong>Initial price risk, or R,</strong> is actual position quantity multiplied by the initial entry-to-stop distance. Confusing these amounts creates sizing errors even when the chart analysis is sensible.</p>
        <p>Throughout this course, R is fixed at the trade's initial price risk. Estimated fees, slippage, and funding are accounted for separately. Net trade P&L divided by that fixed R gives net R. A stop fill at the planned price can therefore lose more than 1R after costs. Moving a stop later does not redefine the denominator to make the original trade look better.</p>
        <h3>Calculate quantity with a cost allowance</h3>
        <p>For these exercises, use linear instruments quoted in dollars, with one unit representing one underlying unit. Inverse contracts, options, and contracts with different multipliers require different calculations. Set <strong>d = absolute entry-to-stop distance</strong> and <strong>c = estimated round-trip cost per unit</strong>. Then calculate <strong>raw quantity = risk budget ÷ (d + c)</strong>. Round down to the permitted quantity increment. The modeled loss at the intended stop is quantity × (d + c).</p>
        <p>The cost allowance can include entry and exit fees, estimated adverse slippage, and a holding-cost allowance. Keep a written breakdown so nothing is counted twice. These estimates are inputs to a model, not a guarantee about the maximum loss. A gap, thin liquidity, failed order, or changing funding rate can make the realized loss larger. Stop distance and loss budget are the core sizing inputs in <a href="https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size" target="_blank" rel="noopener noreferrer">CME's explanation</a>; the cost and rounding checks here make the exercise more explicit.</p>
        <aside class="example"><h3>Worked example: hypothetical BTC long</h3>
        <p>Use $10,000 simulated equity and a $60 risk budget. These are training inputs, not a recommended account size or risk percentage. Entry is $50,000; the stop is $49,500. Assume round-trip costs of $100 per BTC and a 0.001 BTC quantity increment.</p>
        <p>Raw quantity = $60 ÷ ($500 + $100) = <strong>0.100 BTC</strong>. Initial price risk R = 0.1 × $500 = <strong>$50</strong>. Estimated costs = 0.1 × $100 = <strong>$10</strong>. Total modeled stop loss = <strong>$60</strong>. Entry notional = <strong>$5,000</strong>. At a $51,000 exit, gross profit is $100; after the assumed $10 costs, net profit is $90, or <strong>+1.8R</strong>.</p></aside>
        <h3>Affordability can reduce the answer</h3>
        <p>A spot purchase must also fit available cash, including estimated entry costs. For a simple per-unit entry-cost model, affordable quantity = available cash ÷ (entry price + entry cost per unit). Round this down and use the smaller of the risk-based and cash-based quantities. Keep the unused risk budget unused. A smaller affordable position is a valid outcome.</p>
        <p>A long's protective stop belongs below entry in these directional exercises; a short's stop belongs above entry. Taking an absolute value cannot repair a stop placed on the wrong side. A zero-distance stop is also invalid for this model. If quantity rounding leaves no tradable amount, skip the position or choose a different instrument for a new analysis.</p>
        <h3>Margin does not replace loss planning</h3>
        <p>For the same linear position quantity, a given price movement produces the same gross dollar P&L regardless of a leverage setting. Changing leverage can alter collateral requirements and liquidation exposure. As a venue-specific example, <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining" target="_blank" rel="noopener noreferrer">Hyperliquid documents</a> initial margin using position size, mark price, and selected leverage. Cross margin shares collateral; isolated margin constrains collateral to a position. Exact behavior depends on the venue and account mode.</p>
        <p>A $5,000 notional position might require $1,000 initial margin in a simplified 5× example, but $1,000 is neither the planned stop loss nor proof that the trade is affordable under all margin rules. Maintenance requirements, other positions, mark prices, and funding matter. A protective stop must not be treated as a promise that liquidation cannot occur.</p>
        <h3>Check the combined bet</h3>
        <p>BTC, ETH, and another crypto long can respond to the same market shock. Add their planned dollar risks and consider simultaneous adverse moves rather than assuming three symbols provide three independent bets. Check open orders as well as filled positions. The useful final question is whether the account can absorb the combined scenario under the rules you chose for the exercise.</p>
      `,
      takeaway: 'Quantity follows risk distance, costs, and capital constraints. Notional, R, total estimated loss, and margin are different numbers.',
      question: {
        id: 'd2-check-2',
        prompt: 'A $50 simulated risk budget, $100 entry, $98 stop, $0.20 round-trip cost per unit, and whole-unit increments permit what maximum risk-based quantity?',
        options: ['25 units', '23 units', '22 units', '20 units'],
        correct: 2,
        explanation: '50 ÷ (2 + 0.20) = 22.727…, rounded down to 22. Initial price risk is $44, estimated costs are $4.40, and the modeled stop loss is $48.40. Cash affordability remains a separate check.',
        topic: 'risk',
        critical: true
      }
    },
    {
      id: 'd2-expectancy',
      title: 'Judge the distribution, not the last result',
      summary: 'Win rate, payoff size, trading friction, and uncertainty belong in the same calculation.',
      body: `
        <h3>A profitable-looking trade is not a profitable process</h3>
        <p>Reward-to-risk describes the geometry of one proposed trade. Expectancy describes the average outcome of a process under assumed or observed probabilities and payoffs. A strategy can win frequently and lose money, or lose frequently and make money. You need the size of its wins and losses, their frequencies, and trading costs. You also need to ask how reliably those estimates describe future opportunities.</p>
        <p>For an educational model with only wins and losses, <strong>gross expectancy = win probability × average gross win − loss probability × average gross loss</strong>. Subtract average costs once to get net expectancy. Use a consistent unit: dollars, percentage returns, or R. If your average win and loss already come from net trade results, fees and funding are already included. Subtracting them again would understate performance.</p>
        <aside class="example"><h3>Worked example: costs reverse the conclusion</h3>
        <p>Assume 40% of trades win +2R gross and 60% lose −1R gross. Gross expectancy = 0.40 × 2 − 0.60 × 1 = <strong>+0.20R per trade</strong>. If average round-trip costs are 0.25R per trade, net expectancy becomes <strong>−0.05R</strong>. Over 100 hypothetical trades with exactly that mix, gross P&L is +20R and costs total 25R, leaving −5R.</p>
        <p>This is arithmetic applied to assumptions. The assumed 40% win rate has not been established by a chart pattern. A real sample would also contain variation in fills, exit sizes, holding costs, and the order of wins and losses. The calculation identifies what must be measured.</p></aside>
        <h3>Know what break-even means</h3>
        <p>With fixed gross winner size W, fixed gross loser magnitude L, and equal average cost c on every trade, break-even win probability is <strong>(L + c) ÷ (W + L)</strong>. For 2R winners, 1R losers, and 0.25R costs, it is 1.25 ÷ 3 = <strong>41.67%</strong>. Without costs it would be 33.33%. Neither threshold promises that you can achieve the required probability.</p>
        <p>If payoffs or costs differ by outcome, use their actual net averages instead of forcing them into the fixed-cost model. If some trades scratch, include them in the full outcome distribution. A “break-even” exit at the entry price usually still has transaction costs. A tiny gross win can therefore be a net loss. State whether win rate classifies trades before or after costs.</p>
        <h3>Use realized outcomes, not advertised targets</h3>
        <p>A plan that aims for 3R does not necessarily have an average winner of 3R. Early exits, partial profit-taking, missed targets, and different fills change the realized distribution. Suppose half the initial position exits at +1R and half at +3R. The combined gross outcome is +2R on the original risk, before costs. If you only write “target 3R” in the journal, the evidence will misdescribe your actual process.</p>
        <p>Keep each trade's initial R fixed even if you reduce exposure. A position with $50 initial price risk that earns $75 net is +1.5R. If that position was later reduced to $10 of remaining price risk, dividing $75 by $10 would not be a consistent R measure. This convention lets you compare management choices without rewriting the starting risk after the fact.</p>
        <h3>Drawdown changes the practical experience</h3>
        <p>Drawdown measures the decline from a previous equity peak. If equity falls from $10,000 to $8,000, the drawdown is 20%. Recovering to $10,000 requires a 25% gain on the remaining $8,000. The recovery percentage is <strong>drawdown ÷ (1 − drawdown)</strong> when drawdown is expressed as a fraction. A 50% drawdown needs a 100% recovery. Losses and gains are not symmetric percentages.</p>
        <p>Positive estimated expectancy does not remove losing streaks. If trade outcomes were independent with a fixed loss probability, you could calculate the probability of a particular consecutive sequence. Real trades often share market conditions, making that assumption unreliable. Use losing sequences to stress-test the process and your chosen limits without pretending a simple calculation captures every tail event.</p>
        <h3>Ask how much of the result you can trust</h3>
        <p>Compare results across different periods, conditions, and plausible cost assumptions. Check whether one unusually large winner produced most of the profit. Separate rule-following trades from exceptions, while keeping both visible in the account record. A small profitable sample is useful feedback, but it cannot establish a stable future distribution. Day 3 develops the evidence checks needed before you draw stronger conclusions.</p>
      `,
      takeaway: 'Estimate the complete net distribution. A high win rate, large target, or short winning run cannot substitute for it.',
      question: {
        id: 'd2-check-3',
        prompt: 'Assume 40% +2R gross winners, 60% −1R gross losers, and 0.25R average costs per trade. What is net expectancy?',
        options: ['−0.05R per trade', '+0.20R per trade', '+0.25R per trade', '+0.55R per trade'],
        correct: 0,
        explanation: '0.40 × 2 − 0.60 × 1 − 0.25 = −0.05R. The favorable 2:1 gross payoff does not offset these assumed probabilities and costs.',
        topic: 'expectancy',
        critical: true
      }
    },
    {
      id: 'd2-management',
      title: 'Execute and manage what you actually own',
      summary: 'Fills, remaining orders, changing costs, and holding period determine the real position.',
      body: `
        <h3>Follow the order through its state changes</h3>
        <p>A submitted order, an acknowledged order, a partial fill, and a completed position are different states. Your risk management must reflect the quantity actually filled and any quantity that can still fill. Before adding an order, know what working orders already exist. Before declaring a trade closed, check both the remaining position and remaining orders.</p>
        <p>Suppose you intend to buy 0.100 BTC and receive only 0.040 BTC. If the unfilled 0.060 remains active, it can still increase exposure. If you exit the 0.040 but leave that entry order working, a later fill can reopen the position. The lesson is operational: record filled quantity, average fill price, unfilled quantity, protective-order quantity, and cancellation acknowledgments. A simulated journal should practice these state distinctions even when no real account is connected.</p>
        <h3>Understand the execution tradeoff</h3>
        <p>A limit order constrains acceptable execution price but can remain unfilled. A market order prioritizes immediate execution against available liquidity, with uncertain price. A conventional stop-market converts a trigger into market execution; a stop-limit can fail to exit if its limit cannot be met. Exact trigger rules vary by venue. These stock-market mechanics are explained by <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14" target="_blank" rel="noopener noreferrer">Investor.gov</a>; check the corresponding contract and venue rules for a crypto implementation.</p>
        <p>The last traded price is not a commitment that your order can fill there. Larger size can interact with several price levels. During a fast move, the spread and available depth may change between your observation and execution. Choose an order based on the trade's priority and acceptable failure mode. There is no order type that simultaneously guarantees a chosen price and an immediate fill under every condition.</p>
        <aside class="example"><h3>Worked example: a hypothetical ETH short</h3>
        <p>A linear short fills 1 ETH at $2,500 with an initial stop at $2,550. Initial price risk is <strong>$50</strong>. Assume $10 of total trading costs. If it exits at $2,400, gross P&L is $100 and net P&L is $90, or <strong>+1.8R</strong>. If the stop triggers but the actual cover is $2,565, gross P&L is −$65. With the same $10 cost assumption, net P&L is −$75, or <strong>−1.5R</strong>.</p>
        <p>The planned stop loss was not a guaranteed loss ceiling. The journal should retain the intended stop, actual exit, and actual costs separately. If the actual exit price already includes adverse slippage, do not deduct that same slippage again as another expense.</p></aside>
        <h3>Match management to the intended holding period</h3>
        <p>An intraday plan needs an explicit session deadline, scheduled-event policy, and monitoring availability. A swing plan needs rules for overnight exposure, longer funding or borrowing periods, and what happens when you cannot monitor. A trade does not become a swing trade merely because its intraday exit is uncomfortable. Changing the holding period changes the experiment and its exposure.</p>
        <p>For stock examples, overnight gaps can move price past a planned exit level before the next regular session. For crypto examples, continuous trading does not ensure continuous liquidity or your personal availability. A larger timeframe may need a wider invalidation distance and therefore a smaller position at the same risk budget. Recalculate rather than carrying the intraday quantity into a different plan.</p>
        <h3>Include holding costs without predicting them</h3>
        <p>Perpetual funding can be paid or received and can change during a position. As a venue-specific example, <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding" target="_blank" rel="noopener noreferrer">Hyperliquid's documentation</a> describes periodic payments between longs and shorts, using an oracle-based notional for the payment calculation. Funding schedules and mechanics must be checked for the selected contract.</p>
        <p>In a hypothetical simplified example, a $5,000 funding notional charged 0.01% for one interval costs $0.50. Six identical intervals would cost $3. Actual rates and notional can change, so six times the latest rate is a planning scenario rather than a guaranteed bill. Keep funding separate from execution fees in the journal, then combine them once in net P&L.</p>
        <h3>Give yourself rules for difficult moments</h3>
        <p>Write an if-then response for the moments that usually trigger improvisation. If the entry is missed, cancel or reassess under the original rule. If the session loss limit is reached, stop new entries and review. If the premise fails, follow the exit rather than widening it to avoid a realized loss. A limit is useful only if you decide what actions it changes.</p>
        <p>Afterward, score the process separately from P&L. A rule-following loss may be ordinary strategy variation. A profitable trade that exceeded the planned exposure still reveals an execution problem. Record both honestly; the next useful improvement should follow the evidence.</p>
      `,
      takeaway: 'Manage filled exposure and working orders together. Record actual prices and costs once, and evaluate rule adherence independently of profit.',
      question: {
        id: 'd2-check-4',
        prompt: 'You buy 0.040 BTC from a 0.100 BTC limit order, then exit the filled 0.040. What still needs checking?',
        options: ['Nothing, because the filled quantity is closed.', 'Only whether the trade was profitable.', 'Whether the unfilled 0.060 entry remains working and could reopen exposure.', 'Whether the next candle confirms the original trend.'],
        correct: 2,
        explanation: 'An unfilled remainder can still execute unless canceled, expired, or otherwise inactive. A closed filled position does not prove there are no working orders. Confirm the order state and remaining position.',
        topic: 'mechanics',
        critical: true
      }
    }
  ],
  quiz: [
    {
      id: 'd2-quiz-1', prompt: 'A linear short has a $2,500 entry and a $2,550 stop. With a $60 risk budget, $10 round-trip costs per unit, and 0.01-unit increments, what is the risk-based size?',
      options: ['1.20 units', '1.00 unit', '0.83 units', '6.00 units'], correct: 1,
      explanation: 'The price distance is $50 per unit. 60 ÷ (50 + 10) = 1.00 unit. Initial price risk is $50; estimated costs are $10; modeled total loss is $60. Venue margin is an additional check.', topic: 'risk', critical: true
    },
    {
      id: 'd2-quiz-2', prompt: 'A position has $40 initial price risk. It exits at the intended stop and incurs $4 of costs. What is its net R result using this course convention?',
      options: ['−0.90R', '−1.00R', '−0.10R', '−1.10R'], correct: 3,
      explanation: 'Net P&L is −$44. Divide by the fixed $40 initial price risk: −1.10R. Costs are separate from the definition of R and included once in net P&L.', topic: 'expectancy', critical: true
    },
    {
      id: 'd2-quiz-3', prompt: 'A $10,000 account falls to $8,000. What gain on the remaining equity restores the previous peak?',
      options: ['25%', '20%', '10%', '40%'], correct: 0,
      explanation: 'The account needs $2,000 on a remaining base of $8,000: 2,000 ÷ 8,000 = 25%. A 20% decline requires a larger percentage gain to recover.', topic: 'risk', critical: false
    },
    {
      id: 'd2-quiz-4', prompt: 'The quantity of a linear position stays unchanged while the selected leverage increases. What necessarily stays unchanged for the same price move, before costs?',
      options: ['Its liquidation price on every venue.', 'Its initial margin requirement.', 'Its gross dollar P&L from that price move.', 'Its collateral availability in every account mode.'], correct: 2,
      explanation: 'Linear gross P&L depends on quantity and price change. A leverage setting can alter collateral requirements and liquidation exposure according to venue and account mode; it does not multiply the P&L again when quantity is fixed.', topic: 'derivatives', critical: true
    },
    {
      id: 'd2-quiz-5', prompt: 'Your journal stores actual entry and exit prices and subtracts actual fees. The actual exit was worse than the intended stop. How should that slippage affect net P&L?',
      options: ['Deduct the same slippage a second time as a fee.', 'It is already reflected in the actual-price P&L; record it separately for analysis without subtracting it twice.', 'Ignore actual fills and calculate from the intended stop.', 'Remove it because it was not part of the original plan.'], correct: 1,
      explanation: 'Actual fill prices already include the execution difference. Record slippage relative to the planned reference so it can be analyzed, but do not deduct it again from P&L calculated with those actual fills.', topic: 'mechanics', critical: true
    },
    {
      id: 'd2-quiz-6', prompt: 'Three crypto longs each have a $50 planned price risk and tend to fall during the same market selloff. What is the useful portfolio check?',
      options: ['Assume diversification because the symbols are different.', 'Use only the largest individual position risk.', 'Treat the three stop prices as guaranteed loss caps.', 'Review at least $150 of combined planned price risk, plus costs and a simultaneous adverse-move scenario.'], correct: 3,
      explanation: 'Three positions can represent a concentrated shared exposure. Add the planned risks and evaluate correlated movement, costs, and losses beyond planned stop fills. Different symbols do not guarantee independent outcomes.', topic: 'risk', critical: false
    }
  ],
  labs: [
    {
      id: 'd2-lab-size',
      title: 'Size a long and a short without mixing the units',
      body: `
        <p>Use paper and the course calculator. All values below are hypothetical. Show each intermediate amount so an error is visible instead of hidden inside a final quantity.</p>
        <h3>Case A: a cash-funded long</h3>
        <p>A simulated instrument trades at $100 per unit. Your planned stop is $98, risk budget is $50, and permitted increment is one whole unit. Estimated round-trip costs are $0.20 per unit, comprising $0.10 entry costs and $0.10 exit costs. Available cash is $2,000.</p>
        <ol><li>Find the risk-based quantity before the cash check.</li><li>Find the cash-affordable quantity, including entry costs.</li><li>Choose the final quantity and calculate entry cash usage, initial R, estimated total costs, and modeled loss at the stop.</li><li>If the exit is $104, calculate gross P&L, net P&L, and net R.</li><li>Name one reason the actual loss could exceed the modeled stop loss.</li></ol>
        <h3>Case B: a linear perpetual short</h3>
        <p>Hypothetical ETH entry is $2,500, stop $2,550, target $2,400, risk budget $60, estimated round-trip costs $10 per ETH, and quantity increment 0.01 ETH. Assume sufficient eligible collateral for this arithmetic exercise. Do not infer a real venue's margin eligibility.</p>
        <ol><li>Find quantity, notional, R, and total modeled stop loss.</li><li>Calculate net P&L and net R if the target fills with the assumed costs.</li><li>Recalculate if the cover occurs at $2,565, retaining the $10 total-cost assumption.</li><li>Explain what further information is needed to evaluate margin and liquidation.</li></ol>
        <p>Before revealing the answer, compare your use of “risk budget,” “R,” “cash,” and “margin.” They should not be interchangeable labels.</p>
      `,
      answer: `
        <h3>Case A answer</h3>
        <p>Risk-based size = floor(50 ÷ 2.20) = <strong>22 units</strong>. Cash-based size = floor(2,000 ÷ 100.10) = <strong>19 units</strong>. Use the smaller value: <strong>19 units</strong>.</p>
        <p>Entry cash usage = 19 × $100.10 = <strong>$1,901.90</strong>. Initial R = 19 × $2 = <strong>$38</strong>. Estimated round-trip costs = 19 × $0.20 = <strong>$3.80</strong>. Modeled loss at the stop = <strong>$41.80</strong>. There is no need to force the remaining $8.20 of risk budget into the trade.</p>
        <p>At $104, gross profit = 19 × $4 = <strong>$76</strong>. Net profit = $76 − $3.80 = <strong>$72.20</strong>. Net R = $72.20 ÷ $38 = <strong>+1.90R</strong>. A gap or adverse stop slippage could increase the loss beyond the estimate.</p>
        <h3>Case B answer</h3>
        <p>Quantity = $60 ÷ ($50 + $10) = <strong>1 ETH</strong>. Notional = <strong>$2,500</strong>. Initial R = <strong>$50</strong>; estimated costs = <strong>$10</strong>; total modeled stop loss = <strong>$60</strong>.</p>
        <p>At $2,400, gross profit is $100, net profit is <strong>$90</strong>, and net outcome is <strong>+1.80R</strong>. At a $2,565 cover, gross loss is $65, net loss is <strong>$75</strong>, and outcome is <strong>−1.50R</strong>. The additional $15 movement is already in the actual-price P&L, so do not subtract it again as slippage.</p>
        <p>Margin assessment needs the contract's rules, account mode, collateral, other positions and orders, maintenance requirements, relevant mark price, and funding effects. A leverage number alone does not answer those questions.</p>
      `
    },
    {
      id: 'd2-lab-adapt',
      title: 'Adapt an intraday thesis into a swing decision',
      body: `
        <p>You are studying a hypothetical BTC pullback. The hourly chart has rising swing lows. The proposed intraday entry is $50,000, stop $49,500, and target $51,000. The training risk budget is $60. Round-trip costs are estimated at $100 per BTC and the quantity increment is 0.001 BTC. Entry must occur within two completed 15-minute candles. A scheduled economic release occurs in 90 minutes, and you can monitor for only 60 more minutes.</p>
        <ol><li>Write an observation, a hypothesis, and a trigger as separate statements.</li><li>Write a concrete event and monitoring rule that resolves the 60-minute/90-minute conflict.</li><li>Calculate the intraday size and modeled total stop loss.</li><li>List three reasons to cancel or pass.</li></ol>
        <h3>Now change the proposed holding period</h3>
        <p>A separate swing hypothesis uses $50,000 entry, $48,500 invalidation, and $53,000 target. Estimated round-trip execution costs plus holding allowance are now $150 per BTC. Keep the same $60 training risk budget and 0.001 BTC increment.</p>
        <ol><li>Recalculate quantity. State why retaining the intraday size would change risk.</li><li>Calculate initial R, modeled costs, total modeled stop loss, and net R at the target under these assumptions.</li><li>List the overnight, funding, and event information still missing.</li><li>Choose PLAN or WAIT and explain your choice using the available evidence. A justified WAIT is a complete answer.</li></ol>
        <p>Finish by writing one rule you would follow after a missed entry and one rule you would follow after reaching a simulated session loss limit.</p>
      `,
      answer: `
        <h3>Intraday answer and decision rubric</h3>
        <p>An observation describes completed hourly swing lows; a hypothesis proposes continuation; a trigger specifies an observable price or candle condition. These statements must not assume that continuation is guaranteed.</p>
        <p>One coherent training policy is to cancel unfilled entry orders and close any filled intraday position by the end of your monitoring window, using the stated execution assumptions. Another is to pass because the available monitoring window does not fit the strategy being studied. The key is a rule selected before the event, not a last-minute change from intraday to swing.</p>
        <p>Intraday size = $60 ÷ ($500 + $100) = <strong>0.100 BTC</strong>, giving $50 initial price risk and $10 modeled costs. Reasons to pass include a missing trigger, an unacceptable fill or spread, invalidated structure, and inability to execute the monitoring policy.</p>
        <h3>Swing arithmetic</h3>
        <p>Raw size = $60 ÷ ($1,500 + $150) = 0.036363… BTC. Rounded down: <strong>0.036 BTC</strong>. Initial R = 0.036 × $1,500 = <strong>$54</strong>. Modeled costs = 0.036 × $150 = <strong>$5.40</strong>. Total modeled stop loss = <strong>$59.40</strong>.</p>
        <p>At $53,000, gross profit is 0.036 × $3,000 = $108; net profit is <strong>$102.60</strong>; net outcome is <strong>+1.90R</strong>. Retaining 0.100 BTC would model a stop loss of $165, far above the $60 training budget.</p>
        <p>A complete swing plan still needs holding duration, event exposure, monitoring and order reliability, funding scenarios or cash affordability, and relevant margin rules if using perpetuals. The 2:1 price geometry does not establish a profitable edge. WAIT is appropriate when required information or eligibility rules remain unresolved.</p>
        <p>Good operating rules are observable: “After a missed entry, cancel and await a new qualifying setup”; “At the simulated session loss limit, stop new entries and review the recorded trades.” Avoid rules that depend on recovering the day's loss.</p>
      `
    }
  ],
  extension: {
    title: 'Optional 30-minute friction stress test',
    body: `<p>Take the hypothetical intraday BTC plan from this day. Spend 10 minutes recalculating quantity and net target outcome with round-trip costs of $50, $100, and $200 per BTC. Keep entry $50,000, stop $49,500, target $51,000, budget $60, and quantity step 0.001 BTC. Spend 10 minutes describing how the result changes if a target is reached only after partial profit-taking. Spend the last 10 minutes writing a rule for rejecting a trade whose estimated costs consume too much of its potential reward. The rule is an experimental choice to test, not a universal percentage.</p><details><summary>Check the cost-sensitivity arithmetic</summary><p>At $50 costs per BTC: quantity 0.109 BTC, modeled loss $59.95, initial R $54.50, net target profit $103.55, or +1.90R. At $100: 0.100 BTC, modeled loss $60, R $50, net target profit $90, or +1.80R. At $200: 0.085 BTC, modeled loss $59.50, R $42.50, net target profit $68, or +1.60R. Quantity decreases as modeled per-unit risk rises. These target outcomes assume fills at the specified prices and the stated costs.</p></details>`
  },
  sources: [
    {title: 'CME: Proper Position Size', url: 'https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size', note: 'Supports the connection between stop distance, risk budget, and position size. Course percentages are hypothetical, not adopted personal limits.'},
    {title: 'Investor.gov: Understanding Order Types', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14', note: 'Stock-market order mechanics, fill uncertainty, and stop versus stop-limit tradeoffs. Other venues may differ.'},
    {title: 'Hyperliquid documentation: Margining', url: 'https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining', note: 'A labeled venue-specific illustration of initial margin and cross versus isolated margin. No universal liquidation formula is inferred.'},
    {title: 'Hyperliquid documentation: Funding', url: 'https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding', note: 'A labeled venue-specific explanation of funding payments. Course numerical funding examples are independently specified hypothetical scenarios.'}
  ]
};
