// Fictional product used purely for portfolio demonstration purposes.
// "Pulsecraft" is not a real product; all features, names, copy, people and data below are invented.

const PRODUCT = {
  name: "Pulsecraft",
  tagline: "Customer feedback & engagement analytics for B2B teams",
};

const PERSONAS = {
  sales: {
    key: "sales",
    icon: "💼",
    title: "Sales",
    blurb: "I want to know how to sell Pulsecraft features",
  },
  cs: {
    key: "cs",
    icon: "🛠️",
    title: "Customer Success",
    blurb: "I want to know how Pulsecraft features work",
  },
};

const MODULES = [
  {
    id: "feedback-inbox",
    title: "Feedback Inbox",
    icon: "📥",
    description: "A unified inbox that pulls in customer feedback from support tickets, surveys, reviews and social mentions into one prioritized queue.",
    personaHook: {
      sales: "Focus: positioning against single-channel competitors and objection handling.",
      cs: "Focus: how prioritization works and how to onboard a new account.",
    },
    questions: [
      {
        q: "A prospect says: \"We already use our helpdesk's native inbox — why do we need Feedback Inbox?\" What's the best response?",
        options: [
          "Helpdesk inboxes are being phased out industry-wide, so this is future-proofing",
          "Feedback Inbox replaces the helpdesk entirely, so they can cancel that tool",
          "Feedback Inbox pulls in support tickets alongside surveys, reviews and social mentions, giving one prioritized view a helpdesk alone can't",
          "There's no real difference — it comes down to preference",
        ],
        answer: 2,
        explanation: "Feedback Inbox isn't a helpdesk replacement — it's a layer that aggregates signal across channels a helpdesk never sees (reviews, social, surveys), which is the actual differentiator to lead with.",
        sourceLabel: "Pulsecraft Playbook — Feedback Inbox vs. native helpdesk inboxes",
      },
      {
        q: "Which persona benefits most from Feedback Inbox's prioritization logic?",
        options: [
          "Finance teams reconciling invoices",
          "Product teams triaging what to act on first",
          "Legal teams reviewing contracts",
          "IT teams managing server uptime",
        ],
        answer: 1,
        explanation: "Prioritization logic surfaces the feedback most worth acting on — that's squarely a product management workflow, not finance, legal or IT.",
        sourceLabel: "Pulsecraft Playbook — Who buys Feedback Inbox",
      },
      {
        q: "How would you position Feedback Inbox against a competitor that only supports survey data?",
        options: [
          "Price is the only differentiator",
          "Pulsecraft aggregates more channels, giving a fuller picture of customer sentiment",
          "There is no meaningful difference",
          "Survey-only tools are always better for enterprise",
        ],
        answer: 1,
        explanation: "Channel breadth is the core wedge against survey-only tools: a single-channel view structurally misses feedback that shows up elsewhere (tickets, reviews, social).",
        sourceLabel: "Pulsecraft Playbook — Competitive positioning",
      },
    ],
  },
  {
    id: "sentiment-radar",
    title: "Sentiment Radar",
    icon: "📡",
    description: "AI-driven sentiment scoring that flags at-risk accounts before churn signals show up in usage data.",
    personaHook: {
      sales: "Focus: framing this as a revenue-protection tool for CS leadership.",
      cs: "Focus: how scores are calculated and how to act on an alert.",
    },
    questions: [
      {
        q: "What problem does Sentiment Radar primarily solve?",
        options: [
          "It generates marketing copy automatically",
          "It surfaces early churn risk signals from qualitative feedback",
          "It schedules customer meetings",
          "It manages billing cycles",
        ],
        answer: 1,
        explanation: "The core job is early warning: catching dissatisfaction in qualitative feedback before it shows up as a hard usage-drop metric.",
        sourceLabel: "Pulsecraft Playbook — Sentiment Radar overview",
      },
      {
        q: "In a sales conversation, how should Sentiment Radar be framed to a VP of Customer Success?",
        options: [
          "As a nice-to-have dashboard with no clear ROI",
          "As an early-warning system that protects revenue by catching dissatisfaction before renewal",
          "As a replacement for the entire CS team",
          "As a tool only useful for post-mortems after churn happens",
        ],
        answer: 1,
        explanation: "VP-level buyers respond to revenue framing — \"catch it before renewal\" ties the feature directly to retained ARR, not just a dashboard nicety.",
        sourceLabel: "Pulsecraft Playbook — Talking to CS leadership",
      },
      {
        q: "What is a key proof point to use when positioning Sentiment Radar?",
        options: [
          "It requires no training data to function",
          "It correlates sentiment trends with downstream account health outcomes",
          "It only analyzes star ratings",
          "It cannot integrate with existing support tools",
        ],
        answer: 1,
        explanation: "The credible proof point is the correlation between sentiment trend lines and actual account health outcomes — that's what makes the score trustworthy, not the absence of training data.",
        sourceLabel: "Pulsecraft Playbook — Proof points",
      },
    ],
  },
  {
    id: "journey-maps",
    title: "Journey Maps",
    icon: "🗺️",
    description: "Visual mapping of the customer lifecycle, highlighting friction points across onboarding, adoption and renewal.",
    personaHook: {
      sales: "Focus: identifying the right champion and demoing friction points.",
      cs: "Focus: using Journey Maps during onboarding reviews.",
    },
    questions: [
      {
        q: "What's the core use case for Journey Maps?",
        options: [
          "Tracking employee onboarding internally",
          "Visualizing where customers get stuck across their lifecycle",
          "Managing a company's travel expenses",
          "Replacing a company's website analytics tool",
        ],
        answer: 1,
        explanation: "Journey Maps exist to expose friction points across the customer lifecycle — onboarding, adoption, renewal — not internal ops or generic web analytics.",
        sourceLabel: "Pulsecraft Playbook — Journey Maps overview",
      },
      {
        q: "Which stakeholder is the best champion for Journey Maps in a deal?",
        options: [
          "Head of Customer Success or Customer Experience",
          "Head of Facilities",
          "Payroll administrator",
          "Office manager",
        ],
        answer: 0,
        explanation: "Journey Maps map directly onto the responsibilities of a CS/CX leader, making them the natural internal champion.",
        sourceLabel: "Pulsecraft Playbook — Finding your champion",
      },
      {
        q: "How should Journey Maps be differentiated from a generic analytics dashboard?",
        options: [
          "It has more chart types",
          "It's purpose-built to tie friction points directly to lifecycle stages, not just raw metrics",
          "It costs less, which is the only differentiator",
          "It cannot be customized",
        ],
        answer: 1,
        explanation: "The differentiator is structural, not cosmetic: friction is tied explicitly to lifecycle stage, which a generic metrics dashboard doesn't do out of the box.",
        sourceLabel: "Pulsecraft Playbook — Competitive differentiation",
      },
    ],
  },
  {
    id: "smart-segments",
    title: "Smart Segments",
    icon: "🧩",
    description: "Dynamic customer segmentation that updates automatically as usage, sentiment and firmographic data change.",
    personaHook: {
      sales: "Focus: the time-saving pitch for GTM and marketing ops buyers.",
      cs: "Focus: how segment rules are configured and maintained.",
    },
    questions: [
      {
        q: "What makes Smart Segments 'smart' compared to static segment lists?",
        options: [
          "Segments update automatically as underlying data changes",
          "Segments are manually re-created every week",
          "Segments only use company size",
          "Segments can't be exported",
        ],
        answer: 0,
        explanation: "Automatic recalculation as underlying data shifts is exactly what separates a dynamic segment from a static, manually-maintained list.",
        sourceLabel: "Pulsecraft Playbook — Smart Segments overview",
      },
      {
        q: "A prospect asks why dynamic segmentation matters for their go-to-market team. What's the best answer?",
        options: [
          "It doesn't matter much for GTM teams",
          "It keeps targeting accurate without manual upkeep, so campaigns reach the right accounts as conditions change",
          "It only matters for engineering teams",
          "It replaces the need for a CRM",
        ],
        answer: 1,
        explanation: "The GTM value prop is reduced manual upkeep plus accuracy over time — campaigns stay targeted correctly even as account conditions shift.",
        sourceLabel: "Pulsecraft Playbook — GTM talking points",
      },
      {
        q: "Which messaging angle best fits Smart Segments in a feature comparison battlecard?",
        options: [
          "\"Set it once, and segments stay accurate as your customer base evolves\"",
          "\"The cheapest segmentation tool on the market\"",
          "\"Requires a dedicated data engineer to maintain\"",
          "\"Only works for companies under 10 employees\"",
        ],
        answer: 0,
        explanation: "\"Set it once, stays accurate\" captures the automation value directly — price and headcount requirements aren't the differentiator here.",
        sourceLabel: "Pulsecraft Playbook — Battlecard language",
      },
    ],
  },
  {
    id: "pulse-reports",
    title: "Pulse Reports",
    icon: "📊",
    description: "Auto-generated executive summaries that translate raw feedback and sentiment data into board-ready narratives.",
    personaHook: {
      sales: "Focus: demoing time saved vs. manual reporting.",
      cs: "Focus: customizing report templates for an account.",
    },
    questions: [
      {
        q: "Who is the primary audience for Pulse Reports?",
        options: [
          "Individual contributors doing day-to-day ticket triage",
          "Executives and stakeholders who need a high-level narrative, not raw data",
          "Only the engineering team",
          "External job candidates",
        ],
        answer: 1,
        explanation: "Pulse Reports are built for the exec/stakeholder audience that needs a narrative summary, not the IC audience that already lives in the raw data.",
        sourceLabel: "Pulsecraft Playbook — Pulse Reports overview",
      },
      {
        q: "What's the key enablement talking point for Pulse Reports?",
        options: [
          "It eliminates the need for any manual reporting work, turning raw signals into a ready-to-share narrative",
          "It only works in French",
          "It requires three days of manual formatting per report",
          "It cannot include sentiment trends",
        ],
        answer: 0,
        explanation: "The talking point is time saved: a ready-to-share narrative generated automatically, not a manual, multi-day formatting process.",
        sourceLabel: "Pulsecraft Playbook — Enablement talking points",
      },
      {
        q: "How should Pulse Reports be demoed to show value quickly?",
        options: [
          "By reading out raw CSV exports line by line",
          "By showing a generated report next to the time it would normally take to build manually",
          "By skipping the demo and sending documentation instead",
          "By only discussing pricing",
        ],
        answer: 1,
        explanation: "The fastest way to land the value is a side-by-side: the generated report versus the manual effort it replaces.",
        sourceLabel: "Pulsecraft Playbook — Demo tips",
      },
    ],
  },
  {
    id: "integration-hub",
    title: "Integration Hub",
    icon: "🔌",
    description: "Pre-built connectors to common CRM, support and communication tools, so feedback data flows in without custom engineering work.",
    personaHook: {
      sales: "Focus: overcoming implementation-effort objections.",
      cs: "Focus: walking a new account through connector setup.",
    },
    questions: [
      {
        q: "What's the main objection Integration Hub is designed to overcome?",
        options: [
          "Concerns about color scheme customization",
          "Concerns about implementation effort and IT resourcing",
          "Concerns about office location",
          "Concerns about meeting scheduling",
        ],
        answer: 1,
        explanation: "Implementation effort and IT resourcing is the classic blocker for any new data source — pre-built connectors exist to remove exactly that objection.",
        sourceLabel: "Pulsecraft Playbook — Integration Hub overview",
      },
      {
        q: "How should a rep respond if a prospect asks \"does this require engineering resources to set up?\"",
        options: [
          "Yes, always, regardless of their current tools",
          "Pre-built connectors mean most common tools can be connected without custom engineering work",
          "No integrations are available at all",
          "Only available on the most expensive plan",
        ],
        answer: 1,
        explanation: "Pre-built connectors are the whole point — most common tools connect without a custom engineering project, which directly answers the objection.",
        sourceLabel: "Pulsecraft Playbook — Objection handling",
      },
      {
        q: "Which positioning point best supports a fast time-to-value narrative?",
        options: [
          "Pre-built connectors shorten the path from signup to first insight",
          "Every integration must be built from scratch",
          "Data import is manual and file-based only",
          "Integrations are an upcoming roadmap item, not available today",
        ],
        answer: 0,
        explanation: "Time-to-value hinges on how fast data starts flowing — pre-built connectors shorten exactly that path from signup to first insight.",
        sourceLabel: "Pulsecraft Playbook — Time-to-value narrative",
      },
    ],
  },
];
