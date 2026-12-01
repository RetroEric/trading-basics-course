(function (root) {
  'use strict';
  const number = (value, name, min = 0, strict = false) => {
    if (value === '' || value === null || value === undefined || typeof value === 'boolean') throw new Error(`Enter ${name}.`);
    const n = Number(value);
    if (!Number.isFinite(n) || (strict ? n <= min : n < min)) throw new Error(`${name} must be ${strict ? 'greater than' : 'at least'} ${min}.`);
    return n;
  };
  function sizePosition(input) {
    const equity = number(input.equity, 'equity', 0, true);
    const riskPercent = number(input.riskPercent, 'risk percentage', 0, true);
    if (riskPercent > 100) throw new Error('Risk percentage cannot exceed 100.');
    const entry = number(input.entry, 'entry price', 0, true), stop = number(input.stop, 'stop price', 0, true);
    const cost = number(input.cost, 'estimated round-trip cost per unit');
    const step = number(input.step, 'quantity increment', 0, true);
    if (!['long','short'].includes(input.side)) throw new Error('Choose long or short.');
    if (!['spot','perp'].includes(input.mode)) throw new Error('Choose spot or a linear perpetual.');
    if (input.mode === 'spot' && input.side === 'short') throw new Error('Unleveraged spot examples support long positions. Use linear perpetual mode for the short exercise.');
    if (input.side === 'long' ? stop >= entry : stop <= entry) throw new Error('Place a long stop below entry, or a short stop above entry.');
    const distance = Math.abs(entry-stop), budget = equity*riskPercent/100;
    let raw = budget/(distance+cost), cash = null, entryCost = 0, leverage = null;
    if(input.mode === 'spot') {
      cash = number(input.cash, 'available cash');
      entryCost = number(input.entryCost, 'entry cost per unit');
      if(entryCost > cost) throw new Error('Entry cost cannot exceed the total round-trip cost allowance.');
      raw = Math.min(raw, cash/(entry+entryCost));
    } else {
      leverage = number(input.leverage, 'illustrative leverage', 0, true);
      if(leverage < 1) throw new Error('Illustrative leverage must be at least 1.');
    }
    let quantity = Math.floor(raw/step + 1e-10)*step;
    quantity = Number(quantity.toPrecision(12));
    // Floating-point cleanup must never increase quantity beyond either budget.
    if(quantity*(distance+cost) > budget+1e-8 || (cash !== null && quantity*(entry+entryCost)>cash+1e-8)) quantity = Number(Math.max(0,quantity-step).toPrecision(12));
    const priceRisk = quantity*distance, estimatedCosts = quantity*cost;
    const notional = quantity*entry;
    const result = {quantity,budget,priceRisk,estimatedCosts,totalRisk:priceRisk+estimatedCosts,notional,margin:leverage ? notional/leverage : null,leverage,affordabilityLimited:cash!==null && cash/(entry+entryCost)<budget/(distance+cost)};
    if(input.target !== '' && input.target !== undefined) {
      const target = number(input.target, 'target price',0,true);
      if(input.side === 'long' ? target<=entry : target>=entry) throw new Error('Put the target on the profitable side of entry.');
      result.netTarget = quantity*Math.abs(target-entry)-estimatedCosts;
      result.netTargetR = priceRisk>0 ? result.netTarget/priceRisk : null;
    }
    if(!Object.values(result).every(v => typeof v !== 'number' || Number.isFinite(v))) throw new Error('These inputs exceed the supported numeric range.');
    return result;
  }
  function expectancy(input) {
    const winRate = number(input.winRate, 'win rate');
    if(winRate>100) throw new Error('Win rate must be between 0 and 100.');
    const win = number(input.win, 'average gross win in R'), loss = number(input.loss, 'average gross loss in R'), costs = number(input.costs, 'average cost per trade in R');
    if(win+loss===0) throw new Error('Average win and loss cannot both be zero.');
    const gross = winRate/100*win-(1-winRate/100)*loss;
    return {gross,net:gross-costs,breakEven:(loss+costs)/(win+loss)*100};
  }
  function drawdown(value) {
    const loss = number(value, 'drawdown');
    if(loss>=100) throw new Error('Use a drawdown below 100%. At 100%, no capital remains to recover.');
    return loss/(100-loss)*100;
  }
  const blankState = () => ({version:1,completed:[],answers:{},notes:{},charts:{},plan:{},journal:[],lastRoute:'/',updatedAt:null});
  const plain = v => !!v && typeof v==='object' && !Array.isArray(v) && Object.getPrototypeOf(v)===Object.prototype;
  const safeKey = key => key !== '__proto__' && key !== 'constructor' && key !== 'prototype' && /^[a-zA-Z0-9_-]{1,100}$/.test(key);
  function validateState(data) {
    if(!plain(data) || data.version!==1) throw new Error('This is not a supported Trading Essentials backup.');
    if(!Array.isArray(data.completed) || data.completed.length>100 || !data.completed.every(v=>typeof v==='string' && safeKey(v))) throw new Error('Invalid lesson progress.');
    for(const field of ['answers','notes','charts','plan']) if(!plain(data[field])) throw new Error(`Invalid ${field} in backup.`);
    for(const [key,value] of Object.entries(data.notes)) if(!safeKey(key) || typeof value!=='string' || value.length>50000) throw new Error('Invalid note in backup.');
    for(const [key,value] of Object.entries(data.plan)) if(!safeKey(key) || typeof value!=='string' || value.length>20000) throw new Error('Invalid trade plan in backup.');
    for(const [key,value] of Object.entries(data.answers)) {
      if(!safeKey(key) || !plain(value) || !Number.isInteger(value.selected) || value.selected<0 || value.selected>3 || typeof value.submitted!=='boolean' || !Array.isArray(value.attempts) || value.attempts.length>1000 || !value.attempts.every(n=>Number.isInteger(n)&&n>=0&&n<=3)) throw new Error('Invalid quiz answer in backup.');
    }
    for(const [key,value] of Object.entries(data.charts)) if(!safeKey(key) || !Number.isInteger(value) || value<0 || value>3) throw new Error('Invalid chart answer in backup.');
    if(!Array.isArray(data.journal) || data.journal.length>1000 || !data.journal.every(row=>plain(row) && Object.entries(row).every(([k,v])=>safeKey(k)&&typeof v==='string'&&v.length<=20000))) throw new Error('Invalid journal in backup.');
    if(typeof data.lastRoute!=='string' || data.lastRoute.length>150 || !data.lastRoute.startsWith('/')) throw new Error('Invalid saved page.');
    const answers = Object.fromEntries(Object.entries(data.answers).map(([key,value])=>[key,{selected:value.selected,submitted:value.submitted,attempts:[...value.attempts]}]));
    return {...blankState(),completed:[...data.completed],answers,notes:{...data.notes},charts:{...data.charts},plan:{...data.plan},journal:JSON.parse(JSON.stringify(data.journal)),lastRoute:data.lastRoute,updatedAt:typeof data.updatedAt==='string'?data.updatedAt:null};
  }
  function grade(questions, answers) {
    const answered = questions.filter(q=>answers[q.id]?.submitted);
    const correct = answered.filter(q=>answers[q.id].selected===q.correct).length;
    return {answered:answered.length,total:questions.length,correct,percent:questions.length?Math.round(correct/questions.length*100):0,criticalClear:questions.filter(q=>q.critical).every(q=>answers[q.id]?.submitted && answers[q.id].selected===q.correct)};
  }
  const api = {sizePosition,expectancy,drawdown,blankState,validateState,grade};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.CourseCore=api;
})(typeof window !== 'undefined'?window:globalThis);
