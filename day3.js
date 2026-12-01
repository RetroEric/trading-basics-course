window.COURSE_DAYS = window.COURSE_DAYS || [];
window.COURSE_DAYS[2] = {
  id: 3,
  title: 'Test your edge',
  subtitle: 'Separate a convincing story from useful evidence, then build a process you can repeat.',
  outcomes: [
    'Turn a trading idea into a testable specification with explicit unknowns.',
    'Find hidden costs, selection bias, and unrealistic execution in a performance claim.',
    'Evaluate decisions separately from profit and loss using a useful journal.',
    'Leave with a complete trade-or-wait plan and two weeks of structured paper practice.'
  ],
  lessons: [
    {
      id: 'd3-evidence',
      title: 'A setup is a hypothesis',
      summary: 'Make an idea precise enough to be wrong, and distinguish arithmetic from evidence.',
      body: `<h3>Start with the claim you are actually making</h3>
<p>“This chart looks bullish” describes an interpretation. “This trade has an attractive target relative to its stop” describes a proposed payoff. Neither statement establishes that taking similar trades will produce a positive average result after costs. An edge is a favorable expected outcome under defined conditions. You estimate it from imperfect evidence; you cannot see it directly on one chart.</p>
<p>Keep four layers separate. An <strong>observation</strong> is something another person could check, such as the last completed candle closing above an earlier high. A <strong>hypothesis</strong> proposes what may follow. A <strong>decision rule</strong> defines what you would do using information available at that moment. <strong>Evidence</strong> describes how that rule behaved across a documented set of opportunities. Moving carefully through these layers prevents a persuasive explanation from becoming an unsupported conclusion.</p>
<h3>Write a specification another person could apply</h3>
<p>A testable setup states the instrument, timeframe, market context, trigger, entry method, initial invalidation, exit rules, expiration, costs, and conditions that require skipping. “Buy a strong pullback” leaves several decisions to hindsight. Specify how you identify the preceding trend, how deep a pullback may be, whether the signal requires a closed candle, and when an unfilled entry is canceled. If these choices are discretionary, record the judgment before seeing the outcome and acknowledge that it may be difficult to reproduce.</p>
<aside class="example"><h3>Worked example: turning a chart idea into a decision</h3><p>In a hypothetical BTC case, a completed one-hour candle closes back above a previously marked range boundary. Your experimental plan requires an entry trigger above that candle's high, a stop below its low, and cancellation if the trigger has not occurred within two completed candles. You also specify an exit after a defined holding period. The exact numbers are chosen before revealing later prices. This is now something you can evaluate. It is still an experimental rule, not a demonstrated advantage.</p><p>Compare it with “I would buy the reclaim unless it looked weak.” That sentence allows you to discard failed examples after the fact. Your job is to expose the uncertainty in advance, not to make the historical chart look clean.</p></aside>
<h3>Audit the result with one consistent denominator</h3>
<p>In this course, one R is the position's initial entry-to-stop dollar price risk. Keep that denominator fixed throughout the trade. Subtract actual or modeled costs once to obtain net profit or loss, then divide by initial R. If risk size differs between trades, an average of net R describes outcomes normalized by initial risk; it does not equal the account's percentage return. Keep dollar equity and percentage drawdown separately.</p>
<aside class="example"><p>Suppose an invented 40-trade sample has 16 wins of +2R and 24 losses of −1R before costs. Gross result is 32R − 24R = <strong>+8R</strong>. Costs average 0.15R on every trade, so total costs are 6R. Net result is <strong>+2R, or +0.05R per trade</strong>. One +2R gross winner contributes +1.85R net. Remove that observation only as a sensitivity check, and the remaining 39 trades total just +0.15R. Keep the original full result in the report. This calculation reveals dependence on a large outcome; it does not justify deleting a trade or establish what happens next.</p></aside>
<h3>Ask what would weaken your confidence</h3>
<p>A useful research question has a possible disappointing answer. Would modestly higher costs erase the result? Did most gains come from one market move? Did the rules change during the sample? Can the orders plausibly fill? Were skipped and failed cases retained? Answering these questions is more useful than adding a new indicator to explain every loss.</p>
<p>Performance labels matter. Historical simulation, forward paper observation, testnet execution, and live account records describe different evidence. A simulator can make fills easier than they would be in a real order book. Even actual past performance does not guarantee future results. The <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" target="_blank" rel="noopener noreferrer">SEC's performance-claims bulletin</a> explains why calculation methods and hypothetical results need scrutiny.</p>
<p>Your immediate task is to write one modest claim and the evidence needed to challenge it. “This setup is worth further paper observation under these assumptions” is a useful conclusion when the evidence is preliminary.</p>`,
      takeaway: 'A complete rule makes an idea testable. Positive net expectancy is an estimate to investigate, not a property proved by a chart.',
      question: {
        id: 'd3-check-1',
        prompt: 'A setup has a 3R target and a 1R stop. What can you conclude from that alone?',
        options: ['It must be profitable if followed consistently.', 'Its proposed payoff ratio is 3:1, but its net expectancy is unknown.', 'Its win rate must be at least 25%.', 'It is safer than every setup with a 2R target.'],
        correct: 1,
        explanation: 'The target and stop describe intended payoff distances. Realized win probability, exit behavior, costs, and losses beyond the stop are still unknown. A favorable ratio alone does not establish edge.',
        topic: 'evidence',
        critical: false
      }
    },
    {
      id: 'd3-testing',
      title: 'How a backtest can fool you',
      summary: 'Check the experiment before interpreting the equity curve.',
      body: `<h3>A backtest answers a conditional question</h3>
<p>A backtest asks how a specified rule would have behaved on a particular historical dataset under particular execution assumptions. Every part of that sentence matters. It is useful for finding obvious problems and comparing explicit hypotheses. It is not a replay of every detail that would have occurred in a real account. Before reading the final return, inspect the inputs, decision timing, and fill model.</p>
<p><strong>Look-ahead bias</strong> uses information before it would have been available. A strategy cannot use a candle's closing value to decide an entry earlier inside that same candle. A level identified using future turning points cannot be treated as known at the time. For an intraday stock example, today's final daily volume is unavailable at noon. In a crypto example, the later revision of an asset list may include survivors that were not selected by the original rule.</p>
<h3>Question an execution assumption with a simple counterexample</h3>
<aside class="example"><p>A hypothetical candle opens at 100, reaches a high of 104 and a low of 97, then closes at 102. An existing long position has a stop at 98 and a target at 103. The candle alone does not tell you which was reached first. A simulator that automatically awards the target has inserted favorable information it does not possess. Use finer data if available, or report an ambiguity and a conservative sensitivity case. Do not silently convert an unknown sequence into a winning trade.</p><p>A limit order presents another problem. A candle touching your limit does not prove your order would fill. Queue position, traded size, order timing, and venue rules matter. Likewise, the last printed price is not a guaranteed market-order execution price.</p></aside>
<h3>The best historical version may be the luckiest</h3>
<p>If you try many variations and report only the strongest, your selection process matters. A result chosen from 200 alternatives carries different evidence from a rule defined before testing. <a href="https://www.davidhbailey.com/dhbpapers/overfit-tools-at.pdf" target="_blank" rel="noopener noreferrer">Bailey and colleagues</a> describe how repeated searches can produce impressive historical performance that fails to persist. A practical response is to keep a research log, preserve the variants you tried, and reserve genuinely unused evidence. Once a test period influences a rule change, that period is no longer untouched validation for the revised rule.</p>
<p>Separate development and evaluation chronologically. Develop a rule on an earlier period, freeze it, and evaluate it later using only information then available. Check that overlapping positions or labels do not leak across the boundary. Repeating the process can show how behavior changes over time. Repeatedly redesigning rules until every evaluation period looks good defeats the purpose.</p>
<h3>Count information, not just trades</h3>
<p>There is no universal trade count that proves an edge. Twelve wins out of twenty observations is a 60% observed win rate. Reclassifying one mistaken winner as a loss changes it to 55%. More importantly, win rate omits the size of wins, losses, and costs. Hundreds of positions opened during the same market surge may share much of their risk. A larger count does not automatically represent many independent market conditions.</p>
<p>Check the opportunity set too. If a stock test contains only companies that exist today, failed and delisted companies may be missing. If a crypto test begins with today's fashionable tokens, the selection may exclude abandoned or illiquid assets. Record unavailable data and exclusion rules. Do not replace a missing result with an assumed win, loss, or fill unless the assumption is explicit.</p>
<h3>Build a useful next experiment</h3>
<p>Forward paper observation lets you record decisions before outcomes become visible. It can reveal missing rules, unrealistic assumptions, and operational mistakes. It still does not reproduce every live fill, financing constraint, or emotional response. Keep one frozen version during a defined observation window. Record opportunities that are rejected as well as trades taken. Compare modeled fills with available quotes when possible, and mark unavailable evidence as unknown.</p>
<p>Evaluate whether the apparent result survives modest cost changes and whether profits are concentrated in a few observations. Compare performance with a relevant benchmark over the same period while acknowledging differences in exposure, time invested, and risk. The useful next action is often to improve the experiment. A smoother chart is not a substitute for better evidence.</p>`,
      takeaway: 'Inspect timing, selection, fills, and costs before interpreting performance. Keep rule development separate from untouched evaluation.',
      question: {
        id: 'd3-check-2',
        prompt: 'You choose the best of 200 parameter combinations, then report its performance on that same period as validation. What is the central problem?',
        options: ['The chart timeframe is necessarily too short.', 'The test contains too many winning trades.', 'Selection used the evaluation data, so the result is not independent validation.', 'A backtest is never useful for any purpose.'],
        correct: 2,
        explanation: 'The same evidence selected and evaluated the winner. Keep track of the search, freeze the selected rule, and evaluate new evidence with realistic costs and fills. A backtest can still reveal problems and help define an experiment.',
        topic: 'evidence',
        critical: false
      }
    },
    {
      id: 'd3-process',
      title: 'Make discipline observable',
      summary: 'Replace vague self-judgment with a few specific rules and a useful decision record.',
      body: `<h3>Separate the decision from the outcome</h3>
<p>A well-specified trade can lose. An impulsive trade can win. If you judge both only by profit, you may reinforce the very behavior you want to change. Review two things independently: whether the decision followed a defensible process, and what financial result occurred. A positive result does not excuse a missing stop or an unplanned increase in exposure. A planned loss does not automatically require a new strategy.</p>
<p>Use an honest four-way review: planned winner, planned loser, rule-breaking winner, or rule-breaking loser. “Planned” means the decision met written conditions and execution stayed within the permitted management rules. It does not mean the strategy is profitable. You can execute a negative-expectancy strategy perfectly. Process quality and strategy quality need separate evidence.</p>
<h3>Turn a trigger into a predetermined response</h3>
<p>FOMO often sounds like “the next move will happen without me.” In the practice plan, translate that feeling into a specific check: if the approved entry has passed and no valid new trigger exists, record the missed trade and wait. Do not silently widen the definition of your setup to participate. A trade you could not enter under your rules was not available to your strategy.</p>
<p>Revenge trading often begins with a desired financial outcome, such as recovering the last loss, then searches for a justification. Before each paper entry, ask whether the same setup and size would be acceptable if the previous trade had never happened. Keep risk decisions anchored to the written plan. If you notice an urge to change size merely to recover a loss, end that practice decision and write down the trigger. A pause is an operating rule, not a punishment.</p>
<aside class="example"><h3>Worked example: a profitable process failure</h3><p>You planned a hypothetical position with $50 initial price risk. After a loss, you take the next position at $100 initial risk solely to recover faster. It earns +1R, or $100 before costs. The outcome is positive, but the sizing decision broke the rule. Record the actual $100 risk and actual result. Do not rewrite the journal as if the planned $50 position had been taken. The corrective action is to restore the sizing check before the next paper decision, not to celebrate the doubled risk as a new method.</p></aside>
<h3>Record enough to reconstruct the decision</h3>
<p>Before the outcome, record time, instrument, horizon, market context, setup version, entry trigger, invalidation, quantity, initial price R, estimated costs, exit rules, and event exposure. Add a short line for uncertainty. Afterward, append actual or simulated fills, costs, funding where applicable, net result, net R, and whether each rule was followed. Preserve the original plan rather than editing it to match the result. <a href="https://www.cmegroup.com/education/courses/building-a-trade-plan/keep-a-trade-log" target="_blank" rel="noopener noreferrer">CME's trade-log lesson</a> supports keeping a record that can be reviewed; the specific template here is designed for this course.</p>
<p>A no-trade entry can be brief: what you saw, which required condition was missing, and what would have changed the decision. Do not assign imaginary profit to a skipped trade after seeing the chart. You can separately study missed opportunities using a predefined replay method. Mixing hypothetical missed profits into actual or paper results makes the record misleading.</p>
<h3>Use a small set of review metrics</h3>
<p>Track sample size, net dollar result, mean net R, observed win rate, average net winner and loser, peak-to-trough equity drawdown, and rule adherence. Include costs even when they look small. Mark partial or ambiguous observations. Net R supports comparisons across differently sized positions; account-equity records show the actual financial path. Never add funding or slippage a second time if they are already included in net P&amp;L.</p>
<aside class="example"><p>Four invented trades return +1.8R, −1.1R, −1.1R, and +0.9R after all costs. They total <strong>+0.5R</strong>, averaging <strong>+0.125R</strong>, with a 50% win rate. That arithmetic describes four observations. It is insufficient to conclude that the strategy has an edge. If one winner broke the rules, retain it in the full record and also examine the compliant subset with its smaller sample clearly shown.</p></aside>
<p>Finish a review with one actionable correction. “I need more discipline” cannot be checked. “Before every paper entry I will record the trigger and verify the calculator quantity” can. Change one process behavior at a time so you can tell whether it helped.</p>`,
      takeaway: 'Keep the original plan and actual result. Judge rule adherence separately from P&L, then choose one observable correction.',
      question: {
        id: 'd3-check-3',
        prompt: 'An unplanned doubled-size trade wins. How should it appear in your review?',
        options: ['As evidence that doubling after a loss improves the strategy.', 'It should be deleted because it violated the plan.', 'As a normal compliant trade because it made money.', 'As an actual winning result and a separate sizing-rule violation.'],
        correct: 3,
        explanation: 'Preserve what happened and evaluate the behavior separately. Deleting a profitable violation distorts the record; rewarding the violation because it won confuses outcome with process.',
        topic: 'risk',
        critical: false
      }
    },
    {
      id: 'd3-practice',
      title: 'Your next two weeks',
      summary: 'Build a bounded practice loop that produces clearer decisions instead of more activity.',
      body: `<h3>Choose a practice question you can finish</h3>
<p>The useful outcome of this course is a clearer decision process. You should be able to explain the instrument, identify what would invalidate a trade, calculate a size under stated assumptions, and distinguish evidence from an appealing story. An 80% assessment score measures understanding of the material. It does not validate a strategy or establish readiness to risk money.</p>
<p>For the next two weeks, keep the practice question narrow: “Can I apply one written setup consistently, estimate its costs, and record every decision without changing the rules after the outcome?” Use a simulator or historical replay with future information hidden. The course does not require a trading account, an exchange connection, or a minimum number of trades. If your conditions do not occur, a complete no-trade record is legitimate work.</p>
<h3>A practical fourteen-day sequence</h3>
<table><thead><tr><th>Days</th><th>Practice</th><th>Output</th></tr></thead><tbody>
<tr><td>1–2</td><td>Choose one liquid instrument for study and one horizon. Write one experimental setup using the course worksheet. Review the order and cost assumptions.</td><td>A dated version 1 specification and two worked sizing checks.</td></tr>
<tr><td>3–5</td><td>Spend 20–30 minutes per day on replay or forward observation. Record a decision before revealing later data. Retain skipped cases.</td><td>A chronological decision log, including unknown or ambiguous outcomes.</td></tr>
<tr><td>6–7</td><td>Audit entries for missing fields, arithmetic errors, and rule violations. Review execution assumptions. Take one day away from chart decisions.</td><td>A short process review and one correction to the workflow.</td></tr>
<tr><td>8–12</td><td>Continue with the same frozen setup. If a material rule must change, label the new version and start a separate evaluation record.</td><td>A second observation block with comparable definitions.</td></tr>
<tr><td>13–14</td><td>Calculate the full sample's descriptive metrics. Review dependence on large winners and costs. Revisit the weakest course assessment topics.</td><td>A one-page conclusion: continue observing, redesign the experiment, or stop studying this idea.</td></tr>
</tbody></table>
<p>These are scheduled learning sessions, not trading quotas. A quiet week does not justify inventing opportunities. A two-week sample may be too small or narrow for any performance conclusion. The immediate deliverable is a trustworthy process record.</p>
<h3>Check the instrument, source, and venue assumptions</h3>
<p>Before studying a particular product, find its official specifications. Identify what is owned or contracted, its quote currency, quantity and price increments, supported order types, and trigger prices. For a perpetual contract, verify funding intervals, margin mode, maintenance requirements, and liquidation mechanics. For a stock short, availability and borrow costs may constrain the idea. A rule copied from another venue may not transfer. Keep the link and the date checked alongside the assumption.</p>
<p>Also distinguish market risk from platform and custody risk. A correct directional forecast cannot repair an inaccessible account, a compromised credential, or a failed platform. This course uses hypothetical positions, but an instrument comparison should still record where assets or collateral would be held and which official documents explain withdrawals and protections. Mark unanswered questions as unknown rather than filling them with assumptions.</p>
<h3>Keep records that you can reconcile</h3>
<p>In the paper journal, record the simulated starting balance, changes in equity, position sizing, prices, and all modeled costs. For a future real account, preserve original transaction and fee records and distinguish transfers from trading returns. Tax treatment depends on jurisdiction and instrument, so this course does not assign tax rules. The practical skill is maintaining traceable records that can be reconciled later.</p>
<aside class="example"><h3>Worked example: a useful fortnight conclusion</h3><p>Your hypothetical log contains seven qualifying decisions, three entries, and four valid skips. Two entries lose and one wins; net result is −0.4R. All three had correct sizing, but one swing plan omitted overnight event exposure. A useful conclusion is: “The performance sample is too small. I will add an event-exposure field before the next observation block and continue the unchanged setup.” “This strategy is broken” and “I need to increase size to recover” are not conclusions supported by these observations.</p></aside>
<p>For the capstone, complete either a trade plan or a no-trade decision. State the evidence available, your interpretation, the missing information, trigger, invalidation, size, costs, exit logic, and review condition. If you choose to wait, explain the blocking condition and what information would allow reconsideration. Clear restraint is a valid demonstration of knowledge.</p>
<p>Use the final assessment to locate gaps, then revisit those lessons. Your next effective action is to save one completed specification and schedule the first short paper-practice session. That creates something concrete you can inspect and improve.</p>`,
      takeaway: 'Use the next two weeks to produce a trustworthy decision record. Schedule practice time, not a target number of trades.',
      question: {
        id: 'd3-check-4',
        prompt: 'No valid setup appears during a scheduled paper-practice session. What is the appropriate output?',
        options: ['A recorded no-trade decision and the condition needed for reconsideration.', 'A lower-quality trade so the sample grows faster.', 'An assumed profitable entry added after seeing later prices.', 'A bigger position in the next session to compensate.'],
        correct: 0,
        explanation: 'The schedule creates time for observation, not an obligation to trade. A documented skip preserves your rules and can still demonstrate useful learning.',
        topic: 'evidence',
        critical: false
      }
    }
  ],
  quiz: [
    {
      id: 'd3-quiz-1',
      prompt: 'Before costs, a report shows 16 wins of +2R and 24 losses of −1R. There are costs of 0.15R on each of 40 trades. What is the mean net result?',
      options: ['+0.20R per trade', '+0.05R per trade', '+0.15R per trade', '−0.05R per trade'],
      correct: 1,
      explanation: 'Gross total is 16 × 2 − 24 × 1 = 8R. Total costs are 40 × 0.15 = 6R. Net total is 2R, and 2 ÷ 40 = +0.05R per trade.',
      topic: 'expectancy',
      critical: false
    },
    {
      id: 'd3-quiz-2',
      prompt: 'One candle crosses both the stop and target of an existing position. You have no finer data. What is known?',
      options: ['The target filled first because it was closer to the open.', 'The stop necessarily filled first.', 'Both levels were crossed, but their sequence is unknown.', 'The trade should be removed without disclosure.'],
      correct: 2,
      explanation: 'OHLC data do not establish the intrabar path. Mark the ambiguity and examine explicit assumptions or finer data. Do not quietly award the favorable outcome.',
      topic: 'mechanics',
      critical: false
    },
    {
      id: 'd3-quiz-3',
      prompt: 'You alter a rule after inspecting its evaluation-period losses. How should that period be described for the revised rule?',
      options: ['Untouched validation, because only losing trades influenced the change.', 'Proof that the revised strategy will work.', 'Live evidence, because the prices were real.', 'Development evidence that has influenced the revised rule.'],
      correct: 3,
      explanation: 'The inspected period helped shape the new rule. Preserve the old evaluation result, version the change, and use new evidence for a fresh evaluation.',
      topic: 'evidence',
      critical: false
    },
    {
      id: 'd3-quiz-4',
      prompt: 'Which journal entry is most useful before an outcome is visible?',
      options: ['“This should win. I feel confident.”', '“Price is bullish; I will decide the stop later.”', 'A timestamped trigger, invalidation, size, costs, exit rules, context, and unknowns.', 'A screenshot annotated after the trade to explain why the move was obvious.'],
      correct: 2,
      explanation: 'A pre-outcome plan allows a later reader to reconstruct and assess the decision. Confidence or a retrospective explanation cannot replace it.',
      topic: 'evidence',
      critical: false
    },
    {
      id: 'd3-quiz-5',
      prompt: 'A strategy has 100 profitable paper trades concentrated in one strong market rally. What should you conclude?',
      options: ['There is useful descriptive evidence, but regime dependence, costs, and execution still need evaluation.', 'One hundred trades is a universal threshold proving an edge.', 'Paper fills guarantee equivalent live fills.', 'The strategy cannot possibly work outside that rally.'],
      correct: 0,
      explanation: 'The observations are useful but do not establish broad repeatability. Concentration in one regime limits what can be inferred. Avoid both certainty of success and certainty of failure beyond the evidence.',
      topic: 'evidence',
      critical: false
    },
    {
      id: 'd3-quiz-6',
      prompt: "A paper trade's initial price risk was $40. Its net P&L, already including every fee and funding payment, is $60. What is its net R?",
      options: ['1.5R; divide $60 by the original $40 without deducting the costs again.', '2R because the target was initially 2R.', 'It depends on the leverage setting alone.', 'Less than 1.5R after subtracting the same fees again.'],
      correct: 0,
      explanation: 'Net R = net P&L ÷ initial entry-to-stop dollar price risk = 60 ÷ 40 = 1.5R. Keep the original denominator and count costs once.',
      topic: 'expectancy',
      critical: false
    }
  ],
  labs: [
    {
      id: 'd3-backtest-lab',
      title: 'Audit the attractive backtest',
      body: `<p><strong>Hypothetical report:</strong> “Our multi-asset crypto breakout method wins 75% of the time. In 20 trades, 15 winners each made +0.6R and five losers each lost −1.5R. We tested 200 parameter combinations and selected this one. The same three-month period validates it. Trades cost about 0.10R each, excluded from the reported return. Whenever a candle touched both exit levels, the simulator counted the target first. The asset list includes only tokens still actively traded today.”</p><ol><li>Calculate gross total R, total costs, net total R, and mean net R.</li><li>Identify at least four reasons the claim needs further investigation.</li><li>Write a two-sentence conclusion that distinguishes what the arithmetic shows from what the flawed experiment cannot establish.</li><li>Define a useful next evaluation without choosing a new parameter to improve the displayed result.</li></ol><p>Write your answer before opening the explanation. A high win rate is a descriptive number, not a verdict.</p>`,
      answer: `<h3>Calculation</h3><p>Winners contribute 15 × 0.6 = +9R. Losers contribute 5 × −1.5 = −7.5R. Gross total is <strong>+1.5R</strong>. Costs are 20 × 0.10 = <strong>2R</strong>. Net total is <strong>−0.5R</strong>, averaging <strong>−0.025R per trade</strong>. The 75% win rate is accurate for this invented sample, but it does not overcome the loss size and costs.</p><h3>Evidence problems</h3><ul><li>The winning parameter set was selected from 200 alternatives.</li><li>The selection period is reused as supposed independent validation.</li><li>Costs were excluded from the headline result.</li><li>Ambiguous intrabar ordering always receives the favorable interpretation.</li><li>Today's surviving token list can create a distorted historical universe.</li><li>Twenty trades in one three-month interval provide limited coverage of market conditions.</li></ul><p><strong>Example conclusion:</strong> “Under the report's own payoff and cost assumptions, this sample loses 0.5R net. Selection, fill ambiguity, and the asset universe prevent treating the historical result as independent evidence of a tradable edge.”</p><p><strong>Next evaluation:</strong> Preserve the full research history, correct the fill and universe assumptions, and freeze a dated specification. Use genuinely unused chronological data or forward paper observation with pre-recorded decisions. Report costs, ambiguous cases, and all qualifying outcomes. A corrected result may remain inconclusive.</p>`
    },
    {
      id: 'd3-journal-lab',
      title: 'Review the process and the results',
      body: `<p>The following six trades are <strong>invented paper observations</strong>. Each used the same $50 initial entry-to-stop price risk. Net R already includes all costs. Begin the cumulative R series at zero.</p><table><thead><tr><th>Trade</th><th>Net R</th><th>Rules followed?</th><th>Observation</th></tr></thead><tbody><tr><td>A</td><td>+1.8</td><td>Yes</td><td>Planned entry and exit.</td></tr><tr><td>B</td><td>−1.1</td><td>Yes</td><td>Planned stop, modeled slippage.</td></tr><tr><td>C</td><td>+0.9</td><td>No</td><td>Entered after the approved trigger expired.</td></tr><tr><td>D</td><td>−1.1</td><td>Yes</td><td>Valid setup, planned loss.</td></tr><tr><td>E</td><td>−1.6</td><td>No</td><td>Widened the stop without permission in the plan.</td></tr><tr><td>F</td><td>+1.7</td><td>Yes</td><td>Exit followed the written rule.</td></tr></tbody></table><ol><li>Calculate total net R, mean net R, win rate, average winner, average loss magnitude, and dollar P&amp;L.</li><li>Calculate the cumulative R path and its largest peak-to-trough decline.</li><li>Calculate rule adherence and the net result of the compliant subset. Keep both the full sample and subset visible.</li><li>Write one process correction and one statement about what remains unknown.</li></ol>`,
      answer: `<p><strong>Results:</strong> Total = 1.8 − 1.1 + 0.9 − 1.1 − 1.6 + 1.7 = <strong>+0.6R</strong>. Mean = 0.6 ÷ 6 = <strong>+0.10R</strong>. Three of six trades win, so win rate is <strong>50%</strong>. Winners total 4.4R, averaging <strong>1.4667R</strong>. Loss magnitudes total 3.8R, averaging <strong>1.2667R</strong>. With constant $50 initial R, dollar P&amp;L is <strong>+$30</strong>. No second cost deduction is needed.</p><p><strong>Path:</strong> Starting at zero, cumulative R is 0 → 1.8 → 0.7 → 1.6 → 0.5 → −1.1 → 0.6. The largest decline is from +1.8R to −1.1R, or <strong>2.9R = $145</strong>. A percentage equity drawdown also requires the starting account equity; it cannot be determined from the table alone.</p><p><strong>Process:</strong> Four of six trades followed the rules, so adherence is <strong>66.7%</strong>. Compliant trades A, B, D, F total <strong>+1.3R</strong>, or <strong>+0.325R per compliant trade</strong>. The two violations total −0.7R. Keep the full +0.6R result in the journal. This tiny, retrospectively separated sample does not establish that the compliant strategy is profitable.</p><p><strong>Example correction:</strong> “Before submitting a paper entry, verify the trigger has not expired; after entry, any stop change must match a rule written in advance.” Track these checks on the next observation block. <strong>Unknown:</strong> Whether the strategy has positive future net expectancy across relevant conditions. Six observations cannot settle that question.</p>`
    }
  ],
  extension: {
    title: 'Optional 30 minutes: challenge your favorite trading claim',
    body: `<p>Choose one claim you have heard about a pattern, indicator, trading time, or market event. Spend ten minutes rewriting it as a testable hypothesis. Spend ten minutes listing the minimum data, rule timing, costs, and execution assumptions required to evaluate it. Spend the final ten minutes writing the strongest ordinary explanation for why the apparent result could disappear.</p><p>Label each statement as observed, inferred, or unknown. Do not search only for examples that support the claim. End with one next research action and a condition under which you would stop pursuing the idea. Keep the exercise paper-only; finding a persuasive claim does not require taking a trade.</p>`
  },
  sources: [
    {title: 'SEC: Performance Claims', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47', note: 'Primary investor education on hypothetical results, performance presentation, and limits of past results. Checked November 14, 2026.'},
    {title: 'Bailey et al.: Backtest Overfitting in Financial Markets', url: 'https://www.davidhbailey.com/dhbpapers/overfit-tools-at.pdf', note: 'Primary research on selecting attractive historical results after many trials. The course examples are original and hypothetical. Checked November 14, 2026.'},
    {title: 'CME: Keep a Trade Log', url: 'https://www.cmegroup.com/education/courses/building-a-trade-plan/keep-a-trade-log', note: 'Primary exchange education supporting a reviewable trading record. Course worksheets and operating rules are instructional proposals. Checked November 14, 2026.'}
  ]
};
