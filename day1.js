window.COURSE_DAYS = window.COURSE_DAYS || [];
window.COURSE_DAYS[0] = {
  id: 1,
  title: 'Read the market',
  subtitle: 'Separate what the market shows from what you expect it to do.',
  outcomes: [
    'Explain how liquidity, order choice and costs affect the trade you actually get.',
    'Describe market structure without treating a chart pattern as a proven edge.',
    'Use timeframes, volume and volatility to test a trade idea instead of collecting confirmations.',
    'Distinguish intraday and swing exposure, including the basic mechanics of crypto perpetuals.'
  ],
  lessons: [
    {
      id: 'd1-mechanics',
      title: 'The price on the screen is not your execution',
      summary: 'Refresh the auction, order types and instrument mechanics that sit underneath every chart.',
      body: `
        <h3>Start with an auction, not a prediction</h3>
        <p>A chart records transactions. A displayed last price tells you where a trade happened, not where your next order will fill. The best bid is the highest displayed buying price; the best ask is the lowest displayed selling price. Their difference is the spread. Every completed trade has both a buyer and a seller. A rising price does not mean buyers exist without sellers. Aggressive buyers may be taking available offers, while sellers change or withdraw the prices they offer.</p>
        <p>Liquidity is your ability to transact a given size without moving the price excessively. Check the spread and available depth, not just yesterday's volume. A narrow spread with little size behind it can disappear when you send an order. Displayed orders can be cancelled, and a screenshot does not prove that liquidity will remain available.</p>
        <aside class="example"><h3>Worked example: crossing the spread</h3><p>All prices in this course are hypothetical. The bid is $99.90 and the ask is $100.10. You buy 10 units at the ask and immediately sell 10 at the unchanged bid. Your price loss is 10 × $0.20 = <strong>$2</strong>. With a hypothetical 0.05% fee on each transaction, entry costs $0.5005 and exit costs $0.4995. Your total loss is <strong>$3</strong>, despite no change in the quoted market.</p></aside>
        <h3>Choose which execution uncertainty you accept</h3>
        <table><thead><tr><th>Order</th><th>What it does</th><th>What remains uncertain</th></tr></thead><tbody>
          <tr><td>Market</td><td>Seeks execution against available orders.</td><td>Execution price, depth and possible partial fills.</td></tr>
          <tr><td>Limit</td><td>Sets your worst acceptable execution price.</td><td>Whether any or all of the order fills.</td></tr>
          <tr><td>Stop-market</td><td>Becomes a market order after its trigger.</td><td>The final fill can be worse than the trigger.</td></tr>
          <tr><td>Stop-limit</td><td>Activates a limit order after its trigger.</td><td>A fast move can leave you holding the position.</td></tr>
        </tbody></table>
        <p>A limit buy can execute immediately if it crosses the current ask; the word “limit” does not automatically mean you provide liquidity or receive a maker fee. A resting order at a touched price is not guaranteed a fill. Queue priority, available size and the venue's matching rules matter. The <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14" target="_blank" rel="noopener noreferrer">SEC order-type guide</a> explains the basic price-versus-fill tradeoff for stocks. Check the corresponding rules for your instrument.</p>
        <p>Suppose the available asks are 2 units at $100.10 and 3 at $100.20. Buying all 5 costs $500.80, an average of <strong>$100.16</strong>. That is $0.06 per unit above the initial best ask. State your slippage benchmark explicitly. In a journal using actual entry and exit fills, spread and execution slippage already affect price P&amp;L. Do not subtract the same estimated spread again.</p>
        <h3>Know what your position represents</h3>
        <p>A fully paid spot purchase gives you exposure to an asset without a leveraged position's maintenance-margin mechanism. It can still lose substantial value and carries venue or custody risk. A perpetual is a derivative that provides price exposure without a scheduled expiration. It also introduces margin, liquidation and periodic funding. Owning a perpetual contract is not the same as holding its underlying coin.</p>
        <p>For a simple linear position, notional is quantity × price. A $5,000 notional position changes approximately $50 in value for a 1% price move, before costs. Simplified initial margin at 5× is $1,000; at 10× it is $500. <strong>Keeping the same notional keeps the same dollar price exposure.</strong> Changing leverage does not make the position's $50 price loss become $100. The allocated margin and applicable account rules are separate questions.</p>
        <p>Funding is a payment between contract sides under the venue's rules. At a hypothetical 0.01% rate for one interval, a $5,000 funding notional implies $0.50. Identify which side pays and the interval; never confuse an hourly rate with an annual rate. The actual calculation basis and rate can differ by venue and change over time.</p>
        <p>Liquidation can occur when collateral is insufficient under maintenance requirements. The mark price used for risk calculations can differ from the last traded price on your chart. Cross margin shares collateral across positions; isolated margin allocates it to an individual position. Exact behavior is venue-specific. For example, <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations" target="_blank" rel="noopener noreferrer">Hyperliquid documents mark-price liquidations</a> and different cross-versus-isolated behavior. A planned stop must not be treated as guaranteed protection from liquidation.</p>
        <aside class="callout"><p><strong>Before any simulated entry:</strong> name the instrument, notional, order type, trigger source, fee assumption and exit failure that could matter. If one is unknown, write UNKNOWN and resolve it before calling the trade fully specified.</p></aside>
      `,
      takeaway: 'Choose orders for their execution tradeoffs. Size price exposure separately from the margin displayed by the platform.',
      question: {
        id: 'd1-check-1',
        prompt: 'A stop-limit sell triggers during a sharp decline, but all available bids are below its limit. What can happen?',
        options: [
          'It must fill at the trigger because it is a protective order.',
          'It can remain unfilled while the position continues losing value.',
          'It automatically becomes an unrestricted market order.',
          'It guarantees that the loss stays within the original risk budget.'
        ],
        correct: 1,
        explanation: 'The trigger activates the limit order; it does not remove its price constraint. If there is no eligible buyer, the order can remain unfilled. A stop-market accepts price uncertainty instead. Neither guarantees the planned loss.',
        topic: 'mechanics',
        critical: true
      }
    },
    {
      id: 'd1-structure',
      title: 'Read structure without inventing certainty',
      summary: 'Turn trend, range and support/resistance into observations and testable hypotheses.',
      body: `
        <h3>Describe before you interpret</h3>
        <p>A useful chart read starts with a small set of observations: where completed bars closed, which highs and lows formed, how far price moved, and where it repeatedly changed direction. “The last two marked highs and lows are higher” is an observation. “The uptrend will continue” is a forecast. “A large trader is defending this level” is an explanation you generally cannot establish from candles alone. Keep those sentences in separate categories.</p>
        <p>Trend and range are descriptions at a chosen scale. An upward trend has a sequence you define as advancing highs and lows; a range has repeated movement within an area without sustained directional progress. Transitional conditions are common. When the available data do not clearly fit your definition, UNKNOWN is more useful than forcing a label because a setup needs one.</p>
        <h3>Make the definition repeatable</h3>
        <p>Choose how you mark a swing before inspecting its outcome. For practice, you might require a local high with two completed bars on each side. That high is only confirmed after the two right-hand bars exist. On a historical chart it looks obvious earlier, which can quietly create look-ahead bias. You can also use a simpler rule such as the highest high of the preceding 20 completed bars. These are example definitions for learning, not proven trading rules.</p>
        <p>Record the timeframe and lookback with every statement. “BTC is trending” is incomplete. “The hourly chart has three rising confirmed swing lows over the last day, while the daily chart remains below last week's high” is specific enough to challenge. Specificity helps another person reproduce the observation without needing to share your confidence.</p>
        <aside class="example"><h3>Worked example: a range is not a trade</h3><p>A hypothetical asset has repeatedly traded between $100 and $110. Current price is $109. Buying at $109 with a proposed stop at $106 and a target of $110 gives $3 of price risk for $1 of potential price reward, or <strong>0.33 reward-to-risk</strong>, before costs. The statement “price is going up” does not fix that trade design. A different entry might change the arithmetic, but favorable arithmetic alone still would not establish an edge.</p></aside>
        <h3>Support and resistance are areas of interest</h3>
        <p>Mark a small number of zones where price previously reacted or traded repeatedly. A zone is an organizing tool, not a promise that a future order will be filled there or that price will reverse. Use a width that reflects the observed variation rather than redrawing it to fit each outcome. Explain which observations created the zone and what future behavior would weaken your interpretation.</p>
        <p>A move above a prior high can continue, stall or return below it. Calling the last outcome a failed breakout describes what happened; it does not prove someone deliberately trapped other traders. Similarly, a wick through a low shows the traded range and close. It does not identify who traded, their intent, or whether the next move is predictable.</p>
        <p>For an experimental breakout idea, distinguish three things: the level you are watching, the trigger that would make the idea eligible, and the condition that would invalidate it. “Above $110” is not enough. Does the trigger require a completed 15-minute close? A retest? How long is the idea valid? Day 2 turns these decisions into a trade plan. Today your job is to notice when they are missing.</p>
        <h3>Include the case against your preferred idea</h3>
        <p>Suppose completed hourly swing lows are $2,000, $2,040 and $2,080, with highs at $2,050, $2,090 and $2,120. The rising sequence supports an upward-structure description. Price at $2,095 is also below the most recent high, and there is no specified entry trigger. A continuation is possible, but the observed sequence does not give its probability. Write both the favorable observation and the unresolved question.</p>
        <ul><li><strong>Observation:</strong> the marked hourly lows and highs have risen.</li><li><strong>Hypothesis:</strong> a pullback may be followed by renewed buying.</li><li><strong>Missing evidence:</strong> a predefined entry condition and tested outcomes for comparable cases.</li><li><strong>Possible disconfirmation:</strong> behavior that breaks the structure definition you chose in advance.</li></ul>
        <p>Do not switch to a much wider timeframe simply to rescue a losing idea. A failed intraday hypothesis can coexist with an intact daily trend. That does not retroactively transform an intraday trade into a sound swing position. The holding period, invalidation and acceptable exposure belong to the original decision.</p>
        <aside class="callout"><p><strong>One-minute drill:</strong> take any chart and write exactly two observations, one hypothesis and one thing you cannot know from the chart. Remove words such as “obvious,” “guaranteed” and “must.” A useful analysis makes uncertainty visible enough to manage.</p></aside>
      `,
      takeaway: 'A structure label describes the past. A trade needs a defined trigger, invalidation and evidence about outcomes.',
      question: {
        id: 'd1-check-2',
        prompt: 'Which statement best separates an observation from a hypothesis?',
        options: [
          'Price bounced here twice, so institutions will defend it again.',
          'A wick below support proves that the next move will be upward.',
          'Two completed lows are higher; continuation is a hypothesis that still needs a defined trigger and evidence.',
          'The daily trend is up, so every intraday long is a valid trade.'
        ],
        correct: 2,
        explanation: 'The higher completed lows are observable. Continuation is a possible future outcome, not something the observation proves. Neither repeated bounces nor candle shapes establish participant intent or the odds of the next trade.',
        topic: 'structure',
        critical: false
      }
    },
    {
      id: 'd1-context',
      title: 'Timeframe, volume and volatility',
      summary: 'Give each chart and indicator a job, and recognize what it cannot tell you.',
      body: `
        <h3>Use a small, consistent timeframe stack</h3>
        <p>Choose charts according to your intended holding period. For an intraday exercise, you might use the hourly chart for context and the 15-minute chart for a trigger. For a swing exercise, you might use daily context and a four-hour trigger. These are teaching defaults, not optimal combinations. What matters is assigning each chart a role before looking for a favorable signal.</p>
        <p>Different timeframes can disagree without either being wrong. A 15-minute rebound can occur inside a daily decline. Describe the trade as a shorter-term countertrend idea if that is what it is. Do not add five more charts until one confirms your preference. More views can add duplicated information and opportunities to rationalize a decision.</p>
        <p>Use completed candles when your rule calls for a close. A bar that is currently above a level can finish below it. Also confirm the symbol, venue, spot-versus-perpetual feed, timezone and session boundaries. Crypto does not have one universally meaningful daily opening time. Changing the session anchor can change a daily candle or a session-based indicator without changing any underlying transaction.</p>
        <h3>Volume adds context, not a verdict</h3>
        <p>Volume measures recorded trading activity for the data feed and interval. Compare like with like: the same instrument, venue, units and comparable session window. A five-minute bar near a major market open should not be judged only against a quiet overnight bar. Crypto volume on one venue is not automatically the total market, and trade volume is not the same as current order-book depth.</p>
        <p>Every completed unit has a buyer and a seller, so total volume alone cannot tell you that “there were more buyers.” A high-volume move means more recorded activity accompanied the move. The implication depends on context and needs testing. Low volume can make an observed breakout less convincing under your rule, but it cannot guarantee failure either.</p>
        <h3>ATR describes recent movement</h3>
        <p>True range is the largest of the current high minus low, the absolute difference between the high and previous close, and the absolute difference between the low and previous close. Average True Range smooths those values over a chosen number of bars. It measures magnitude, not direction, and depends on timeframe. An hourly ATR of $4 and a daily ATR of $20 answer different questions. See <a href="https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr" target="_blank" rel="noopener noreferrer">Fidelity's ATR definition</a>.</p>
        <aside class="example"><h3>Worked example: capture the gap</h3><p>The previous close is $100, the next bar's high is $103 and its low is $102. The bar's high-low range is $1, but true range is max($1, $3, $2) = <strong>$3</strong>. A volatility measure using only high minus low would miss the gap from the previous close. If your invalidation is only $0.20 away, compare that distance with the instrument's recent movement before treating the stop as meaningful.</p></aside>
        <p>ATR is not a maximum possible move, a confidence interval or a universal stop formula. A rule such as “stop two ATR away” still needs an economic or structural rationale and evidence. If volatility expands, simply widening an existing stop increases exposure unless other decisions change. Plan the invalidation first, then calculate position size in Day 2.</p>
        <h3>Moving averages and VWAP summarize existing data</h3>
        <p>A simple moving average averages the selected number of prices. Closes of $98, $100 and $102 produce a three-period SMA of $100. The line can clarify recent direction, but it is calculated from past observations and can lag. Several averages of the same price history do not supply several independent pieces of evidence. A crossover is a condition you can test, not a conclusion about profitability.</p>
        <p>VWAP weights prices by traded volume over a defined period. In a tiny hypothetical tape, 2 units trade at $100 and 8 at $102. VWAP is (2 × $100 + 8 × $102) ÷ 10 = <strong>$101.60</strong>. Chart implementations may approximate this using a representative bar price. The anchor and feed matter; <a href="https://www.tradingview.com/support/solutions/43000502018-volume-weighted-average-price-vwap/" target="_blank" rel="noopener noreferrer">TradingView documents configurable VWAP anchors</a>.</p>
        <p>Price above VWAP means it is above that volume-weighted reference. It does not prove the asset is fairly valued, that it must return to the line, or that a long trade has positive expectancy. Give an indicator one explicit job: summarizing direction, comparing volatility, or marking a reference. Remove it if you cannot name the decision it changes.</p>
        <aside class="callout"><p><strong>Context check:</strong> write your holding period, context chart, trigger chart, volume comparison and volatility reference. Then explain what would make you wait. If the answer is “nothing,” you are probably collecting support for a conclusion you already chose.</p></aside>
      `,
      takeaway: 'Use a few defined measurements. Indicators describe data; they do not turn uncertainty into a trading edge.',
      question: {
        id: 'd1-check-3',
        prompt: 'An asset has an hourly ATR of $4. Which interpretation is justified?',
        options: [
          'The next hour cannot move more than $4.',
          'A $4 stop guarantees the loss will equal the planned amount.',
          'The next hour is more likely to rise than fall.',
          'Recent hourly true ranges have averaged about $4 under the selected smoothing method.'
        ],
        correct: 3,
        explanation: 'ATR summarizes recent movement magnitude. It is not a directional forecast, a maximum range or a guaranteed stop distance. The selected timeframe, lookback and smoothing method are part of the measurement.',
        topic: 'structure',
        critical: false
      }
    },
    {
      id: 'd1-catalysts',
      title: 'Match the trade to the clock',
      summary: 'Connect catalysts, sessions and your available attention to intraday and swing decisions.',
      body: `
        <h3>A holding period is an exposure decision</h3>
        <p>Intraday trading aims to finish positions within a defined session or working window. Swing trading holds through multiple sessions or days. The distinction affects what can happen while you hold, how often you can observe the position and which costs accumulate. A five-minute chart does not make an unplanned overnight hold into an intraday trade. Write the intended duration and the latest exit time before evaluating the setup.</p>
        <p>For an intraday idea, execution costs can consume a large portion of a small price target. For a swing idea, repeated funding, financing and events during your absence can matter more. Neither style is inherently easier or more profitable. Choose an exercise whose monitoring demands fit the time you actually have. Watching a chart continuously is not an exit rule.</p>
        <h3>Put events on the same timeline as the trade</h3>
        <p>Potential catalysts include economic releases, central-bank announcements, company earnings, token unlocks, protocol incidents and exchange disruptions. A scheduled event is a known time of possible uncertainty, not a known direction. An unscheduled event can arrive at any time. Your plan cannot eliminate that risk, but it can avoid pretending that the current spread and depth will necessarily persist.</p>
        <p>Markets react to information relative to expectations and existing positioning, not merely to whether a headline sounds good or bad. A strong reported number can coincide with a falling price. Without reliable expectation data and a tested framework, avoid claiming that the direction was obvious. Distinguish an official release from an interpretation, and a newly published article from genuinely new information.</p>
        <aside class="example"><h3>Worked example: a target too small for the conditions</h3><p>Your hypothetical intraday idea enters at $100 with a $100.40 target and $99.80 stop. The price reward is $0.40 and price risk is $0.20 per unit, a planned 2:1 ratio. Estimated round-trip execution and fees total $0.12 per unit. Estimated net reward becomes $0.28 and total risk $0.32, giving <strong>0.875 net reward-to-risk</strong>. A major release in ten minutes adds uncertainty about those estimates. A chart pattern does not erase the cost problem or supply a win probability.</p></aside>
        <p>In that calculation, the $0.12 is a single combined cost estimate relative to the stated reference prices. It is not an extra deduction to add again after computing P&amp;L from actual fills that already include execution effects. Day 2 develops this distinction. For now, notice how a setup that looks attractive before costs can become a very different proposition.</p>
        <h3>Compare crypto and stocks without assuming identical rules</h3>
        <table><thead><tr><th>Question</th><th>Crypto example</th><th>Stock comparison</th></tr></thead><tbody>
          <tr><td>When is the market available?</td><td>Many venues operate continuously, including weekends; access or liquidity can still fail.</td><td>Core and extended sessions differ. Check the exchange and broker.</td></tr>
          <tr><td>What can change while you are away?</td><td>News, liquidity, funding, collateral value and venue availability.</td><td>Earnings, other news, session closures, gaps and trading halts.</td></tr>
          <tr><td>What instrument is this?</td><td>Spot, a linear perpetual or another contract with its own rules.</td><td>Shares, an ETF or a derivative, each with different exposure.</td></tr>
        </tbody></table>
        <p>The <a href="https://www.nyse.com/trade/trading-information" target="_blank" rel="noopener noreferrer">NYSE lists its core equity session</a> as 9:30 a.m. to 4:00 p.m. Eastern Time on regular trading days. That does not describe every instrument, every venue or every broker's available session. Holidays, early closes and extended-hours rules require a current check. Similarly, “crypto trades all weekend” does not promise that your specific venue, feed or order route will work continuously.</p>
        <h3>Write separate intraday and swing responses</h3>
        <p>Imagine the same asset is near a resistance zone. An intraday exercise might require a completed trigger before a scheduled release, sufficiently small costs, and an exit by your chosen session end. If those conditions are absent, the answer is WAIT or NO TRADE. A swing exercise might instead require a daily setup, room for a wider structural invalidation and an explicit decision about holding through the event. Borrowing the swing explanation after an intraday stop fails is not a new analysis.</p>
        <p>For a hypothetical $5,000 perpetual position, a constant funding debit of 0.01% each interval costs $0.50 per interval. Six such intervals total $3, assuming unchanged funding notional and rate. Actual rates and exposure change. Compare the estimated holding cost with the planned trade, then stress a less favorable rate. Do not treat a current funding receipt as guaranteed income.</p>
        <aside class="callout"><p><strong>Your session brief:</strong> record the instrument, holding window, next relevant event, source and timestamp, expected costs, known operational constraints, and one condition that cancels the idea. This is the useful bridge from market analysis to a decision you can later review.</p></aside>
      `,
      takeaway: 'The trade must fit its holding period, event exposure, costs and your available attention.',
      question: {
        id: 'd1-check-4',
        prompt: 'Your intraday trigger fails, but the daily chart still looks constructive. What is the disciplined interpretation?',
        options: [
          'The original trade remains valid because the daily timeframe is larger.',
          'Widen the stop and rename the position a swing trade.',
          'The intraday idea failed under its rules; a swing idea would need its own fresh plan and risk assessment.',
          'Ignore the failed trigger until the next daily close.'
        ],
        correct: 2,
        explanation: 'Different timeframes can support different hypotheses. The daily view does not retroactively change the intraday entry, invalidation or risk budget. Any separate swing idea needs its own evaluation rather than inheriting the losing position by default.',
        topic: 'risk',
        critical: true
      }
    }
  ],
  quiz: [
    {
      id: 'd1-quiz-1',
      prompt: 'A hypothetical book offers 2 units at $100.10 and 3 at $100.20. You buy all 5. What is the average fill before fees?',
      options: ['$100.10', '$100.15', '$100.16', '$100.20'],
      correct: 2,
      explanation: 'Total cost is 2 × 100.10 + 3 × 100.20 = $500.80. Divide by 5 for $100.16. The best displayed ask was available for only part of the order.',
      topic: 'mechanics',
      critical: false
    },
    {
      id: 'd1-quiz-2',
      prompt: 'The same $5,000 linear position is shown at 5× leverage and then 10×. Its notional and quantity do not change. What does a 1% adverse price move do before costs?',
      options: ['Loses about $50 in either case.', 'Loses $50 at 5× and $100 at 10×.', 'Loses only the posted margin percentage.', 'Cannot cause a loss until the position closes.'],
      correct: 0,
      explanation: 'Price P&L depends on the unchanged exposure: $5,000 × 1% = $50. Selected leverage affects initial-margin requirements. Liquidation behavior depends on margin mode, account state and venue rules; unrealized losses still affect equity.',
      topic: 'derivatives',
      critical: true
    },
    {
      id: 'd1-quiz-3',
      prompt: 'A local swing high needs two completed bars to its right for confirmation. When could a strategy first use that confirmed high?',
      options: ['At the high itself, because it is clear on the final chart.', 'After the first bar on the right starts.', 'At any earlier time if the later trade made money.', 'After the second right-hand bar has completed.'],
      correct: 3,
      explanation: 'The rule requires information that does not exist until the second later bar completes. Using that confirmation at the original high would introduce future information into the historical decision.',
      topic: 'evidence',
      critical: false
    },
    {
      id: 'd1-quiz-4',
      prompt: 'The previous close is $100. The next bar has a high of $103 and low of $102. What is its true range?',
      options: ['$1', '$2', '$3', '$5'],
      correct: 2,
      explanation: 'Take the largest of high-low ($1), absolute high-previous close ($3), and absolute low-previous close ($2). True range is $3, including the gap relative to the previous close.',
      topic: 'structure',
      critical: false
    },
    {
      id: 'd1-quiz-5',
      prompt: 'A venue liquidates using mark price, while your chart displays last-trade candles. What must you recognize?',
      options: ['The candle low alone proves liquidation could not occur.', 'Mark price can differ, so the last-trade chart alone does not establish liquidation risk.', 'The two prices must match whenever volume is high.', 'A stop drawn on the chart makes the liquidation mechanism irrelevant.'],
      correct: 1,
      explanation: 'Risk calculations can use a price different from the last transaction. Know the venue, instrument, margin mode and trigger source. A stop can slip or fail to execute and is not a substitute for understanding collateral requirements.',
      topic: 'derivatives',
      critical: true
    },
    {
      id: 'd1-quiz-6',
      prompt: 'A hypothetical trade has $0.40 price reward, $0.20 price risk and a single $0.12 round-trip cost estimate per unit. Which net comparison is correct?',
      options: ['$0.40 reward versus $0.20 risk, because costs do not affect ratios.', '$0.28 reward versus $0.08 risk.', '$0.52 reward versus $0.32 risk.', '$0.28 reward versus $0.32 risk.'],
      correct: 3,
      explanation: 'Costs reduce a winning outcome and add to a losing outcome: 0.40 − 0.12 = $0.28 and 0.20 + 0.12 = $0.32. The net reward-to-risk estimate is 0.875, not 2. This still does not supply the win probability needed for expectancy.',
      topic: 'expectancy',
      critical: false
    }
  ],
  labs: [
    {
      id: 'd1-lab-orders',
      title: 'Lab 1: choose the uncertainty you can accept',
      body: `
        <p>Use this hypothetical order book and situation. No order will be sent.</p>
        <table><thead><tr><th>Available bids</th><th>Available asks</th></tr></thead><tbody><tr><td>8 units at $49.95</td><td>3 units at $50.05</td></tr><tr><td>12 units at $49.80</td><td>7 units at $50.15</td></tr></tbody></table>
        <p>You are considering a 10-unit purchase. Your maximum acceptable entry price is $50.08. A scheduled announcement is five minutes away. In a separate existing simulated long, you have a stop-limit sell with a $49.00 trigger and $48.90 limit.</p>
        <ol><li>Calculate the 10-unit market buy's weighted average fill if this book stays unchanged.</li><li>Explain what a 10-unit limit buy at $50.08 can fill immediately, and what remains uncertain.</li><li>Record BUY, WAIT or NO TRADE for the new idea, with a reason based on the stated information.</li><li>If the separate long triggers and the next available bid is $48.70, explain the stop-limit outcome and the alternative stop-market tradeoff.</li></ol>
        <p>Write the reasoning before opening the answer. The strongest response identifies which facts are missing, not just which button exists.</p>
      `,
      answer: `
        <p><strong>Arithmetic:</strong> (3 × $50.05 + 7 × $50.15) ÷ 10 = <strong>$50.12</strong>. That is above your stated $50.08 maximum acceptable entry. The assumed book may change before any actual order arrives.</p>
        <p><strong>Limit behavior:</strong> at most the currently available 3 units at $50.05 are immediately eligible under the stated snapshot. The remaining 7 can rest, subject to the selected time-in-force and venue rules. They may never fill. You must decide in advance whether a partial position is acceptable and when to cancel the remainder.</p>
        <p><strong>Decision:</strong> WAIT or NO TRADE is justified because no tested entry condition, invalidation, cost budget or announcement policy has been provided. A limit order solves a price constraint; it does not supply the missing trade thesis. A BUY conclusion is unsupported by the facts given. A conditional plan is useful only if it names the missing conditions that must be satisfied first.</p>
        <p><strong>Exit:</strong> a sell limit of $48.90 cannot execute against a $48.70 bid. It can remain unfilled and the loss can grow. A stop-market would instead seek available execution, potentially at $48.70 or worse. Neither order guarantees an exit at $49.00. A future rebound is possible but is not an exit plan.</p>
      `
    },
    {
      id: 'd1-lab-context',
      title: 'Lab 2: one market, two holding periods',
      body: `
        <p>A hypothetical crypto asset has rising confirmed daily lows at $90, $94 and $98. The latest daily close is $105. On the hourly chart, price has ranged between $102 and $106 for six completed hours. Current price is $105.80. The 15-minute ATR is $0.60. A scheduled economic release is in 20 minutes. You can watch for 45 more minutes today. Funding, if you use a perpetual, is currently quoted as a hypothetical 0.01% debit per interval, but future rates are unknown.</p>
        <ol><li>Write two observations, one possible hypothesis and two unknowns.</li><li>Describe the context chart and trigger chart for an intraday exercise. Identify one reason to wait.</li><li>Describe what a separate swing exercise would need to evaluate that the intraday exercise might not.</li><li>Explain why a $0.10 stop is not automatically safer than a $1.00 stop.</li><li>Write a cancellation condition that you could apply without seeing future candles.</li></ol>
        <p>Do not manufacture a win probability or a liquidation price. Your deliverable is a decision brief with explicit limits to the evidence.</p>
      `,
      answer: `
        <p><strong>Observations:</strong> the marked daily lows rise, and the last six hourly bars occupy a stated $102 to $106 range. <strong>Hypothesis:</strong> the daily advance could eventually continue above that range. <strong>Unknowns:</strong> whether a defined breakout has positive expectancy after costs, what the release will change, actual order-book depth, and the future funding path. Two of these are sufficient.</p>
        <p><strong>Intraday:</strong> hourly context with a completed 15-minute trigger is a coherent teaching choice. Being near the top of a range is not that trigger. A policy excluding new positions just before the event, or a lack of enough time to complete the planned hold, supports WAIT.</p>
        <p><strong>Swing:</strong> evaluate daily structure, a separate trigger and invalidation, position size for that wider price risk, holding costs, event exposure and periods when you cannot monitor. The daily lows do not authorize inheriting a failed intraday trade.</p>
        <p><strong>Stop distance:</strong> $0.10 is small relative to a $0.60 recent 15-minute ATR, but ATR does not prove exactly how often that stop would be hit. A tighter stop can change outcome frequency, and increasing quantity to preserve a fixed dollar risk can increase notional and execution sensitivity. Safety cannot be inferred from stop distance alone.</p>
        <p><strong>Cancellation example:</strong> “If my defined completed-bar trigger has not occurred before my event cutoff, cancel the entry idea for this session.” State the cutoff in advance. Other explicit, time-consistent rules are acceptable. Do not award yourself a good decision simply because price later moved in the direction you guessed.</p>
      `
    }
  ],
  extension: {
    title: 'Optional 30 minutes: audit your chart workspace',
    body: `
      <p>Use a paper chart or screenshot you already have. This task requires no account connection and no live trade.</p>
      <ol><li><strong>First 10 minutes:</strong> list every visible indicator. For each, write the input, timeframe, information it summarizes and the specific decision it changes. Mark duplicate information. For example, two moving averages and a momentum indicator can all depend on the same price history.</li><li><strong>Next 10 minutes:</strong> document the symbol, venue, spot or derivative, price source, timezone and session anchor. Identify whether volume represents one venue or an aggregate. Use UNKNOWN where you cannot verify a setting.</li><li><strong>Final 10 minutes:</strong> make a short intraday template and a separate swing template. Each should contain the holding period, context timeframe, trigger timeframe, event check and cancellation rule. Keep only measurements with a defined role.</li></ol>
      <p><strong>Self-check:</strong> you should be able to explain the workspace in five sentences without predicting the next candle. If you cannot, reduce the number of measurements before adding another indicator. Retain the uncertainty list for Day 2's trade-planning work.</p>
    `
  },
  sources: [
    {
      title: 'SEC Investor.gov: Understanding Order Types',
      url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14',
      note: 'Primary investor-education source for stock market, limit, stop and stop-limit tradeoffs. Venue-specific crypto trigger and matching rules require separate checks. Accessed November 14, 2026.'
    },
    {
      title: 'Hyperliquid documentation: Funding',
      url: 'https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding',
      note: 'Venue example for periodic funding and the use of oracle-based notional. Course funding numbers are hypothetical, not current rates. The page numerical example is not reused. Accessed November 14, 2026.'
    },
    {
      title: 'Hyperliquid documentation: Liquidations',
      url: 'https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations',
      note: 'Venue-specific mark-price liquidation and cross/isolated margin distinctions. No universal liquidation formula or guaranteed stop behavior is inferred. Accessed November 14, 2026.'
    },
    {
      title: 'Fidelity: Average True Range',
      url: 'https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr',
      note: 'ATR and true-range definitions, including gaps and the absence of directional information. No particular ATR trading rule is endorsed by this course. Accessed November 14, 2026.'
    },
    {
      title: 'Fidelity: Simple Moving Average',
      url: 'https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/sma',
      note: 'Definition of a simple moving average. The course treats signals based on averages as hypotheses requiring evidence. Accessed November 14, 2026.'
    },
    {
      title: 'TradingView: Volume Weighted Average Price',
      url: 'https://www.tradingview.com/support/solutions/43000502018-volume-weighted-average-price-vwap/',
      note: 'First-party indicator documentation for volume weighting, bar-price inputs and reset anchors. Its directional interpretations are not treated as proof of edge. Accessed November 14, 2026.'
    },
    {
      title: 'NYSE: Trading Information',
      url: 'https://www.nyse.com/trade/trading-information',
      note: 'Primary source for the regular core equity session. Check current calendars and instrument/broker rules for exceptions and extended sessions. Accessed November 14, 2026.'
    }
  ]
};
