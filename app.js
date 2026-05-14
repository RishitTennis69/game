const brands = [
  {
    name: "Wendy's",
    mark: "W",
    accent: "#ef476f",
    crises: [
      {
        title: "A rival burger chain is mocking your square patties.",
        detail: "The internet is waiting to see if your brand can clap back without exhausting the social team.",
        choices: [
          { label: "Roast them back online", type: "PR Stunt", cash: 0, hype: 18, vibe: -13, explain: "Great attention, but the social team takes the hit." },
          { label: "Launch a buy-one-get-one deal", type: "Band-Aid", cash: -16, hype: 24, vibe: 0, explain: "Fast hype, expensive fix." },
          { label: "Ignore the campaign", type: "Avoidance", cash: 4, hype: -18, vibe: 2, explain: "Cheap in the moment, costly for brand trust." },
          { label: "Start a Square Is Fair charity drive", type: "Golden Choice", cash: -9, hype: 16, vibe: 13, golden: true, explain: "Turns the joke into goodwill and gives staff a positive story to rally around." }
        ]
      },
      {
        title: "The Frosty machine rumor is trending again.",
        detail: "Customers are posting sad drive-thru videos, and your store teams are tired of explaining the same thing.",
        choices: [
          { label: "Offer free fries as a distraction", type: "Band-Aid", cash: -14, hype: 10, vibe: -3, explain: "Some goodwill, but it dodges the real issue." },
          { label: "Tell managers to deny everything", type: "Employee Squeeze", cash: 4, hype: -10, vibe: -14, explain: "Cheap, but it puts staff in the line of fire." },
          { label: "Post a dramatic mascot apology", type: "PR Stunt", cash: -8, hype: 14, vibe: -8, explain: "Memorable, but shallow without a fix." },
          { label: "Publish a repair tracker and coupons", type: "Golden Choice", cash: -10, hype: 15, vibe: 10, golden: true, explain: "Transparent, useful, and easier for staff to defend." }
        ]
      }
    ]
  },
  {
    name: "Netflix",
    mark: "N",
    accent: "#e50914",
    crises: [
      {
        title: "A highly anticipated finale leaked online a week early.",
        detail: "Spoilers are spreading fast, fans are angry, and your support queue is packed.",
        choices: [
          { label: "Sue the leakers immediately", type: "Band-Aid", cash: -15, hype: -9, vibe: -4, explain: "Legally satisfying, publicly cold." },
          { label: "Force staff to release it today", type: "Employee Squeeze", cash: 8, hype: 8, vibe: -24, explain: "Protects the moment, burns the team." },
          { label: "Cancel the show", type: "Panic Move", cash: 18, hype: -27, vibe: -10, explain: "Saves budget while wrecking trust." },
          { label: "Host an official global watch party", type: "Golden Choice", cash: -12, hype: 26, vibe: 10, golden: true, explain: "Reclaims the moment and lets teams plan the response." }
        ]
      },
      {
        title: "Everyone hates the new password-sharing pop-up.",
        detail: "Memes are everywhere, and customers say the policy feels confusing instead of fair.",
        choices: [
          { label: "Double down with more pop-ups", type: "Employee Squeeze", cash: 16, hype: -20, vibe: -7, explain: "Revenue rises while goodwill falls." },
          { label: "Hire a celebrity to explain it", type: "PR Stunt", cash: -16, hype: 11, vibe: 0, explain: "Loud, but not necessarily clearer." },
          { label: "Hide the pop-up for one day", type: "Band-Aid", cash: -6, hype: 7, vibe: -3, explain: "Temporary relief with no policy fix." },
          { label: "Add a low-cost family add-on plan", type: "Golden Choice", cash: -7, hype: 17, vibe: 7, golden: true, explain: "Gives customers a fair path and support teams a clear answer." }
        ]
      }
    ]
  },
  {
    name: "Tesla",
    mark: "T",
    accent: "#118ab2",
    crises: [
      {
        title: "A software bug is making cars honk at 2 a.m.",
        detail: "Owners are furious, neighbors are exhausted, and tech reviewers are already recording reaction videos.",
        choices: [
          { label: "Blame the car owners", type: "Panic Move", cash: 9, hype: -25, vibe: 0, explain: "Cheap, but customers feel insulted." },
          { label: "Make engineers patch it overnight", type: "Employee Squeeze", cash: 0, hype: 8, vibe: -24, explain: "Fast fix, rough on the team." },
          { label: "Mail everyone free earplugs", type: "PR Stunt", cash: -14, hype: -8, vibe: 0, explain: "Funny, but not a serious safety response." },
          { label: "Ship an update and apology", type: "Golden Choice", cash: -10, hype: 15, vibe: 2, golden: true, explain: "Owns the issue and solves it directly." }
        ]
      },
      {
        title: "A livestream product demo froze on the loading screen.",
        detail: "The chat is laughing, investors are watching, and the launch team needs a steady decision.",
        choices: [
          { label: "Restart and pretend it was planned", type: "Band-Aid", cash: 0, hype: -9, vibe: -4, explain: "Small recovery, but awkward." },
          { label: "Promise five new features", type: "PR Stunt", cash: -4, hype: 18, vibe: -18, explain: "Exciting, but creates pressure the team did not ask for." },
          { label: "Cancel Q&A and leave", type: "Panic Move", cash: 4, hype: -18, vibe: 2, explain: "Stops the bleeding, but looks evasive." },
          { label: "Show the fix live and credit engineers", type: "Golden Choice", cash: -8, hype: 16, vibe: 12, golden: true, explain: "Transparent and team-positive." }
        ]
      }
    ]
  },
  {
    name: "Target",
    mark: "O",
    accent: "#d90429",
    crises: [
      {
        title: "A viral video says every checkout line is too long.",
        detail: "The clip is spreading during peak shopping hours, and store teams are already stretched thin.",
        choices: [
          { label: "Open a flashy express-lane contest", type: "PR Stunt", cash: -12, hype: 14, vibe: -9, explain: "Fun for customers, messier for staff." },
          { label: "Ask employees to skip breaks", type: "Employee Squeeze", cash: 10, hype: 3, vibe: -25, explain: "Short-term throughput, long-term burnout." },
          { label: "Say shopping is a journey", type: "Avoidance", cash: 3, hype: -17, vibe: 0, explain: "Sounds polished, solves nothing." },
          { label: "Staff peak hours and reward teams", type: "Golden Choice", cash: -12, hype: 12, vibe: 16, golden: true, explain: "Improves service without treating employees like spare parts." }
        ]
      },
      {
        title: "A limited edition drop sold out in four minutes.",
        detail: "Fans are blaming bots, store employees are getting yelled at, and resale prices look ridiculous.",
        choices: [
          { label: "Celebrate the sellout online", type: "PR Stunt", cash: 12, hype: -8, vibe: -8, explain: "Great for revenue, bad for frustrated customers." },
          { label: "Tell stores to handle complaints locally", type: "Employee Squeeze", cash: 4, hype: -10, vibe: -18, explain: "Pushes the problem onto staff." },
          { label: "Quietly restock without limits", type: "Band-Aid", cash: -8, hype: 10, vibe: -6, explain: "Helps a little, but bots can win again." },
          { label: "Run a verified second-chance raffle", type: "Golden Choice", cash: -9, hype: 16, vibe: 9, golden: true, explain: "Fairer for fans and clearer for store teams." }
        ]
      }
    ]
  },
  {
    name: "Chipotle",
    mark: "C",
    accent: "#9b5a2e",
    crises: [
      {
        title: "A sudden surge in digital orders is causing major delays.",
        detail: "Customers are angry, pickup shelves are overflowing, and staff is stressed.",
        choices: [
          { label: "Offer full refunds and discounts", type: "Band-Aid", cash: -22, hype: 16, vibe: -4, explain: "Generous, but expensive and still chaotic." },
          { label: "Apologize publicly and wait it out", type: "Avoidance", cash: 2, hype: -12, vibe: -6, explain: "Polite, but too passive." },
          { label: "Pause all incoming digital orders", type: "Panic Move", cash: -12, hype: -6, vibe: 10, explain: "Protects staff while disappointing customers." },
          { label: "Throttle orders and send extra staff", type: "Golden Choice", cash: -11, hype: 12, vibe: 17, golden: true, explain: "Balances demand, customer expectations, and staff capacity." }
        ]
      },
      {
        title: "A TikTok claims portions are shrinking.",
        detail: "Every bowl is being filmed from above, and employees are being asked to defend scoop sizes.",
        choices: [
          { label: "Post a joking scoop tutorial", type: "PR Stunt", cash: -6, hype: 12, vibe: -8, explain: "Funny, but it can make employees the target." },
          { label: "Tell staff to be stricter", type: "Employee Squeeze", cash: 12, hype: -18, vibe: -15, explain: "Protects margins and hurts everyone else." },
          { label: "Ignore it until the trend fades", type: "Avoidance", cash: 3, hype: -15, vibe: 0, explain: "Low effort, low trust." },
          { label: "Publish standards and comp bad orders", type: "Golden Choice", cash: -10, hype: 14, vibe: 8, golden: true, explain: "Makes the policy visible and backs up customers without blaming staff." }
        ]
      }
    ]
  },
  {
    name: "Apple",
    mark: "A",
    accent: "#4b5563",
    crises: [
      {
        title: "A new phone battery is draining before lunch.",
        detail: "Customers are carrying chargers everywhere, and reviewers are comparing screenshots.",
        choices: [
          { label: "Call it a mindfulness feature", type: "Panic Move", cash: 5, hype: -23, vibe: -4, explain: "Memorable for the wrong reason." },
          { label: "Sell a limited edition power bank", type: "PR Stunt", cash: 16, hype: -12, vibe: -6, explain: "Earns cash while annoying customers." },
          { label: "Tell support to move faster", type: "Employee Squeeze", cash: 4, hype: 2, vibe: -20, explain: "More pressure, same root problem." },
          { label: "Release a fix and free battery checks", type: "Golden Choice", cash: -14, hype: 17, vibe: 9, golden: true, explain: "Costs money upfront but restores trust." }
        ]
      }
    ]
  }
];

const perks = [
  { name: "Teflon PR", cost: 18, desc: "Hype losses are softened by 15%.", apply: "hypeShield" },
  { name: "Hustle Culture", cost: 12, desc: "Earn +7 Cash each round, but lose 5 Staff Vibe.", apply: "hustle" },
  { name: "Cult Following", cost: 16, desc: "Recover +5 Hype at the start of each round.", apply: "hypeRegen" },
  { name: "Pizza Friday", cost: 14, desc: "Staff Vibe losses are softened by 25%.", apply: "vibeShield" }
];

const app = document.querySelector("#app");
const roundSeconds = 30;

let state = {
  screen: "start",
  gameType: "solo",
  phase: "choice",
  round: 1,
  maxRounds: 10,
  time: roundSeconds,
  selected: null,
  player: null,
  history: [],
  ticker: ["Boardroom brief: keep Cash, Hype, and Staff Vibe above zero."]
};

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function scenarioFor(round = state.round) {
  return state.player.brand.crises[(round - 1) % state.player.brand.crises.length];
}

function companyHealth(player = state.player) {
  return player.cash + player.hype + player.vibe;
}

function startGame(type = "solo", brandIndex = 0, name = "CEO") {
  state = {
    screen: "game",
    gameType: type,
    phase: "choice",
    round: 1,
    maxRounds: type === "solo" ? 10 : 12,
    time: roundSeconds,
    selected: null,
    player: {
      name: name.trim() || "CEO",
      brand: brands[brandIndex],
      cash: 75,
      hype: 75,
      vibe: 75,
      perk: null,
      fired: false,
      lastChoice: null
    },
    history: [],
    ticker: [`${brands[brandIndex].name} has entered the market. The board is optimistic for now.`]
  };
  render();
}

function applyPerRoundEffects() {
  const player = state.player;
  if (player.fired) return;
  if (player.perk?.apply === "hustle") {
    player.cash = clamp(player.cash + 7);
    player.vibe = clamp(player.vibe - 5);
  }
  if (player.perk?.apply === "hypeRegen") player.hype = clamp(player.hype + 5);
  checkFired();
}

function applyChoice(choice) {
  const player = state.player;
  let { cash, hype, vibe } = choice;
  if (hype < 0 && player.perk?.apply === "hypeShield") hype = Math.ceil(hype * 0.85);
  if (vibe < 0 && player.perk?.apply === "vibeShield") vibe = Math.ceil(vibe * 0.75);

  player.cash = clamp(player.cash + cash);
  player.hype = clamp(player.hype + hype);
  player.vibe = clamp(player.vibe + vibe);
  player.lastChoice = { ...choice, cash, hype, vibe };
  checkFired();
}

function checkFired() {
  const player = state.player;
  player.fired = player.cash <= 0 || player.hype <= 0 || player.vibe <= 0;
}

function choose(index) {
  if (state.phase !== "choice" || state.player.fired) return;
  state.selected = index;
  render();
}

function resolveRound() {
  if (state.phase !== "choice") return;
  const scenario = scenarioFor();
  const choice = scenario.choices[state.selected ?? 0];
  applyChoice(choice);

  state.history.unshift({
    round: state.round,
    title: scenario.title,
    label: choice.label,
    golden: !!choice.golden,
    cash: state.player.lastChoice.cash,
    hype: state.player.lastChoice.hype,
    vibe: state.player.lastChoice.vibe,
    explain: choice.explain
  });

  state.ticker.unshift(
    choice.golden
      ? `${state.player.brand.name} made the Golden Choice: ${choice.label}.`
      : `${state.player.brand.name} chose ${choice.label}. The fallout is on the board report.`
  );
  state.phase = state.player.fired ? "finished" : "fallout";
  state.selected = null;
  render();
}

function nextRound() {
  if (state.round >= state.maxRounds) {
    state.phase = "finished";
    render();
    return;
  }

  state.round += 1;
  state.time = roundSeconds;
  state.phase = state.round === 3 && !state.player.perk ? "perk" : "choice";
  applyPerRoundEffects();
  render();
}

function buyPerk(index) {
  const perk = perks[index];
  if (state.phase !== "perk" || state.player.perk || state.player.cash < perk.cost) return;
  state.player.cash = clamp(state.player.cash - perk.cost);
  state.player.perk = perk;
  state.ticker.unshift(`${state.player.brand.name} purchased ${perk.name}.`);
  state.phase = "choice";
  render();
}

function restart() {
  state.screen = "start";
  state.phase = "choice";
  state.selected = null;
  render();
}

function signed(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function grade() {
  const score = companyHealth();
  if (state.player.fired) return "Fired";
  if (score >= 250) return "Boss Mode";
  if (score >= 215) return "Board Favorite";
  if (score >= 175) return "Stable CEO";
  return "Barely Survived";
}

function startScreen() {
  return `
    <main class="landing">
      <section class="landing-copy">
        <div class="logo-row">
          <div class="logo">BM</div>
          <span>Boss Mode</span>
        </div>
        <h1>Run a famous brand through ten very bad days.</h1>
        <p>Solo Mode is ready for real testing: no fake classmates, no fake leaderboard, no sabotages. Just business trade-offs, timed decisions, perks, and a final CEO score.</p>
        <div class="mode-cards">
          <button class="mode-card active" data-type="solo">
            <strong>Solo Mode</strong>
            <span>Single-player game loop for testing and Chromebook play.</span>
          </button>
          <button class="mode-card locked" type="button">
            <strong>Classroom Multiplayer</strong>
            <span>Needs a live room server before real student devices can join.</span>
          </button>
        </div>
      </section>
      <section class="setup-card">
        <div class="eyebrow">New Game</div>
        <h2>Choose your company</h2>
        <form onsubmit="handleStart(event)" class="setup-form">
          <label>
            CEO name
            <input name="name" maxlength="18" placeholder="Your name" autocomplete="off" />
          </label>
          <label>
            Brand
            <select name="brand">
              ${brands.map((brand, index) => `<option value="${index}">${brand.name}</option>`).join("")}
            </select>
          </label>
          <button class="btn" type="submit">Start Solo Game</button>
        </form>
      </section>
    </main>
  `;
}

function handleStart(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  startGame("solo", Number(data.get("brand")), data.get("name") || "CEO");
}

function appShell(content) {
  const player = state.player;
  return `
    <main class="app-shell">
      <header class="topbar">
        <div class="brandmark">
          <button class="plain-link" onclick="restart()">Boss Mode.</button>
          <span class="round-pill">Round ${state.round} / ${state.maxRounds}</span>
        </div>
        <div class="company-pill">
          <span>CEO of</span>
          <b style="color:${player.brand.accent}">${player.mark}</b>
          <strong>${player.brand.name}</strong>
        </div>
      </header>
      ${content}
      <div class="newsbar"><div>${state.ticker.slice(0, 4).map((item) => `<span>${item}</span>`).join("")}</div></div>
    </main>
  `;
}

function gameView() {
  const player = state.player;
  return appShell(`
    <section class="game-grid">
      <aside class="panel health-card">
        <div class="eyebrow">Company Health</div>
        ${meter("Cash", player.cash, "cash", "$")}
        ${meter("Hype", player.hype, "hype", "^")}
        ${meter("Staff Vibe", player.vibe, "vibe", "*")}
      </aside>
      <section class="panel crisis-card">
        ${centerPanel()}
      </section>
      <aside class="side-stack">
        <section class="panel score-card">
          <div class="eyebrow">Run Status</div>
          <div class="big-score">${companyHealth()}</div>
          <p>Total company health</p>
          <div class="status-grid">
            <span>${state.history.filter((item) => item.golden).length} Golden</span>
            <span>${state.maxRounds - state.round + 1} Left</span>
          </div>
        </section>
        <section class="panel perk-card">
          <div class="eyebrow">Active Perk</div>
          <strong>${player.perk ? player.perk.name : "None yet"}</strong>
          <p>${player.perk ? player.perk.desc : "Round 3 unlocks one permanent upgrade."}</p>
        </section>
        <section class="panel history-card">
          <div class="eyebrow">Decision Log</div>
          ${historyList()}
        </section>
      </aside>
    </section>
  `);
}

function meter(label, value, className, icon) {
  return `
    <div class="meter">
      <div class="meter-label">
        <span><b class="metric-icon ${className}">${icon}</b>${label}</span>
        <strong>${value}%</strong>
      </div>
      <div class="bar"><span class="${className}" style="width:${value}%"></span></div>
    </div>
  `;
}

function centerPanel() {
  if (state.phase === "perk") return perkPicker();
  if (state.phase === "fallout") return falloutPanel();
  if (state.phase === "finished") return finalPanel();
  return choicePanel();
}

function choicePanel() {
  const scenario = scenarioFor();
  return `
    <div class="center-top">
      <span class="crisis-pill"><span></span>Active Crisis</span>
      <div class="timer">${state.time}</div>
    </div>
    <h2>${scenario.title}</h2>
    <p class="scenario-detail">${scenario.detail}</p>
    <div class="choices">
      ${scenario.choices.map((choice, index) => `
        <button class="choice ${state.selected === index ? "selected" : ""}" onclick="choose(${index})">
          <span class="choice-letter">${String.fromCharCode(65 + index)}</span>
          <strong>${choice.label}</strong>
          <small>${choice.type}</small>
        </button>
      `).join("")}
    </div>
    <div class="action-row">
      <button class="btn ghost" onclick="restart()">Quit Run</button>
      <button class="btn" onclick="resolveRound()" ${state.selected === null ? "disabled" : ""}>Lock Decision</button>
    </div>
  `;
}

function falloutPanel() {
  const last = state.player.lastChoice;
  return `
    <div class="center-top">
      <span class="crisis-pill ${last.golden ? "golden" : ""}"><span></span>${last.golden ? "Golden Choice" : "Fallout"}</span>
    </div>
    <h2>${last.golden ? "Smart move. The board is breathing again." : "The board report is mixed."}</h2>
    <p class="scenario-detail">${last.explain}</p>
    <div class="impact-grid">
      <div class="${last.cash >= 0 ? "up" : "down"}"><b>Cash</b><strong>${signed(last.cash)}</strong></div>
      <div class="${last.hype >= 0 ? "up" : "down"}"><b>Hype</b><strong>${signed(last.hype)}</strong></div>
      <div class="${last.vibe >= 0 ? "up" : "down"}"><b>Staff Vibe</b><strong>${signed(last.vibe)}</strong></div>
    </div>
    <div class="action-row">
      <button class="btn ghost" onclick="restart()">End Run</button>
      <button class="btn" onclick="nextRound()">Next Round</button>
    </div>
  `;
}

function perkPicker() {
  return `
    <div class="center-top">
      <span class="crisis-pill bonus"><span></span>Bonus Round</span>
    </div>
    <h2>Buy one permanent CEO perk.</h2>
    <p class="scenario-detail">You have ${state.player.cash}% Cash. Pick one upgrade for the rest of this run.</p>
    <div class="perk-list">
      ${perks.map((perk, index) => `
        <button class="perk-option" onclick="buyPerk(${index})" ${state.player.cash < perk.cost ? "disabled" : ""}>
          <span>${perk.name}</span>
          <b>${perk.cost}% Cash</b>
          <small>${perk.desc}</small>
        </button>
      `).join("")}
    </div>
  `;
}

function finalPanel() {
  const fired = state.player.fired;
  return `
    <div class="center-top">
      <span class="crisis-pill ${fired ? "" : "golden"}"><span></span>Final Report</span>
    </div>
    <h2>${fired ? "The board fired you." : `${grade()} finish.`}</h2>
    <p class="scenario-detail">${fired ? "One of your three core meters hit zero. That ends the company run." : `You finished with ${companyHealth()} total company health and ${state.history.filter((item) => item.golden).length} Golden Choices.`}</p>
    <div class="impact-grid final">
      <div><b>Cash</b><strong>${state.player.cash}%</strong></div>
      <div><b>Hype</b><strong>${state.player.hype}%</strong></div>
      <div><b>Staff Vibe</b><strong>${state.player.vibe}%</strong></div>
    </div>
    <div class="action-row">
      <button class="btn" onclick="restart()">New Game</button>
    </div>
  `;
}

function historyList() {
  if (!state.history.length) return `<p class="empty">No decisions yet.</p>`;
  return state.history.slice(0, 4).map((item) => `
    <div class="history-item">
      <b>R${item.round}</b>
      <span>${item.golden ? "Golden" : item.label}</span>
    </div>
  `).join("");
}

function tick() {
  if (state.screen === "game" && state.phase === "choice") {
    state.time -= 1;
    if (state.time <= 0) resolveRound();
    else render();
  }
}

function render() {
  app.innerHTML = state.screen === "start" ? startScreen() : gameView();
}

setInterval(tick, 1000);
render();
