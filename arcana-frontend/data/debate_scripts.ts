export const DEBATE_POLICIES = [
    { id: "p1", title: "Gig Worker Social Security Bill", description: "Mandatory PF & ESI for all platform workers." },
    { id: "p2", title: "Platform Data Transparency Act", description: "Mandatory algorithmic disclosure & audit." },
    { id: "p3", title: "Fair Wage Computation Rule", description: "Minimum wage calculation based on login hours." },
    { id: "p4", title: "Delivery Partner Safety Standards", description: "Mandatory insurance & safety gear provision." },
    { id: "p5", title: "Right to Disconnect & Digital Privacy", description: "Ban on intrusive tracking & right to log off." }
]

export const DEBATE_SCRIPTS: Record<string, Record<string, string[]>> = {
    "p1": {
        "union-leader": [
            "This bill is non-negotiable! Social security is a fundamental right, not a perk.",
            "The 'aggregator' loophole has been exploited for too long. We need PF now.",
            "70% of our riders have no insurance. The buffer fund is too small."
        ],
        "platform-ceo": [
            "While we support welfare, a flat PF mandate will bankrupt the unit economics.",
            "We propose a 'gig-specific' model instead of traditional PF which fits employees.",
            "Costs will pass to consumers, dropping demand by 15%. This hurts riders too."
        ],
        "economist": [
            "Data suggests a 15% price hike elasticity might reduce total gig jobs by 8%.",
            "We need to balance social coverage with the flexibility of the gig model.",
            "A cess-based model (1-2% on order value) is more viable than fixed PF."
        ]
    },
    "p2": {
        "union-leader": [
            "We demand to see how the algorithm assigns orders! It's completely opaque.",
            "Why do my earnings drop after I hit incentive targets? The code is rigged.",
            "We want the right to audit the 'black box' that decides our livelihood."
        ],
        "platform-ceo": [
            "Our algorithms are proprietary IP. We cannot make the source code public.",
            "We already provide detailed earning breakdowns per order.",
            "Full transparency would allow gaming of the system, degrading service quality."
        ],
        "ministry-official": [
            "The Act requires disclosure of parameters, not the source code itself.",
            "We need a standardized audit mechanism to ensure non-discrimination.",
            "Fairness must be mathematically verifiable."
        ]
    },
    "p3": {
        "union-leader": [
            "Login hours must be paid! We wait 4 hours for 1 order.",
            "Net earnings after fuel are often below minimum wage.",
            "The 'Active Time' metric is a scam to deny fair wages."
        ],
        "platform-ceo": [
            "Paying for idle time is impossible. It incentivizes logging in without working.",
            "Our partners earn 2.5x minimum wage during peak hours.",
            "We match specific tasks, not time. It's a different contract."
        ],
        "rural-male-worker": [
            "In my village, I get 2 orders a day. If idle time isn't paid, I starve.",
            "Fuel prices are up, but rate cards are down. Math doesn't work.",
            "We need a guaranteed floor price per day."
        ]
    },
    "p4": {
        "urban-female-worker": [
            "Night deliveries are unsafe. The panic button in the app never works.",
            "We need restrooms and safe zones. That is basic safety.",
            "Insurance claims are rejected instantly. It's a fake promise."
        ],
        "platform-ceo": [
            "We have the best-in-class SOS integration with local police.",
            "Safety gear is provided to all platinum partners for free.",
            "We are launching 'She-Fleets' with dedicated support teams."
        ],
        "state-minister": [
            "State police cannot be the private security for your apps.",
            "Platforms must pay a safety cess to the municipal corporation.",
            "Women's safety audit is mandatory for license renewal."
        ]
    },
    "p5": {
        "union-leader": [
            "The app tracks us even when we are offline. This is surveillance.",
            "We have no right to log off. Penalties for declining orders must stop.",
            "My data is sold to lenders without my consent."
        ],
        "platform-ceo": [
            "We track location only to ensure quick dispatch when they log on.",
            "Declining orders hurts customer experience. We need reliability.",
            "Data sharing is consented to in the Terms of Service."
        ],
        "economist": [
            "The asymmetry of information is the real market failure here.",
            "Right to Disconnect is standard in France. Why not for gig workers?",
            "Privacy is a luxury the gig economy seems to tax heavily."
        ]
    }
}
