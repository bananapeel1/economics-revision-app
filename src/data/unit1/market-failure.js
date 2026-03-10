export default {
  content: [
    {
      title: "Types of Market Failure",
      concepts: [
        {
          title: "What Is Market Failure?",
          points: [
            "Market failure occurs when the <strong>free market fails to allocate resources efficiently</strong> — the outcome is not allocatively efficient.",
            "Allocative efficiency requires that <strong>price equals marginal social cost (P = MSC)</strong>, meaning resources go to their most valued uses.",
            "Market failure means there is a <strong>divergence between the social optimum and the market outcome</strong>, leading to a net welfare loss.",
            "Market failure can result in <strong>overproduction</strong> (negative externalities, demerit goods), <strong>underproduction</strong> (positive externalities, merit goods), or <strong>non-provision</strong> (public goods).",
            "Types of market failure include: externalities, public goods, merit/demerit goods, information failures, moral hazard, and market power/monopoly."
          ]
        }
      ]
    },
    {
      title: "Externalities",
      concepts: [
        {
          title: "What Are Externalities?",
          points: [
            "An externality is a <strong>cost or benefit that affects a third party</strong> not directly involved in the economic transaction.",
            "Externalities cause a <strong>divergence between private and social costs or benefits</strong>.",
            "<strong>Marginal Social Cost (MSC) = Marginal Private Cost (MPC) + Marginal External Cost (MEC)</strong>.",
            "<strong>Marginal Social Benefit (MSB) = Marginal Private Benefit (MPB) + Marginal External Benefit (MEB)</strong>.",
            "When externalities exist, the free market produces at <strong>MPC = MPB</strong>, but the socially optimal output is where <strong>MSC = MSB</strong>."
          ],
          formulas: [
            "MSC = MPC + MEC",
            "MSB = MPB + MEB"
          ]
        },
        {
          title: "Negative Externalities of Production",
          points: [
            "A negative production externality occurs when production imposes <strong>costs on third parties</strong> (e.g., pollution from a factory).",
            "The firm's private costs (MPC) are <strong>lower than the social costs (MSC)</strong> because external costs are not included.",
            "On a diagram: <strong>MSC lies above MPC</strong>. The vertical gap is the marginal external cost (MEC).",
            "The free market produces at Q<sub>m</sub> (MPC = MPB) which is <strong>greater than the socially optimal Q<sub>opt</sub></strong> (MSC = MSB).",
            "This leads to <strong>overproduction and overconsumption</strong> — a welfare/deadweight loss shown by the triangle between MSC, MPB, and Q<sub>m</sub>.",
            "Examples: carbon emissions, water pollution, noise pollution from airports, congestion."
          ],
          examTip: "In externality diagrams, always label all four curves (MPC, MSC, MPB, MSB) even if two overlap — examiners want to see you know the full framework."
        },
        {
          title: "Negative Externalities of Consumption",
          points: [
            "A negative consumption externality occurs when consumption imposes <strong>costs on third parties</strong> (e.g., passive smoking).",
            "The consumer's private benefit (MPB) is <strong>higher than the social benefit (MSB)</strong> because external costs reduce the net social benefit.",
            "On a diagram: <strong>MSB lies below MPB</strong>. The vertical gap is the marginal external cost.",
            "The free market consumes at Q<sub>m</sub> (MPC = MPB), which is <strong>greater than Q<sub>opt</sub></strong> (MSC = MSB).",
            "This leads to <strong>overconsumption</strong> and a welfare loss.",
            "Examples: alcohol abuse (anti-social behaviour), smoking (passive smoking, NHS costs), loud music, driving (congestion/pollution)."
          ]
        },
        {
          title: "Positive Externalities of Production",
          points: [
            "A positive production externality occurs when production generates <strong>benefits to third parties</strong>.",
            "The firm's private costs (MPC) are <strong>higher than the social costs (MSC)</strong> because external benefits effectively reduce social costs.",
            "On a diagram: <strong>MSC lies below MPC</strong>. The vertical gap is the marginal external benefit of production.",
            "The free market produces at Q<sub>m</sub>, which is <strong>less than Q<sub>opt</sub></strong> — underproduction occurs.",
            "Examples: training workers (benefits other employers), research and development (knowledge spillovers), beekeeping (pollination of nearby crops)."
          ]
        },
        {
          title: "Positive Externalities of Consumption",
          points: [
            "A positive consumption externality occurs when consumption generates <strong>benefits to third parties</strong>.",
            "The social benefit (MSB) is <strong>higher than the private benefit (MPB)</strong> because third parties gain.",
            "On a diagram: <strong>MSB lies above MPB</strong>. The vertical gap is the marginal external benefit (MEB).",
            "The free market consumes at Q<sub>m</sub> (MPC = MPB), which is <strong>less than Q<sub>opt</sub></strong> (MSC = MSB).",
            "This leads to <strong>underconsumption</strong> and a welfare loss.",
            "Examples: education (lower crime, higher productivity for society), vaccination (herd immunity), maintaining a beautiful garden (neighbours benefit)."
          ],
          examTip: "Always identify whether the externality affects the cost side (production) or benefit side (consumption) — this determines which curve diverges from the private curve."
        }
      ]
    },
    {
      title: "Public Goods",
      concepts: [
        {
          title: "Characteristics of Public Goods",
          points: [
            "Public goods have two key characteristics: <strong>non-rivalry</strong> and <strong>non-excludability</strong>.",
            "<strong>Non-rival</strong>: one person's consumption does not reduce the amount available for others. The marginal cost of an additional user is zero.",
            "<strong>Non-excludable</strong>: it is not possible (or prohibitively expensive) to prevent non-payers from consuming the good.",
            "Examples of pure public goods: national defence, street lighting, lighthouses, flood defences, law and order.",
            "<strong>Quasi-public goods</strong> have some but not all characteristics of public goods (e.g., roads — non-excludable but can become rival when congested)."
          ]
        },
        {
          title: "The Free-Rider Problem",
          points: [
            "Because public goods are non-excludable, consumers can benefit <strong>without paying</strong> — they 'free ride'.",
            "If everyone free rides, <strong>no revenue is generated</strong> and private firms have no incentive to supply the good.",
            "This leads to the <strong>missing market problem</strong> — the free market will not provide public goods (or will severely underprovide them).",
            "This is a form of <strong>complete market failure</strong> — the market simply does not exist.",
            "The solution is <strong>government provision</strong> funded through taxation, since the government can compel payment."
          ],
          examTip: "Public goods represent complete market failure, not partial — the market does not provide them at all, which distinguishes them from merit goods or externalities."
        }
      ]
    },
    {
      title: "Merit Goods & Demerit Goods",
      concepts: [
        {
          title: "Merit Goods",
          points: [
            "Merit goods are goods that are <strong>underconsumed in a free market</strong> because consumers undervalue their true benefits.",
            "Merit goods generate <strong>positive externalities</strong> and/or consumers have <strong>imperfect information</strong> about their true private benefits.",
            "The social benefit (MSB) exceeds the private benefit (MPB), so the free market provides <strong>less than the socially optimal quantity</strong>.",
            "Examples: education, healthcare, vaccinations, museums, libraries, sport participation.",
            "Merit goods involve a <strong>value judgement</strong> — the government decides that consumption of these goods should be higher than the level the free market provides."
          ]
        },
        {
          title: "Demerit Goods",
          points: [
            "Demerit goods are goods that are <strong>overconsumed in a free market</strong> because consumers overvalue their benefits or underestimate the harm.",
            "Demerit goods generate <strong>negative externalities</strong> and/or consumers have <strong>imperfect information</strong> about the true private costs.",
            "The social cost exceeds the private cost, or the private benefit perceived by the consumer exceeds the true benefit.",
            "The free market provides <strong>more than the socially optimal quantity</strong>.",
            "Examples: cigarettes, alcohol, recreational drugs, gambling, fast food.",
            "Like merit goods, demerit goods involve a <strong>value judgement</strong> about what is 'good' or 'bad' for individuals and society."
          ],
          examTip: "Merit and demerit goods combine two market failures: (1) externalities and (2) information failure. State both in exam answers for full marks."
        }
      ]
    },
    {
      title: "Information Failures",
      concepts: [
        {
          title: "Asymmetric & Imperfect Information",
          points: [
            "<strong>Imperfect information</strong> means consumers or producers do not have complete knowledge about prices, quality, or consequences of their decisions.",
            "<strong>Asymmetric information</strong> means one party in a transaction has <strong>more information than the other</strong> (e.g., a used-car seller knows more about the car's condition than the buyer).",
            "Information failures lead to <strong>misallocation of resources</strong> — consumers may overconsume harmful goods or underconsume beneficial ones.",
            "Examples: patients cannot judge quality of medical treatment, consumers unaware of long-term health risks of products, investors lacking information about company performance.",
            "Asymmetric information can lead to <strong>adverse selection</strong> (e.g., in insurance, high-risk individuals are more likely to buy coverage) and <strong>moral hazard</strong>."
          ]
        },
        {
          title: "Moral Hazard",
          points: [
            "Moral hazard occurs when a person or institution takes <strong>greater risks because they do not bear the full consequences</strong> of their actions.",
            "It arises due to <strong>asymmetric information</strong> — one party cannot fully observe or control the other party's behaviour after an agreement.",
            "Examples: a driver with comprehensive insurance drives more recklessly; banks take excessive risks knowing government bailouts are likely ('too big to fail'); a homeowner with fire insurance is less careful about fire prevention.",
            "Moral hazard is a form of market failure because it leads to <strong>inefficient risk-taking</strong> and misallocation of resources.",
            "Potential solutions include: <strong>co-payments</strong> (insurance excess), <strong>monitoring</strong>, <strong>performance-related incentives</strong>, and <strong>regulation</strong>."
          ],
          examTip: "Moral hazard requires a change in behaviour AFTER an agreement — distinguish it from adverse selection, which occurs BEFORE the agreement (at the selection stage)."
        }
      ]
    },
    {
      title: "Market Power as Market Failure",
      concepts: [
        {
          title: "Monopoly & Market Power",
          points: [
            "A firm with <strong>market power</strong> (monopoly or dominant position) can set prices <strong>above marginal cost</strong>, leading to allocative inefficiency (P > MC).",
            "Monopolists restrict output below the competitive level to <strong>raise prices and earn supernormal profit</strong>.",
            "This creates a <strong>deadweight welfare loss</strong> — the loss of consumer surplus that is not transferred to the producer.",
            "Consumer surplus is <strong>reduced</strong> and transferred to the producer as supernormal profit; some surplus is lost entirely (the deadweight loss).",
            "Monopoly may also lead to <strong>productive inefficiency</strong> (X-inefficiency) because the lack of competition reduces the incentive to minimise costs.",
            "However, monopolists may achieve <strong>economies of scale</strong> (lower average costs) and invest supernormal profits in <strong>research and development</strong> — potentially benefiting consumers in the long run."
          ],
          examTip: "In evaluation, always consider both sides: monopoly causes welfare loss, but dynamic efficiency gains (innovation, R&D, economies of scale) may outweigh the static efficiency loss."
        }
      ]
    },
    {
      title: "Welfare Loss & Deadweight Loss",
      concepts: [
        {
          title: "Identifying Welfare Loss on Diagrams",
          points: [
            "Welfare loss (deadweight loss) is the <strong>net loss of total economic surplus</strong> compared to the socially optimal outcome.",
            "For <strong>negative externalities</strong>: welfare loss is the triangle between MSC and MPB (or MSB), from Q<sub>opt</sub> to Q<sub>m</sub>. This area represents units where social cost exceeds social benefit.",
            "For <strong>positive externalities</strong>: welfare loss is the triangle between MSB and MPC (or MSC), from Q<sub>m</sub> to Q<sub>opt</sub>. This area represents units where social benefit exceeds social cost but production does not occur.",
            "For <strong>taxes and price controls</strong>: welfare loss arises from the reduction in trades that would have been mutually beneficial.",
            "The welfare loss triangle is a key diagram element — <strong>always shade and label it clearly</strong> in exam answers."
          ],
          examTip: "The welfare loss triangle always lies between the socially optimal quantity and the actual market quantity. Its vertical boundaries are the relevant cost and benefit curves."
        }
      ]
    }
  ],

  notes: [
    {
      title: "Market Failure Overview",
      points: [
        "Market failure = free market fails to achieve allocative efficiency (P ≠ MSC).",
        "Results in overproduction, underproduction, or non-provision of goods.",
        "Types: externalities, public goods, merit/demerit goods, information failures, moral hazard, monopoly power."
      ]
    },
    {
      title: "Externalities",
      points: [
        "MSC = MPC + MEC; MSB = MPB + MEB.",
        "Negative externality of production: MSC > MPC → overproduction. Examples: pollution, carbon emissions.",
        "Negative externality of consumption: MSB < MPB → overconsumption. Examples: smoking, alcohol.",
        "Positive externality of production: MSC < MPC → underproduction. Examples: R&D spillovers, worker training.",
        "Positive externality of consumption: MSB > MPB → underconsumption. Examples: education, vaccination.",
        "Welfare loss = triangle between social and private curves, from Qm to Qopt."
      ]
    },
    {
      title: "Public Goods",
      points: [
        "Two characteristics: non-rival (zero MC for extra user) and non-excludable (cannot prevent free riders).",
        "Free-rider problem → no revenue → private firms will not supply → complete market failure.",
        "Solution: government provision funded by taxation.",
        "Quasi-public goods: possess some characteristics (e.g., roads — non-excludable but rival when congested)."
      ]
    },
    {
      title: "Merit & Demerit Goods",
      points: [
        "Merit goods: underconsumed due to positive externalities + information failure (e.g., education, healthcare).",
        "Demerit goods: overconsumed due to negative externalities + information failure (e.g., cigarettes, alcohol).",
        "Both involve a value judgement by government about desirable consumption levels.",
        "Key distinction: merit/demerit goods combine externalities WITH information failure."
      ]
    },
    {
      title: "Information Failures & Moral Hazard",
      points: [
        "Imperfect info: consumers lack knowledge about quality, price, or consequences.",
        "Asymmetric info: one party has more information than the other (e.g., seller vs. buyer).",
        "Adverse selection: occurs BEFORE a transaction (wrong types self-select).",
        "Moral hazard: occurs AFTER an agreement — greater risk-taking because costs are not fully borne.",
        "Solutions: regulation, co-payments, monitoring, performance incentives."
      ]
    },
    {
      title: "Monopoly as Market Failure",
      points: [
        "Monopolist sets P > MC → allocative inefficiency → deadweight welfare loss.",
        "Output restricted below competitive level; consumer surplus transferred as supernormal profit.",
        "May cause X-inefficiency (lack of incentive to minimise costs).",
        "Counter-argument: economies of scale, dynamic efficiency (R&D investment)."
      ]
    }
  ],

  diagrams: [
    {
      title: "Negative Externality of Production",
      description: "Shows how a negative production externality causes MSC to lie above MPC, leading to overproduction and a welfare loss triangle.",
      svg: `<svg width="500" height="350" viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="background:transparent">
  <defs>
    <marker id="amf1" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#e8ecf5"/></marker>
  </defs>
  <!-- Axes -->
  <line x1="70" y1="20" x2="70" y2="300" stroke="#e8ecf5" stroke-width="2"/>
  <line x1="70" y1="300" x2="470" y2="300" stroke="#e8ecf5" stroke-width="2"/>
  <line x1="70" y1="20" x2="70" y2="15" stroke="#e8ecf5" stroke-width="2" marker-end="url(#amf1)"/>
  <line x1="470" y1="300" x2="475" y2="300" stroke="#e8ecf5" stroke-width="2" marker-end="url(#amf1)"/>
  <text x="28" y="170" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="13" text-anchor="middle" transform="rotate(-90,28,170)">Costs / Benefits</text>
  <text x="270" y="335" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="14" text-anchor="middle">Quantity (Q)</text>

  <!-- MPC (supply) - lower cost curve -->
  <line x1="90" y1="270" x2="440" y2="80" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="445" y="78" fill="#3b82f6" font-family="DM Sans, sans-serif" font-size="13" font-weight="bold">MPC</text>

  <!-- MSC - higher cost curve -->
  <line x1="90" y1="220" x2="440" y2="30" stroke="#ef4444" stroke-width="2.5"/>
  <text x="445" y="33" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="13" font-weight="bold">MSC</text>

  <!-- MEB bracket between MSC and MPC -->
  <line x1="180" y1="225" x2="180" y2="185" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="175" y1="225" x2="185" y2="225" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="175" y1="185" x2="185" y2="185" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="165" y="210" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="10" text-anchor="end">MEC</text>

  <!-- D = MPB = MSB -->
  <line x1="90" y1="60" x2="440" y2="270" stroke="#059669" stroke-width="2.5"/>
  <text x="420" y="285" fill="#059669" font-family="DM Sans, sans-serif" font-size="12" font-weight="bold">D = MPB = MSB</text>

  <!-- Market equilibrium Qm (MPC = MPB) -->
  <circle cx="288" cy="157" r="4" fill="#3b82f6"/>
  <line x1="288" y1="157" x2="288" y2="300" stroke="#3b82f6" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="288" y="315" fill="#3b82f6" font-family="DM Sans, sans-serif" font-size="12" text-anchor="middle">Qm</text>

  <!-- Social optimum Qopt (MSC = MSB) -->
  <circle cx="260" cy="163" r="4" fill="#ef4444"/>
  <line x1="260" y1="163" x2="260" y2="300" stroke="#ef4444" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="260" y="315" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="12" text-anchor="middle">Qopt</text>

  <!-- Welfare loss triangle -->
  <polygon points="260,163 288,157 288,117" fill="#f59e0b" opacity="0.25" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="300" y="110" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Welfare</text>
  <text x="300" y="124" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Loss</text>

  <!-- MSC at Qm -->
  <circle cx="288" cy="117" r="3" fill="#ef4444" opacity="0.7"/>
</svg>`,
      checklist: [
        "MPC curve (private supply) correctly drawn and labelled",
        "MSC curve lies ABOVE MPC, with vertical gap = MEC",
        "D = MPB = MSB curve drawn (no consumption externality, so MPB = MSB)",
        "Free-market quantity Qm shown where MPC = MPB (D)",
        "Socially optimal quantity Qopt shown where MSC = MSB",
        "Qm > Qopt clearly shown (overproduction)",
        "Welfare loss triangle shaded between MSC and MPB from Qopt to Qm",
        "Axes labelled: Costs/Benefits (y-axis), Quantity (x-axis)"
      ]
    },
    {
      title: "Positive Externality of Consumption",
      description: "Shows how a positive consumption externality causes MSB to lie above MPB, leading to underconsumption and a welfare loss triangle.",
      svg: `<svg width="500" height="350" viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="background:transparent">
  <defs>
    <marker id="amf2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#e8ecf5"/></marker>
  </defs>
  <!-- Axes -->
  <line x1="70" y1="20" x2="70" y2="300" stroke="#e8ecf5" stroke-width="2"/>
  <line x1="70" y1="300" x2="470" y2="300" stroke="#e8ecf5" stroke-width="2"/>
  <line x1="70" y1="20" x2="70" y2="15" stroke="#e8ecf5" stroke-width="2" marker-end="url(#amf2)"/>
  <line x1="470" y1="300" x2="475" y2="300" stroke="#e8ecf5" stroke-width="2" marker-end="url(#amf2)"/>
  <text x="28" y="170" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="13" text-anchor="middle" transform="rotate(-90,28,170)">Costs / Benefits</text>
  <text x="270" y="335" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="14" text-anchor="middle">Quantity (Q)</text>

  <!-- S = MPC = MSC -->
  <line x1="90" y1="270" x2="440" y2="60" stroke="#ef4444" stroke-width="2.5"/>
  <text x="420" y="50" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="12" font-weight="bold">S = MPC = MSC</text>

  <!-- MPB (private demand) - lower benefit curve -->
  <line x1="90" y1="60" x2="420" y2="270" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="428" y="275" fill="#3b82f6" font-family="DM Sans, sans-serif" font-size="13" font-weight="bold">MPB</text>

  <!-- MSB - higher benefit curve -->
  <line x1="140" y1="40" x2="460" y2="240" stroke="#059669" stroke-width="2.5"/>
  <text x="458" y="225" fill="#059669" font-family="DM Sans, sans-serif" font-size="13" font-weight="bold">MSB</text>

  <!-- MEB bracket -->
  <line x1="360" y1="230" x2="360" y2="195" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="355" y1="230" x2="365" y2="230" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="355" y1="195" x2="365" y2="195" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="380" y="218" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="10">MEB</text>

  <!-- Market equilibrium Qm (MPC = MPB) -->
  <circle cx="268" cy="160" r="4" fill="#3b82f6"/>
  <line x1="268" y1="160" x2="268" y2="300" stroke="#3b82f6" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="268" y="315" fill="#3b82f6" font-family="DM Sans, sans-serif" font-size="12" text-anchor="middle">Qm</text>

  <!-- Social optimum Qopt (MSC = MSB) -->
  <circle cx="300" cy="145" r="4" fill="#059669"/>
  <line x1="300" y1="145" x2="300" y2="300" stroke="#059669" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="300" y="315" fill="#059669" font-family="DM Sans, sans-serif" font-size="12" text-anchor="middle">Qopt</text>

  <!-- Welfare loss triangle -->
  <polygon points="268,160 300,145 300,178" fill="#f59e0b" opacity="0.25" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="310" y="175" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Welfare</text>
  <text x="310" y="189" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Loss</text>

  <!-- MSB at Qm -->
  <circle cx="268" cy="135" r="3" fill="#059669" opacity="0.7"/>
  <!-- MPC at Qopt -->
  <circle cx="300" cy="178" r="3" fill="#ef4444" opacity="0.7"/>
</svg>`,
      checklist: [
        "S = MPC = MSC curve drawn (no production externality, so MPC = MSC)",
        "MPB curve (private demand) correctly drawn and labelled",
        "MSB curve lies ABOVE MPB, with vertical gap = MEB",
        "Free-market quantity Qm shown where MPC = MPB",
        "Socially optimal quantity Qopt shown where MSC = MSB",
        "Qm < Qopt clearly shown (underconsumption)",
        "Welfare loss triangle shaded between MSB and MSC from Qm to Qopt",
        "Axes labelled: Costs/Benefits (y-axis), Quantity (x-axis)"
      ]
    },
    {
      title: "Public Goods & the Free-Rider Problem",
      description: "Illustrates why public goods are not provided by the free market due to the free-rider problem arising from non-rivalry and non-excludability.",
      svg: `<svg width="500" height="350" viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="background:transparent">
  <!-- Title area -->
  <text x="250" y="30" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Why Markets Fail to Provide Public Goods</text>

  <!-- Non-rival box -->
  <rect x="30" y="55" width="200" height="100" rx="8" fill="transparent" stroke="#059669" stroke-width="2"/>
  <text x="130" y="78" fill="#059669" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Non-Rival</text>
  <text x="130" y="98" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">One person's use does</text>
  <text x="130" y="113" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">not reduce availability</text>
  <text x="130" y="128" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">for others (MC = 0)</text>
  <text x="130" y="146" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" text-anchor="middle" opacity="0.7">e.g., national defence, street lights</text>

  <!-- Non-excludable box -->
  <rect x="270" y="55" width="200" height="100" rx="8" fill="transparent" stroke="#3b82f6" stroke-width="2"/>
  <text x="370" y="78" fill="#3b82f6" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Non-Excludable</text>
  <text x="370" y="98" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">Cannot prevent non-</text>
  <text x="370" y="113" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">payers from consuming</text>
  <text x="370" y="128" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">the good</text>
  <text x="370" y="146" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" text-anchor="middle" opacity="0.7">e.g., lighthouse beam, flood barriers</text>

  <!-- Arrows down -->
  <line x1="130" y1="160" x2="130" y2="185" stroke="#e8ecf5" stroke-width="1.5"/>
  <polygon points="125,185 130,195 135,185" fill="#e8ecf5"/>
  <line x1="370" y1="160" x2="370" y2="185" stroke="#e8ecf5" stroke-width="1.5"/>
  <polygon points="365,185 370,195 375,185" fill="#e8ecf5"/>

  <!-- Free-rider problem box -->
  <rect x="80" y="200" width="340" height="55" rx="8" fill="transparent" stroke="#f59e0b" stroke-width="2"/>
  <text x="250" y="222" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Free-Rider Problem</text>
  <text x="250" y="242" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">Rational consumers will not pay → no revenue for firms</text>

  <!-- Arrow down -->
  <line x1="250" y1="260" x2="250" y2="280" stroke="#e8ecf5" stroke-width="1.5"/>
  <polygon points="245,280 250,290 255,280" fill="#e8ecf5"/>

  <!-- Missing market box -->
  <rect x="100" y="292" width="300" height="45" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
  <text x="250" y="312" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Missing Market (Complete Market Failure)</text>
  <text x="250" y="329" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">Private sector will not supply → government must provide</text>
</svg>`,
      checklist: [
        "Non-rivalry and non-excludability clearly defined as the two characteristics",
        "Free-rider problem explained as a consequence of non-excludability",
        "Link made to missing market / complete market failure",
        "Government provision identified as the solution",
        "Examples of pure public goods given (defence, street lighting)"
      ]
    },
    {
      title: "Merit & Demerit Goods",
      description: "Shows how merit goods are underconsumed and demerit goods are overconsumed due to the combination of externalities and information failure.",
      svg: `<svg width="500" height="350" viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="background:transparent">
  <!-- Title -->
  <text x="250" y="25" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Merit Goods vs Demerit Goods</text>

  <!-- Merit goods section -->
  <rect x="20" y="42" width="220" height="280" rx="8" fill="transparent" stroke="#059669" stroke-width="2"/>
  <text x="130" y="65" fill="#059669" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Merit Goods</text>
  <text x="130" y="85" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">Underprovided by the market</text>

  <text x="35" y="110" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11">1. Positive externalities</text>
  <text x="45" y="127" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">MSB > MPB → third parties</text>
  <text x="45" y="142" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">benefit from consumption</text>

  <text x="35" y="165" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11">2. Information failure</text>
  <text x="45" y="182" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">Consumers undervalue</text>
  <text x="45" y="197" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">private benefits</text>

  <text x="35" y="222" fill="#059669" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Result: Qm &lt; Qopt</text>

  <text x="35" y="248" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Examples:</text>
  <text x="35" y="266" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Education</text>
  <text x="35" y="281" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Healthcare / Vaccinations</text>
  <text x="35" y="296" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Museums / Libraries</text>
  <text x="35" y="311" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Exercise / Sport</text>

  <!-- Demerit goods section -->
  <rect x="260" y="42" width="220" height="280" rx="8" fill="transparent" stroke="#ef4444" stroke-width="2"/>
  <text x="370" y="65" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Demerit Goods</text>
  <text x="370" y="85" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" text-anchor="middle">Overprovided by the market</text>

  <text x="275" y="110" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11">1. Negative externalities</text>
  <text x="285" y="127" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">MSC > MPC → third parties</text>
  <text x="285" y="142" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">bear costs of consumption</text>

  <text x="275" y="165" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11">2. Information failure</text>
  <text x="285" y="182" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">Consumers overvalue</text>
  <text x="285" y="197" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">private benefits or</text>
  <text x="285" y="212" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10" opacity="0.8">underestimate harm</text>

  <text x="275" y="237" fill="#ef4444" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Result: Qm &gt; Qopt</text>

  <text x="275" y="263" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="11" font-weight="bold">Examples:</text>
  <text x="275" y="281" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Cigarettes / Tobacco</text>
  <text x="275" y="296" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Alcohol</text>
  <text x="275" y="311" fill="#e8ecf5" font-family="DM Sans, sans-serif" font-size="10">• Gambling / Fast food</text>

  <!-- Value judgement note at bottom -->
  <text x="250" y="340" fill="#f59e0b" font-family="DM Sans, sans-serif" font-size="10" text-anchor="middle" font-style="italic">Both involve a value judgement by government</text>
</svg>`,
      checklist: [
        "Merit goods: positive externalities + information failure → underconsumption",
        "Demerit goods: negative externalities + information failure → overconsumption",
        "Clear examples for each category",
        "Value judgement noted — government decides what is 'good' or 'bad'",
        "Both combine two sources of market failure (externality + information failure)"
      ]
    }
  ],

  flashcards: [
    {
      front: "What is market failure?",
      back: "Market failure occurs when the free market <strong>fails to allocate resources efficiently</strong>. The market outcome diverges from the socially optimal outcome, leading to a net welfare loss. It arises when price does not equal marginal social cost (P ≠ MSC)."
    },
    {
      front: "What is a negative externality?",
      back: "A negative externality is a <strong>cost imposed on a third party</strong> not involved in the transaction. It causes social costs to exceed private costs (MSC > MPC for production externalities) or social benefits to fall below private benefits (MSB < MPB for consumption externalities)."
    },
    {
      front: "What is a positive externality?",
      back: "A positive externality is a <strong>benefit received by a third party</strong> not involved in the transaction. It causes social benefits to exceed private benefits (MSB > MPB for consumption externalities) or social costs to fall below private costs (MSC < MPC for production externalities)."
    },
    {
      front: "Write the formula linking MSC, MPC, and MEC.",
      back: "<strong>MSC = MPC + MEC</strong><br>Marginal Social Cost = Marginal Private Cost + Marginal External Cost.<br>Similarly: <strong>MSB = MPB + MEB</strong><br>Marginal Social Benefit = Marginal Private Benefit + Marginal External Benefit."
    },
    {
      front: "Why does a negative production externality lead to overproduction?",
      back: "The firm only considers its <strong>private costs (MPC)</strong>, not the external costs imposed on third parties. Since MSC > MPC, the free market produces at Q<sub>m</sub> (where MPC = MPB) which is <strong>greater than Q<sub>opt</sub></strong> (where MSC = MSB). The extra units have social costs exceeding social benefits."
    },
    {
      front: "What are the two characteristics of a pure public good?",
      back: "<strong>1. Non-rival</strong>: one person's consumption does not reduce availability for others; the marginal cost of an additional user is zero.<br><strong>2. Non-excludable</strong>: it is impossible (or prohibitively costly) to prevent non-payers from consuming the good."
    },
    {
      front: "Explain the free-rider problem.",
      back: "Because public goods are non-excludable, consumers can <strong>benefit without paying</strong>. Rational individuals will not voluntarily pay for something they can get for free. If everyone free rides, <strong>no revenue is generated</strong> and private firms have no incentive to supply the good — leading to a <strong>missing market</strong>."
    },
    {
      front: "Why are merit goods underprovided by the free market?",
      back: "Merit goods are underprovided because: <strong>(1)</strong> they generate positive externalities (MSB > MPB), so the social benefit exceeds what consumers consider; <strong>(2)</strong> consumers suffer from information failure and <strong>undervalue the private benefits</strong>. Both factors lead to consumption below the socially optimal level."
    },
    {
      front: "Give two examples each of merit goods and demerit goods.",
      back: "<strong>Merit goods</strong>: education (reduces crime, increases productivity for society), vaccinations (herd immunity protects non-vaccinated).<br><strong>Demerit goods</strong>: cigarettes (passive smoking, NHS burden), alcohol (anti-social behaviour, accidents affecting others)."
    },
    {
      front: "What is moral hazard?",
      back: "Moral hazard occurs when a person or institution <strong>takes greater risks because they do not bear the full consequences</strong> of their actions. It arises due to asymmetric information — the other party cannot fully observe or control behaviour after an agreement. Example: banks taking excessive risks knowing the government will bail them out."
    },
    {
      front: "How does asymmetric information differ from imperfect information?",
      back: "<strong>Imperfect information</strong>: both parties may lack complete knowledge about prices, quality, or consequences.<br><strong>Asymmetric information</strong>: one party has <strong>more information than the other</strong> (e.g., a seller knows the true quality of a used car but the buyer does not). Asymmetric info leads to adverse selection and moral hazard."
    },
    {
      front: "How does monopoly power cause market failure?",
      back: "A monopolist sets price <strong>above marginal cost (P > MC)</strong>, restricting output below the competitive level. This creates a <strong>deadweight welfare loss</strong> — consumer surplus is reduced and not fully transferred to the producer. The monopolist may also be productively inefficient (X-inefficiency) due to lack of competitive pressure."
    },
    {
      front: "What is a quasi-public good? Give an example.",
      back: "A quasi-public good possesses <strong>some but not all</strong> characteristics of a pure public good. Example: a road is non-excludable (anyone can use it) but becomes <strong>rival when congested</strong> (one car's use slows down others). Another example: free-to-air television — non-rival but could be made excludable with encryption."
    },
    {
      front: "Where is the welfare loss triangle on a negative externality diagram?",
      back: "The welfare loss triangle lies between the <strong>MSC curve and the MPB/MSB curve</strong>, bounded by Q<sub>opt</sub> and Q<sub>m</sub>. It represents the units where <strong>social cost exceeds social benefit</strong> — these units should not have been produced but were, because the market ignored external costs."
    }
  ],

  quiz: [
    {
      question: "Market failure is best defined as a situation where:",
      options: [
        "The government intervenes in the free market",
        "The free market fails to allocate resources efficiently, leading to a net welfare loss",
        "Firms make losses and leave the market",
        "Consumers cannot afford to buy the goods they want"
      ],
      correctIndex: 1,
      explanation: "Market failure means the free market does not achieve allocative efficiency — resources are misallocated, and total welfare is not maximised. Option A describes government intervention which is a response to market failure, not market failure itself. Option C describes normal competitive exit, not market failure. Option D describes a lack of purchasing power, not a failure of the market mechanism."
    },
    {
      question: "A factory emits pollution that harms the health of local residents. This is an example of:",
      options: [
        "A positive externality of production",
        "A negative externality of consumption",
        "A negative externality of production",
        "A demerit good"
      ],
      correctIndex: 2,
      explanation: "The pollution is a cost imposed on third parties (residents) as a result of production by the factory. This is a negative production externality because MSC > MPC. Option A is wrong because the externality is negative, not positive. Option B is wrong because the externality arises from production, not consumption. Option D is incorrect because demerit goods relate to overconsumption (e.g., cigarettes), not production pollution."
    },
    {
      question: "Which of the following best describes a public good?",
      options: [
        "A good provided by the government and funded through taxation",
        "A good that is both non-rival and non-excludable",
        "A good that benefits society and should be encouraged",
        "A good available to all citizens at a subsidised price"
      ],
      correctIndex: 1,
      explanation: "A public good is defined by its two characteristics: non-rivalry (one person's use does not diminish another's) and non-excludability (non-payers cannot be prevented from using it). Option A describes how public goods are often provided but is not a definition. Option C describes a merit good. Option D describes a subsidised good, not a public good."
    },
    {
      question: "The free-rider problem means that:",
      options: [
        "Consumers can buy goods without paying the full social cost",
        "Firms can pollute without paying for the environmental damage",
        "Individuals can benefit from a public good without contributing to its cost",
        "Workers can earn wages without being productive"
      ],
      correctIndex: 2,
      explanation: "The free-rider problem arises because public goods are non-excludable — individuals cannot be prevented from benefiting even if they do not pay. This means rational consumers will not voluntarily pay, leading to no private provision. Option A relates to externalities, not the free-rider problem. Option B relates to negative production externalities. Option D relates to labour market issues."
    },
    {
      question: "Merit goods are underconsumed in a free market because of:",
      options: [
        "Negative externalities and high prices",
        "Positive externalities and information failure",
        "Government regulation and taxation",
        "Monopoly power and barriers to entry"
      ],
      correctIndex: 1,
      explanation: "Merit goods combine two sources of market failure: (1) positive externalities (MSB > MPB, so social benefits are undervalued), and (2) information failure (consumers underestimate the true private benefit). Together these cause underconsumption. Option A describes causes of overconsumption. Option C describes government intervention, not market failure. Option D relates to monopoly, a separate type of market failure."
    },
    {
      question: "On a negative production externality diagram, the welfare loss is the area between:",
      options: [
        "The MPC and MPB curves, from 0 to Qm",
        "The MSC and MSB curves, from 0 to Qopt",
        "The MSC and MPB curves, from Qopt to Qm",
        "The MPC and MSC curves, from 0 to Qm"
      ],
      correctIndex: 2,
      explanation: "The welfare loss triangle lies between the MSC curve (true social cost) and the MPB curve (demand), from Q_opt to Q_m. This area represents units where social cost exceeds social benefit — they should not have been produced. Option A would include all trade up to Qm, not just the welfare loss. Option B covers the total surplus area, not the loss. Option D shows the total external cost, not the welfare loss."
    },
    {
      question: "Moral hazard occurs when:",
      options: [
        "A buyer purchases a product without knowing its true quality",
        "A person takes greater risks because they do not bear the full consequences of their actions",
        "A firm charges different prices to different consumers",
        "The government fails to regulate a monopolist"
      ],
      correctIndex: 1,
      explanation: "Moral hazard is a change in behaviour after an agreement — a party takes greater risks because the costs of failure are borne (wholly or partly) by someone else. A classic example is insured drivers driving more recklessly. Option A describes adverse selection or imperfect information, not moral hazard. Option C describes price discrimination. Option D describes government failure."
    },
    {
      question: "A monopolist causes market failure primarily because:",
      options: [
        "It produces at the lowest possible average cost",
        "It sets price equal to marginal cost",
        "It restricts output and charges a price above marginal cost, creating deadweight loss",
        "It invests heavily in research and development"
      ],
      correctIndex: 2,
      explanation: "A monopolist has market power to restrict output below the competitive level and charge P > MC. This means consumers pay more and consume less than the allocatively efficient level, creating a deadweight welfare loss. Option A describes productive efficiency, which monopolists may NOT achieve. Option B describes the competitive outcome, which a monopolist does not produce. Option D may occur but is a potential benefit, not a cause of market failure."
    },
    {
      question: "Education is considered a merit good because:",
      options: [
        "It is non-rival and non-excludable",
        "It generates negative externalities that harm third parties",
        "Consumers tend to undervalue its benefits, and it creates positive externalities for society",
        "It is always provided free of charge by the government"
      ],
      correctIndex: 2,
      explanation: "Education is a merit good because: (1) consumers undervalue its benefits due to information failure (especially young people), and (2) it generates positive externalities — a more educated workforce benefits the whole economy through higher productivity, lower crime, and greater innovation. Option A describes a public good, not a merit good. Option B describes a demerit good. Option D is factually incorrect — education is not always free worldwide."
    },
    {
      question: "Which of the following is an example of a negative consumption externality?",
      options: [
        "A factory discharges waste into a river",
        "A driver's vehicle emissions contribute to urban air pollution",
        "A firm invests in research that benefits the whole industry",
        "A homeowner installs solar panels, reducing local energy prices"
      ],
      correctIndex: 1,
      explanation: "A driver choosing to drive (consumption of transport) creates air pollution that harms third parties — this is a cost from consumption. Option A is a negative production externality (the factory is the producer). Option C is a positive production externality (knowledge spillovers). Option D is a positive externality. The key is that driving is an act of consumption that imposes costs on others."
    }
  ]
};
