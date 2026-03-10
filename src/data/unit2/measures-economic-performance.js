export default {
  content: [
    {
      title: "Gross Domestic Product (GDP)",
      concepts: [
        {
          title: "Definition of GDP",
          points: [
            "<strong>GDP</strong> is the total value of all <em>final</em> goods and services produced within an economy in a given time period (usually one year).",
            "It measures the <strong>output</strong> of an economy and is the most widely used indicator of economic performance.",
            "Only goods and services produced <em>within the country's borders</em> are included — regardless of who owns the factors of production.",
            "Transfer payments (e.g. benefits, pensions) are <strong>not</strong> included as they do not represent new output.",
            "<strong>GNI (Gross National Income)</strong> measures income earned by a country's residents, including income from abroad — useful for comparing living standards."
          ]
        },
        {
          title: "Real vs Nominal GDP",
          points: [
            "<strong>Nominal GDP</strong> (money GDP) is measured at <em>current prices</em> — it has not been adjusted for inflation.",
            "<strong>Real GDP</strong> is adjusted for inflation using a base year — it measures the <em>actual volume of output</em>.",
            "Real GDP is a more meaningful measure because it strips out the effect of price changes.",
            "If nominal GDP rises by 5% but inflation is 3%, real GDP growth is approximately <strong>2%</strong>.",
            "Economists and policymakers use real GDP for comparing economic performance over time."
          ],
          formula: "Real GDP = Nominal GDP / Price Deflator x 100",
          examTip: "Always refer to REAL GDP when discussing economic growth — examiners want to see you understand the difference between output increases and mere price increases."
        },
        {
          title: "GDP Per Capita",
          points: [
            "<strong>GDP per capita</strong> = Total GDP / Population. It gives an average output per person.",
            "It is a better indicator of <strong>living standards</strong> than total GDP because it accounts for population size.",
            "A country may have high total GDP but low GDP per capita if the population is very large (e.g. India vs Luxembourg).",
            "However, it is still an <em>average</em> — it does not show how income is <strong>distributed</strong>.",
            "GDP per capita can be expressed in nominal or real terms and is often converted using PPP exchange rates."
          ],
          formula: "GDP per capita = GDP / Population"
        },
        {
          title: "Purchasing Power Parity (PPP)",
          points: [
            "<strong>PPP</strong> adjusts GDP figures to account for differences in the <em>cost of living</em> between countries.",
            "Market exchange rates can be volatile and may not reflect the actual purchasing power of a currency domestically.",
            "PPP uses a 'basket of goods' approach — asking how much a standard set of goods costs in each country.",
            "Example: If a basket costs $100 in the US and Rs 4000 in India, the PPP rate is 1:40 (even if the market rate differs).",
            "PPP-adjusted GDP gives a <strong>more accurate</strong> comparison of living standards between countries.",
            "The <strong>Big Mac Index</strong> is an informal PPP measure comparing McDonald's burger prices across countries."
          ],
          examTip: "When comparing living standards between countries, always mention PPP — it shows the examiner you understand that exchange rates can distort comparisons."
        }
      ]
    },
    {
      title: "Three Methods of Measuring GDP",
      concepts: [
        {
          title: "The Output (Production) Method",
          points: [
            "Measures GDP by adding up the <strong>value added</strong> at each stage of production across all industries.",
            "Value added = value of output minus the cost of intermediate goods (to avoid <strong>double counting</strong>).",
            "Covers all sectors: primary (agriculture, mining), secondary (manufacturing), and tertiary (services).",
            "Example: If wheat costs 50p, flour 80p, bread $1.20 — total value added = 50p + 30p + 40p = $1.20.",
            "This method highlights the <strong>structural composition</strong> of the economy."
          ]
        },
        {
          title: "The Income Method",
          points: [
            "Measures GDP by adding up all <strong>incomes earned</strong> by factors of production in the economy.",
            "Includes: wages and salaries (labour), rent (land), interest (capital), and profits (enterprise).",
            "Only incomes from the production of goods and services are included — <strong>transfer payments are excluded</strong>.",
            "Must avoid double counting — e.g. a worker's wage is both income to the worker and a cost to the firm.",
            "Adjustments are made for taxes on production and subsidies."
          ]
        },
        {
          title: "The Expenditure Method",
          points: [
            "Measures GDP by adding up all <strong>spending</strong> on final goods and services in the economy.",
            "GDP = <strong>C + I + G + (X - M)</strong>, where C = consumption, I = investment, G = government spending, X = exports, M = imports.",
            "Consumption (C) is typically the <strong>largest component</strong> — around 60-65% of GDP in most economies.",
            "(X - M) is <strong>net exports</strong>; if imports exceed exports, this is negative.",
            "Care must be taken to only count spending on <em>domestically produced</em> output — hence imports are subtracted."
          ],
          formula: "GDP = C + I + G + (X - M)"
        },
        {
          title: "Why the Three Methods Are Equal",
          points: [
            "In theory, all three methods give the <strong>same GDP figure</strong> — this is the circular flow identity.",
            "Every unit of output produced (output method) generates income for someone (income method) and is purchased by someone (expenditure method).",
            "In practice, there are <strong>statistical discrepancies</strong> due to measurement difficulties, and adjustments are made.",
            "The expenditure method is the most commonly used and cited in the UK."
          ]
        }
      ]
    },
    {
      title: "Uses and Limitations of GDP Data",
      concepts: [
        {
          title: "Uses of GDP Data",
          points: [
            "GDP is used to measure <strong>economic growth</strong> — a sustained increase in real GDP over time.",
            "It allows <strong>comparisons over time</strong> (has the economy grown?) and <strong>between countries</strong> (who has the larger economy?).",
            "Governments use GDP data to set <strong>fiscal policy</strong> — e.g. adjusting tax and spending based on growth rates.",
            "GDP data helps assess the <strong>business cycle</strong> — identifying booms, recessions, and recoveries.",
            "International organisations (IMF, World Bank) use GDP data to allocate aid and set lending conditions."
          ]
        },
        {
          title: "Limitations of GDP as a Measure of Living Standards",
          points: [
            "<strong>Income distribution</strong>: GDP per capita is an average — it does not show inequality. A country could have high GDP per capita but huge disparities.",
            "<strong>Informal/shadow economy</strong>: GDP does not capture unrecorded transactions — cash-in-hand work, subsistence farming, illegal activities.",
            "<strong>Non-market activities</strong>: Unpaid work (housework, childcare, volunteering) is not included despite contributing to welfare.",
            "<strong>Quality of goods</strong>: GDP measures quantity of output, not improvements in quality (e.g. better smartphones at the same price).",
            "<strong>Negative externalities</strong>: GDP counts all output, including production that causes pollution, congestion, or environmental degradation.",
            "<strong>Leisure time</strong>: A country may have high GDP because people work very long hours — but this reduces quality of life.",
            "<strong>Composition of output</strong>: Military spending increases GDP but may not improve living standards.",
            "<strong>Sustainability</strong>: GDP may be rising by depleting natural resources — this growth is not sustainable.",
            "Alternative measures include the <strong>HDI</strong> (Human Development Index), which combines GDP per capita, life expectancy, and education."
          ],
          examTip: "When evaluating GDP as a measure of living standards, always provide BOTH sides — explain what it does capture AND its limitations. The best answers reference specific alternative measures like HDI."
        }
      ]
    },
    {
      title: "Consumer Price Index (CPI) and Inflation",
      concepts: [
        {
          title: "The Consumer Price Index (CPI)",
          points: [
            "The <strong>CPI</strong> is the UK's main measure of inflation — it tracks changes in the price of a representative <em>basket of goods and services</em>.",
            "The basket contains around <strong>700 items</strong> and is updated annually to reflect changing spending patterns.",
            "Each item is given a <strong>weight</strong> based on its share of average household expenditure.",
            "Price data is collected monthly from a range of outlets across the country.",
            "The CPI is expressed as an <strong>index number</strong> (base year = 100). A CPI of 112 means prices have risen 12% since the base year.",
            "The <strong>inflation rate</strong> is the percentage change in the CPI over 12 months."
          ],
          formula: "Inflation rate = ((CPI this year - CPI last year) / CPI last year) x 100"
        },
        {
          title: "How CPI Is Calculated",
          points: [
            "<strong>Step 1</strong>: Select a representative basket of goods and services purchased by a typical household.",
            "<strong>Step 2</strong>: Assign weights to each item based on its share of household spending (from the Family Expenditure Survey).",
            "<strong>Step 3</strong>: Collect prices of each item from a range of locations monthly.",
            "<strong>Step 4</strong>: Calculate the weighted average price change to produce the CPI.",
            "Items with larger weights (e.g. housing, transport, food) have a <strong>bigger impact</strong> on the overall index.",
            "Example: If food has a weight of 15% and its price rises by 10%, it contributes 1.5 percentage points to the index."
          ]
        },
        {
          title: "Limitations of CPI",
          points: [
            "<strong>Not representative</strong>: The basket reflects an 'average' household — but no household is truly average. High earners, pensioners, and students all have different spending patterns.",
            "<strong>Substitution bias</strong>: When prices rise, consumers switch to cheaper alternatives — CPI may overstate true inflation because the basket is fixed.",
            "<strong>Quality changes</strong>: If a product improves in quality but the price stays the same, CPI may overstate inflation (the product is better value).",
            "<strong>New products</strong>: There is a lag before new products (e.g. smartphones, streaming services) are added to the basket.",
            "<strong>Housing costs</strong>: CPI excludes mortgage interest payments — <strong>CPIH</strong> was introduced to include owner-occupier housing costs.",
            "<strong>Regional variation</strong>: Prices vary across regions but CPI gives a single national figure.",
            "<strong>Spending pattern changes</strong>: Weights are updated annually but spending habits change continuously."
          ],
          examTip: "A common exam question asks you to evaluate CPI as a measure of inflation. Always mention the substitution effect, quality bias, and the fact that it represents an 'average' household that may not exist."
        }
      ]
    },
    {
      title: "Inflation: Causes and Effects",
      concepts: [
        {
          title: "Demand-Pull Inflation",
          points: [
            "<strong>Demand-pull inflation</strong> occurs when aggregate demand (AD) rises <em>faster than aggregate supply can respond</em> — 'too much money chasing too few goods'.",
            "This typically happens when the economy is near or at <strong>full capacity</strong>.",
            "Causes of rising AD: increased consumer spending, higher investment, increased government spending, rising exports, or monetary expansion.",
            "On an AD/AS diagram, this is shown by a <strong>rightward shift of the AD curve</strong>, causing the price level to rise.",
            "Demand-pull inflation is associated with <strong>economic booms</strong> and low unemployment.",
            "Central banks may raise <strong>interest rates</strong> to reduce demand-pull inflation."
          ]
        },
        {
          title: "Cost-Push Inflation",
          points: [
            "<strong>Cost-push inflation</strong> occurs when the costs of production rise, causing firms to raise prices to maintain profit margins.",
            "This is shown by a <strong>leftward shift of the SRAS curve</strong> on an AD/AS diagram.",
            "Common causes: rising oil/commodity prices, higher wages, increased import costs (depreciation of the exchange rate), higher indirect taxes.",
            "Cost-push inflation can cause <strong>stagflation</strong> — rising prices combined with falling output and rising unemployment.",
            "It is often considered more damaging than demand-pull inflation because output falls at the same time.",
            "Supply-side policies are needed to address cost-push inflation in the long run."
          ],
          examTip: "Be clear about the DIFFERENCE between demand-pull and cost-push inflation — examiners reward precise use of these terms with correct AD/AS analysis."
        },
        {
          title: "Effects of Inflation",
          points: [
            "<strong>On consumers</strong>: Purchasing power falls — especially harmful for those on <em>fixed incomes</em> (pensioners, benefit recipients). Savers lose real value if interest rates are below inflation.",
            "<strong>On firms</strong>: Uncertainty makes planning and investment more difficult. 'Menu costs' — the cost of updating prices (catalogues, menus, price labels). 'Shoe leather costs' — time spent searching for the best rates.",
            "<strong>On workers</strong>: Workers may demand higher wages to keep up with prices — this can lead to a <strong>wage-price spiral</strong>.",
            "<strong>On international competitiveness</strong>: If domestic inflation is higher than trading partners, exports become relatively more expensive and imports cheaper — worsening the <strong>current account</strong>.",
            "<strong>On the government</strong>: Tax revenues may rise through 'fiscal drag' (bracket creep). The real value of government debt falls — governments benefit as borrowers.",
            "<strong>On income distribution</strong>: Inflation redistributes from savers/lenders to borrowers. Those with assets (property) may benefit as asset prices rise.",
            "The effects depend on whether inflation is <strong>anticipated or unanticipated</strong> — anticipated inflation is less harmful as agents can plan for it."
          ]
        }
      ]
    },
    {
      title: "Deflation",
      concepts: [
        {
          title: "Definition and Types of Deflation",
          points: [
            "<strong>Deflation</strong> is a sustained fall in the general price level — a negative inflation rate.",
            "<strong>Benign (good) deflation</strong>: Caused by improvements in productivity or technology that lower costs — output rises and prices fall (e.g. falling prices of electronics).",
            "<strong>Malign (bad) deflation</strong>: Caused by a fall in aggregate demand — associated with recession, rising unemployment, and falling output.",
            "<strong>Disinflation</strong> is different from deflation — it means the inflation rate is falling (e.g. from 5% to 2%) but prices are still rising."
          ]
        },
        {
          title: "Causes and Effects of Deflation",
          points: [
            "<strong>Demand-side causes</strong>: Fall in AD due to reduced consumer confidence, credit contraction, fiscal austerity, or global downturn.",
            "<strong>Supply-side causes</strong>: Technological progress, productivity improvements, falling commodity prices.",
            "<strong>Deflationary spiral</strong>: Consumers delay purchases expecting further price falls, reducing demand further, causing firms to cut prices more — a vicious cycle.",
            "<strong>Rising real debt burden</strong>: The real value of debt increases, making it harder for borrowers to repay — potentially leading to defaults and financial crisis.",
            "<strong>Increased real interest rates</strong>: Even at very low nominal interest rates, deflation means the real interest rate is positive — discouraging borrowing and investment.",
            "<strong>Business effects</strong>: Falling prices reduce revenue; firms may cut wages, investment, and employment.",
            "<strong>Redistribution</strong>: Deflation benefits savers and those on fixed incomes but harms borrowers and asset owners.",
            "Japan experienced a prolonged period of deflation from the 1990s — illustrating how difficult it can be to escape."
          ],
          examTip: "The deflationary spiral is a key concept. Explain the mechanism clearly: falling prices lead to delayed spending, which reduces demand, which causes further price falls."
        }
      ]
    },
    {
      title: "Employment and Unemployment",
      concepts: [
        {
          title: "Key Definitions",
          points: [
            "<strong>Employed</strong>: People aged 16+ who are in paid work (full-time or part-time), including self-employed.",
            "<strong>Unemployed</strong>: People who are <em>without a job</em>, <em>actively seeking work</em>, and <em>available to start work</em> (ILO definition).",
            "<strong>Economically inactive</strong>: People of working age who are neither employed nor unemployed — e.g. full-time students, retired people, long-term sick, stay-at-home parents.",
            "<strong>Labour force</strong> = Employed + Unemployed. The unemployment rate is the percentage of the labour force that is unemployed.",
            "<strong>Underemployment</strong>: People working fewer hours than they would like, or in jobs below their skill level."
          ],
          formula: "Unemployment rate = (Unemployed / Labour force) x 100"
        },
        {
          title: "Measuring Unemployment",
          points: [
            "<strong>The Claimant Count</strong>: Counts the number of people claiming unemployment-related benefits (e.g. Jobseeker's Allowance / Universal Credit).",
            "Advantages: easy and cheap to collect, produced monthly, covers the whole population.",
            "Limitations: excludes those not eligible or not claiming (e.g. people who have savings above the threshold); affected by government policy changes to eligibility rules.",
            "<strong>The Labour Force Survey (LFS)</strong>: A quarterly survey of around 40,000 households using the <em>ILO definition</em> of unemployment.",
            "Advantages: internationally comparable, captures those not claiming benefits, uses a consistent definition.",
            "Limitations: based on a sample (subject to sampling error), published less frequently than claimant count, expensive to conduct.",
            "The LFS typically gives a <strong>higher figure</strong> than the claimant count."
          ]
        },
        {
          title: "Types of Unemployment",
          points: [
            "<strong>Frictional unemployment</strong>: Short-term unemployment as people move between jobs. It exists in all economies and is generally considered <em>voluntary</em> and unavoidable.",
            "<strong>Structural unemployment</strong>: Caused by a <em>mismatch</em> between workers' skills and available jobs — often due to deindustrialisation, technological change, or geographical immobility. Can be long-term and is more damaging.",
            "<strong>Cyclical (demand-deficient) unemployment</strong>: Caused by a <em>fall in aggregate demand</em> during a recession. Firms cut output and lay off workers. This is the type most associated with the business cycle.",
            "<strong>Seasonal unemployment</strong>: Occurs at predictable times of the year when demand for certain types of work falls — e.g. tourism in winter, agricultural work after harvest.",
            "<strong>Classical (real-wage) unemployment</strong>: Caused when wages are set above the market clearing level — e.g. through minimum wages or trade union power — creating an excess supply of labour."
          ],
          examTip: "In exam answers, always identify the TYPE of unemployment you are discussing. Policies to tackle frictional unemployment are very different from those needed for structural or cyclical unemployment."
        },
        {
          title: "Causes and Consequences of Unemployment",
          points: [
            "<strong>Causes</strong>: Recessions (fall in AD), structural change in the economy, labour market rigidities (e.g. high minimum wages), geographical/occupational immobility, supply shocks.",
            "<strong>Individual costs</strong>: Loss of income, lower living standards, loss of skills and employability over time (hysteresis effect), psychological harm (stress, depression, loss of self-esteem).",
            "<strong>Social costs</strong>: Increased poverty and inequality, higher crime rates, social exclusion, family breakdown, regional deprivation.",
            "<strong>Government costs</strong>: Higher benefit spending, lower tax revenue (both income tax and VAT), increased strain on public services (NHS, social services).",
            "<strong>Economic costs</strong>: Economy operates inside its PPF — lost output that can never be recovered. Lower economic growth, potential deflationary pressure.",
            "<strong>Hysteresis</strong>: Long-term unemployment can become self-perpetuating — workers lose skills and become less employable, causing the natural rate of unemployment to rise.",
            "The <strong>opportunity cost</strong> of unemployment is the goods and services that could have been produced if those workers were employed."
          ]
        }
      ]
    },
    {
      title: "Balance of Payments: Current Account",
      concepts: [
        {
          title: "Structure of the Current Account",
          points: [
            "The <strong>balance of payments</strong> is a record of all financial transactions between a country and the rest of the world.",
            "The <strong>current account</strong> records trade in goods, trade in services, primary income, and secondary income.",
            "<strong>Trade in goods</strong> (visible trade): Physical exports and imports — e.g. cars, oil, machinery. The UK typically runs a trade deficit in goods.",
            "<strong>Trade in services</strong> (invisible trade): Services exported and imported — e.g. financial services, tourism, consulting. The UK typically runs a trade surplus in services.",
            "<strong>Primary income</strong>: Income flows — wages of workers abroad and investment income (profits, dividends, interest from overseas assets).",
            "<strong>Secondary income</strong> (current transfers): Transfers with no exchange of goods/services — e.g. foreign aid, EU contributions, remittances.",
            "The <strong>current account balance</strong> = balance of trade in goods + balance of trade in services + primary income balance + secondary income balance."
          ]
        },
        {
          title: "Current Account Deficit",
          points: [
            "A <strong>current account deficit</strong> means the country is spending more on imports and transfers than it earns from exports and income.",
            "<strong>Causes</strong>: Strong domestic demand (sucking in imports), uncompetitive exports (high relative prices/costs), overvalued exchange rate, deindustrialisation, reliance on imported raw materials, low productivity.",
            "<strong>Consequences</strong>: May lead to depreciation of the currency, increased foreign ownership of domestic assets (to finance the deficit), potential loss of confidence from foreign investors.",
            "A deficit is financed by capital inflows — foreign investment, borrowing, or selling assets. This creates a surplus on the financial/capital account.",
            "A deficit is not necessarily a problem if it is caused by <strong>strong economic growth</strong> (imports of investment goods) and is easily financed."
          ]
        },
        {
          title: "Current Account Surplus",
          points: [
            "A <strong>current account surplus</strong> means the country earns more from exports and income than it spends on imports and transfers.",
            "<strong>Causes</strong>: Competitive exports, weak domestic demand, undervalued exchange rate, strong comparative advantage in certain sectors, high savings rates.",
            "<strong>Consequences</strong>: Accumulation of foreign assets, upward pressure on the exchange rate, may indicate weak domestic demand.",
            "Persistent surpluses can cause <strong>trade tensions</strong> — other countries may accuse the surplus country of unfair trade practices or currency manipulation.",
            "Countries like China and Germany have run persistent current account surpluses."
          ],
          examTip: "Evaluate whether a current account deficit is a problem — it depends on its size, cause, duration, and whether it can be sustainably financed. Context matters."
        }
      ]
    }
  ],

  notes: [
    {
      title: "GDP Essentials",
      points: [
        "GDP = total value of final goods and services produced within an economy in a year",
        "Real GDP adjusts for inflation (use this for growth comparisons); Nominal GDP does not",
        "GDP per capita = GDP / Population (better for living standards comparisons)",
        "PPP adjusts for cost of living differences between countries",
        "Three methods: Output (value added), Income (wages + rent + interest + profit), Expenditure (C+I+G+(X-M))",
        "All three methods should give the same figure in theory"
      ]
    },
    {
      title: "GDP Limitations",
      points: [
        "Ignores income distribution (inequality)",
        "Misses informal/shadow economy and non-market activities (housework, volunteering)",
        "Doesn't account for quality improvements or negative externalities",
        "Ignores leisure time and sustainability of growth",
        "HDI is an alternative combining GDP per capita, life expectancy, and education"
      ]
    },
    {
      title: "CPI and Inflation",
      points: [
        "CPI tracks price changes in a basket of ~700 goods, weighted by spending share",
        "Inflation rate = % change in CPI over 12 months",
        "CPI limitations: substitution bias, quality changes, not representative, excludes mortgage costs",
        "Demand-pull inflation: AD rises faster than AS (too much money chasing too few goods)",
        "Cost-push inflation: rising production costs shift SRAS left (can cause stagflation)",
        "Inflation harms those on fixed incomes, savers, and international competitiveness"
      ]
    },
    {
      title: "Deflation",
      points: [
        "Deflation = sustained fall in the general price level (negative inflation rate)",
        "Benign deflation from productivity gains (good); Malign deflation from falling AD (bad)",
        "Deflationary spiral: falling prices -> delayed spending -> less demand -> further price falls",
        "Deflation increases real debt burden and real interest rates",
        "Disinflation is different: it means the inflation rate is falling, not that prices are falling"
      ]
    },
    {
      title: "Unemployment",
      points: [
        "ILO definition: without work, actively seeking, available to start",
        "Claimant count: those claiming benefits (easy to measure, but underestimates)",
        "LFS: quarterly survey using ILO definition (internationally comparable, usually higher figure)",
        "Types: Frictional (between jobs), Structural (skills mismatch), Cyclical (demand-deficient), Seasonal",
        "Costs: lost output, lower tax revenue, higher benefit spending, hysteresis, social problems"
      ]
    },
    {
      title: "Current Account",
      points: [
        "Current account = trade in goods + trade in services + primary income + secondary income",
        "UK: typically deficit in goods, surplus in services",
        "Deficit causes: strong demand for imports, uncompetitive exports, overvalued exchange rate",
        "Surplus causes: competitive exports, weak domestic demand, undervalued exchange rate",
        "Deficits financed by capital/financial account surpluses (foreign investment inflows)",
        "Whether a deficit is a 'problem' depends on cause, size, and how it is financed"
      ]
    }
  ],

  diagrams: [
    {
      title: "CPI Basket of Goods",
      description: "Weighted components of the CPI basket showing relative importance of different spending categories",
      svg: `<svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="font-family: 'DM Sans', sans-serif;">
  <!-- Background -->
  <rect width="500" height="350" fill="transparent"/>

  <!-- Title -->
  <text x="250" y="25" text-anchor="middle" fill="#e8ecf5" font-size="15" font-weight="600">CPI Basket: Weighted Components</text>

  <!-- Horizontal bar chart -->
  <!-- Housing -->
  <text x="120" y="58" text-anchor="end" fill="#e8ecf5" font-size="11">Housing & Energy</text>
  <rect x="125" y="45" width="220" height="20" rx="3" fill="#059669" opacity="0.85"/>
  <text x="350" y="59" fill="#e8ecf5" font-size="11">22%</text>

  <!-- Transport -->
  <text x="120" y="88" text-anchor="end" fill="#e8ecf5" font-size="11">Transport</text>
  <rect x="125" y="75" width="150" height="20" rx="3" fill="#3b82f6" opacity="0.85"/>
  <text x="280" y="89" fill="#e8ecf5" font-size="11">15%</text>

  <!-- Food & Drink -->
  <text x="120" y="118" text-anchor="end" fill="#e8ecf5" font-size="11">Food & Drink</text>
  <rect x="125" y="105" width="120" height="20" rx="3" fill="#ef4444" opacity="0.85"/>
  <text x="250" y="119" fill="#e8ecf5" font-size="11">12%</text>

  <!-- Recreation -->
  <text x="120" y="148" text-anchor="end" fill="#e8ecf5" font-size="11">Recreation</text>
  <rect x="125" y="135" width="110" height="20" rx="3" fill="#f59e0b" opacity="0.85"/>
  <text x="240" y="149" fill="#e8ecf5" font-size="11">11%</text>

  <!-- Restaurants & Hotels -->
  <text x="120" y="178" text-anchor="end" fill="#e8ecf5" font-size="11">Restaurants</text>
  <rect x="125" y="165" width="90" height="20" rx="3" fill="#059669" opacity="0.65"/>
  <text x="220" y="179" fill="#e8ecf5" font-size="11">9%</text>

  <!-- Clothing -->
  <text x="120" y="208" text-anchor="end" fill="#e8ecf5" font-size="11">Clothing</text>
  <rect x="125" y="195" width="70" height="20" rx="3" fill="#3b82f6" opacity="0.65"/>
  <text x="200" y="209" fill="#e8ecf5" font-size="11">7%</text>

  <!-- Communication -->
  <text x="120" y="238" text-anchor="end" fill="#e8ecf5" font-size="11">Communication</text>
  <rect x="125" y="225" width="50" height="20" rx="3" fill="#ef4444" opacity="0.65"/>
  <text x="180" y="239" fill="#e8ecf5" font-size="11">5%</text>

  <!-- Health -->
  <text x="120" y="268" text-anchor="end" fill="#e8ecf5" font-size="11">Health</text>
  <rect x="125" y="255" width="40" height="20" rx="3" fill="#f59e0b" opacity="0.65"/>
  <text x="170" y="269" fill="#e8ecf5" font-size="11">4%</text>

  <!-- Other -->
  <text x="120" y="298" text-anchor="end" fill="#e8ecf5" font-size="11">Other</text>
  <rect x="125" y="285" width="150" height="20" rx="3" fill="#8b5cf6" opacity="0.65"/>
  <text x="280" y="299" fill="#e8ecf5" font-size="11">15%</text>

  <!-- Note -->
  <text x="250" y="335" text-anchor="middle" fill="#e8ecf5" font-size="10" opacity="0.7">Approximate weights — updated annually by ONS</text>
</svg>`,
      checklist: [
        "Understand that CPI uses a weighted basket — not all items are equally important",
        "Know that housing/energy has the largest weight in the UK CPI",
        "Remember weights are updated annually to reflect changing spending patterns",
        "Be able to explain why a large price rise in a low-weighted item has little effect on CPI"
      ]
    },
    {
      title: "Types of Unemployment",
      description: "Classification of unemployment types with their key characteristics and typical policy responses",
      svg: `<svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" style="font-family: 'DM Sans', sans-serif;">
  <rect width="500" height="350" fill="transparent"/>

  <!-- Title -->
  <text x="250" y="25" text-anchor="middle" fill="#e8ecf5" font-size="15" font-weight="600">Types of Unemployment</text>

  <!-- Frictional -->
  <rect x="15" y="45" width="225" height="120" rx="8" fill="#059669" opacity="0.15" stroke="#059669" stroke-width="1.5"/>
  <text x="127" y="65" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">Frictional</text>
  <text x="25" y="83" fill="#e8ecf5" font-size="10">Short-term, between jobs</text>
  <text x="25" y="97" fill="#e8ecf5" font-size="10">Voluntary &amp; unavoidable</text>
  <text x="25" y="111" fill="#e8ecf5" font-size="10">Information gaps in labour market</text>
  <text x="25" y="130" fill="#e8ecf5" font-size="9" opacity="0.7">Policy: Better job matching,</text>
  <text x="25" y="142" fill="#e8ecf5" font-size="9" opacity="0.7">improve information (Job Centres)</text>
  <line x1="25" y1="155" x2="230" y2="155" stroke="#059669" stroke-width="0.5" opacity="0.5"/>
  <text x="127" y="162" text-anchor="middle" fill="#059669" font-size="9">Duration: Weeks</text>

  <!-- Structural -->
  <rect x="260" y="45" width="225" height="120" rx="8" fill="#ef4444" opacity="0.15" stroke="#ef4444" stroke-width="1.5"/>
  <text x="372" y="65" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="600">Structural</text>
  <text x="270" y="83" fill="#e8ecf5" font-size="10">Skills mismatch with available jobs</text>
  <text x="270" y="97" fill="#e8ecf5" font-size="10">Caused by industrial change</text>
  <text x="270" y="111" fill="#e8ecf5" font-size="10">Occupational/geographical immobility</text>
  <text x="270" y="130" fill="#e8ecf5" font-size="9" opacity="0.7">Policy: Retraining, education,</text>
  <text x="270" y="142" fill="#e8ecf5" font-size="9" opacity="0.7">subsidise relocation, apprenticeships</text>
  <line x1="270" y1="155" x2="475" y2="155" stroke="#ef4444" stroke-width="0.5" opacity="0.5"/>
  <text x="372" y="162" text-anchor="middle" fill="#ef4444" font-size="9">Duration: Months to Years</text>

  <!-- Cyclical -->
  <rect x="15" y="185" width="225" height="120" rx="8" fill="#3b82f6" opacity="0.15" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="127" y="205" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="600">Cyclical (Demand-Deficient)</text>
  <text x="25" y="223" fill="#e8ecf5" font-size="10">Caused by fall in AD / recession</text>
  <text x="25" y="237" fill="#e8ecf5" font-size="10">Firms cut output and lay off workers</text>
  <text x="25" y="251" fill="#e8ecf5" font-size="10">Most significant in recessions</text>
  <text x="25" y="270" fill="#e8ecf5" font-size="9" opacity="0.7">Policy: Expansionary fiscal/monetary</text>
  <text x="25" y="282" fill="#e8ecf5" font-size="9" opacity="0.7">policy to boost AD</text>
  <line x1="25" y1="295" x2="230" y2="295" stroke="#3b82f6" stroke-width="0.5" opacity="0.5"/>
  <text x="127" y="302" text-anchor="middle" fill="#3b82f6" font-size="9">Duration: Linked to business cycle</text>

  <!-- Seasonal -->
  <rect x="260" y="185" width="225" height="120" rx="8" fill="#f59e0b" opacity="0.15" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="372" y="205" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="600">Seasonal</text>
  <text x="270" y="223" fill="#e8ecf5" font-size="10">Predictable, time-of-year pattern</text>
  <text x="270" y="237" fill="#e8ecf5" font-size="10">Tourism, agriculture, retail</text>
  <text x="270" y="251" fill="#e8ecf5" font-size="10">Data often seasonally adjusted</text>
  <text x="270" y="270" fill="#e8ecf5" font-size="9" opacity="0.7">Policy: Diversify local economy,</text>
  <text x="270" y="282" fill="#e8ecf5" font-size="9" opacity="0.7">temporary work schemes</text>
  <line x1="270" y1="295" x2="475" y2="295" stroke="#f59e0b" stroke-width="0.5" opacity="0.5"/>
  <text x="372" y="302" text-anchor="middle" fill="#f59e0b" font-size="9">Duration: Predictable weeks/months</text>

  <!-- Footer -->
  <text x="250" y="340" text-anchor="middle" fill="#e8ecf5" font-size="10" opacity="0.7">The Natural Rate of Unemployment = Frictional + Structural + Seasonal (exists even at full employment)</text>
</svg>`,
      checklist: [
        "Correctly identify and define each type of unemployment",
        "Link cyclical unemployment to changes in AD and the business cycle",
        "Explain that structural unemployment requires supply-side policies, not just demand management",
        "Know that the natural rate of unemployment exists even when the economy is at 'full employment'",
        "Be able to recommend appropriate policies for each type"
      ]
    }
  ],

  flashcards: [
    {
      front: "What is GDP?",
      back: "The total value of all <strong>final goods and services</strong> produced within an economy in a given time period (usually one year). It measures the output of the economy."
    },
    {
      front: "What is the difference between real GDP and nominal GDP?",
      back: "<strong>Nominal GDP</strong> is measured at current prices (not adjusted for inflation). <strong>Real GDP</strong> is adjusted for inflation using a base year, so it measures actual changes in the volume of output."
    },
    {
      front: "What is PPP and why is it used?",
      back: "<strong>Purchasing Power Parity (PPP)</strong> adjusts GDP figures to account for differences in the cost of living between countries. It gives a more accurate comparison of living standards than using market exchange rates."
    },
    {
      front: "State the formula for GDP using the expenditure method.",
      back: "<strong>GDP = C + I + G + (X - M)</strong><br/>C = Consumption, I = Investment, G = Government spending, X = Exports, M = Imports"
    },
    {
      front: "Give three limitations of GDP as a measure of living standards.",
      back: "1. <strong>Income distribution</strong> — GDP per capita is an average; it ignores inequality.<br/>2. <strong>Shadow economy</strong> — unrecorded transactions are excluded.<br/>3. <strong>Negative externalities</strong> — pollution and environmental damage increase GDP but reduce welfare."
    },
    {
      front: "How is the CPI calculated?",
      back: "A representative <strong>basket of ~700 goods</strong> is selected. Each item is given a <strong>weight</strong> based on its share of household spending. Prices are collected monthly. The <strong>weighted average price change</strong> gives the CPI figure."
    },
    {
      front: "What is demand-pull inflation?",
      back: "Inflation caused when <strong>aggregate demand rises faster than aggregate supply</strong> can respond — 'too much money chasing too few goods'. Shown by a rightward shift of the AD curve. Associated with economic booms."
    },
    {
      front: "What is cost-push inflation?",
      back: "Inflation caused by <strong>rising costs of production</strong> (e.g. oil prices, wages, import costs). Shown by a leftward shift of SRAS. Can cause <strong>stagflation</strong> — rising prices with falling output."
    },
    {
      front: "What is a deflationary spiral?",
      back: "A vicious cycle: falling prices cause consumers to <strong>delay purchases</strong> (expecting further falls), reducing demand, causing firms to cut prices further, leading to falling output and rising unemployment."
    },
    {
      front: "Name and define the four types of unemployment.",
      back: "1. <strong>Frictional</strong>: Short-term, between jobs.<br/>2. <strong>Structural</strong>: Skills mismatch due to industrial change.<br/>3. <strong>Cyclical</strong>: Caused by fall in AD during recession.<br/>4. <strong>Seasonal</strong>: Predictable, linked to time of year."
    },
    {
      front: "What is the ILO definition of unemployment?",
      back: "A person is unemployed if they are: <strong>without a job</strong>, <strong>actively seeking work</strong>, and <strong>available to start work</strong> within two weeks. This is used by the Labour Force Survey."
    },
    {
      front: "What are the four components of the current account?",
      back: "1. <strong>Trade in goods</strong> (visible trade)<br/>2. <strong>Trade in services</strong> (invisible trade)<br/>3. <strong>Primary income</strong> (investment income, wages from abroad)<br/>4. <strong>Secondary income</strong> (transfers — aid, remittances)"
    },
    {
      front: "What causes a current account deficit?",
      back: "A country spending more on imports and transfers than it earns from exports and income. Causes include: <strong>strong domestic demand</strong>, <strong>uncompetitive exports</strong>, <strong>overvalued exchange rate</strong>, low productivity, deindustrialisation."
    },
    {
      front: "What is hysteresis in the context of unemployment?",
      back: "The idea that long-term unemployment becomes <strong>self-perpetuating</strong>: workers lose skills and motivation, becoming less employable over time. This can cause the <strong>natural rate of unemployment to rise</strong> permanently."
    },
    {
      front: "What is the difference between deflation and disinflation?",
      back: "<strong>Deflation</strong> is a sustained fall in the general price level (negative inflation rate). <strong>Disinflation</strong> is a fall in the rate of inflation (e.g. from 5% to 2%) — prices are still rising, just more slowly."
    }
  ],

  quiz: [
    {
      question: "Which of the following is NOT included in the measurement of GDP?",
      options: [
        "Government spending on education",
        "Transfer payments such as pensions",
        "Investment in new machinery by firms",
        "Exports of financial services"
      ],
      correctIndex: 1,
      explanation: "Transfer payments (pensions, benefits) are NOT included in GDP because they do not represent new production of goods or services — they are simply redistribution of income. Government spending on education, investment, and exports all represent actual output and are counted."
    },
    {
      question: "If nominal GDP rises from $500bn to $530bn while the GDP deflator increases from 100 to 106, what is the approximate real GDP growth?",
      options: [
        "6%",
        "3%",
        "0%",
        "12%"
      ],
      correctIndex: 2,
      explanation: "Nominal GDP growth is (530-500)/500 = 6%. The GDP deflator rose from 100 to 106, meaning inflation is 6%. Real GDP = Nominal GDP / Deflator x 100 = 530/106 x 100 = $500bn. Since real GDP is unchanged from $500bn, real GDP growth is approximately 0%. The key insight: if nominal GDP and prices both rise by the same percentage, there has been no real increase in output."
    },
    {
      question: "A sustained fall in the general price level caused by a collapse in aggregate demand is best described as:",
      options: [
        "Disinflation",
        "Benign deflation",
        "Malign deflation",
        "Cost-push deflation"
      ],
      correctIndex: 2,
      explanation: "Malign deflation is caused by a fall in aggregate demand and is associated with recession, rising unemployment, and falling output. Benign deflation is caused by supply-side improvements (productivity gains). Disinflation is a falling rate of inflation, not falling prices."
    },
    {
      question: "The CPI is likely to overstate the true rate of inflation because:",
      options: [
        "It includes mortgage interest payments",
        "It does not account for consumers switching to cheaper substitutes when prices rise",
        "It uses the claimant count to weight items",
        "It is only calculated once a year"
      ],
      correctIndex: 1,
      explanation: "Substitution bias is a key limitation of CPI. When prices of certain goods rise, consumers switch to cheaper alternatives — but the CPI basket is fixed, so it continues to measure the higher-priced items, overstating the actual cost of living increase. CPI does NOT include mortgage interest payments (that's CPIH), is calculated monthly, and uses household spending data for weights."
    },
    {
      question: "A coal miner who lost his job because the coal industry closed and lacks the skills for new jobs in the technology sector is experiencing:",
      options: [
        "Frictional unemployment",
        "Cyclical unemployment",
        "Structural unemployment",
        "Seasonal unemployment"
      ],
      correctIndex: 2,
      explanation: "This is structural unemployment — there is a mismatch between the worker's skills and the skills demanded by available jobs. It results from long-term changes in the structure of the economy (decline of coal mining, growth of tech sector). The worker needs retraining. Cyclical unemployment would be caused by a fall in AD; frictional would be short-term between jobs."
    },
    {
      question: "Which of the following would cause cost-push inflation?",
      options: [
        "An increase in consumer confidence leading to higher spending",
        "A cut in income tax rates",
        "A sharp rise in global oil prices",
        "An increase in government spending on infrastructure"
      ],
      correctIndex: 2,
      explanation: "A rise in oil prices increases firms' production costs, which shifts SRAS to the left, causing cost-push inflation. The other options (higher consumer confidence, tax cuts, increased government spending) would all increase aggregate demand, potentially causing demand-pull inflation rather than cost-push."
    },
    {
      question: "The UK's current account deficit is MOST likely to worsen if:",
      options: [
        "The pound depreciates against other currencies",
        "UK inflation is consistently higher than its trading partners",
        "The UK government reduces spending on imports",
        "UK productivity rises faster than in competitor countries"
      ],
      correctIndex: 1,
      explanation: "If UK inflation is consistently higher than trading partners, UK exports become relatively more expensive (less competitive) and imports become relatively cheaper. This worsens the trade balance and the current account. A depreciation would make exports cheaper and imports dearer (improving the current account). Rising productivity would improve competitiveness."
    },
    {
      question: "The Labour Force Survey typically gives a HIGHER unemployment figure than the Claimant Count because:",
      options: [
        "It uses a smaller sample size",
        "It includes people seeking work who do not claim benefits",
        "It only counts those claiming Jobseeker's Allowance",
        "It measures underemployment rather than unemployment"
      ],
      correctIndex: 1,
      explanation: "The LFS uses the ILO definition (without work, seeking work, available to start) and includes everyone meeting these criteria — even if they are not eligible for or not claiming benefits. The Claimant Count only counts those actually claiming unemployment-related benefits, which excludes many unemployed people (e.g. those with savings above the threshold)."
    },
    {
      question: "Which component of the UK's current account is typically in surplus?",
      options: [
        "Trade in goods",
        "Trade in services",
        "Secondary income",
        "All components are typically in deficit"
      ],
      correctIndex: 1,
      explanation: "The UK typically runs a surplus on trade in services, particularly due to its strong financial services sector (the City of London), as well as consulting, education, and insurance. The UK usually runs a deficit on trade in goods, as it imports more physical goods than it exports."
    },
    {
      question: "An economy experiencing stagflation is characterised by:",
      options: [
        "High economic growth and low inflation",
        "Rising unemployment and falling prices",
        "Rising prices, falling output, and rising unemployment",
        "Low unemployment and rapid GDP growth"
      ],
      correctIndex: 2,
      explanation: "Stagflation is the combination of stagnation (falling output and rising unemployment) with inflation (rising prices). It is typically caused by cost-push factors (e.g. an oil price shock) that shift SRAS to the left — simultaneously raising the price level and reducing real output."
    }
  ]
};
