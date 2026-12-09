const portfolioCases = [
  {
    "id": "adoption",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-adoption.html",
    "tag": "Google Cloud Platform · Adoption diagnostics",
    "title": "Diagnosing stalled adoption after repeated fixes fell short",
    "summary": "Our product was designed to support LLM-assisted cloud operations. Our customers’ CTOs saw the value, but adoption required a change to the existing cloud setup. Why were customers’ cloud ops teams reluctant to make that change, even after we improved onboarding several times?",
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
        "copy": "I studied everyday cloud operations, including troubleshooting and migration risks. That helped me distinguish frontline operators’ needs from cloud admins’ needs.",
        "sections": [
          "roles"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 4,
        "copy": "I mapped who had the operational need, who was responsible for migration, and who could approve adoption. I also mapped the context each role needed to pass on for the decision to move forward.",
        "sections": [
          "collaboration"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 3,
        "copy": "The findings informed a design handoff and clarified the purpose of PM’s sandbox proposal. They also prompted our product team to discuss how frontline operators could discover the product.",
        "sections": [
          "impact"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 4,
        "copy": "I built on existing usability findings, and surveyed people across roles to learn who needed the product most. I then investigated how customer organizations decided whether to adopt. Each source addressed a different part of the diagnosis.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 2,
        "copy": "The survey compared needs across roles, while retrospective interviews examined adoption decisions.",
        "sections": [
          "research"
        ]
      }
    ],
    "highlights": [
      "Technically complex B2B platform",
      "Mapping organizational adoption decisions"
    ],
    "color": "#436b4c"
  },
  {
    "id": "ia",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-ia.html",
    "tag": "Meta Platforms · Settings Information Architecture",
    "title": "Shipping the redesign with the strongest expected return",
    "summary": "Our PM and our designer proposed a new personalization settings menu to address low satisfaction and misuse. But they did not yet know why the existing menu was failing users. I persuaded them to step back and investigate what users wanted to change about their feeds. What did the redesign actually need to solve?",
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
        "copy": "I worked with Engineering to assess the algorithm’s limits. We could not reliably predict what users would see in their feeds. That finding helped us set priorities.",
        "sections": [
          "priority"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "The controls connected users’ goals with algorithm behavior across apps. That meant coordinating the redesign with the Facebook and Instagram feed teams.",
        "sections": [
          "journey-section"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I worked with PM and Design to reframe the request, and I brought Engineering into the investment decision. I helped our product team prioritize the information architecture that launched.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 4,
        "copy": "I led the interviews, an analysis of behavioral logs, and a card sorting study. I used the evidence to define the problem, set priorities, and shape the information architecture that shipped.",
        "sections": [
          "research"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 3,
        "copy": "I compared the interview accounts with broader patterns of use. Once we chose to focus on navigation, I designed a card sorting study. Each method addressed a different uncertainty.",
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
    "id": "architecture",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-architecture.html",
    "tag": "Google Cloud Platform · Architecture compatibility",
    "title": "Convincing a Distinguished Engineer to act on a launch risk",
    "summary": "Our cloud operations product had reached beta with two designs, but adoption remained low for both. With launch approaching, I needed evidence strong enough to help the Distinguished Engineer weigh two options: release on time, or pursue a deeper redesign.",
    "scores": [
      4,
      3,
      4,
      3,
      2
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 4,
        "copy": "I investigated why Solution B was incompatible with some customers’ cloud environments. I also examined why the workarounds would place an unsustainable burden on Engineering.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "I examined cloud environments across customer organizations of different sizes and industries.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I presented my diagrams alongside my partner’s quantitative findings. We persuaded the Distinguished Engineer that the compatibility risks justified a delay. Leadership committed to a more flexible architecture.",
        "sections": [
          "decision"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "My partner set out to estimate how many customer organizations would need workarounds. In parallel, I gathered examples to show what those workarounds would involve. Together, the two studies helped Engineering assess both the scale of the problem and the effort required.",
        "sections": [
          "compatibility"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 2,
        "copy": "Examples from sales engineers showed why different cloud environments needed different workarounds.",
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
    "id": "notice",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-user-notice.html",
    "tag": "Consumer product · Research under a deadline",
    "title": "Securing leadership’s approval for a time-sensitive launch",
    "summary": "A regulatory deadline left little room to delay the redesign of our user notice. Usability testing suggested users understood the notice. A post-launch experiment later estimated a 0.6% revenue lift. Before launch, though, our product leader had doubts. What evidence would resolve their concern in time for the launch decision?",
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
        "copy": "I studied how well users understood the notice. Product technology was background context.",
        "sections": [
          "context"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 1,
        "copy": "Across priority markets, the study focused on how well users understood the notice. Dependencies across user groups and products were not the focus.",
        "sections": [
          "rigor"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 4,
        "copy": "I clarified why our product leader questioned the results, and secured agreement on the research methodology. The findings supported on-time approval and became part of the decision record.",
        "sections": [
          "alignment"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "I chose an unmoderated experiment to address the concern about the moderator’s presence. Before the launch deadline, I compared the results with our earlier qualitative findings.",
        "sections": [
          "rigor"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "I designed the experiment to compare comprehension without a moderator. The design included random assignment and randomized question order. The expected effect size helped me set a sample target for each country.",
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
  },
  {
    "id": "ai-pulse-survey",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-ai-pulse-survey.html",
    "tag": "Thomson Reuters · AI product strategy",
    "title": "Grounding longer-term AI strategy in a 3-minute survey",
    "summary": "Attendees at an industry conference had little time to spare. So we kept our survey on AI use short and straightforward. Usage trends were easy to spot, but the AI market moved fast. Could the same data guide product decisions long after those trends changed?",
    "scores": [
      1,
      3,
      1,
      3,
      4
    ],
    "evidence": [
      {
        "axis": "Technical domain depth",
        "score": 1,
        "copy": "The analysis focused on reported AI tool use and barriers to wider AI use. Product implementation was background context.",
        "sections": [
          "survey"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 3,
        "copy": "I examined where our AI product fit among competitors. I looked at industry segments, AI tool combinations, and links between usage levels.",
        "sections": [
          "questions"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 1,
        "copy": "This project is recent, so the findings and our product team’s actions remain confidential.",
        "sections": [
          "recommendations"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 3,
        "copy": "I chose comparisons based on the decisions our product team faced. I then combined evidence on audiences, AI tool use, and barriers to guide follow-up.",
        "sections": [
          "strategy"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "I went beyond descriptive statistics. Product questions guided my choice of comparisons and statistical methods.",
        "sections": [
          "questions"
        ]
      }
    ],
    "highlights": [
      "Quant analysis guided by product judgment"
    ],
    "color": "#397c78"
  },
  {
    "id": "algorithm",
    "radarGuide": "The chart shows what I think this case demonstrates best across five dimensions. Emphasis increases from the inner ring (1) to the outer ring (4). 1 means limited emphasis. 4 means the dimension is central to the case and supported by concrete evidence. The scores do not measure ability.",
    "href": "case-algorithm.html",
    "tag": "Meta Platforms · Algorithm behavior and user control",
    "title": "Stepping in to guide algorithm development with user feedback",
    "summary": "Our engineers were refining a personalization algorithm. With our product manager temporarily unavailable, they were unsure what to prioritize next. I proposed using feedback from users to guide next steps. But an algorithm can feel abstract. How could I help users give concrete feedback on algorithm behavior?",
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
        "copy": "I compared users’ expectations of control with the algorithm’s live responses. That helped identify algorithm parameters to tune.",
        "sections": [
          "wizard"
        ]
      },
      {
        "axis": "Systems and ecosystem breadth",
        "score": 1,
        "copy": "The algorithm was part of a broader personalization system. I focused on how users expected it to respond. Dependencies across products and teams were not the focus of this study.",
        "sections": [
          "context"
        ]
      },
      {
        "axis": "Cross-functional impact",
        "score": 3,
        "copy": "With our product manager temporarily unavailable, engineers needed help setting priorities. I proposed gathering user feedback, framed the research questions, and led the study. The findings helped Engineering define priorities and requirements.",
        "sections": [
          "requirements"
        ]
      },
      {
        "axis": "UXR roadmapping and triangulation",
        "score": 2,
        "copy": "Personification helped users describe how they expected the algorithm to behave. I compared those expectations with evaluations of live responses.",
        "sections": [
          "personification"
        ]
      },
      {
        "axis": "Methodological rigor",
        "score": 4,
        "copy": "Personification helped users describe what they expected. I operated the algorithm demo so participants could evaluate live responses to their own requests.",
        "sections": [
          "wizard"
        ]
      }
    ],
    "highlights": [
      "Partnering with ML engineers",
      "A lesson for LLM research"
    ],
    "color": "#9a7c31"
  }
];
