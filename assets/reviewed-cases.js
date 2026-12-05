const portfolioCases = [
  {
    "id": "adoption",
    "href": "case-adoption.html",
    "tag": "Google Cloud Platform · Adoption diagnostics",
    "title": "Why did adoption of our cloud ops product stall despite customer CTO support?",
    "summary": "Our cloud operations product required customers to change their existing cloud setup to prepare for LLM-assisted operations. Customer CTOs saw the value, yet adoption remained low despite repeated onboarding improvements. What stood between their support and their teams’ decision to make the change?",
    "scores": [
      3,
      4,
      3,
      4,
      2
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 3,
        "copy": "Understanding everyday cloud operations, troubleshooting, and migration risk helped me distinguish the needs of frontline operators from those of cloud admins.",
        "sections": [
          "roles"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 4,
        "copy": "I mapped how operational need, migration responsibility, and approval were distributed across customer roles, including the context needed to move a decision between them.",
        "sections": [
          "collaboration"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 3,
        "copy": "The findings informed a design handoff, clarified the purpose of PM’s sandbox proposal, and prompted discussions about making the product discoverable to frontline operators.",
        "sections": [
          "impact"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 4,
        "copy": "I built on existing usability signals, used a cross-role survey to locate need, and investigated adoption decisions to explain how that need could lead to organizational action.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 2,
        "copy": "The survey compared needs across roles, while retrospective interviews examined adoption decisions. Each source addressed a different part of the diagnosis.",
        "sections": [
          "research"
        ]
      }
    ],
    "highlights": [
      "Technically complex B2B platform",
      "Why CTO support stalled before adoption"
    ],
    "color": "#436b4c"
  },
  {
    "id": "ia",
    "href": "case-ia.html",
    "tag": "Meta Platforms · Settings Information Architecture",
    "title": "A settings menu redesign, but was it solving the right problem?",
    "summary": "Our PM and designer proposed a new personalization settings menu to address low satisfaction and misuse, without knowing why the existing menu was failing users. I persuaded them to step back and investigate what users wanted to change about their feeds. What did the redesign actually need to solve?",
    "scores": [
      2,
      3,
      4,
      4,
      3
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 2,
        "copy": "Technical constraints on predicting feed changes shaped the priority discussion. I involved Engineering to assess what the product could reliably deliver.",
        "sections": [
          "priority"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "The settings connected user goals with algorithm behavior across apps. The project required coordination with Facebook and Instagram feed teams alongside the menu redesign.",
        "sections": [
          "journey-section"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I reframed the request with PM and Design, brought Engineering into the investment decision, and helped prioritize the information architecture that launched.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 4,
        "copy": "I led interviews, an intern-supported behavioral-log exploration, and a focused card-sorting study, carrying the evidence from problem definition through prioritization to the shipped grouping.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 3,
        "copy": "I paired interview accounts with broader behavioral patterns and designed a card-sorting study around the chosen design question. Each method answered a distinct uncertainty.",
        "sections": [
          "journey-section"
        ]
      }
    ],
    "highlights": [
      "From problem framing to redesign launch",
      "Identifying and prioritizing opportunities"
    ],
    "color": "#8c719b"
  },
  {
    "id": "ai-pulse-survey",
    "href": "case-ai-pulse-survey.html",
    "tag": "Thomson Reuters · AI product strategy",
    "title": "How far can a short survey take an AI product strategy?",
    "summary": "At an industry conference, our team had time to ask attendees only a few basic questions about AI use. A topline report could tell us which tools were popular and which barriers came up most often. What could those answers tell us that would still matter as the AI market evolved?",
    "scores": [
      1,
      3,
      2,
      3,
      4
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 1,
        "copy": "The analysis focused on reported AI tool use and adoption barriers. Product implementation was background context.",
        "sections": [
          "survey"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "I used industry segments, tool combinations, and usage associations to examine where our product fit within respondents’ broader set of AI tools.",
        "sections": [
          "questions"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 2,
        "copy": "I translated the survey analysis into questions and priorities the product team could use to evaluate audience, positioning, and adoption barriers.",
        "sections": [
          "recommendations"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "I worked back from team decisions to choose the comparisons, then combined evidence on audience, tool use, and barriers to guide follow-up.",
        "sections": [
          "strategy"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "I went beyond descriptive statistics by selecting comparisons and models around product questions, correcting for multiple testing, and interpreting inconclusive results within the limits of a conference sample.",
        "sections": [
          "questions"
        ]
      }
    ],
    "highlights": [
      "AI product strategy from a brief survey",
      "Quant analysis guided by product judgment"
    ],
    "color": "#397c78"
  },
  {
    "id": "architecture",
    "href": "case-architecture.html",
    "tag": "Google Cloud Platform · Architecture compatibility",
    "title": "What would convince a Google L9 engineer to reconsider our cloud product’s launch?",
    "summary": "Our cloud operations product had reached beta with two designs, but adoption remained low for both. With launch approaching, I needed evidence strong enough for the L9 engineer to weigh an on-time release against a deeper redesign.",
    "scores": [
      4,
      3,
      4,
      3,
      3
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 4,
        "copy": "I investigated why our product architecture conflicted with varied customer cloud environments and why supporting those differences through workarounds would create an unsustainable engineering workload.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "The investigation considered customer environments across sizes and industries, testing the product’s architectural assumptions against the diversity it needed to support.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I combined customer environment diagrams with my partner’s quantitative findings to persuade the L9 engineer that compatibility risks warranted postponing launch. Leadership committed to a more flexible architecture, and the diagrams informed redesign.",
        "sections": [
          "decision"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "My partner and I planned complementary studies in parallel. I chose contextual evidence that could explain the quantitative patterns before those results were known.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 3,
        "copy": "Architecture examples from customer-facing colleagues explained sources of incompatibility; quantitative analysis established their broader relevance. Together, they tested the assumption that mismatches were isolated exceptions.",
        "sections": [
          "compatibility"
        ]
      }
    ],
    "highlights": [
      "Persuading a senior engineering leader",
      "Diagnosing cloud architecture incompatibility"
    ],
    "color": "#ac6c3c"
  },
  {
    "id": "algorithm",
    "href": "case-algorithm.html",
    "tag": "Meta Platforms · Algorithm behavior and user control",
    "title": "How could I guide algorithm development during a PM gap?",
    "summary": "Our engineers were improving a personalization algorithm during a PM gap. I saw an opportunity for UXR to help establish direction and stepped in to lead the research. I anticipated that users could discuss their feed experience more readily than the underlying algorithm. How could I gather feedback useful for development?",
    "scores": [
      3,
      1,
      3,
      2,
      4
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 3,
        "copy": "I worked with live algorithm inputs and outputs, connecting users’ expectations of control with behavior engineers could investigate through parameter tuning.",
        "sections": [
          "wizard"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 1,
        "copy": "The work sat within a broader personalization system, while this study focused on users’ expectations of algorithm responses. Cross-product and organizational dependencies were not the focus of the research.",
        "sections": [
          "context"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 3,
        "copy": "During a PM gap, I proactively took ownership of framing and researching the user questions, showing engineers how UXR could guide development priorities and requirements.",
        "sections": [
          "requirements"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 2,
        "copy": "I connected expectations elicited through personification with evaluations of live outputs, then used the findings to inform subsequent quantitative exploration.",
        "sections": [
          "personification"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "Personification gave users a way to express abstract expectations. A researcher-operated demo preserved live responses without a full prototype, while keeping interface usability outside the study’s claims.",
        "sections": [
          "wizard"
        ]
      }
    ],
    "highlights": [
      "Guiding Engineering without a PM",
      "Shaping AI behavior"
    ],
    "color": "#9a7c31"
  },
  {
    "id": "consent",
    "href": "case-consent.html",
    "tag": "Meta Platforms · Compliance-driven redesign",
    "title": "Why did our Product leadership question positive usability results?",
    "summary": "A regulatory deadline left little room to delay our consent redesign. Usability testing suggested users understood the consent information, yet our Product leadership wanted another round. What evidence would resolve their concern in time for the launch decision?",
    "scores": [
      1,
      1,
      4,
      3,
      4
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 1,
        "copy": "The research focused on understanding consent information and the conditions under which it was tested. Product technology remained background context.",
        "sections": [
          "context"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 1,
        "copy": "The study covered priority markets, while its main unit of inquiry remained comprehension of a consent message. Cross-role and cross-product dependencies were not the focus.",
        "sections": [
          "rigor"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I clarified Product leadership’s validity concern, gained agreement on a different study, and provided evidence supporting on-time approval, the decision record, and success-metric discussions with DS.",
        "sections": [
          "alignment"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "I chose the next study around the unresolved concern about moderated testing and connected its results with earlier qualitative evidence within the launch window.",
        "sections": [
          "rigor"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "I designed random assignment, randomized question order, effect-size-informed country samples, and message-dependent comprehension questions to make the comparison interpretable and the evidence relevant to leadership’s concern.",
        "sections": [
          "rigor"
        ]
      }
    ],
    "highlights": [
      "Leadership challenged the findings",
      "Maximizing validity within constraints"
    ],
    "color": "#577d92"
  }
];
