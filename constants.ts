import { PageContent } from './types';

export const APP_TITLE = "The Land Flipper’s Tax Reduction Guide";
export const SUBTITLE = "Strategic Tax Planning for High-Volume Real Estate Investors";
export const DISCLAIMER = "This document is for educational purposes only and does not constitute tax, legal, or financial advice. Strategies discussed herein should be reviewed by a qualified CPA. Market conditions and tax laws are subject to change.";

export const PAGES: PageContent[] = [
  {
    id: 1,
    title: APP_TITLE,
    subtitle: SUBTITLE,
    content: [
      "Land investing is one of the simplest real estate models, yet taxes become complicated very quickly once you begin operating as a real business. Most people think taxes only matter at the end of the year, but the truth is that taxes begin the moment you make your first offer. Every decision you make, including how you track expenses, how you categorize property, how you document seller interactions, and how you plan your bookkeeping workflow, influences your final tax bill months later.",
      "The most successful land investors adopt a mindset of structure and clarity. They build simple systems early on, even while working on their first few deals. These systems grow with them and often reduce stress because there are no surprises when tax season arrives. You do not need to become an accountant to benefit from smart tax planning. You simply need to understand the rules, keep clean records, and operate like a real business."
    ],
    isDark: true
  },
  {
    id: 2,
    title: "How Land Flipping Is Usually Taxed",
    content: [
      "The first key is how the IRS views the activity. If you buy land specifically to resell to customers, you are usually treated as a real estate dealer rather than a passive investor.",
      {
        type: 'section',
        title: "Investor vs. Dealer Classification",
        body: "Dealers hold property as inventory and profits are generally taxed as ordinary income, not long term capital gains."
      },
      {
        type: 'list',
        items: [
          "Investor Status: Buys and holds property mainly for appreciation or rent. Sells occasionally.",
          "Dealer Status: Buys property primarily to resell to customers. Repeated, ongoing activity.",
        ]
      },
      "For most active land flippers, the IRS will see you as a dealer. That means your land is usually inventory, not an investment asset, and profit from flips is ordinary business income.",
      "The smart move is not to try to “trick” the IRS into seeing flips as long term investments. Instead, accept that most flips are ordinary income, then become very intentional about how you track Cost of Goods Sold (COGS) and deduct ordinary and necessary business expenses.",
      "When the IRS determines whether you are a dealer, the agency studies your pattern of behavior. Frequency of purchase, speed of resale, and the presence of marketing activity all signal dealer status. It is normal for land flippers to fall into this category because the business model relies on consistent sourcing and reselling. What matters is not avoiding the label but handling it correctly.",
      "It is also important to understand that dealer classification does not eliminate the benefits of business deductions. In fact, it unlocks many of them. Dealers can deduct ordinary and necessary expenses, which can significantly reduce the amount of profit that is subject to tax. These deductions work only when you track expenses properly, which is why bookkeeping is not optional in a land business."
    ]
  },
  {
    id: 3,
    title: "Strategy 1 – Using Dealer vs Investor Rules",
    content: [
      "Even though most flips will be dealer property, there are still important distinctions you can use.",
      {
        type: 'section',
        title: "1. Separate “flips” from genuine long term holds",
        body: "Some land investors keep two “buckets:” Inventory bucket (parcels you intend to flip quickly) and Investment bucket (parcels you truly hold for appreciation or long term strategy)."
      },
      "Property held for long term investment, with fewer sales, sometimes qualifies as investment property that may receive capital gains treatment when sold.",
      {
        type: 'section',
        title: "2. Understand what dealer status removes",
        body: "When a property is dealer inventory, gains are taxed as ordinary business income and some popular tax tools, like certain Section 1031 exchanges, are more limited."
      },
      "Knowing that, land flippers can plan from day one: What is truly a flip? What is a long term hold?",
      "Many investors create a long term hold category for parcels that have unique value. This can include land in an area with strong future growth, land with timber value, land that may appreciate due to new infrastructure, or land that is purchased at such a discount that its long term potential outweighs a quick flip. Keeping these parcels separate allows more strategic tax planning.",
      "Always remember that the IRS looks at intent based on actions. If your long term hold parcel is marketed aggressively and listed for quick resale, it no longer fits the profile of an investment property. If you truly want a parcel to qualify for investment treatment, respect the long horizon and treat the property differently from your normal inventory."
    ]
  },
  {
    id: 4,
    title: "Strategy 2 – Tracking Cost of Goods Sold",
    content: [
      "For active flippers, land is usually inventory. When you sell inventory, you do not just pay tax on the gross sale price. You pay tax on:",
      "Gross income from a flip = Sale price − Cost of Goods Sold (COGS)",
      {
        type: 'list',
        items: [
          "Purchase price of the parcel",
          "Closing costs tied directly to acquisition",
          "Listing or selling fees",
          "Certain marketing and selling expenses tied to specific parcels"
        ]
      },
      "When you sell, your COGS for that flip reduces your taxable profit. Many beginners only track the purchase price and miss legitimate deductions. Experienced flippers use a system that tags every parcel and every cost to that parcel as inventory.",
      "Cost of Goods Sold is more important than most new investors realize. Beginners often track only the purchase price. They forget about closing fees, document preparation costs, recording fees, surveys, and other small expenses. When these costs are not tracked, the result is a higher taxable profit than you actually earned.",
      "To manage COGS effectively, use a simple parcel ledger. Each time you spend money related to a parcel, record it immediately. This includes any cost required to acquire, prepare, or directly sell that parcel. Over time, you will see that COGS becomes one of the most powerful tools for reducing taxable income, especially when flipping at volume."
    ]
  },
  {
    id: 5,
    title: "Strategy 3 – Section 162 Expenses",
    content: [
      "Once you are running a land business with dealer property, Section 162 of the Internal Revenue Code becomes vital.",
      "Section 162 allows a deduction for all “ordinary and necessary” expenses paid or incurred during the year in carrying on a trade or business.",
      {
        type: 'list',
        items: [
          "Direct mail costs for seller leads",
          "List providers and data services",
          "CRM and pipeline software",
          "AI tools (including subscriptions used primarily for business)",
          "Professional fees (bookkeeper, CPA, attorney)",
          "Education directly related to improving your business"
        ]
      },
      "Many land investors miss tax savings simply because they do not treat themselves like a real business. A clear practice is to use a dedicated business bank account and categorize every expense monthly.",
      "Section 162 is one of the most important parts of the tax code for land businesses. It allows you to deduct any expense that is both ordinary and necessary for your trade. The definition is broad, but it is not limitless. The IRS expects you to justify that the expense directly supports your business activity.",
      "Examples include software used for deal analysis, skip tracing tools, CRM systems, professional memberships, and county data subscriptions. If an expense helps you generate leads, evaluate deals, communicate with sellers, or close transactions, it likely falls under Section 162.",
      "Good recordkeeping is essential. Save digital copies of invoices, monthly subscription receipts, and contracts. Store these documents in a simple folder structure that you update weekly or monthly. Doing this consistently allows a CPA to apply Section 162 to its fullest potential."
    ]
  },
  {
    id: 6,
    title: "Strategy 4 – Mileage & Site Visit Deductions",
    content: [
      "Land investing often involves driving: to inspect parcels, meet surveyors, visit county offices, or meet notaries.",
      "If you are self-employed and using a vehicle for business, one common method is using the standard mileage rate.",
      {
        type: 'section',
        title: "The Calculation",
        body: "For 2025, the IRS standard mileage rate for business use is 70 cents per mile. If you drive 1,000 business miles, that is a $700 potential deduction."
      },
      "You must track business miles separately from personal miles. You generally need records that show date, destination, purpose, and miles driven. Savvy investors use an app or a simple spreadsheet to log business travel.",
      "Mileage deductions help many land investors offset the cost of travel. Even if you prefer to operate virtually, there will be times when visiting a county office, meeting a notary, or inspecting access roads becomes necessary. These trips count as real business travel when they are directly related to your land operations.",
      "Using the standard mileage rate simplifies everything. Instead of tracking fuel, maintenance, and depreciation, you track miles only. The key is keeping a clear log. A short note with the date, purpose, and miles traveled is enough to support the deduction. Over a year, even modest travel adds up and creates a meaningful tax savings."
    ]
  },
  {
    id: 7,
    title: "Strategy 5 – Deducting Tools & AI",
    content: [
      "Modern land investors rarely run their businesses with pen and paper. Under Section 162, many tools are deductible as ordinary and necessary business expenses.",
      {
        type: 'list',
        items: [
          "Data providers and list services",
          "Skip tracing tools",
          "Mapping and GIS tools",
          "CRM systems",
          "AI tools for valuation and marketing"
        ]
      },
      "What matters is that the primary purpose is your land business, you keep records showing the cost, and you treat these expenses as business expenses in your bookkeeping.",
      "Run every land related tool or subscription through your business accounts and tag them as “Software” or “Tools”.",
      "Business tools and software have become essential to modern land investing. Many investors rely on AI tools to speed up research, improve listing descriptions, analyze county data, or prepare market summaries. When these tools are used primarily for business purposes, they often qualify as deductible expenses.",
      "You do not need expensive software to benefit from these deductions. Even simple tools like cloud storage or productivity apps count when they support your land business. The most important step is consistency. Pay for business tools using your business account and document the purpose of each tool. This creates a clean trail that is easy for a CPA to follow."
    ]
  },
  {
    id: 8,
    title: "Strategy 6 – S Corp Election",
    content: [
      "As a land business grows, some investors choose to move from a simple sole proprietorship to an LLC taxed as an S corporation.",
      "In a standard setup, all net profit is subject to self-employment tax. In an S corporation, owners pay themselves a reasonable salary (subject to payroll taxes), but additional profit may be distributed as dividends (not subject to self-employment tax).",
      {
        type: 'section',
        title: "Reasonable Compensation",
        body: "The salary you pay yourself must be similar to what an unrelated employer would pay for the same role. You cannot simply set your salary to one dollar."
      },
      "This strategy has complexity (payroll, filings), but as profits scale, it is a key discussion to have with a CPA.",
      "The S corporation election is one of the most strategic moves a land investor can make once the business becomes consistently profitable. It does not change how the business operates on a daily basis, but it changes how you are taxed. The key advantage is the division between reasonable salary and business profit. Reasonable salary is subject to payroll taxes, while business profit may be distributed without those taxes.",
      "This strategy requires guidance from a professional because the IRS expects accuracy. You must set a fair salary based on the kind of work you perform and the typical pay for similar roles. A good CPA will help you analyze your workload, revenue, and profit so the salary structure is defensible if questioned."
    ]
  },
  {
    id: 9,
    title: "Recordkeeping Systems",
    content: [
      "All these strategies rely on one thing: clean records. You do not need a complex system. You need a simple system you consistently use.",
      {
        type: 'list',
        items: [
          "1. Separate bank account and card for all business transactions.",
          "2. Parcel ledger: Purchase price, county, parcel number, all COGS, and sale price.",
          "3. Expense categories: Marketing, closing costs, software, travel, professional services.",
          "4. Mileage log: Date, destination, purpose, miles.",
          "5. Digital document storage: Organized by parcel or year."
        ]
      },
      "Without records, most of the strategies in this guide collapse back into guesswork. Clean records allow a CPA to apply Section 162, COGS, and S corp planning correctly.",
      "A recordkeeping system does not need to be complex to be effective. What matters is that it is complete and consistent. Start with a dedicated business bank account. This single step instantly separates personal and business finances and reduces confusion during tax preparation.",
      "Create a folder for each parcel and store all related documents inside it. This includes photographs, receipts, emails, contracts, and marketing materials. The more organized your files, the easier it becomes to understand each parcel’s profit, COGS, and timeline. An organized system also lets you scale quickly because you can delegate tasks to a bookkeeper or assistant."
    ]
  },
  {
    id: 10,
    title: "Common Mistakes",
    content: [
      "Here are patterns professionals see over and over:",
      {
        type: 'list',
        items: [
          "Treating the land business like a hobby (mixing funds).",
          "Ignoring dealer vs investor realities (assuming all gains are capital).",
          "Missing COGS and fees (only tracking purchase price).",
          "No mileage tracking (claiming no vehicle expense).",
          "Waiting too long to talk to a CPA (scrambling at the last minute)."
        ]
      },
      "A short conversation with a real estate-savvy CPA once or twice a year, backed by solid records, can often save more than the cost of the call.",
      "Another common mistake is failing to keep an updated income and expense summary. Many new investors wait until tax season to review their numbers. This leads to stress, missed deductions, and inaccurate filings. Updating your records every week or every month prevents these problems.",
      "Professional land investors also track their deals in a pipeline format. They know which parcels are under contract, which have been listed, which are pending, and which are sold. This level of visibility helps them estimate future income and stay ahead of tax obligations. It also helps them plan for quarterly estimated taxes when needed."
    ]
  },
  {
    id: 11,
    title: "Questions To Ask Your CPA",
    content: [
      "You can bring this guide to a professional and ask targeted questions instead of starting from zero.",
      {
        type: 'section',
        title: "Strategic Questions",
        body: "“Given how often I buy and sell, would the IRS likely treat me as a dealer? Are there parcels that qualify as investment property?”"
      },
      {
        type: 'section',
        title: "Deduction Questions",
        body: "“Can you help me confirm which costs are inventory/COGS? Which subscriptions qualify as Section 162 expenses? What is the best way to track mileage?”"
      },
      {
        type: 'section',
        title: "Structure Questions",
        body: "“At what profit level would you consider an S corporation election? What would a reasonable salary range look like for me?”"
      },
      "When speaking with a CPA, never assume they understand the land flipping business model. Many professionals are familiar with rental real estate, but land investing is a different category. Be prepared to explain your deal flow, how quickly you resell property, how you source leads, and how you document each transaction. The more clarity you provide, the better advice you receive.",
      "A good CPA will also help you explore retirement contributions, optimized bookkeeping systems, and long term entity strategy. These additional topics are usually not discussed in basic tax guides, but they matter when your profit grows and your business becomes more complex."
    ]
  },
  {
    id: 12,
    title: "Putting It All Together",
    content: [
      "Here is how a serious land flipper applies these ideas in real life:",
      {
        type: 'list',
        items: [
          "Accept dealer status for flips.",
          "Build a simple, real business structure (banking, bookkeeping).",
          "Use tax rules: Track COGS, deduct Section 162 expenses, track mileage.",
          "Plan as you grow: Revisit S corp timing.",
          "Work with professionals: Bring clean records."
        ]
      },
      {
        type: 'section',
        title: "Conclusion",
        body: "Over time, these steps can easily add up to 10 to 20 percent more after-tax profit compared to a beginner. None of this replaces professional advice, but it gives you the language to approach your business like a serious operator."
      },
      "The long term advantage of strong tax planning is stability. When you understand how your income is taxed, how your expenses reduce taxable profit, and how to manage your business structure, you build a foundation that supports growth. You can make offers confidently, plan your marketing budget, and scale your deal flow without fear of hidden tax surprises.",
      "Remember that wealth in land investing comes not only from buying and selling property but also from keeping more of what you earn. Taxes are one of the largest costs in any business. Reducing that cost legally and intelligently creates long term financial leverage that compounds with every deal you complete."
    ]
  }
];

export const SOURCES = [
  "IRS Publication 544, “Sales and Other Dispositions of Assets”",
  "26 U.S. Code § 162 – “Trade or business expenses”",
  "IRS news release and Notice 2025-5 on 2025 standard mileage rates",
  "IRS guidance on S corporation shareholder compensation",
  "Kiplinger & Taxpayer Advocate Service resources"
];