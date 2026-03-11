import { Scenario, SimulationResponse } from "@/types/simulation";

const fallbackScenarios: Record<string, Scenario[]> = {
  startup: [
    {
      id: "startup_1",
      title: "The Unicorn Ascendant",
      probability: 5,
      description: "Your startup achieves explosive product-market fit. You secure tier-1 VC funding and the valuation sky-rockets, bringing immense financial reward but extreme stress.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", description: "You hit $1M ARR faster than anticipated. VCs are fighting to lead your Series A." },
        { year: "Year 3", description: "The team scales to 150 people. The stress of constant growth takes a massive toll on your sleep." },
        { year: "Year 5", description: "A successful IPO or major acquisition makes you independently wealthy, but you are completely burned out." }
      ],
      impact_scores: { emotional: -2, financial: 10, social: 8, future_growth: 10, health: -7, career: 10 }
    },
    {
      id: "startup_2",
      title: "The Steady Bootstrap",
      probability: 15,
      description: "Growth is slow but sustainable. You never raise venture capital, retaining full ownership. It pays the bills comfortably but requires you to wear all the hats for years.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", description: "You finally match your old corporate salary in revenue. It's tough, but liberating." },
        { year: "Year 3", description: "You hire your first 3 full-time employees, allowing you to actually take a weekend off." },
        { year: "Year 5", description: "The business runs smoothly, netting you a healthy $300k/year profit with total time independence." }
      ],
      impact_scores: { emotional: 5, financial: 5, social: 3, future_growth: 6, health: 4, career: 4 }
    },
    {
      id: "startup_3",
      title: "The Pivot Purgatory",
      probability: 25,
      description: "The original idea fails, forcing a painful pivot. You spend years chasing different business models, burning through savings while constantly feeling 'almost there'.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", description: "Initial launch falls flat. You realize the market doesn't actually want the product." },
        { year: "Year 3", description: "On your 4th pivot, you find some traction, but you are deeply in debt and mentally exhausted." },
        { year: "Year 5", description: "You finally shut it down and return to the corporate world, heavily bruised but wiser." }
      ],
      impact_scores: { emotional: -6, financial: -5, social: -2, future_growth: 4, health: -5, career: -2 }
    },
    {
      id: "startup_4",
      title: "The Lifestyle Business",
      probability: 20,
      description: "You find a small, profitable niche. It doesn't change the world, but it gives you autonomy, free time, and a slightly above-average income.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", description: "You find an overlooked SaaS niche and build a functional, ugly MVP that customers actually pay for." },
        { year: "Year 3", description: "Revenue stabilizes at $10k MRR. You optimize operations so you only work 20 hours a week." },
        { year: "Year 5", description: "You spend your time traveling and pursuing hobbies, effectively 'retired' while managing the app." }
      ],
      impact_scores: { emotional: 8, financial: 3, social: 2, future_growth: 2, health: 8, career: 1 }
    },
    {
      id: "startup_5",
      title: "The Acqui-hire Exit",
      probability: 15,
      description: "A larger competitor buys you out primarily for your team's talent. You don't get 'f-you money', but you get a prestigious job title and a secure salary.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", description: "Growth stalls, and you realize you can't beat the incumbent competitors without massive funding." },
        { year: "Year 3", description: "You negotiate a quiet acquisition by a FAANG company. The product is shut down." },
        { year: "Year 5", description: "You are a mid-level Director inside a massive corporation, well-paid but creatively stifled." }
      ],
      impact_scores: { emotional: 2, financial: 6, social: 5, future_growth: 7, health: 3, career: 8 }
    },
    {
      id: "startup_6",
      title: "The Spectacular Implosion",
      probability: 5,
      description: "Mismatched co-founders and rapid cash burn lead to a total collapse. You are forced to shut down, carrying personal debt and damaged professional relationships.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", description: "You raise $2M but immediately argue with your co-founder over vision and equity." },
        { year: "Year 3", description: "The lawsuit begins. The company runs out of cash. Reputation in the local tech scene is ruined." },
        { year: "Year 5", description: "You are finally out of legal debt, but the trauma makes you swear off entrepreneurship forever." }
      ],
      impact_scores: { emotional: -9, financial: -8, social: -6, future_growth: -2, health: -8, career: -5 }
    },
    {
      id: "startup_7",
      title: "The Slow Bleed",
      probability: 5,
      description: "You refuse to give up for five years, slowly draining your retirement accounts to keep a failing product alive. The opportunity cost heavily damages your long-term career.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", description: "You sink $50k of your own 401k into marketing, convinced it just needs 'more eyeballs'." },
        { year: "Year 3", description: "You are working 80 hours a week for literally zero pay, sustained only by delusion." },
        { year: "Year 5", description: "You re-enter the job market 5 years older, with no savings, and employers view your gap skeptically." }
      ],
      impact_scores: { emotional: -7, financial: -9, social: -4, future_growth: -5, health: -6, career: -8 }
    },
    {
      id: "startup_8",
      title: "The Accidental Influencer",
      probability: 4,
      description: "The product fails, but your transparent 'build in public' journey accidentally makes you a massive social media influencer, pivoting you into a lucrative media career.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", description: "The code is broken, but your Twitter thread about how hard it is goes viral." },
        { year: "Year 3", description: "You shut down the software company and launch a newsletter/podcast that generates $50k/mo." },
        { year: "Year 5", description: "You barely write code anymore; you are a full-time content creator and angel investor." }
      ],
      impact_scores: { emotional: 6, financial: 8, social: 10, future_growth: 5, health: 5, career: 6 }
    },
    {
      id: "startup_9",
      title: "The Partnership Betrayal",
      probability: 3,
      description: "Just as the company becomes profitable, your co-founder legally maneuvers to push you out. You learn a brutal lesson in corporate law the hard way.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", description: "You build the entire product while your 'biz dev' co-founder plays golf with investors." },
        { year: "Year 3", description: "A board meeting goes terribly wrong. You are ousted from your own company due to a vesting clause loophole." },
        { year: "Year 5", description: "You watch them take the company public while you get a fraction of a percent." }
      ],
      impact_scores: { emotional: -10, financial: -6, social: -3, future_growth: 3, health: -9, career: -3 }
    },
    {
      id: "startup_10",
      title: "The Regulatory Nightmare",
      probability: 3,
      description: "You unknowingly violate a bizarre, obscure financial regulation. Your product is shut down by the government, and you spend the next three years entangled in legal fees.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", description: "Growth is explosive. Users love the fintech features. You ignore the lawyers telling you to slow down." },
        { year: "Year 3", description: "The SEC freezes your accounts and subpoenas your entire executive staff." },
        { year: "Year 5", description: "You avoid jail time, but the legal fees bankrupt the company and you are banned from being an officer." }
      ],
      impact_scores: { emotional: -8, financial: -10, social: -5, future_growth: 1, health: -10, career: -10 }
    }
  ],
  moving: [
    {
      id: "move_1",
      title: "The Seamless Integration",
      probability: 10,
      description: "You immediately find your tribe. The culture fits you perfectly, costs are lower than expected, and you experience a profound sense of 'coming home'.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", "description": "You join a local club and instantly form a tight-knit core group of lifelong friends." },
        { year: "Year 3", "description": "You buy a home in a beautiful neighborhood for half the price of your old city." },
        { year: "Year 5", "description": "You can't even imagine living anywhere else. Your mental health has never been better." }
      ],
      impact_scores: { emotional: 10, financial: 4, social: 9, future_growth: 8, health: 9, career: 4 }
    },
    {
      id: "move_2",
      title: "The Career Catalyst",
      probability: 10,
      description: "The new location immediately unlocks massive professional opportunities that were completely unavailable in your previous city.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", "description": "A serendipitous networking event lands you an interview at a prestigious local firm." },
        { year: "Year 3", "description": "You are promoted to regional director, doubling your previous baseline salary." },
        { year: "Year 5", "description": "You are a respected pillar of the local professional community, securing your financial future." }
      ],
      impact_scores: { emotional: 5, financial: 9, social: 3, future_growth: 10, health: 2, career: 10 }
    },
    {
      id: "move_3",
      title: "The Slow Adjustment",
      probability: 25,
      description: "The first year is brutally lonely and expensive. By year two, you finally establish a routine and a small friend group, but the romance of the move has worn off.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "You spend most weekends alone in your apartment, questioning why you did this." },
        { year: "Year 3", "description": "You finally have 3 local friends you can regularly get drinks with. It feels less alien." },
        { year: "Year 5", "description": "It's just 'home' now. The weather is different, but your daily stress base-rate is identical." }
      ],
      impact_scores: { emotional: -3, financial: -2, social: -1, future_growth: 4, health: 0, career: 2 }
    },
    {
      id: "move_4",
      title: "The Honeymoon Phase",
      probability: 25,
      description: "You love the new city at first, but after 3 years, the cost of living and distance from family begin to heavily outweigh the novelty of the location.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "You are exploring constantly. Every weekend is a new restaurant, hike, or museum." },
        { year: "Year 3", "description": "Your parents get sick back home. The flights are brutally expensive to visit." },
        { year: "Year 5", "description": "You move back to your original city, accepting defeat but valuing family closeness more." }
      ],
      impact_scores: { emotional: 1, financial: -4, social: -2, future_growth: 2, health: -1, career: 0 }
    },
    {
      id: "move_5",
      title: "The 'Just Okay' Routine",
      probability: 15,
      description: "You settle into a comfortable, somewhat bland routine. It’s neither drastically better nor significantly worse than your old life—just different weather.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "You find a local grocery store, a local gym, a local bar. The novelty fades quickly." },
        { year: "Year 3", "description": "You realize you basically swapped one mediocre apartment for another, geographically shifted." },
        { year: "Year 5", "description": "You remain there out of inertia rather than passion. It's fine." }
      ],
      impact_scores: { emotional: 0, financial: 0, social: 2, future_growth: 1, health: 1, career: 1 }
    },
    {
      id: "move_6",
      title: "The Cultural Rejection",
      probability: 5,
      description: "You clash deeply with the local culture and values. You feel perpetually like an outsider, leading to severe isolation and eventual retreat to your home city.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", "description": "Every social interaction feels forced. You don't understand the local humor or political slant." },
        { year: "Year 3", "description": "You become deeply depressed and agoraphobic, retreating entirely to the internet for social life." },
        { year: "Year 5", "description": "You break your lease and flee back home, deeply traumatized by the isolation." }
      ],
      impact_scores: { emotional: -9, financial: -5, social: -10, future_growth: -2, health: -8, career: -3 }
    },
    {
      id: "move_7",
      title: "The Financial Trap",
      probability: 5,
      description: "Hidden costs of living and an unexpected job loss leave you stranded in an unfamiliar, expensive city with no local safety net to fall back on.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", "description": "Your car breaks down, taxes are higher than expected, and you drain your emergency fund." },
        { year: "Year 3", "description": "You are laid off. Without local family to crash with, you face imminent eviction." },
        { year: "Year 5", "description": "You are forced to take out high-interest personal loans just to afford a U-Haul back to your parents' house." }
      ],
      impact_scores: { emotional: -8, financial: -10, social: -4, future_growth: -3, health: -6, career: -7 }
    },
    {
      id: "move_8",
      title: "The Unexpected Romance",
      probability: 2,
      description: "You meet your future spouse within the first month. Your entire reason for the move becomes completely eclipsed by this relationship.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "You swipe right on a dating app on day 3. It's an instant, electric connection." },
        { year: "Year 3", "description": "You get married and buy a house together. The actual job you moved for is an afterthought." },
        { year: "Year 5", "description": "You have a child and are completely embedded in their local family's ecosystem. A total pivot." }
      ],
      impact_scores: { emotional: 10, financial: -1, social: 8, future_growth: 5, health: 6, career: -2 }
    },
    {
      id: "move_9",
      title: "The Remote Nomad Epiphany",
      probability: 2,
      description: "Realizing you don't actually like the new city, you break your lease and spend the next two years constantly traveling, refusing to settle anywhere.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "The city sucks, but you realize your new job is fully remote. You put your stuff in storage." },
        { year: "Year 3", "description": "You have lived in 14 different Airbnbs across 6 countries. You are exhausted but thrilled." },
        { year: "Year 5", "description": "You finally settle down in a completely unanticipated 3rd location, writing a book about minimalism." }
      ],
      impact_scores: { emotional: 6, financial: -6, social: 4, future_growth: 7, health: 2, career: 3 }
    },
    {
      id: "move_10",
      title: "The Crisis Magnet",
      probability: 1,
      description: "Shortly after arriving, the city is hit by an unprecedented natural disaster or economic collapse, entirely reshaping your life path around survival and community rebuilding.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "A Category 5 hurricane or massive earthquake obliterates the region. Your apartment is heavily damaged." },
        { year: "Year 3", "description": "Rather than leave, you get heavily involved in local disaster relief and community organizing." },
        { year: "Year 5", "description": "You are elected to local city council, entirely changing your career trajectory from corporate to civil service." }
      ],
      impact_scores: { emotional: -5, financial: -8, social: 10, future_growth: 6, health: -3, career: 8 }
    }
  ],
  generic: [
    {
      id: "gen_1",
      title: "The Idealized Outcome",
      probability: 10,
      description: "Everything goes exactly according to your most optimistic plan. The transition is smooth, the rewards are high, and you wonder why you didn't do this sooner.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", "description": "Execution is flawless. The initial metrics far exceed your baseline projections." },
        { year: "Year 3", "description": "Momentum compounds. People begin asking you for advice on how you did it so cleanly." },
        { year: "Year 5", "description": "You look back with profound gratitude. It was the best decision of your entire life." }
      ],
      impact_scores: { emotional: 9, financial: 8, social: 7, future_growth: 9, health: 7, career: 8 }
    },
    {
      id: "gen_2",
      title: "The Hidden Windfall",
      probability: 10,
      description: "While the main goal sees moderate success, a completely unexpected side-benefit yields massive long-term advantages you never planned for.",
      category: "Best Case",
      timeline_events: [
        { year: "Year 1", "description": "The core objective is a slight slog, but you meet a fascinating mentor completely by chance." },
        { year: "Year 3", "description": "The mentor offers you a lucrative stake in an unrelated venture that explodes in value." },
        { year: "Year 5", "description": "You abandon the original goal entirely, now fantastically successful in this new, unexpected domain." }
      ],
      impact_scores: { emotional: 7, financial: 6, social: 5, future_growth: 10, health: 4, career: 9 }
    },
    {
      id: "gen_3",
      title: "The Sunk Cost Realization",
      probability: 25,
      description: "Halfway through, you realize it was the wrong choice. Rather than quitting, you push through out of stubbornness, achieving a hollow victory.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "Red flags appear everywhere. You ignore them because you already told everybody you were doing this." },
        { year: "Year 3", "description": "You 'succeed' technically, but you despise the reality of the daily gride it produced." },
        { year: "Year 5", "description": "You quietly unwind the entire project, refusing to talk about it with old friends." }
      ],
      impact_scores: { emotional: -4, financial: -2, social: 0, future_growth: 2, health: -4, career: -1 }
    },
    {
      id: "gen_4",
      title: "The Status Quo Shift",
      probability: 25,
      description: "You complete the transition, but quickly adapt. Within six months, your baseline happiness returns precisely to where it was before you made the choice.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "The initial dopamine hits hard. You feel like a completely new person." },
        { year: "Year 3", "description": "Hedonic adaptation sets in. The new normal feels exactly as boring as the old normal." },
        { year: "Year 5", "description": "You find yourself browsing the internet for a *new* massive life change to chase the high again." }
      ],
      impact_scores: { emotional: 0, financial: 1, social: 1, future_growth: 3, health: 0, career: 2 }
    },
    {
      id: "gen_5",
      title: "The 'Good Enough' Compromise",
      probability: 15,
      description: "You achieve about 60% of your initial goal. It requires giving up some of your core desires, but provides enough stability to justify the effort.",
      category: "Most Likely",
      timeline_events: [
        { year: "Year 1", "description": "You realize your initial vision was overly optimistic. You scale back your ambitions to survive." },
        { year: "Year 3", "description": "You find a stable cruising altitude. It isn't glamorous, but the bills are paid easily." },
        { year: "Year 5", "description": "You accept a 'B+' life, realizing peace of mind is worth more than absolute perfection." }
      ],
      impact_scores: { emotional: 3, financial: 4, social: 3, future_growth: 4, health: 5, career: 3 }
    },
    {
      id: "gen_6",
      title: "The Complete Regression",
      probability: 5,
      description: "The decision backfires spectacularly, leaving you actively worse off in every metric than on the day you made the choice.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", "description": "Every single variable goes wrong at exactly the same time. The timing is catastrophic." },
        { year: "Year 3", "description": "You hit rock bottom financially and emotionally, alienating the people who warned you." },
        { year: "Year 5", "description": "You finally stop the bleeding, but you have lost a half-decade of progress and compounding interest." }
      ],
      impact_scores: { emotional: -8, financial: -7, social: -6, future_growth: -5, health: -7, career: -6 }
    },
    {
      id: "gen_7",
      title: "The Exhausted Victory",
      probability: 5,
      description: "You technically succeed, but the toll it takes on your mental and physical health is so extreme that you deeply regret the process.",
      category: "Worst Case",
      timeline_events: [
        { year: "Year 1", "description": "You push through the pain, working 100-hour weeks and neglecting your physical body." },
        { year: "Year 3", "description": "You achieve the goal. The next day, you end up in the hospital with a severe stress-related autoimmune flare." },
        { year: "Year 5", "description": "You are wealthy and successful, but you spend half your income managing chronic health issues caused by the stress." }
      ],
      impact_scores: { emotional: -9, financial: 5, social: -4, future_growth: -2, health: -10, career: 8 }
    },
    {
      id: "gen_8",
      title: "The Radical Identity Shift",
      probability: 3,
      description: "The process fundamentally alters your personality. You abandon your old friend groups and entirely change your value system.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "As you pursue the goal, you fall aggressively into a hyper-obsessive, cult-like subculture." },
        { year: "Year 3", "description": "You delete your old social media and stop talking to your high-school friends, who you deem 'low agency'." },
        { year: "Year 5", "description": "You are unrecognizable to your family. You are intensely motivated, but socially isolated to a tiny echo chamber." }
      ],
      impact_scores: { emotional: 5, financial: -1, social: -8, future_growth: 8, health: 2, career: 4 }
    },
    {
      id: "gen_9",
      title: "The Viral Catastrophe",
      probability: 1,
      description: "A minor mistake in your execution goes viral on the internet, turning your personal decision into a public spectacle and cautionary tale.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "You post a naive take on Reddit about your decision. It gets screenshotted to Twitter and goes massively viral." },
        { year: "Year 3", "description": "You are subjected to a brutal cancellation campaign over a misunderstanding, devastating your online reputation." },
        { year: "Year 5", "description": "You legally change your name and move to a rural town, avoiding the internet entirely for your own sanity." }
      ],
      impact_scores: { emotional: -10, financial: -4, social: -10, future_growth: 1, health: -9, career: -9 }
    },
    {
      id: "gen_10",
      title: "The Accidental Guru",
      probability: 1,
      description: "You fail the objective, but you document the failure so eloquently that you are suddenly highly in demand as a consultant and speaker on the topic.",
      category: "Wildcard",
      timeline_events: [
        { year: "Year 1", "description": "You document your epic, humiliating failure in a beautifully written Medium post." },
        { year: "Year 3", "description": "The post leads to a book deal. The book becomes a New York Times bestseller." },
        { year: "Year 5", "description": "You travel the world giving $20k keynote speeches on the 'power of failure,' ironically achieving massive success." }
      ],
      impact_scores: { emotional: 4, financial: 9, social: 8, future_growth: 7, health: 5, career: 10 }
    }
  ]
};

export function getMockSimulation(decision: string): SimulationResponse {
  const normalized = decision.toLowerCase();
  
  let key = "generic";
  if (normalized.includes("startup") || normalized.includes("company") || normalized.includes("business") || normalized.includes("quit")) {
    key = "startup";
  } else if (normalized.includes("move") || normalized.includes("country") || normalized.includes("city") || normalized.includes("relocate")) {
    key = "moving";
  }

  return {
    decision_summary: "[MOCK DATA MODE] AI API Key missing or rate-limited. Serving pre-calculated database scenarios based on keyword analysis.",
    scenarios: fallbackScenarios[key]
  };
}
