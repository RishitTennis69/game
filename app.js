const brands = [
  { name: "Wendy's", mark: "W", accent: "#ef476f", crises: [] },
  { name: "Netflix", mark: "N", accent: "#e50914", crises: [] },
  { name: "Tesla", mark: "T", accent: "#118ab2", crises: [] },
  { name: "Target", mark: "O", accent: "#d90429", crises: [] },
  { name: "Chipotle", mark: "C", accent: "#9b5a2e", crises: [] },
  { name: "Apple", mark: "A", accent: "#4b5563", crises: [] },
  { name: "Starbucks", mark: "S", accent: "#00754a", crises: [] },
  { name: "Nike", mark: "N", accent: "#111827", crises: [] },
  { name: "Delta Airlines", mark: "D", accent: "#1d4ed8", crises: [] }
];
const realisticBrandCrises = {
  "Wendy's": [
    {
      title: "Some stores are running out of beef.",
      detail: "Lunch rush is starting soon, and customers may not get what they ordered.",
      choices: [
        { label: "Push chicken sandwiches in affected stores", type: "Menu Shift", cash: 5, hype: -6, vibe: -4, explain: "Revenue holds up a little, but customers notice the missing basics." },
        { label: "Tell teams to say everything is normal", type: "Comms", cash: 3, hype: -13, vibe: -12, explain: "It saves face briefly while putting store employees in awkward conversations." },
        { label: "Offer a small credit for unavailable items", type: "Customer Care", cash: -12, hype: 8, vibe: 6, explain: "Customers get a clear make-good and staff have a simple, honest answer." },
        { label: "Run a national discount anyway", type: "Promotion", cash: -18, hype: 12, vibe: -7, explain: "The discount creates demand right where stores are least ready for it." }
      ]
    },
    {
      title: "The app is sending customers to the wrong store.",
      detail: "Customers are mad, and employees are fixing orders by hand.",
      choices: [
        { label: "Disable pickup-time estimates for one day", type: "Product", cash: -7, hype: -3, vibe: 8, explain: "It reduces pressure on stores but makes the app feel less useful." },
        { label: "Refund affected orders and publish an app fix", type: "Operations", cash: -13, hype: 12, vibe: 10, explain: "The fix addresses the bug and the refund keeps customers from blaming the crew." },
        { label: "Have stores remake any disputed order", type: "Store Policy", cash: -17, hype: 7, vibe: -11, explain: "Customers calm down, but the workload lands on already busy teams." },
        { label: "Send a lighthearted apology email", type: "Comms", cash: -3, hype: 4, vibe: -3, explain: "The tone helps a little, but it does not solve the operational problem." }
      ]
    },
    {
      title: "Drive-thru lines are slow at night.",
      detail: "Stores do not have enough people working after 9 p.m.",
      choices: [
        { label: "Cut late-night hours in low-volume stores", type: "Scheduling", cash: 8, hype: -9, vibe: 5, explain: "Labor stress falls, but some customers lose a convenient option." },
        { label: "Offer bonuses during the busiest windows", type: "Scheduling", cash: -11, hype: 7, vibe: 14, explain: "It targets the problem hours and gives employees a reason to take tougher shifts." },
        { label: "Ask managers to cover gaps personally", type: "Internal", cash: 7, hype: 1, vibe: -18, explain: "The stores stay open, but manager burnout rises quickly." },
        { label: "Launch an ad about faster service", type: "Marketing", cash: -9, hype: 8, vibe: -7, explain: "More demand arrives before the service problem is fixed." }
      ]
    }
  ],
  Netflix: [
    {
      title: "A big new show is not loading for some fans.",
      detail: "People are posting error messages, and support is getting flooded.",
      choices: [
        { label: "Give credits and share when it will be fixed", type: "Customer Care", cash: -14, hype: 13, vibe: 8, explain: "Customers get money back and support has a clear answer." },
        { label: "Tell viewers to restart their routers", type: "Support", cash: 2, hype: -17, vibe: -9, explain: "It deflects blame and increases frustration for both customers and support teams." },
        { label: "Move the premiere globally by one hour", type: "Scheduling", cash: -6, hype: -10, vibe: 6, explain: "The team gets breathing room, but unaffected fans feel punished." },
        { label: "Buy emergency ads for the show", type: "Marketing", cash: -16, hype: 9, vibe: -4, explain: "The campaign stays loud while the viewing issue remains unresolved." }
      ]
    },
    {
      title: "Customers do not understand the sharing rules.",
      detail: "Families and students are asking why their accounts are blocked.",
      choices: [
        { label: "Add a cheap extra-account option", type: "Pricing", cash: 6, hype: 8, vibe: 7, explain: "Customers get a simple way to follow the rule." },
        { label: "Increase pop-up frequency", type: "Product", cash: 14, hype: -17, vibe: -8, explain: "Revenue rises for now, but the product feels more hostile." },
        { label: "Pause enforcement for one weekend", type: "Policy", cash: -8, hype: 5, vibe: -2, explain: "It lowers complaints briefly without making the rule clearer." },
        { label: "Publish a long legal FAQ", type: "Comms", cash: 0, hype: -6, vibe: -5, explain: "Accurate language does not always create understandable customer guidance." }
      ]
    },
    {
      title: "A popular show is delayed until next year.",
      detail: "Fans want answers, and the company needs to avoid blaming the crew.",
      choices: [
        { label: "Announce the delay and share previews", type: "Comms", cash: -5, hype: 9, vibe: 9, explain: "Fans get something new, and the crew does not get blamed." },
        { label: "Keep the release date until the last minute", type: "Scheduling", cash: 4, hype: -12, vibe: -11, explain: "It protects short-term buzz and creates a mess later." },
        { label: "Cut two episodes to hit the date", type: "Production", cash: 10, hype: -9, vibe: -18, explain: "The calendar improves while the creative team and final product suffer." },
        { label: "Announce three unrelated renewals", type: "Marketing", cash: -11, hype: 7, vibe: -3, explain: "The distraction buys attention but does not answer the core concern." }
      ]
    }
  ],
  Tesla: [
    {
      title: "A car update is showing lower range in cold weather.",
      detail: "Drivers are worried, and service centers keep getting the same calls.",
      choices: [
        { label: "Explain the issue and update the range estimate", type: "Software", cash: -9, hype: 10, vibe: 7, explain: "Owners understand what happened, and service teams get fewer confused calls." },
        { label: "Say drivers misunderstand winter range", type: "Comms", cash: 3, hype: -15, vibe: -5, explain: "It may be partly true, but it sounds dismissive." },
        { label: "Offer free inspections to everyone", type: "Service", cash: -18, hype: 8, vibe: -3, explain: "It builds confidence but floods service centers with cars that may not need work." },
        { label: "Ignore it until temperatures rise", type: "Operations", cash: 5, hype: -13, vibe: -6, explain: "The season will change, but trust may not recover as quickly." }
      ]
    },
    {
      title: "Busy travel routes have too many broken chargers.",
      detail: "Drivers are finding full lots and chargers that are offline.",
      choices: [
        { label: "Send repair teams to the busiest routes", type: "Service", cash: -12, hype: 10, vibe: 9, explain: "The company fixes the places where drivers need help most." },
        { label: "Recommend traveling at off-peak hours", type: "Comms", cash: 1, hype: -8, vibe: -2, explain: "The advice is practical for some drivers but sounds like the problem is theirs." },
        { label: "Temporarily lower charging prices", type: "Pricing", cash: -14, hype: 7, vibe: -3, explain: "It rewards users but does not increase charger availability." },
        { label: "Promote home charging accessories", type: "Sales", cash: 8, hype: -9, vibe: -6, explain: "It sells add-ons while holiday travelers still need public stations." }
      ]
    },
    {
      title: "The factory is not building cars fast enough.",
      detail: "Investors want answers, but workers are already doing too much overtime.",
      choices: [
        { label: "Set a real target and fix factory bottlenecks", type: "Operations", cash: -12, hype: 6, vibe: 13, explain: "The factory gets real help instead of just more pressure." },
        { label: "Require weekend shifts until targets are met", type: "Scheduling", cash: 10, hype: 4, vibe: -20, explain: "Output improves briefly while turnover risk climbs." },
        { label: "Blame a supplier in the earnings call", type: "Comms", cash: 2, hype: -10, vibe: -7, explain: "It explains part of the miss but sounds like deflection." },
        { label: "Cut prices to boost order volume", type: "Pricing", cash: -15, hype: 9, vibe: -5, explain: "Demand rises even though supply is the current problem." }
      ]
    }
  ],
  Target: [
    {
      title: "Weekend checkout lines are getting too long.",
      detail: "Stores are busier than expected, and some shoppers are leaving.",
      choices: [
        { label: "Add more cashiers at busy times", type: "Scheduling", cash: -12, hype: 10, vibe: 14, explain: "Lines move faster and employees get real help." },
        { label: "Ask cashiers to skip breaks during rushes", type: "Scheduling", cash: 9, hype: 2, vibe: -22, explain: "Lines shrink briefly while morale takes a serious hit." },
        { label: "Push guests toward self-checkout only", type: "Operations", cash: 6, hype: -9, vibe: -8, explain: "Labor pressure drops, but guests with larger trips feel stranded." },
        { label: "Post a statement about high demand", type: "Comms", cash: 1, hype: -7, vibe: -2, explain: "The explanation is true, but it does not fix the wait." }
      ]
    },
    {
      title: "Resellers are buying up a limited item.",
      detail: "Real customers are missing out, and employees are getting complaints.",
      choices: [
        { label: "Run a fair second-chance raffle", type: "Inventory", cash: -9, hype: 15, vibe: 8, explain: "Real customers get another chance, and employees have a fair rule to explain." },
        { label: "Celebrate the sellout publicly", type: "Marketing", cash: 11, hype: -9, vibe: -8, explain: "The sales number looks good while the guest experience looks unfair." },
        { label: "Send all complaints to local stores", type: "Support", cash: 4, hype: -8, vibe: -16, explain: "Corporate workload drops by putting pressure on frontline teams." },
        { label: "Restock without purchase limits", type: "Inventory", cash: -7, hype: 8, vibe: -5, explain: "More product helps, but resellers can repeat the same behavior." }
      ]
    },
    {
      title: "Pickup orders are missing good replacements.",
      detail: "Customers expect substitutes, but employees do not have enough app info.",
      choices: [
        { label: "Show better substitute options in the app", type: "Product", cash: -8, hype: 8, vibe: 12, explain: "Employees get better info, and customers get fewer surprises." },
        { label: "Tell guests substitutions are never guaranteed", type: "Policy", cash: 5, hype: -12, vibe: -4, explain: "It reduces promises by lowering the service expectation." },
        { label: "Give every miss a discount code", type: "Customer Care", cash: -15, hype: 8, vibe: -6, explain: "Guests appreciate it, but the root cause remains." },
        { label: "Ask pickers to call guests manually", type: "Operations", cash: -4, hype: 4, vibe: -15, explain: "Accuracy improves by adding a lot of work to each order." }
      ]
    }
  ],
  Chipotle: [
    {
      title: "Online orders are piling up at dinner.",
      detail: "Pickup shelves are crowded, and in-store customers are waiting longer.",
      choices: [
        { label: "Slow online orders and add staff", type: "Operations", cash: -11, hype: 11, vibe: 16, explain: "The restaurant can handle online and in-person orders." },
        { label: "Offer refunds on all delayed orders", type: "Customer Care", cash: -21, hype: 13, vibe: -4, explain: "Customers appreciate it, but the kitchen still has the same bottleneck." },
        { label: "Pause all digital orders for the evening", type: "Product", cash: -13, hype: -8, vibe: 9, explain: "Staff get relief while digital customers lose access completely." },
        { label: "Ask the line to work faster", type: "Internal", cash: 4, hype: -4, vibe: -18, explain: "The request does not change capacity, only pressure." }
      ]
    },
    {
      title: "Customers say portions are different at each store.",
      detail: "People are posting bowl photos, and employees are arguing about scoop sizes.",
      choices: [
        { label: "Retrain staff and fix bad orders", type: "Quality", cash: -10, hype: 13, vibe: 8, explain: "Employees get clear rules, and customers get help when an order is wrong." },
        { label: "Tell staff to use smaller scoops", type: "Margin", cash: 13, hype: -18, vibe: -15, explain: "Food cost improves by confirming the customer concern." },
        { label: "Make a joking video response", type: "Marketing", cash: -5, hype: 11, vibe: -7, explain: "The brand joins the conversation but employees may become the punchline." },
        { label: "Ignore the trend for a week", type: "Comms", cash: 3, hype: -14, vibe: -1, explain: "The trend may fade, but the trust issue remains unaddressed." }
      ]
    },
    {
      title: "A produce supplier fails a quality check.",
      detail: "No customers are sick, but stores need replacement ingredients fast.",
      choices: [
        { label: "Switch suppliers and warn stores", type: "Supply Chain", cash: -12, hype: 8, vibe: 10, explain: "The company protects food quality and tells stores what to expect." },
        { label: "Keep using the supplier during review", type: "Supply Chain", cash: 8, hype: -14, vibe: -8, explain: "Inventory stays full while risk and employee worry rise." },
        { label: "Drop affected toppings nationwide", type: "Menu", cash: -10, hype: -7, vibe: 5, explain: "It is safe but broader than necessary." },
        { label: "Say nothing unless customers ask", type: "Comms", cash: 3, hype: -9, vibe: -9, explain: "Stores can keep moving, but employees lack clear answers." }
      ]
    }
  ],
  Apple: [
    {
      title: "A phone update is draining batteries.",
      detail: "Customers are posting screenshots, and support needs a clear answer.",
      choices: [
        { label: "Release a fix and check batteries", type: "Software", cash: -13, hype: 15, vibe: 9, explain: "Customers get a real fix and a way to check their phones." },
        { label: "Tell support to close tickets faster", type: "Support", cash: 4, hype: 1, vibe: -18, explain: "The queue moves by making the job harder and less helpful." },
        { label: "Promote a discounted charger bundle", type: "Sales", cash: 12, hype: -13, vibe: -6, explain: "It creates revenue while making the issue feel monetized." },
        { label: "Wait for the next scheduled update", type: "Software", cash: 5, hype: -16, vibe: -5, explain: "The calendar stays tidy while customers keep struggling." }
      ]
    },
    {
      title: "A popular laptop is shipping late.",
      detail: "Business customers need real dates so they can plan.",
      choices: [
        { label: "Give real ship dates and upgrade urgent orders", type: "Logistics", cash: -11, hype: 9, vibe: 10, explain: "Customers can plan, and support has clear details." },
        { label: "Keep accepting orders with vague estimates", type: "Sales", cash: 13, hype: -14, vibe: -8, explain: "The pipeline grows while frustration compounds." },
        { label: "Shift all units to retail stores first", type: "Channel", cash: 6, hype: -7, vibe: -6, explain: "Retail looks better while business customers feel deprioritized." },
        { label: "Offer accessories as compensation", type: "Customer Care", cash: -8, hype: 5, vibe: 2, explain: "It softens the delay but does not solve planning uncertainty." }
      ]
    },
    {
      title: "A new personalization feature feels unclear.",
      detail: "The feature is optional, but the settings page does not explain it well.",
      choices: [
        { label: "Make privacy settings clearer", type: "Privacy", cash: -6, hype: 10, vibe: 8, explain: "Customers can understand the feature before they turn it on." },
        { label: "Keep the feature buried in settings", type: "Product", cash: 7, hype: -15, vibe: -5, explain: "Adoption stays higher while trust takes the hit." },
        { label: "Turn the feature off for everyone", type: "Privacy", cash: -10, hype: -4, vibe: 6, explain: "It removes concern but sacrifices a feature some customers like." },
        { label: "Ask legal to write the explanation", type: "Legal", cash: -2, hype: -6, vibe: -4, explain: "The wording may be safe, but it probably will not be clear." }
      ]
    }
  ],
  Starbucks: [
    {
      title: "Mobile pickup is messy during morning rush.",
      detail: "Customers cannot find drinks, and baristas are remaking missing orders.",
      choices: [
        { label: "Sort pickup orders by time", type: "Operations", cash: -8, hype: 8, vibe: 12, explain: "Customers find drinks faster, and baristas remake fewer orders." },
        { label: "Ask baristas to call every name louder", type: "Store Policy", cash: 2, hype: -4, vibe: -11, explain: "The store gets noisier and the root sorting issue stays." },
        { label: "Turn off mobile ordering in busy stores", type: "Product", cash: -13, hype: -8, vibe: 8, explain: "It relieves teams while removing a major customer convenience." },
        { label: "Send apology stars to all mobile users", type: "Loyalty", cash: -14, hype: 9, vibe: -3, explain: "The make-good is generous, but the shelf still fails tomorrow." }
      ]
    },
    {
      title: "A seasonal drink ingredient runs out early.",
      detail: "Ads are still running, but some stores cannot make the drink.",
      choices: [
        { label: "Advertise only drinks stores can make", type: "Marketing", cash: -5, hype: 6, vibe: 9, explain: "Stores stop promising drinks they do not have." },
        { label: "Keep national ads running unchanged", type: "Marketing", cash: 4, hype: -12, vibe: -8, explain: "The brand looks consistent while stores face disappointed customers." },
        { label: "Offer free upgrades on substitutes", type: "Customer Care", cash: -15, hype: 9, vibe: -2, explain: "Customers get value, but stores still need better forecasts." },
        { label: "Blame unusual demand", type: "Comms", cash: 2, hype: -9, vibe: -5, explain: "It sounds reasonable but does not help employees handle the gap." }
      ]
    },
    {
      title: "Employees are getting schedules too late.",
      detail: "Some stores post shifts with little warning, causing callouts and frustration.",
      choices: [
        { label: "Post schedules earlier and help managers", type: "People", cash: -9, hype: 5, vibe: 15, explain: "Employees can plan ahead, and managers get support." },
        { label: "Offer a small bonus for last-minute shifts", type: "People", cash: -7, hype: 3, vibe: 4, explain: "It helps emergencies but does not fix planning." },
        { label: "Tell stores to solve it locally", type: "Governance", cash: 2, hype: -6, vibe: -13, explain: "Local flexibility becomes inconsistent support." },
        { label: "Reduce hours in stores with callouts", type: "Operations", cash: 7, hype: -9, vibe: -11, explain: "Costs fall while teams feel punished for a scheduling problem." }
      ]
    }
  ],
  Nike: [
    {
      title: "A sneaker launch is delayed at the port.",
      detail: "Stores need new dates, and collectors are already spreading rumors.",
      choices: [
        { label: "Share new launch dates by region", type: "Logistics", cash: -6, hype: 9, vibe: 8, explain: "Customers and stores get dates they can trust." },
        { label: "Keep the original date online", type: "Marketing", cash: 5, hype: -12, vibe: -7, explain: "The launch page stays exciting until orders miss the promise." },
        { label: "Move all stock to the largest markets", type: "Channel", cash: 8, hype: -7, vibe: -5, explain: "Big markets look better while others feel ignored." },
        { label: "Offer early access to loyalty members only", type: "Loyalty", cash: 7, hype: 4, vibe: -8, explain: "It rewards top fans but narrows access during an already limited launch." }
      ]
    },
    {
      title: "A supplier factory has an overtime problem.",
      detail: "The products are on time, but the factory needs to fix worker conditions.",
      choices: [
        { label: "Help the factory fix the overtime problem", type: "Supply Chain", cash: -13, hype: 8, vibe: 12, explain: "The company protects workers, even if the schedule changes." },
        { label: "Continue production while investigating", type: "Supply Chain", cash: 9, hype: -14, vibe: -10, explain: "The shipment stays on track while accountability looks weak." },
        { label: "Drop the supplier immediately", type: "Sourcing", cash: -17, hype: 6, vibe: -3, explain: "It sounds decisive but may leave workers and inventory in limbo." },
        { label: "Release a values statement", type: "Comms", cash: -2, hype: -5, vibe: -6, explain: "The message is not enough without operational action." }
      ]
    },
    {
      title: "A fitness app update lost workout data.",
      detail: "Runners are missing progress history, and support needs a fix.",
      choices: [
        { label: "Undo the update and restore the data", type: "Product", cash: -10, hype: 11, vibe: 8, explain: "Users get their workout history back." },
        { label: "Tell users to reconnect devices manually", type: "Support", cash: 2, hype: -13, vibe: -8, explain: "Some users recover, but the burden lands on them." },
        { label: "Offer a badge for affected users", type: "Community", cash: -3, hype: 5, vibe: -3, explain: "The gesture is cute, but lost data is not cute." },
        { label: "Wait for the next weekly release", type: "Product", cash: 4, hype: -12, vibe: -5, explain: "The roadmap stays clean while workouts keep failing." }
      ]
    }
  ],
  "Delta Airlines": [
    {
      title: "Bad weather strands passengers at a major airport.",
      detail: "Hotels are filling up, and gate agents need clear options.",
      choices: [
        { label: "Open help desks and give hotel vouchers first", type: "Operations", cash: -14, hype: 9, vibe: 12, explain: "Passengers get clear help, and airport teams know what to do." },
        { label: "Tell passengers to use the app only", type: "Support", cash: 3, hype: -12, vibe: -10, explain: "It reduces desk traffic by frustrating people who need human help." },
        { label: "Cancel more flights preemptively", type: "Scheduling", cash: -10, hype: -7, vibe: 7, explain: "It stabilizes crews but expands disruption." },
        { label: "Post weather maps on social media", type: "Comms", cash: -2, hype: -3, vibe: -2, explain: "The maps explain the storm, not the passenger plan." }
      ]
    },
    {
      title: "A baggage system breaks down.",
      detail: "Flights are leaving, but passengers are arriving without their bags.",
      choices: [
        { label: "Track bags and deliver them for free", type: "Customer Care", cash: -13, hype: 10, vibe: 8, explain: "Customers get updates before they have to chase the airline." },
        { label: "Wait for passengers to file claims", type: "Support", cash: 4, hype: -13, vibe: -8, explain: "Costs stay contained while customers do the work." },
        { label: "Hold flights until bags are loaded", type: "Operations", cash: -15, hype: -5, vibe: 4, explain: "Some bags arrive with passengers, but the delay spreads across the network." },
        { label: "Offer miles instead of delivery", type: "Loyalty", cash: -6, hype: 5, vibe: -3, explain: "Miles help later, but people need their bags now." }
      ]
    },
    {
      title: "A crew scheduling mistake cancels morning flights.",
      detail: "The airline caused the problem, and passengers want fair compensation.",
      choices: [
        { label: "Admit the mistake and offer the same refund rules", type: "Operations", cash: -12, hype: 8, vibe: 10, explain: "Passengers get a fair answer, and agents do not have to negotiate every case." },
        { label: "Call it an operational constraint", type: "Comms", cash: 2, hype: -12, vibe: -7, explain: "The phrase is accurate but sounds evasive." },
        { label: "Ask crews to extend duty time", type: "Scheduling", cash: 6, hype: 1, vibe: -18, explain: "The fix risks fatigue and resentment." },
        { label: "Move passengers to partner airlines only", type: "Partner Ops", cash: -8, hype: 4, vibe: -5, explain: "Some passengers get moving, but capacity may be uneven." }
      ]
    }
  ]
};

const commonCrises = [
  {
    title: "A supplier misses an important delivery.",
    detail: "Locations can stay open, but some shelves may be empty soon.",
    choices: [
      { label: "Focus on key items and explain substitutes", type: "Supply Chain", cash: -8, hype: 7, vibe: 9, explain: "Teams protect the most important products and get clear language." },
      { label: "Keep selling the full menu or catalog", type: "Sales", cash: 6, hype: -11, vibe: -8, explain: "Orders keep coming in even when locations cannot fulfill them cleanly." },
      { label: "Discount whatever inventory is left", type: "Pricing", cash: -5, hype: 6, vibe: -4, explain: "The sale moves product but does not solve availability." },
      { label: "Wait for the supplier to catch up", type: "Operations", cash: 3, hype: -9, vibe: -6, explain: "It avoids disruption internally while customers experience the disruption externally." }
    ]
  },
  {
    title: "A price change leaks early.",
    detail: "Customers are reacting before the company has explained it.",
    choices: [
      { label: "Explain the price change clearly", type: "Pricing", cash: 7, hype: 7, vibe: 6, explain: "Customers still may not like it, but at least they understand it." },
      { label: "Deny the leak until launch day", type: "Comms", cash: 2, hype: -14, vibe: -7, explain: "The surprise becomes worse because customers feel misled." },
      { label: "Cancel the change completely", type: "Finance", cash: -13, hype: 10, vibe: 2, explain: "Customers cheer, but the business need remains unsolved." },
      { label: "Offer a one-week promo code", type: "Promotion", cash: -8, hype: 5, vibe: -2, explain: "The discount softens the moment without explaining the long-term value." }
    ]
  },
  {
    title: "A new app update causes support complaints.",
    detail: "Only some users are affected, but the complaints are spreading.",
    choices: [
      { label: "Undo the update and share a fix plan", type: "Product", cash: -9, hype: 9, vibe: 8, explain: "Users see action quickly, and support has a real timeline." },
      { label: "Tell users to reinstall the app", type: "Support", cash: 2, hype: -12, vibe: -8, explain: "A few users recover, but most feel blamed for the bug." },
      { label: "Keep the update live for more data", type: "Product", cash: 4, hype: -13, vibe: -6, explain: "The team learns more while customers keep hitting the issue." },
      { label: "Send a cheerful apology notification", type: "Comms", cash: -3, hype: 4, vibe: -3, explain: "The tone is friendly, but the problem is still in the product." }
    ]
  },
  {
    title: "Employees are burning out.",
    detail: "Demand is high, and more workers are calling out.",
    choices: [
      { label: "Add extra help and protect breaks", type: "People", cash: -11, hype: 5, vibe: 16, explain: "The company spends money so employees can keep up." },
      { label: "Ask managers to motivate harder", type: "Internal", cash: 5, hype: 2, vibe: -17, explain: "The message adds pressure without adding capacity." },
      { label: "Reduce service hours across the board", type: "Operations", cash: 4, hype: -10, vibe: 7, explain: "Teams get relief, but customers lose access even where staffing is fine." },
      { label: "Offer a thank-you post on social media", type: "Comms", cash: -1, hype: 4, vibe: -5, explain: "Recognition helps only a little when the schedule is still overloaded." }
    ]
  },
  {
    title: "A small batch of products has a quality problem.",
    detail: "The issue is limited, but customers need to trust the fix.",
    choices: [
      { label: "Pull bad batches and explain replacements", type: "Quality", cash: -12, hype: 8, vibe: 10, explain: "Teams get a clear fix without removing too much product." },
      { label: "Handle complaints one by one", type: "Support", cash: -5, hype: -5, vibe: -11, explain: "Each case can be solved, but support becomes the whole strategy." },
      { label: "Quietly discount the affected batch", type: "Pricing", cash: 5, hype: -14, vibe: -6, explain: "The product moves while the trust problem gets worse." },
      { label: "Remove the entire product line", type: "Operations", cash: -18, hype: -4, vibe: 4, explain: "It is decisive but much broader than the defect." }
    ]
  },
  {
    title: "A partner ad campaign upsets customers.",
    detail: "The partner wants to keep it live, but customers think it was a bad choice.",
    choices: [
      { label: "Pause the ads and review them", type: "Brand", cash: -7, hype: 8, vibe: 7, explain: "The company responds without blaming employees." },
      { label: "Keep the campaign live unchanged", type: "Marketing", cash: 6, hype: -13, vibe: -5, explain: "The media buy stays efficient while the criticism grows." },
      { label: "End the partnership immediately", type: "Legal", cash: -16, hype: 5, vibe: -2, explain: "It sounds decisive but may be expensive and premature." },
      { label: "Move the campaign to quieter channels", type: "Marketing", cash: -4, hype: -5, vibe: -4, explain: "The problem becomes less visible without being addressed." }
    ]
  },
  {
    title: "A new policy is confusing loyal customers.",
    detail: "The rule might make sense, but the explanation is too hard to follow.",
    choices: [
      { label: "Explain the policy with examples", type: "Policy", cash: -7, hype: 8, vibe: 8, explain: "Customers get time to adjust, and employees get clearer answers." },
      { label: "Ask support to explain it case by case", type: "Support", cash: 1, hype: -6, vibe: -13, explain: "Support becomes the documentation." },
      { label: "Drop the policy entirely", type: "Policy", cash: -11, hype: 7, vibe: 3, explain: "Complaints fall, but the original business problem returns." },
      { label: "Hide the policy in longer terms", type: "Legal", cash: 5, hype: -14, vibe: -5, explain: "The policy becomes less visible, not more understandable." }
    ]
  }
];

brands.forEach((brand) => {
  brand.crises = [...(realisticBrandCrises[brand.name] || []), ...commonCrises].slice(0, 10);
});

const perks = [
  { name: "Teflon PR", cost: 18, desc: "Gain +3 Hype each round. Hype losses are softened by 15%.", apply: "hypeShield" },
  { name: "Hustle Culture", cost: 12, desc: "Earn +7 Cash each round, but lose 5 Staff Vibe.", apply: "hustle" },
  { name: "Cult Following", cost: 16, desc: "Recover +5 Hype each round.", apply: "hypeRegen" },
  { name: "Pizza Friday", cost: 14, desc: "Gain +3 Staff Vibe each round. Staff Vibe losses are softened by 25%.", apply: "vibeShield" }
];

const simpleChoiceLabels = {
  "Push chicken sandwiches in affected stores": "Sell chicken instead",
  "Tell teams to say everything is normal": "Pretend nothing is wrong",
  "Offer a small credit for unavailable items": "Give small credits",
  "Run a national discount anyway": "Run a big discount",
  "Disable pickup-time estimates for one day": "Hide pickup times",
  "Refund affected orders and publish an app fix": "Refund orders and fix the app",
  "Have stores remake any disputed order": "Remake problem orders",
  "Send a lighthearted apology email": "Send an apology email",
  "Cut late-night hours in low-volume stores": "Close slow stores earlier",
  "Offer bonuses during the busiest windows": "Pay bonuses for busy shifts",
  "Ask managers to cover gaps personally": "Make managers cover shifts",
  "Launch an ad about faster service": "Advertise faster service",
  "Give credits and share when it will be fixed": "Give credits and a fix time",
  "Tell viewers to restart their routers": "Blame the viewer's internet",
  "Move the premiere globally by one hour": "Delay the premiere one hour",
  "Buy emergency ads for the show": "Buy more ads",
  "Add a cheap extra-account option": "Offer a cheap extra account",
  "Increase pop-up frequency": "Show more pop-ups",
  "Pause enforcement for one weekend": "Pause the rule for a weekend",
  "Publish a long legal FAQ": "Post a legal FAQ",
  "Announce the delay and share previews": "Announce it and share previews",
  "Keep the release date until the last minute": "Wait to admit the delay",
  "Cut two episodes to hit the date": "Cut episodes to finish faster",
  "Announce three unrelated renewals": "Distract fans with other news",
  "Explain the issue and update the range estimate": "Explain it and update range",
  "Say drivers misunderstand winter range": "Say drivers are confused",
  "Offer free inspections to everyone": "Offer free inspections",
  "Ignore it until temperatures rise": "Wait for warmer weather",
  "Send repair teams to the busiest routes": "Fix the busiest chargers",
  "Recommend traveling at off-peak hours": "Tell drivers to travel later",
  "Temporarily lower charging prices": "Lower charging prices",
  "Promote home charging accessories": "Sell home chargers",
  "Set a real target and fix factory bottlenecks": "Fix factory bottlenecks",
  "Require weekend shifts until targets are met": "Require weekend shifts",
  "Blame a supplier in the earnings call": "Blame the supplier",
  "Cut prices to boost order volume": "Cut prices",
  "Add more cashiers at busy times": "Add more cashiers",
  "Ask cashiers to skip breaks during rushes": "Skip breaks during rushes",
  "Push guests toward self-checkout only": "Push self-checkout",
  "Post a statement about high demand": "Post an explanation",
  "Run a fair second-chance raffle": "Run a second-chance raffle",
  "Celebrate the sellout publicly": "Celebrate the sellout",
  "Send all complaints to local stores": "Send complaints to stores",
  "Restock without purchase limits": "Restock with no limits",
  "Show better substitute options in the app": "Show better substitutes",
  "Tell guests substitutions are never guaranteed": "Say substitutes are not promised",
  "Give every miss a discount code": "Give discount codes",
  "Ask pickers to call guests manually": "Call customers by hand",
  "Slow online orders and add staff": "Slow orders and add staff",
  "Offer refunds on all delayed orders": "Refund delayed orders",
  "Pause all digital orders for the evening": "Pause online orders tonight",
  "Ask the line to work faster": "Tell staff to work faster",
  "Retrain staff and fix bad orders": "Retrain staff and fix orders",
  "Tell staff to use smaller scoops": "Use smaller scoops",
  "Make a joking video response": "Make a joke video",
  "Ignore the trend for a week": "Ignore it",
  "Switch suppliers and warn stores": "Switch suppliers",
  "Keep using the supplier during review": "Keep using the supplier",
  "Drop affected toppings nationwide": "Remove the toppings",
  "Say nothing unless customers ask": "Say nothing",
  "Release a fix and check batteries": "Fix it and check batteries",
  "Tell support to close tickets faster": "Close tickets faster",
  "Promote a discounted charger bundle": "Sell discounted chargers",
  "Wait for the next scheduled update": "Wait for the next update",
  "Give real ship dates and upgrade urgent orders": "Give real dates and upgrades",
  "Keep accepting orders with vague estimates": "Keep taking orders",
  "Shift all units to retail stores first": "Send laptops to stores first",
  "Offer accessories as compensation": "Offer free accessories",
  "Make privacy settings clearer": "Make settings clearer",
  "Keep the feature buried in settings": "Hide it in settings",
  "Turn the feature off for everyone": "Turn it off",
  "Ask legal to write the explanation": "Use legal wording",
  "Sort pickup orders by time": "Sort pickup orders",
  "Ask baristas to call every name louder": "Call names louder",
  "Turn off mobile ordering in busy stores": "Turn off mobile orders",
  "Send apology stars to all mobile users": "Send apology rewards",
  "Advertise only drinks stores can make": "Only advertise available drinks",
  "Keep national ads running unchanged": "Keep the ads running",
  "Offer free upgrades on substitutes": "Offer free upgrades",
  "Blame unusual demand": "Blame high demand",
  "Post schedules earlier and help managers": "Post schedules earlier",
  "Offer a small bonus for last-minute shifts": "Pay last-minute bonuses",
  "Tell stores to solve it locally": "Let each store handle it",
  "Reduce hours in stores with callouts": "Cut hours at short-staffed stores",
  "Share new launch dates by region": "Share new launch dates",
  "Keep the original date online": "Keep the old date online",
  "Move all stock to the largest markets": "Send stock to big markets",
  "Offer early access to loyalty members only": "Give loyalty members first access",
  "Help the factory fix the overtime problem": "Help fix overtime",
  "Continue production while investigating": "Keep making products",
  "Drop the supplier immediately": "Drop the supplier",
  "Release a values statement": "Post a values statement",
  "Undo the update and restore the data": "Undo it and restore data",
  "Tell users to reconnect devices manually": "Make users reconnect devices",
  "Offer a badge for affected users": "Offer a badge",
  "Wait for the next weekly release": "Wait a week",
  "Open help desks and give hotel vouchers first": "Open help desks and give hotels",
  "Tell passengers to use the app only": "Tell people to use the app",
  "Cancel more flights preemptively": "Cancel more flights early",
  "Post weather maps on social media": "Post weather maps",
  "Track bags and deliver them for free": "Track and deliver bags",
  "Wait for passengers to file claims": "Wait for claims",
  "Hold flights until bags are loaded": "Hold flights for bags",
  "Offer miles instead of delivery": "Offer miles",
  "Admit the mistake and offer the same refund rules": "Admit it and refund fairly",
  "Call it an operational constraint": "Use a vague explanation",
  "Ask crews to extend duty time": "Ask crews to work longer",
  "Move passengers to partner airlines only": "Use partner airlines",
  "Focus on key items and explain substitutes": "Focus on key items",
  "Keep selling the full menu or catalog": "Keep selling everything",
  "Discount whatever inventory is left": "Discount what is left",
  "Wait for the supplier to catch up": "Wait for the supplier",
  "Explain the price change clearly": "Explain the price change",
  "Deny the leak until launch day": "Deny the leak",
  "Cancel the change completely": "Cancel the change",
  "Offer a one-week promo code": "Offer a promo code",
  "Undo the update and share a fix plan": "Undo it and share a plan",
  "Tell users to reinstall the app": "Tell users to reinstall",
  "Keep the update live for more data": "Keep the update live",
  "Send a cheerful apology notification": "Send an apology",
  "Add extra help and protect breaks": "Add help and keep breaks",
  "Ask managers to motivate harder": "Tell managers to push harder",
  "Reduce service hours across the board": "Reduce service hours",
  "Offer a thank-you post on social media": "Post a thank-you",
  "Pull bad batches and explain replacements": "Pull bad batches",
  "Handle complaints one by one": "Handle complaints one by one",
  "Quietly discount the affected batch": "Discount the bad batch",
  "Remove the entire product line": "Remove the whole product",
  "Pause the ads and review them": "Pause and review the ads",
  "Keep the campaign live unchanged": "Keep the ads live",
  "End the partnership immediately": "End the partnership",
  "Move the campaign to quieter channels": "Move the ads quietly",
  "Explain the policy with examples": "Explain with examples",
  "Ask support to explain it case by case": "Make support explain it",
  "Drop the policy entirely": "Drop the policy",
  "Hide the policy in longer terms": "Hide it in the terms"
};

const app = document.querySelector("#app");

let state = {
  screen: "start",
  gameType: "solo",
  phase: "choice",
  round: 1,
  maxRounds: 10,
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
  return clamp((player.cash + player.hype + player.vibe) / 3);
}

function roundsRemaining() {
  if (state.phase === "finished") return 0;
  const currentRoundStillOpen = state.phase === "choice" || state.phase === "perk";
  return Math.max(0, state.maxRounds - state.round + (currentRoundStillOpen ? 1 : 0));
}

function startGame(type = "solo", brandIndex = 0, name = "CEO") {
  state = {
    screen: "game",
    gameType: type,
    phase: "choice",
    round: 1,
    maxRounds: type === "solo" ? 10 : 12,
    selected: null,
    player: {
      name: name.trim() || "CEO",
      brand: brands[brandIndex],
      cash: 75,
      hype: 75,
      vibe: 75,
      perk: null,
      perkStartRound: null,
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
  checkFired();
}

function isPerkActive(player = state.player) {
  return !!player?.perk && (!player.perkStartRound || state.round >= player.perkStartRound);
}

function applyChoice(choice) {
  const player = state.player;
  let { cash, hype, vibe } = choice;
  const rawImpact = { cash, hype, vibe };
  const perkEffects = [];
  if (isPerkActive(player)) {
    ({ cash, hype, vibe } = applyActivePerkImpact({ cash, hype, vibe }, perkEffects, player.perk));
  }

  player.cash = clamp(player.cash + cash);
  player.hype = clamp(player.hype + hype);
  player.vibe = clamp(player.vibe + vibe);
  player.lastChoice = { ...choice, cash, hype, vibe, rawImpact, perkEffects };
  checkFired();
}

function trackPerkEffect(perkEffects, label, before, after) {
  if (before !== after) perkEffects.push({ label, before, after });
}

function applyActivePerkImpact(impact, perkEffects, perk) {
  let { cash, hype, vibe } = impact;
  if (perk.apply === "hypeShield") {
    const before = hype;
    hype = hype < 0 ? Math.ceil(hype * 0.85) + 3 : hype + 3;
    trackPerkEffect(perkEffects, "Hype", before, hype);
  }
  if (perk.apply === "hustle") {
    const cashBefore = cash;
    const vibeBefore = vibe;
    cash += 7;
    vibe -= 5;
    trackPerkEffect(perkEffects, "Cash", cashBefore, cash);
    trackPerkEffect(perkEffects, "Staff Vibe", vibeBefore, vibe);
  }
  if (perk.apply === "hypeRegen") {
    const before = hype;
    hype += 5;
    trackPerkEffect(perkEffects, "Hype", before, hype);
  }
  if (perk.apply === "vibeShield") {
    const before = vibe;
    vibe = vibe < 0 ? Math.ceil(vibe * 0.75) + 3 : vibe + 3;
    trackPerkEffect(perkEffects, "Staff Vibe", before, vibe);
  }
  return { cash, hype, vibe };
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
    title: simpleTitle(scenario.title),
    label: simpleChoiceLabel(choice.label),
    cash: state.player.lastChoice.cash,
    hype: state.player.lastChoice.hype,
    vibe: state.player.lastChoice.vibe,
    explain: simpleFallout(state.player.lastChoice)
  });

  state.ticker.unshift(choiceHeadline(choice, state.player.lastChoice));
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
  state.phase = state.round === 3 && !state.player.perk ? "perk" : "choice";
  applyPerRoundEffects();
  render();
}

function buyPerk(index) {
  const perk = perks[index];
  if (state.phase !== "perk" || state.player.perk || state.player.cash < perk.cost) return;
  state.player.cash = clamp(state.player.cash - perk.cost);
  state.player.perk = perk;
  state.player.perkStartRound = state.round + 1;
  state.ticker.unshift(`${state.player.brand.name} purchased ${perk.name}. It starts in Round ${state.player.perkStartRound}.`);
  state.phase = "choice";
  render();
}

function restart() {
  state.screen = "start";
  state.phase = "choice";
  state.selected = null;
  render();
}

function simpleTitle(title) {
  return title
    .replace("Some stores are running out of beef.", "Stores are running out of beef.")
    .replace("Customers do not understand", "Customers are confused by")
    .replace("A new personalization feature feels unclear.", "A new feature is confusing.")
    .replace("A supplier factory has an overtime problem.", "A factory has an overtime problem.")
    .replace("A small batch of products has a quality problem.", "Some products have a quality problem.")
    .replace("A new policy is confusing loyal customers.", "A new policy is confusing customers.");
}

function simpleDetail(detail) {
  const lower = detail.toLowerCase();
  if (lower.includes("employees") || lower.includes("workers") || lower.includes("baristas") || lower.includes("staff")) {
    return "Workers are stressed, and customers are starting to notice.";
  }
  if (lower.includes("passengers") || lower.includes("flights") || lower.includes("bags")) {
    return "Travelers are stuck, and your team needs a clear plan.";
  }
  if (lower.includes("customers") || lower.includes("fans") || lower.includes("drivers") || lower.includes("users") || lower.includes("guests")) {
    return "Customers are upset. What do you do?";
  }
  if (lower.includes("stores") || lower.includes("locations")) {
    return "Stores need a simple plan fast.";
  }
  return "Something went wrong. Pick the best response.";
}

function simpleChoiceLabel(label) {
  return simpleChoiceLabels[label] || label
    .replace(" affected", "")
    .replace(" temporarily", "")
    .replace(" immediately", "")
    .replace(" publicly", "")
    .replace(" nationwide", "")
    .replace(" during rushes", "")
    .replace(" for one day", "")
    .replace(" for the evening", "")
    .replace(" until targets are met", "")
    .replace(" with vague estimates", "");
}

function simpleFallout(last) {
  const ups = [];
  const downs = [];
  if (last.cash > 0) ups.push("Cash");
  if (last.hype > 0) ups.push("Hype");
  if (last.vibe > 0) ups.push("Staff Vibe");
  if (last.cash < 0) downs.push("Cash");
  if (last.hype < 0) downs.push("Hype");
  if (last.vibe < 0) downs.push("Staff Vibe");
  if (ups.length && downs.length) return `This helps ${ups.join(", ")} but hurts ${downs.join(", ")}.`;
  if (ups.length) return `This helps ${ups.join(", ")}.`;
  if (downs.length) return `This hurts ${downs.join(", ")}.`;
  return "This keeps everything about the same.";
}

function signed(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function impactPhrase(label, value) {
  if (value > 0) return `${label} up ${value}`;
  if (value < 0) return `${label} down ${Math.abs(value)}`;
  return `${label} unchanged`;
}

function choiceHeadline(choice, impact) {
  return `${state.player.brand.name}: ${simpleChoiceLabel(choice.label)}. ${[
    impactPhrase("Cash", impact.cash),
    impactPhrase("Hype", impact.hype),
    impactPhrase("Staff Vibe", impact.vibe)
  ].join(", ")}.`;
}

function perkDescription(player = state.player) {
  if (!player.perk) return "Round 3 unlocks one permanent upgrade.";
  if (!isPerkActive(player)) return `Starts Round ${player.perkStartRound}. ${player.perk.desc}`;
  return player.perk.desc;
}

function grade() {
  const score = companyHealth();
  if (state.player.fired) return "Fired";
  if (score >= 85) return "CEO Legend";
  if (score >= 75) return "Board Favorite";
  if (score >= 60) return "Stable CEO";
  return "Barely Survived";
}

function finalAward() {
  const score = companyHealth();
  if (state.player.fired) {
    return {
      badge: "Boardroom Exit Speedrun",
      tier: "Performance Class: Fired",
      percentile: "Top 90% of chaos makers",
      copy: "Bold choices. Finance is quietly hiding the company card."
    };
  }
  if (score >= 85) {
    return {
      badge: "Brand Legend",
      tier: "Performance Class: Elite CEO",
      percentile: "Top 3% of participants",
      copy: "The board is clapping, the staff is breathing, and the brand still has a pulse."
    };
  }
  if (score >= 75) {
    return {
      badge: "Board Favorite",
      tier: "Performance Class: Very Solid",
      percentile: "Top 12% of participants",
      copy: "Clean run. Not perfect, but definitely getting invited back to the meeting."
    };
  }
  if (score >= 60) {
    return {
      badge: "Crisis Juggler",
      tier: "Performance Class: Survived",
      percentile: "Top 38% of participants",
      copy: "A little messy, but you kept the company standing. I know someone like that."
    };
  }
  return {
    badge: "Big Spender Energy",
    tier: "Performance Class: Risky",
    percentile: "Top 72% of participants",
    copy: "You made it to the end, but the accounting team needs a quiet room."
  };
}

function startScreen() {
  const firstBrand = brands[0];
  const firstCrisis = firstBrand.crises[0];
  return `
    <main class="landing">
      <section class="landing-copy">
        <h1>If I would be CEO of...</h1>
        <div class="brand-picker-hero" aria-label="Choose a brand">
          ${brands.map((brand, index) => `
            <button
              class="brand-choice ${index === 0 ? "active" : ""}"
              type="button"
              onclick="chooseLandingBrand(${index})"
              style="--brand-color:${brand.accent}; --brand-step:${index};"
            >
              <span>${brand.mark}</span>
              ${brand.name}
            </button>
          `).join("")}
        </div>
        <form onsubmit="handleStart(event)" class="landing-start-form">
          <input type="hidden" name="brand" value="0" />
          <label>
            CEO name
            <input name="name" maxlength="18" placeholder="Your name" autocomplete="off" />
          </label>
          <div class="mode-cards solo-mode">
            <button class="mode-card active" type="button" data-type="solo">
              <strong>Solo Mode</strong>
            </button>
            <button class="mode-card locked" type="button">
              <strong>Classroom Multiplayer</strong>
            </button>
          </div>
          <button class="btn" type="submit">Start Solo Game</button>
        </form>
      </section>
      <section class="landing-preview" style="--brand-color:${firstBrand.accent};">
        <div class="preview-topline">First day as CEO</div>
        <div class="preview-brand">
          <span data-preview-mark>${firstBrand.mark}</span>
          <div>
            <p>You're running</p>
            <strong data-preview-name>${firstBrand.name}</strong>
          </div>
        </div>
        <div class="preview-alert">Crisis preview</div>
        <h2 data-preview-crisis>${simpleTitle(firstCrisis.title)}</h2>
        <div class="preview-stats">
          <div>
            <span>Cash</span>
            <b>75</b>
          </div>
          <div>
            <span>Hype</span>
            <b>75</b>
          </div>
          <div>
            <span>Staff Vibe</span>
            <b>75</b>
          </div>
        </div>
      </section>
    </main>
  `;
}

function chooseLandingBrand(index) {
  const brandInput = document.querySelector("input[name='brand']");
  const buttons = [...document.querySelectorAll(".brand-choice")];
  const brand = brands[index];
  buttons.forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
    button.classList.remove("brand-picked");
  });
  if (brandInput) brandInput.value = String(index);
  const preview = document.querySelector(".landing-preview");
  const previewMark = document.querySelector("[data-preview-mark]");
  const previewName = document.querySelector("[data-preview-name]");
  const previewCrisis = document.querySelector("[data-preview-crisis]");
  if (preview && brand) {
    preview.style.setProperty("--brand-color", brand.accent);
    preview.classList.remove("preview-picked");
    preview.offsetHeight;
    preview.classList.add("preview-picked");
  }
  if (previewMark && brand) previewMark.textContent = brand.mark;
  if (previewName && brand) previewName.textContent = brand.name;
  if (previewCrisis && brand) previewCrisis.textContent = simpleTitle(brand.crises[0].title);
  const selectedButton = buttons[index];
  if (selectedButton) {
    selectedButton.offsetHeight;
    selectedButton.classList.add("brand-picked");
  }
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
          <button class="plain-link" onclick="restart()">If I was the CEO of...</button>
        </div>
        <div class="company-pill">
          <span>CEO of</span>
          <b style="color:${player.brand.accent}">${player.brand.mark}</b>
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
  const perkPulse = state.phase === "fallout" && player.lastChoice?.perkEffects?.length;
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
          <div class="eyebrow">Score</div>
          <div class="big-score">${companyHealth()}</div>
          <p>Company health out of 100</p>
        </section>
        <section class="panel perk-card ${perkPulse ? "perk-pulse" : ""}">
          <div class="eyebrow">Active Perk</div>
          <strong>${player.perk ? player.perk.name : "None"}</strong>
          <p>${perkDescription(player)}</p>
        </section>
        <section class="panel round-card">
          <div class="eyebrow">Current Round</div>
          <div class="round-count">${state.round}</div>
          <p>of ${state.maxRounds} total rounds</p>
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
    </div>
    <h2>${simpleTitle(scenario.title)}</h2>
    <p class="scenario-detail">${simpleDetail(scenario.detail)}</p>
    <div class="choices">
      ${scenario.choices.map((choice, index) => `
        <button class="choice ${state.selected === index ? "selected" : ""}" onclick="choose(${index})">
          <span class="choice-letter">${String.fromCharCode(65 + index)}</span>
          <strong>${simpleChoiceLabel(choice.label)}</strong>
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
      <span class="crisis-pill"><span></span>Fallout</span>
    </div>
    <h2>The board report is in.</h2>
    <p class="scenario-detail">${simpleFallout(last)}</p>
    <div class="impact-grid">
      ${impactTile("Cash", "cash", last)}
      ${impactTile("Hype", "hype", last)}
      ${impactTile("Staff Vibe", "vibe", last)}
    </div>
    <div class="action-row">
      <button class="btn ghost" onclick="restart()">End Run</button>
      <button class="btn" onclick="nextRound()">Next Round</button>
    </div>
  `;
}

function impactTile(label, key, last) {
  const finalValue = last[key];
  const rawValue = last.rawImpact?.[key] ?? finalValue;
  const changed = rawValue !== finalValue;
  return `
    <div class="${finalValue >= 0 ? "up" : "down"} ${changed ? "perk-adjusted" : ""}">
      <b>${label}</b>
      <strong class="${changed ? "impact-number animated" : "impact-number"}">
        ${changed ? `<span class="before">${signed(rawValue)}</span><span class="after">${signed(finalValue)}</span>` : signed(finalValue)}
      </strong>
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
  const award = finalAward();
  return `
    <div class="center-top">
      <span class="crisis-pill ${fired ? "" : "bonus"}"><span></span>Final Report</span>
    </div>
    <h2>${award.badge}</h2>
    <p class="scenario-detail">${award.copy}</p>
    <div class="award-card">
      <b>${award.tier}</b>
      <span>${award.percentile}</span>
    </div>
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

function render() {
  app.innerHTML = state.screen === "start" ? startScreen() : gameView();
}

render();
