/* ==========================================================================
   GMM Engineering × SUBÜ YAZEM — AI4LL Per-Lesson Curriculum Content
   Provides unique keywords, summary, takeaway, instructor talking cues,
   and bespoke concept illustration specs for all 81 sub-lessons (1.1–9.9).
   Loaded immediately after ai4ll-curriculum.js and merged onto window.AI4LL_DATA.
   ========================================================================== */
(function () {
  const LESSON_CONTENT = {
    /* ===================== MODULE 1: AI 101 & GenAI ===================== */
    M10: {
      S10: {
        keywords: ['AI4LL Vision', 'Dual-Track A/B', 'Zero Setup', 'Session Goal'],
        summary: 'Opens the seminar by setting an inclusive classroom culture: non-programmers (Track A) and experienced coders (Track B) learn side by side on the exact same concepts.',
        takeaway: 'Every discipline belongs in AI — you only need a browser and curiosity to start today.',
        cues: [
          'Introduce the 9-module roadmap from conceptual intuition to U-Net capstone',
          'Explain Dual-Track A/B: same core concept, optional stretch code for Track B',
          'Set the weekly rhythm: 45 min concept intuition, 15 min break, 60 min live Colab lab',
          'Promise zero local installation — everything runs in browser Google Colab'
        ],
        visual: { type: 'dual-track', caption: 'Dual-Track Inclusive Classroom Model', data: { trackA: ['Zero Coding Needed', 'Concept Intuition', 'Guided Colab Clicks'], trackB: ['Python Stretch Tasks', 'Parameter Tuning', 'Architecture Deep-Dive'], shared: 'Shared AI Vocabulary & Live Lab' } }
      },
      S20: {
        keywords: ['Zero Jargon', 'Narrow AI', 'Statistical Pattern', 'Common Myths'],
        summary: 'Demystifies artificial intelligence in plain language, separating real statistical pattern recognition from sci-fi consciousness myths.',
        takeaway: 'Modern AI is powerful pattern math — not sentient awareness or magic.',
        cues: [
          'Contrast narrow task-specific AI (today) with fictional conscious AGI',
          'Show everyday AI already in students’ pockets: translation, spam filters, camera focus',
          'Bust the #1 myth: AI does not “understand” like humans; it optimizes probability distributions',
          'Connect directly to the Misconception Belt (Myths vs. Scientific Truths)'
        ],
        visual: { type: 'myth-shield', caption: 'What AI Actually Is vs. Common Myths', data: { leftTitle: 'MYTH (Sci-Fi)', leftItems: ['Conscious thinking', 'Replaces all jobs overnight', 'Always 100% factual'], rightTitle: 'REALITY (Engineering)', rightItems: ['Pattern optimization on data', 'Augments human workflows', 'Probabilistic — needs verification'] } }
      },
      S30: {
        keywords: ['Rule-Based Code', 'Learning from Data', 'Input → Output', 'Generalization'],
        summary: 'Contrasts classic software engineering — where humans hand-write every if/else rule — with machine learning, where the system infers rules automatically from examples.',
        takeaway: 'Traditional coding feeds Data + Rules to get Answers; Machine Learning feeds Data + Answers to discover Rules.',
        cues: [
          'Ask students how they would write if/else rules to detect a cat in a photo (impossible!)',
          'Draw the paradigm flip: explicit instructions vs. learned decision boundaries',
          'Explain why rule-based systems still win for deterministic tasks (accounting, tax, timers)',
          'Highlight that ML shines when patterns are too complex or noisy to hard-code'
        ],
        visual: { type: 'compare-flow', caption: 'Paradigm Shift: Rules vs. Learning from Data', data: { topLabel: 'Traditional Programming', topNodes: ['Data', 'Human Rules (if/else)', 'Output'], bottomLabel: 'Machine Learning', bottomNodes: ['Data + Labels', 'Learning Algorithm', 'Inferred Rules'] } }
      },
      S40: {
        keywords: ['AI ⊃ ML ⊃ DL', 'Generative AI', 'Nested Layers', 'Shared Glossary'],
        summary: 'Maps the four nested layers of modern artificial intelligence so students never confuse Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI.',
        takeaway: 'Generative AI is a specialized subset inside Deep Learning, which sits inside Machine Learning and broader AI.',
        cues: [
          'Walk inward from the widest umbrella (AI) to ML (learning from data) to DL (multi-layer neural nets)',
          'Position LLMs & Diffusion models inside Generative AI (creating new text, code, or images)',
          'Clarify that you do not always need Deep Learning — simpler ML often wins on tabular data',
          'Use this nested map as our permanent reference glossary for all 9 modules'
        ],
        visual: { type: 'nested-rings', caption: 'Four Nested Layers of Modern AI', data: { rings: ['AI (Broad Intelligence)', 'Machine Learning', 'Deep Learning', 'Generative AI / LLMs'] } }
      },
      S50: {
        keywords: ['Data Explosion', 'GPU Compute', 'Transformer Shift', 'AI Winters'],
        summary: 'Explains why neural networks existed since the 1950s yet stalled for decades until three forces converged: massive digital datasets, parallel GPU compute, and modern architectures.',
        takeaway: 'The AI boom happened because Data, GPU Compute, and Architecture finally crossed the threshold together.',
        cues: [
          'Briefly recall AI Winters: early perceptrons lacked data and compute to scale',
          'Pillar 1 — Data: internet-scale text, ImageNet, and sensor streams unlocked generalization',
          'Pillar 2 — Compute: GPUs turned matrix multiplication from weeks into minutes',
          'Pillar 3 — Architecture: CNNs (2012) and Transformers/Attention (2017) unlocked scale'
        ],
        visual: { type: 'inflection-curve', caption: 'Why Classical Learning Stalled → The 3-Pillar Inflection', data: { pillars: ['Massive Data', 'GPU Parallelism', 'Transformer Arch'], stall: 'Classical Bottleneck (Manual Features)', boom: 'Deep & GenAI Inflection' } }
      },
      S60: {
        keywords: ['Next-Token Prediction', 'Attention Weights', 'Context Window', 'LLM Intuition'],
        summary: 'Reveals the core mechanism behind ChatGPT and modern LLMs: predicting the most probable next token by weighing relationships across every word in the prompt via Attention.',
        takeaway: 'ChatGPT does not retrieve memorized answers from a database — it generates one probable token at a time using Attention.',
        cues: [
          'Demonstrate next-token prediction live: “Sakarya’da yapay zekâ eğitimi çok ___” → probability distribution',
          'Explain tokens (sub-words) vs. characters and why context window size matters',
          'Give Attention intuition: resolving “it” in “The trophy didn’t fit in the suitcase because it was too big”',
          'Connect probability sampling (temperature) to why answers vary slightly each run'
        ],
        visual: { type: 'attention-tokens', caption: 'LLM Next-Token Prediction & Self-Attention Intuition', data: { tokens: ['The', 'model', 'reads', 'context', '→'], candidates: [{ tok: 'accurately', pct: 68 }, { tok: 'fast', pct: 21 }, { tok: 'globally', pct: 11 }] } }
      },
      S70: {
        keywords: ['Google Colab', 'Cloud Runtime', 'First Execution', 'Zero Install'],
        summary: 'Hands-on live lab where every student opens Google Colab in their browser, connects to a free cloud runtime, and executes their first Python AI snippet within 5 minutes.',
        takeaway: 'A free browser tab is all you need to run real Python and GPU-backed AI experiments.',
        cues: [
          'Open colab.research.google.com and create a fresh notebook together',
          'Show the Play button (Shift+Enter) and confirm cloud RAM/Disk allocation',
          'Run a 6-line Python snippet computing a simple threshold decision on sample numbers',
          'Troubleshoot any Google sign-in issues immediately so 100% of the room succeeds'
        ],
        visual: { type: 'pipeline-steps', caption: '5-Minute Zero-Setup Google Colab Launch', data: { steps: ['1. Open Browser', '2. Connect Cloud VM', '3. Run Cell (Shift+Enter)', '4. Live Output'] } }
      },
      S80: {
        keywords: ['Hallucinations', 'Verification Habit', 'Prompt Clarity', 'Dual-Track Task'],
        summary: 'Exposes the biggest practical failure mode of Generative AI — confident hallucinations — and gives both tracks a short verification exercise.',
        takeaway: 'Never trust fluent AI prose blindly: verify citations, numbers, and logic against primary sources.',
        cues: [
          'Explain WHY hallucinations happen: next-token fluency optimizes plausibility, not ground truth',
          'Show a real example of a fabricated citation or math slip from an LLM',
          'Track A task: test 3 prompts and spot where the model guesses vs. cites accurately',
          'Track B task: compare temperature / system-constraint prompts to reduce fabrication'
        ],
        visual: { type: 'myth-shield', caption: 'Hallucination Risk & Human Verification Loop', data: { leftTitle: 'LLM Risk', leftItems: ['Fluent but invented citations', 'Outdated cutoff facts', 'Overconfident tone'], rightTitle: 'Safe Practice', rightItems: ['Ask for source quotes', 'Cross-check critical numbers', 'Human-in-the-loop sign-off'] } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Class Pulse', 'Playlist Link', 'Module 2 Prep'],
        summary: 'Consolidates Module 1 into three memorable anchors, collects a quick classroom pulse check, and previews how neural networks actually learn in Module 2.',
        takeaway: 'You now share the AI–ML–DL–GenAI mental map and have a working Colab lab ready for Neural Networks.',
        cues: [
          'Recap 3 anchors: Rules vs. Data, Nested AI Layers, and Next-Token Attention + Hallucination guard',
          'Run a 1-minute hand-raise / QR pulse check on pace (too fast / just right / want deeper)',
          'Point students to Assoc. Prof. Dr. Ali Furkan Kamanlı’s 4 short reference videos',
          'Tease Module 2: opening the “black box” of neurons, ReLU, Backprop, and Search'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 1 Synthesis → Bridge to Module 2', data: { pillars: ['Rules vs. Data', 'AI ⊃ ML ⊃ DL ⊃ GenAI', 'Colab Live & Verified'], next: 'Next: 2. Neural Nets & Search' } }
      }
    },

    /* ===================== MODULE 2: Neural Nets & Search ===================== */
    M20: {
      S10: {
        keywords: ['Module 1 Recap', 'Inside the Black Box', 'Neurons & Search', 'Objectives'],
        summary: 'Bridges from high-level Generative AI intuition to the two foundational engines of AI: how artificial neural networks learn and how search algorithms explore possibilities.',
        takeaway: 'Module 2 opens the hood: we see how weights adjust from errors and how AI searches solution spaces.',
        cues: [
          'Quick 2-minute recall of AI ⊃ ML ⊃ DL from Module 1',
          'Frame today’s twin pillars: Connectionist AI (Neural Nets) + Symbolic AI (Search)',
          'Preview the live hands-on experiment at 2.8 (mini network & pathfinding)',
          'Reassure Track A: every math idea will be shown visually before any formula'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 2 Roadmap: Opening the Black Box', data: { pillars: ['ANN & Activations', 'Loss & Backprop Loop', 'BFS / DFS & Heuristics'], next: 'Goal: Understand How AI Learns & Searches' } }
      },
      S20: {
        keywords: ['Manual Features', 'Learned Features', 'Feature Extraction', 'ML vs DL'],
        summary: 'Highlights the decisive architectural difference between classical Machine Learning (human-engineered features) and Deep Learning (automatic end-to-end feature discovery).',
        takeaway: 'Classical ML needs experts to hand-craft features; Deep Learning learns raw-to-abstract features automatically.',
        cues: [
          'Example: diagnosing an X-ray — ML asks a doctor to measure edges/ratios first; DL reads raw pixels',
          'Show why Deep Learning scales better with huge unstructured data (images, audio, text)',
          'Show when classical ML (XGBoost, Random Forest) still beats DL: small clean tabular spreadsheets',
          'Connect directly to why CNNs revolutionized computer vision in Module 5'
        ],
        visual: { type: 'compare-flow', caption: 'The Feature Extraction Gap: Classical ML vs. Deep Learning', data: { topLabel: 'Classical Machine Learning', topNodes: ['Raw Input', 'Human Feature Eng.', 'Classifier', 'Output'], bottomLabel: 'Deep Learning', bottomNodes: ['Raw Input', 'Auto Feature + Classifier Layers', 'Output'] } }
      },
      S30: {
        keywords: ['Input Layer', 'Hidden Layers', 'Weights & Bias', 'Output Layer'],
        summary: 'Breaks down the anatomy of an Artificial Neural Network: numerical inputs flow through weighted connections and hidden layers to produce a prediction.',
        takeaway: 'A neural network is a layered chain of weighted sums where each weight encodes how strongly one signal matters.',
        cues: [
          'Trace a single neuron: inputs × weights + bias → output signal',
          'Explain Input Layer (features), Hidden Layers (internal representations), and Output Layer (decision)',
          'Use an analogy: a committee of junior analysts passing weighted summaries up to a final decision maker',
          'Clarify that “Deep” simply means stacking multiple hidden layers'
        ],
        visual: { type: 'neural-net', caption: 'Artificial Neural Network: Input → Hidden → Output', data: { layers: [3, 4, 4, 2], labels: ['Input', 'Hidden 1', 'Hidden 2', 'Output'], showBackprop: false } }
      },
      S40: {
        keywords: ['ReLU', 'Sigmoid', 'Non-Linearity', 'Decision Boundary'],
        summary: 'Explains why activation functions like ReLU and Sigmoid are essential: without non-linearity, stacking 100 neural layers collapses mathematically into a single straight line.',
        takeaway: 'Activation functions bend straight lines into curved boundaries so networks can solve real-world problems.',
        cues: [
          'Show why linear + linear = still linear (cannot separate a curved or XOR pattern)',
          'Explain ReLU: max(0, x) — simple, fast, turns off negative noise, avoids vanishing gradients',
          'Explain Sigmoid: squashes any number smoothly into a 0–1 probability for binary outputs',
          'Rule of thumb: ReLU inside hidden layers, Sigmoid/Softmax at the final output'
        ],
        visual: { type: 'activation-plot', caption: 'Non-Linearity Intuition: ReLU vs. Sigmoid Curves', data: { curves: ['ReLU: max(0, x)', 'Sigmoid: 1 / (1 + e⁻ˣ)'] } }
      },
      S50: {
        keywords: ['Forward Pass', 'Loss Function', 'Backpropagation', 'Gradient Descent'],
        summary: 'Walks through the complete 4-step learning loop: predict forward, measure error with a loss function, propagate blame backward, and nudge weights slightly downhill.',
        takeaway: 'Learning is just repeating Forward Guess → Measure Error → Backpropagate Blame → Update Weights thousands of times.',
        cues: [
          'Step 1 (Forward): network makes an initial random guess',
          'Step 2 (Loss): compare guess vs. true label to quantify how wrong it was',
          'Step 3 (Backprop): trace which weights contributed most to the error',
          'Step 4 (Step): nudge weights opposite the error slope (learning rate = step size)'
        ],
        visual: { type: 'neural-net', caption: 'The 4-Step Learning Loop: Forward Pass & Backpropagation', data: { layers: [3, 4, 3, 1], labels: ['Input', 'Hidden', 'Weights', 'Loss'], showBackprop: true } }
      },
      S60: {
        keywords: ['State Space', 'BFS (Breadth)', 'DFS (Depth)', 'Uninformed Search'],
        summary: 'Introduces classical AI problem solving as navigating a state-space graph, comparing Breadth-First Search (layer by layer) against Depth-First Search (deep branch first).',
        takeaway: 'BFS guarantees the shortest unweighted path by exploring rings outward; DFS dives deep using far less memory.',
        cues: [
          'Define Start State, Actions, Transitions, and Goal State (e.g., maze or route map)',
          'Trace BFS visually: explores distance 1, then distance 2, then distance 3 (Queue / FIFO)',
          'Trace DFS visually: commits down one branch until dead-end, then backtracks (Stack / LIFO)',
          'Explain why both are “uninformed” — neither knows which direction the goal lies'
        ],
        visual: { type: 'search-graph', caption: 'Uninformed Search: BFS (Level-by-Level) vs. DFS (Branch-First)', data: { mode: 'bfs-dfs' } }
      },
      S70: {
        keywords: ['Heuristic h(n)', 'Path Cost g(n)', 'A* Search', 'Informed Search'],
        summary: 'Upgrades blind search with domain intuition: heuristics estimate remaining distance to the goal so algorithms like A* find optimal routes while exploring far fewer states.',
        takeaway: 'Combining actual cost spent g(n) with estimated cost remaining h(n) guides search straight toward the goal.',
        cues: [
          'Analogy: navigating from Sakarya to Istanbul using compass distance as your heuristic h(n)',
          'Contrast Greedy Search (only h(n), fast but can trap) vs. A* (f(n) = g(n) + h(n), optimal)',
          'Explain admissibility: a good heuristic never overestimates the true remaining distance',
          'Show real-world uses: GPS routing, warehouse robots, game NPC pathfinding'
        ],
        visual: { type: 'search-graph', caption: 'Informed Heuristic Search: f(n) = g(n) + h(n)', data: { mode: 'astar' } }
      },
      S80: {
        keywords: ['Live Experiment', 'Mini Network', 'Pathfinding Demo', 'Dual-Track'],
        summary: 'Interactive classroom lab where students watch a small neural network bend its decision boundary in real time and compare BFS vs. A* path exploration.',
        takeaway: 'Seeing weights converge and search nodes expand turns abstract theory into permanent intuition.',
        cues: [
          'Track A: tweak learning rate and activation (ReLU vs Sigmoid) and observe loss drop',
          'Track B: inspect the gradient update step in Python and count nodes expanded by BFS vs A*',
          'Ask students what happens when learning rate is too huge (overshooting!) vs. too tiny (stalls)',
          'Compare student observations across the room before moving to summary'
        ],
        visual: { type: 'dual-track', caption: 'Module 2 Live Lab: Network Training & Pathfinding', data: { trackA: ['Toggle ReLU / Sigmoid', 'Watch Loss Curve Drop', 'Compare BFS vs A* Grid'], trackB: ['Code 1-Layer Update', 'Tune Learning Rate', 'Measure Node Expansions'], shared: 'Intuition for Optimization & Search' } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Q&A', 'Bridge to Agents', 'Module 3 Prep'],
        summary: 'Wraps up Module 2 by unifying neural learning and search algorithms as the “brains” that will power autonomous Intelligent Agents in Module 3.',
        takeaway: 'Neural networks learn patterns from data; search algorithms plan sequences of actions — together they power agents.',
        cues: [
          'Recap 3 anchors: Feature Extraction Gap, ReLU + Backprop Loop, and BFS vs. Heuristic A*',
          'Open 5-minute Q&A on activation functions, gradients, or search trade-offs',
          'Share Dr. Kamanlı’s 3 reference lectures on ANN & Search Problems',
          'Preview Module 3: putting perception, decision, and action together into Intelligent Agents'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 2 Synthesis → Bridge to Module 3', data: { pillars: ['Auto Features (DL)', 'Forward → Loss → Backprop', 'BFS / DFS → Heuristic A*'], next: 'Next: 3. Intelligent Agents' } }
      }
    },

    /* ===================== MODULE 3: Intelligent Agents ===================== */
    M30: {
      S10: {
        keywords: ['Module 2 Recap', 'Agent Mindset', 'Perception → Action', 'Objectives'],
        summary: 'Transitions from isolated models that only output predictions to Intelligent Agents that perceive an environment, reason toward goals, and take real-world actions.',
        takeaway: 'A model predicts; an Intelligent Agent perceives, decides, and acts continuously in an environment.',
        cues: [
          'Recap how Module 2 gave us perception (neural nets) and planning (search)',
          'Introduce the shift from static Q&A models to autonomous action-taking agents',
          'Preview the PEAS design workshop at 3.7 where every student designs a domain agent',
          'Connect classical agent theory directly to today’s LLM tool-using agents'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 3 Roadmap: From Models to Autonomous Agents', data: { pillars: ['Sensor → Policy → Actuator', 'PEAS Architecture', 'Multi-Agent & Real ROI'], next: 'Goal: Design a Domain Agent' } }
      },
      S20: {
        keywords: ['Environment', 'Sensors', 'Actuators', 'Feedback Loop'],
        summary: 'Defines the universal anatomy of any intelligent agent: sensing the environment, updating internal state, choosing an action via a policy, and acting back on the world.',
        takeaway: 'Every intelligent agent — from a smart thermostat to a self-driving car — runs a closed Sense → Decide → Act loop.',
        cues: [
          'Identify Sensors (cameras, LiDAR, APIs, text inputs) vs. Actuators (motors, brakes, tool calls)',
          'Show how every action changes the environment, creating the next perception cycle',
          'Give 3 relatable examples: robot vacuum, autonomous vehicle, software coding agent',
          'Highlight rationality: choosing the action expected to maximize performance given what is perceived'
        ],
        visual: { type: 'agent-loop', caption: 'Closed-Loop Intelligent Agent Architecture', data: { mode: 'agent', env: 'Environment', agent: 'Intelligent Agent', top: 'Percepts (Sensors)', bottom: 'Actions (Actuators)' } }
      },
      S30: {
        keywords: ['Performance', 'Environment', 'Actuators', 'Sensors (PEAS)'],
        summary: 'Introduces the PEAS specification framework used by engineers to cleanly scope any AI system before writing a single line of code.',
        takeaway: 'If you can clearly write down P-E-A-S for a problem, you already have the blueprint of an AI system.',
        cues: [
          'P (Performance): how do we measure success? (safety, speed, accuracy, energy saved)',
          'E (Environment): physical/digital world, noise, partial observability, other actors',
          'A (Actuators): exact actions the agent is allowed to execute',
          'S (Sensors): exact data streams available at decision time (walk through an Autonomous Taxi PEAS)'
        ],
        visual: { type: 'peas-quad', caption: 'PEAS Blueprint Example: Autonomous Delivery Drone', data: { P: 'On-time delivery, zero collision, battery efficiency', E: 'Urban airspace, wind, buildings, GPS drift', A: '4 rotors, gimbal lock, package release, radio', S: 'IMU, GPS, optical camera, ultrasonic altimeter' } }
      },
      S40: {
        keywords: ['Simple Reflex', 'Goal-Based', 'Utility-Based', 'Agent Taxonomy'],
        summary: 'Climbs the intelligence ladder from simple condition-action reflex rules up to goal-driven planners and utility-maximizing agents that weigh trade-offs.',
        takeaway: 'Higher-tier agents do not just react — they simulate consequences and balance competing objectives.',
        cues: [
          'Level 1 — Simple Reflex: if obstacle → turn (fast, no memory)',
          'Level 2 — Model-Based: keeps an internal map of unseen world state',
          'Level 3 — Goal-Based: uses search/planning to reach a target destination',
          'Level 4 — Utility-Based: balances competing goals (fastest vs. safest vs. cheapest)'
        ],
        visual: { type: 'agent-ladder', caption: 'Agent Sophistication Ladder', data: { levels: ['1. Simple Reflex (If → Then)', '2. Model-Based (Internal State)', '3. Goal-Based (Search & Plan)', '4. Utility-Based (Optimize Trade-offs)'] } }
      },
      S50: {
        keywords: ['Multi-Agent', 'Coordination', 'Tool-Use LLMs', 'Orchestration'],
        summary: 'Explores how specialized agents collaborate or compete in Multi-Agent Systems, bridging classical AI theory directly to modern LLM agent teams.',
        takeaway: 'Complex real-world workflows split naturally into specialized agents that verify and coordinate each other.',
        cues: [
          'Contrast a single overloaded agent vs. a team (Planner, Researcher, Coder, Verifier)',
          'Discuss coordination protocols: shared state, message passing, and human escalation',
          'Show how modern LLM agents use APIs/tools as actuators and tool outputs as sensors',
          'Highlight safety guardrails: sandboxing, permission boundaries, and human approval'
        ],
        visual: { type: 'agent-ladder', caption: 'Multi-Agent Specialization & Modern AI Bridge', data: { levels: ['Coordinator / Router Agent', 'Domain Specialist Agents (Vision / Data)', 'Tool & API Execution Layer', 'Verifier + Human-in-the-Loop Gate'] } }
      },
      S60: {
        keywords: ['Healthcare AI', 'Smart Industry', 'AgriTech', 'Measurable ROI'],
        summary: 'Grounds AI in tangible societal and industrial returns across clinical diagnostics, predictive manufacturing, and precision agriculture.',
        takeaway: 'Real AI value is measured in saved lives, prevented downtime, and reduced waste — never in buzzwords.',
        cues: [
          'Healthcare: radiology triage, MRI abnormality screening, faster specialist review',
          'Industry 4.0: visual defect inspection on production lines and predictive motor maintenance',
          'AgriTech: drone crop-stress imaging and targeted irrigation saving water and fertilizer',
          'Connect to GMM Engineering & SUBÜ YAZEM real-world clinical and industrial deployments'
        ],
        visual: { type: 'sector-grid', caption: 'Real-World AI Return on Investment Across Sectors', data: { sectors: [{ title: 'Healthcare', metric: 'Faster Triage', detail: 'MRI / X-Ray screening & clinical decision support' }, { title: 'Industry 4.0', metric: 'Zero-Defect QA', detail: 'Inline vision inspection & predictive maintenance' }, { title: 'AgriTech', metric: 'Resource Savings', detail: 'Drone crop health & smart irrigation agents' }] } }
      },
      S70: {
        keywords: ['Domain Workshop', 'PEAS Canvas', 'Problem Scoping', 'Hands-On'],
        summary: 'Interactive design workshop where every student drafts a complete PEAS specification for an agent tailored to their own department or industry.',
        takeaway: 'Translating your own field’s pain point into a PEAS table is the fastest way to think like an AI architect.',
        cues: [
          'Have students pick one concrete problem from their major (engineering, health, business, agriculture)',
          'Fill in Performance metric, Environment constraints, Actuators, and Sensors in 10 minutes',
          'Check for hidden traps: “Do you actually have the sensor data needed for that decision?”',
          'Invite 2–3 volunteers to share their PEAS canvas for live peer feedback'
        ],
        visual: { type: 'peas-quad', caption: 'Workshop Canvas: Design Your Own Domain Agent', data: { P: 'What measurable KPI proves success?', E: 'Where does it operate & what can go wrong?', A: 'What safe actions or alerts can it trigger?', S: 'What real data / sensors feed it?' } }
      },
      S80: {
        keywords: ['Rule vs Agent', 'Edge Cases', 'Dual-Track Task', 'Trade-Off Analysis'],
        summary: 'Compares a rigid rule-based automation script against an adaptive intelligent agent on the same problem so students learn when NOT to over-engineer with AI.',
        takeaway: 'Use deterministic rules when conditions are fixed; deploy an intelligent agent when the environment is noisy and changing.',
        cues: [
          'Track A: fill a 4-row comparison table (Cost, Explainability, Handling Novel Inputs, Maintenance)',
          'Track B: prototype a mini Python reflex vs. state-tracking agent in Colab',
          'Discuss failure modes: rules break on unseen inputs; agents need monitoring and guardrails',
          'Emphasize engineering pragmatism: simplest reliable solution wins'
        ],
        visual: { type: 'compare-flow', caption: 'When to Use Rules vs. When to Build an Agent', data: { topLabel: 'Rule-Based Automation', topNodes: ['Fixed Input', 'Static if/else', 'Predictable Output'], bottomLabel: 'Intelligent Agent', bottomNodes: ['Noisy World', 'Sense + Reason + Adapt', 'Goal-Seeking Action'] } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Q&A', 'Technical Bridge', 'Module 4 Prep'],
        summary: 'Closes Phase 1 (Foundations) and prepares the class for Phase 2 (Core Engineering), where we build our data, tensor math, and evaluation discipline.',
        takeaway: 'Phase 1 is complete — you now speak AI, neural learning, and agent architecture fluently.',
        cues: [
          'Recap 3 anchors: Sense–Decide–Act loop, PEAS blueprint, and Multi-Agent / Sector ROI',
          'Answer open questions from the PEAS workshop',
          'Share Dr. Kamanlı’s 2 reference lectures on Intelligent Agents & Real-World AI',
          'Preview Module 4: Tensors, Train/Val/Test splits, Zero Data Leakage, and Overfitting'
        ],
        visual: { type: 'summary-pillars', caption: 'Phase 1 Complete → Entering Core Engineering (Module 4)', data: { pillars: ['Sense → Decide → Act', 'PEAS Blueprint', 'Measured Real ROI'], next: 'Next: 4. Core Math & Prep' } }
      }
    },

    /* ===================== MODULE 4: Core Math & Prep ===================== */
    M40: {
      S10: {
        keywords: ['Phase 2 Launch', 'Engineering Discipline', 'Data & Math', 'Module 4 Goal'],
        summary: 'Marks the transition from conceptual foundations into hands-on AI engineering discipline: clean vocabulary, visual tensor math, and leak-free evaluation.',
        takeaway: 'Great AI models are built on clean data hygiene and honest evaluation — not secret algorithms.',
        cues: [
          'Celebrate completing Phase 1 (Modules 1–3)',
          'Explain why Module 4 is the most important “anti-mistake” session in the entire course',
          'Preview our 4 pillars: Glossary, Tensor intuition, Train/Val/Test split, and Overfitting diagnosis',
          'Promise intuitive visual math — zero intimidating blackboard proofs'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 4 Roadmap: Core Engineering Foundations', data: { pillars: ['Data & Feature Glossary', 'Scalar → Tensor Visuals', 'Zero-Leakage Splits'], next: 'Goal: Honest, Reproducible ML Workflow' } }
      },
      S20: {
        keywords: ['Feature', 'Label', 'Training', 'Inference'],
        summary: 'Locks in the five core operational terms every AI engineer uses daily: Data, Features (X), Labels (y), Training (learning weights), and Inference (making live predictions).',
        takeaway: 'Training finds the pattern from (X, y) pairs; Inference uses the frozen model on brand-new unseen X.',
        cues: [
          'Use a concrete table example: House Size + Rooms = Features (X); Price = Label (y)',
          'Distinguish Training (heavy compute, updates weights) vs. Inference (fast, weights frozen)',
          'Clarify Ground Truth: the verified answer used to score the model',
          'Remind students this exact X → Model → ŷ notation works for tables, images, and text'
        ],
        visual: { type: 'pipeline-steps', caption: 'Core AI Operational Glossary: Training vs. Inference', data: { steps: ['Features (X)', 'Labels (y)', 'Training (Fit Weights)', 'Inference (Predict ŷ)'] } }
      },
      S30: {
        keywords: ['Data Quality', 'Garbage In', 'Info → Inference', 'Cleaning Discipline'],
        summary: 'Demonstrates the Data → Information → Inference pipeline and why missing values, noisy sensors, and biased samples silently destroy model accuracy.',
        takeaway: 'Garbage In, Garbage Out: improving data quality beats tweaking hyperparameters almost every time.',
        cues: [
          'Trace raw messy records → cleaned structured features → reliable model inference',
          'List top 4 real-world data bugs: missing values, duplicate rows, unit mismatches, label typos',
          'Show how biased training data creates biased predictions (e.g., only daytime photos)',
          'Establish the habit: always inspect and visualize your data before training'
        ],
        visual: { type: 'pipeline-steps', caption: 'Data → Information → Reliable Inference Pipeline', data: { steps: ['Raw Data', 'Clean & Validate', 'Structured Info', 'Trusted Inference'] } }
      },
      S40: {
        keywords: ['Scalar (0D)', 'Vector (1D)', 'Matrix (2D)', 'Tensor (3D/4D)'],
        summary: 'Demystifies tensor math visually: a single number is a scalar, a list is a vector, a grayscale image is a 2D matrix, and an RGB color image or video batch is a 3D/4D tensor.',
        takeaway: 'Every image, sound wave, and sentence enters a neural network simply as a grid of numbers (a Tensor).',
        cues: [
          '0D Scalar: a single temperature reading (23.5)',
          '1D Vector: one patient’s 4 vitals [HR, BP, Temp, SpO2]',
          '2D Matrix: a grayscale image (Height × Width pixel brightness 0–255)',
          '3D/4D Tensor: RGB color image (H × W × 3) or a training batch (Batch × H × W × 3)'
        ],
        visual: { type: 'tensor-dims', caption: 'Visual Tensor Hierarchy: From Single Number to Image Batch', data: {} }
      },
      S50: {
        keywords: ['Train Split', 'Validation Split', 'Test Split', 'Zero Leakage'],
        summary: 'Teaches the sacred rule of honest machine learning evaluation: split data into Train, Validation, and Test sets — and lock the Test set behind a strict Zero Data Leakage barrier.',
        takeaway: 'Evaluating a model on data it already saw is like grading a student with the exact answer key they memorized.',
        cues: [
          'Train (~70%): the textbook the model studies to adjust its weights',
          'Validation (~15%): practice quizzes used to tune settings and pick the best model',
          'Test (~15%): the locked final exam opened ONLY once at the very end',
          'Clinical/real-world warning: never put the same patient or duplicate photo in both Train and Test!'
        ],
        visual: { type: 'data-split', caption: 'Train / Validation / Test Discipline & Zero Data Leakage', data: { mode: 'split', train: 70, val: 15, test: 15 } }
      },
      S60: {
        keywords: ['Underfitting', 'Good Fit', 'Overfitting', 'Error Metrics'],
        summary: 'Shows how to diagnose the two classic learning failures — Underfitting (too simple) and Overfitting (memorizing noise) — by reading Train vs. Validation error.',
        takeaway: 'High train accuracy + poor validation accuracy means Overfitting: the model memorized instead of generalizing.',
        cues: [
          'Underfitting: model is too simple — fails on BOTH training and validation data',
          'Good Fit: captures the true signal — performs strongly on unseen validation data',
          'Overfitting: memorizes training noise — 99% on train, 65% on validation',
          'Quick fixes for overfitting: more data, augmentation, simpler model, dropout, early stopping'
        ],
        visual: { type: 'fit-curves', caption: 'Diagnosing Underfitting vs. Good Fit vs. Overfitting', data: { mode: 'bias-variance' } }
      },
      S70: {
        keywords: ['CPU vs GPU', 'Parallelism', 'Google Colab', 'VS Code'],
        summary: 'Explains why GPUs accelerate deep learning 10×–100× over CPUs and compares browser-based Google Colab against local VS Code for project development.',
        takeaway: 'CPUs excel at sequential logic; GPUs crush thousands of parallel tensor multiplications at once.',
        cues: [
          'Analogy: CPU = 8 PhD professors solving complex sequential puzzles; GPU = 4,000 students doing simple math simultaneously',
          'Show how to enable free T4 GPU runtime in Google Colab (Runtime → Change runtime type)',
          'Compare Google Colab (instant, shareable, cloud GPU) vs. VS Code (local repos, production apps)',
          'Remind students: save checkpoints to Google Drive because Colab sessions reset when idle'
        ],
        visual: { type: 'hardware-compare', caption: 'Compute Architecture: CPU vs. GPU & Workspace Choice', data: { leftTitle: 'CPU (Sequential)', leftMeta: '4–16 Fast Cores', leftDesc: 'OS logic, branching, data prep', rightTitle: 'GPU (Parallel)', rightMeta: '2,000–10,000+ Cores', rightDesc: 'Matrix & Tensor ops (10×–100× faster)' } }
      },
      S80: {
        keywords: ['Live Check', 'Split Lab', 'Colab GPU Check', 'Dual-Track'],
        summary: 'Hands-on verification lab where students inspect a tensor shape in Python, perform a stratified Train/Val/Test split, and verify zero overlap between sets.',
        takeaway: 'Always verify shapes and assert zero ID overlap in code before starting any training run.',
        cues: [
          'Track A: run the guided Colab cell to print image matrix shapes and verify Train/Val/Test counts',
          'Track B: write a `set(train_ids) & set(test_ids)` leakage assertion and test stratified splitting',
          'Confirm every student can see their Colab hardware spec (`nvidia-smi` or CPU info)',
          'Troubleshoot any NumPy/array shape questions live'
        ],
        visual: { type: 'dual-track', caption: 'Module 4 Live Lab: Tensor Shapes & Zero-Leakage Split', data: { trackA: ['Inspect 2D Image Matrix', 'Run 70/15/15 Split', 'Check Colab Runtime'], trackB: ['Write Leakage Assertion', 'Stratified Group Split', 'Compare CPU vs GPU Speed'], shared: 'Leak-Free Data Engineering Habit' } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Readiness Checklist', 'Bridge to CNN', 'Module 5 Prep'],
        summary: 'Runs a quick technical readiness checklist and sets the stage for Module 5, where we explore Machine Learning paradigms and unlock Convolutional Neural Networks (CNNs).',
        takeaway: 'With Tensor intuition and Zero-Leakage splits locked in, you are ready to build real ML & Vision architectures.',
        cues: [
          'Recap 3 anchors: Image = Matrix/Tensor, Zero Data Leakage, and Diagnosing Overfitting',
          'Check readiness: Colab working + basic X/y and Train/Val/Test concepts clear',
          'Share Dr. Kamanlı’s 3 reference lectures on Core AI Concepts & Technical Prep',
          'Preview Module 5: Supervised, Unsupervised, Reinforcement Learning & CNN filters'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 4 Synthesis → Bridge to ML Paradigms & CNN', data: { pillars: ['Image = 2D/3D Tensor', 'Train / Val / Test Lock', 'Spot Overfitting Early'], next: 'Next: 5. ML Types & CNN' } }
      }
    },

    /* ===================== MODULE 5: ML Types & CNN ===================== */
    M50: {
      S10: {
        keywords: ['Module 4 Recap', '3 ML Paradigms', 'CNN Vision', 'Objectives'],
        summary: 'Connects our data & tensor foundation to the three core learning paradigms (Supervised, Unsupervised, Reinforcement) and introduces Convolutional Neural Networks for vision.',
        takeaway: 'Choosing the right learning paradigm and architecture starts with knowing what kind of labels and data you have.',
        cues: [
          'Quick recap of Tensors & Zero-Leakage splits from Module 4',
          'Map today’s journey: 3 ML paradigms (first half) → CNN architecture for images (second half)',
          'Highlight that this module directly powers our first live CNN training in Module 7',
          'Encourage students to notice how every real-world AI problem maps to one of these 3 paradigms'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 5 Roadmap: Learning Paradigms & Vision CNNs', data: { pillars: ['Supervised / Unsup / RL', 'Why CNN for Images', 'Kernels & Pooling'], next: 'Goal: Match Problem → Paradigm → Architecture' } }
      },
      S20: {
        keywords: ['Labeled Data', 'Classification', 'Regression', 'Supervised ML'],
        summary: 'Explains Supervised Learning — learning from labeled (input, answer) pairs — split into Classification (predicting categories) and Regression (predicting continuous numbers).',
        takeaway: 'Have historical examples with known answers? Use Classification for categories and Regression for numbers.',
        cues: [
          'Classification examples: spam vs. ham, tumor vs. normal, defective vs. OK part',
          'Regression examples: house price, wind turbine power output, battery remaining life',
          'Explain why labeled data is the fuel — and why labeling quality matters (previewing Module 8)',
          'Quick classroom quiz: name 3 tasks and have students shout “Classification” or “Regression”'
        ],
        visual: { type: 'ml-scatter', caption: 'Supervised Learning: Classification Boundary vs. Regression Line', data: { mode: 'supervised' } }
      },
      S30: {
        keywords: ['Unlabeled Data', 'Clustering', 'Anomaly Detection', 'Unsupervised ML'],
        summary: 'Explores Unsupervised Learning, where algorithms discover hidden groupings, structure, or unusual outliers in raw data without any human-provided labels.',
        takeaway: 'When you have mountains of raw data but zero labels, Unsupervised Learning reveals natural clusters and anomalies.',
        cues: [
          'Clustering intuition (K-Means): grouping customers or sensor patterns by similarity',
          'Anomaly detection: spotting unusual factory vibration or credit-card fraud without prior examples',
          'Dimensionality reduction: compressing high-dimensional data for visualization',
          'Clarify that humans still interpret and name the clusters the algorithm discovers'
        ],
        visual: { type: 'ml-scatter', caption: 'Unsupervised Learning: Discovering Natural Clusters Without Labels', data: { mode: 'unsupervised' } }
      },
      S40: {
        keywords: ['RL Agent', 'Reward Signal', 'Policy', 'Trial & Error'],
        summary: 'Introduces Reinforcement Learning (RL): an agent learns an optimal decision policy through repeated trial-and-error interaction with an environment guided by rewards and penalties.',
        takeaway: 'RL learns sequential strategies from delayed rewards — not from static labeled datasets.',
        cues: [
          'Walk through the loop: State → Agent chooses Action → Environment gives Next State + Reward',
          'Explain Exploration (trying new moves) vs. Exploitation (using best known move)',
          'Real-world wins: robotics locomotion, game playing (AlphaGo), energy-grid optimization, RLHF in LLMs',
          'Note why RL is hard: reward design (“reward hacking”) and needing safe simulation environments'
        ],
        visual: { type: 'agent-loop', caption: 'Reinforcement Learning Loop: State, Action, Reward & Policy', data: { mode: 'rl', env: 'Environment', agent: 'RL Agent (Policy π)', top: 'State (sₜ) + Reward (rₜ)', bottom: 'Action (aₜ)' } }
      },
      S50: {
        keywords: ['Spatial Structure', 'Parameter Explosion', 'Translation Invariance', 'Why CNN'],
        summary: 'Explains why classical fully-connected (Dense) networks fail on images: flattening a photo destroys 2D neighbor relationships and causes millions of redundant weights.',
        takeaway: 'CNNs preserve 2D pixel neighborhoods and share small filters across the whole image so a cat is recognized anywhere.',
        cues: [
          'Calculate the parameter explosion: a tiny 256×256 RGB image flattened = 196,608 inputs × 1,000 neurons = 196M weights in layer 1 alone!',
          'Show what flattening destroys: pixels right above/below each other lose their spatial adjacency',
          'Explain Translation Invariance: a CNN edge filter works whether the object is top-left or bottom-right',
          'Conclude why CNNs became the backbone of medical imaging, inspection, and autonomous vision'
        ],
        visual: { type: 'compare-flow', caption: 'Why CNNs Win on Images: Preserving 2D Spatial Locality', data: { topLabel: 'Dense Network (Flattens 2D → 1D)', topNodes: ['2D Image', 'Flatten (Loses Space)', '196M Weights'], bottomLabel: 'CNN (2D Local Filters)', bottomNodes: ['2D Image', 'Shared 3×3 Kernels', 'Compact Feature Maps'] } }
      },
      S60: {
        keywords: ['Convolution Kernel', '3×3 Filter', 'Edge Detection', 'Feature Map'],
        summary: 'Demystifies the convolution operation: a small 3×3 numerical filter slides across an image, multiplying and summing local pixels to light up edges, corners, and textures.',
        takeaway: 'A convolution kernel is a tiny sliding pattern detector — and during training, the CNN invents the best kernels itself.',
        cues: [
          'Walk through one 3×3 sliding multiplication by hand on a simple vertical-edge patch',
          'Show how different 3×3 weights detect vertical edges, horizontal edges, or bright spots',
          'Emphasize the magic: we do NOT hand-pick kernel numbers — Backpropagation learns them from data!',
          'Explain stride (step size) and padding (preserving border pixels)'
        ],
        visual: { type: 'conv-kernel', caption: '2D Convolution: Sliding 3×3 Kernel → Feature Map', data: { mode: 'conv' } }
      },
      S70: {
        keywords: ['Max Pooling', 'Downsampling', 'Feature Hierarchy', 'Edges → Objects'],
        summary: 'Shows how Pooling shrinks feature maps to keep the strongest activations while stacking layers builds a visual hierarchy: pixels → edges → textures → parts → whole objects.',
        takeaway: 'Early CNN layers see edges; middle layers see textures and parts; deep layers recognize whole objects.',
        cues: [
          'Demonstrate 2×2 Max Pooling: keeps the highest response in each 2×2 window, cutting size by 4×',
          'Explain the dual benefit: faster compute + robustness to small shifts/jitter',
          'Trace the hierarchy: Layer 1 (lines/edges) → Layer 3 (eyes/wheels) → Layer 5 (face/car)',
          'Connect directly to our upcoming hands-on CNN code in Module 7'
        ],
        visual: { type: 'conv-kernel', caption: 'Max Pooling (2×2) & Hierarchical Feature Extraction', data: { mode: 'pool' } }
      },
      S80: {
        keywords: ['Filter Visualization', 'Feature Maps', 'Live Inspection', 'Dual-Track Lab'],
        summary: 'Live visual lab where students apply real edge/sharpen/blur kernels to an image in Colab and inspect what intermediate CNN feature maps actually “see”.',
        takeaway: 'Visualizing filter outputs turns CNNs from mysterious math into intuitive, inspectable visual detectors.',
        cues: [
          'Track A: run the interactive Colab cell with vertical/horizontal edge kernels on a sample photo',
          'Track B: experiment with custom 3×3 kernels and compare Max Pooling vs. Average Pooling outputs',
          'Highlight how strong edge responses appear bright while uniform background turns dark',
          'Connect this intuition to clinical Grad-CAM heatmaps (seeing where the model looked)'
        ],
        visual: { type: 'dual-track', caption: 'Module 5 Live Lab: Inspecting Convolution Filters', data: { trackA: ['Apply Edge & Blur Filters', 'Inspect Bright Feature Maps', 'Compare 2×2 Max Pooling'], trackB: ['Design Custom 3×3 Kernel', 'Compare Stride & Padding', 'Plot Multi-Channel Maps'], shared: 'See What a CNN Sees' } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Architecture Map', 'Bridge to Python', 'Module 6 Prep'],
        summary: 'Synthesizes the three ML paradigms and CNN building blocks, preparing the class to enter our hands-on Python & AI Project Lifecycle phase in Module 6.',
        takeaway: 'You can now match any problem to Supervised/Unsupervised/RL and explain how CNNs see images.',
        cues: [
          'Recap 3 anchors: 3 ML Paradigms, Sliding 3×3 Kernels, and Pooling → Feature Hierarchy',
          'Quick decision table: Tabular → Tree/ML, Images → CNN, Sequential Control → RL',
          'Share Dr. Kamanlı’s 4 reference lectures on ML Types & CNN Architecture',
          'Preview Module 6: AI Project Lifecycle + practical Python foundations in Colab'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 5 Synthesis → Entering Hands-On Python (Module 6)', data: { pillars: ['Sup / Unsup / RL Map', '3×3 Learned Kernels', 'Edges → Parts → Objects'], next: 'Next: 6. Lifecycle & Python' } }
      }
    },

    /* ===================== MODULE 6: Lifecycle & Python ===================== */
    M60: {
      S10: {
        keywords: ['Hands-On Phase', 'Project Lifecycle', 'Practical Python', 'Objectives'],
        summary: 'Launches the practical implementation phase: combining a disciplined 5-step AI project lifecycle with the exact 20% of Python you need for 80% of real AI work.',
        takeaway: 'You do not need to memorize all of Python to build AI — master the core 20% plus clean project structure.',
        cues: [
          'Frame Module 6 as the bridge from theory to writing and running real AI scripts',
          'Reassure Track A: we write small, crystal-clear, commented code blocks line by line',
          'Challenge Track B: focus on clean modular functions, error handling, and reproducible pipelines',
          'Preview 6.7: loading and summarizing a real dataset in Colab'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 6 Roadmap: Lifecycle Discipline & Core Python', data: { pillars: ['5-Step AI Lifecycle', 'Core 20% of Python', 'Live Data Script & Debug'], next: 'Goal: Write & Debug Your First AI Script' } }
      },
      S20: {
        keywords: ['Problem Framing', 'Data Prep', 'Train & Eval', 'Deploy & Monitor'],
        summary: 'Maps the 5-step AI Project Lifecycle from initial business/clinical idea to deployed model, showing where teams actually spend 80% of their time.',
        takeaway: 'Modeling is only one step — framing the problem and preparing clean data determine 80% of project success.',
        cues: [
          'Step 1: Define measurable goal & success metric before touching code',
          'Step 2: Collect, clean, label, and split data (zero leakage!)',
          'Step 3: Train a simple baseline first, then iterate architectures',
          'Step 4 & 5: Evaluate honestly on test set → deploy & monitor drift in production'
        ],
        visual: { type: 'pipeline-steps', caption: 'The 5-Step Applied AI Project Lifecycle', data: { steps: ['1. Frame Goal', '2. Data & Split', '3. Baseline Model', '4. Test & Audit', '5. Deploy'] } }
      },
      S30: {
        keywords: ['Right Problem', 'Baseline First', 'Data Alignment', 'Metric Choice'],
        summary: 'Teaches how to match a real-world problem to the right data modality, baseline model, and evaluation metric so projects never fail due to misaligned targets.',
        takeaway: 'Always align Problem → Data Type → Architecture → Metric before investing weeks in training.',
        cues: [
          'Match modality to architecture: Tabular → Gradient Boosting, Image → CNN, Text → Transformer',
          'Show why accuracy lies on imbalanced data (e.g., 99% healthy, 1% rare disease → use F1/Recall)',
          'Advocate the “Stupid Baseline First” rule: beat a simple baseline before adding complexity',
          'Check feasibility: is the input available at prediction time in the real world?'
        ],
        visual: { type: 'compare-flow', caption: 'Problem → Data → Architecture → Metric Alignment', data: { topLabel: 'Image Defect / Medical Scan', topNodes: ['RGB / MRI', 'CNN / U-Net', 'F1 / IoU / AUC'], bottomLabel: 'Sensor / Tabular Forecasting', bottomNodes: ['CSV / Time Series', 'XGBoost / MLP', 'MAE / RMSE'] } }
      },
      S40: {
        keywords: ['Variables', 'Lists []', 'Dictionaries {}', 'Data Structures'],
        summary: 'Covers the three foundational Python containers used in every AI notebook: variables for parameters, lists for ordered sequences, and dictionaries for structured configs/metrics.',
        takeaway: 'Variables hold settings, Lists hold ordered batches, and Dictionaries map named keys to values (just like JSON!).',
        cues: [
          'Variables: `learning_rate = 0.001`, `epochs = 10`, `model_name = "cnn_v1"`',
          'Lists: `scores = [0.81, 0.86, 0.91]` — indexing (`scores[0]`, `scores[-1]`) and `len()`',
          'Dictionaries: `result = {"acc": 0.91, "loss": 0.24}` — readable key-value lookup',
          'Show how JSON dataset labels (Module 8) are literally nested Python lists & dictionaries'
        ],
        visual: { type: 'code-anatomy', caption: 'Python Essentials P1: Variables, Lists & Dictionaries', data: { title: 'containers.py', lines: ['epochs = 10               # Variable (int)', 'lr     = 0.001            # Variable (float)', 'losses = [0.82, 0.41, 0.19]  # List (ordered)', 'cfg    = {"model": "CNN", "gpu": True}  # Dict'] } }
      },
      S50: {
        keywords: ['if / else', 'for Loops', 'def Functions', 'Control Flow'],
        summary: 'Introduces the three logic blocks that power training loops and data pipelines: conditionals (`if`), loops (`for`), and reusable functions (`def`).',
        takeaway: 'Conditionals make decisions, loops process thousands of samples, and functions keep your notebook clean and reusable.',
        cues: [
          'Conditionals: `if confidence >= 0.80: flag = "PASS" else: flag = "REVIEW"`',
          'For loops: iterating through every epoch or every image path automatically',
          'Functions (`def`): wrap repeated logic once so you never copy-paste bugs',
          'Remind beginners about Python’s 4-space indentation rule (the #1 syntax gotcha!)'
        ],
        visual: { type: 'code-anatomy', caption: 'Python Essentials P2: Conditionals, Loops & Functions', data: { title: 'control_flow.py', lines: ['def classify(prob):', '    if prob >= 0.5: return "POSITIVE"', '    return "NEGATIVE"', 'for p in [0.18, 0.74, 0.92]: print(classify(p))'] } }
      },
      S60: {
        keywords: ['NumPy', 'Pandas', 'Matplotlib', 'Keras / TF'],
        summary: 'Maps the four essential Python libraries that turn Python into an industrial AI workbench: NumPy (tensors), Pandas (tables), Matplotlib (charts), and TensorFlow/Keras (neural nets).',
        takeaway: 'You rarely code math from scratch — you compose four battle-tested libraries: NumPy, Pandas, Matplotlib, and Keras.',
        cues: [
          'NumPy: blazing-fast C-backed arrays & tensor math (`np.array`, `.shape`, `.mean()`)',
          'Pandas: Excel on steroids for loading CSVs, filtering, and checking missing values',
          'Matplotlib: plotting images, learning curves, and confusion matrices',
          'TensorFlow / Keras: assembling and training deep neural networks in ~15 lines of code'
        ],
        visual: { type: 'sector-grid', caption: 'The 4-Library Python AI Ecosystem', data: { sectors: [{ title: 'NumPy + Pandas', metric: 'Data & Tensors', detail: 'Fast arrays, matrix ops & CSV table cleaning' }, { title: 'Matplotlib', metric: 'Visual Audit', detail: 'Plot images, loss curves & error distributions' }, { title: 'Keras / TF', metric: 'Deep Learning', detail: 'Build, train & save CNNs in clean Python' }] } }
      },
      S70: {
        keywords: ['Live Coding', 'Data Loading', 'Summary Stats', 'Colab Script'],
        summary: 'Guided live coding session in Google Colab: import NumPy/Pandas/Matplotlib, load a sample dataset, compute summary statistics, and plot a quick distribution.',
        takeaway: 'Every real AI notebook begins with the same 15-line ritual: load, inspect shape, check missing values, and plot.',
        cues: [
          'Type the script live with students rather than rushing through pre-run output',
          'Run `.head()`, `.shape`, and `.describe()` to verify data integrity',
          'Plot one clean chart with Matplotlib so students see immediate visual feedback',
          'Encourage students to modify one variable and re-run to build muscle memory'
        ],
        visual: { type: 'code-anatomy', caption: 'Live Colab Ritual: Load → Inspect → Plot', data: { title: 'first_ai_script.py', lines: ['import numpy as np, pandas as pd', 'df = pd.read_csv("sample_data.csv")', 'print(df.shape, df.isna().sum())', 'df["score"].hist();  # Visual sanity check'] } }
      },
      S80: {
        keywords: ['Tracebacks', 'Debugging', 'Error Reading', 'Dual-Track Task'],
        summary: 'Teaches the single most liberating coding skill: how to read a Python error traceback from the bottom up without panicking, paired with a Dual-Track debugging exercise.',
        takeaway: 'Read Python tracebacks from the LAST line first — it tells you the exact error type and line number.',
        cues: [
          'Walk through the 4 most common beginner errors: `SyntaxError`, `NameError`, `IndexError`, `Shape mismatch`',
          'Show the golden rule: jump straight to the bottom line of the red box, then check the line number above it',
          'Track A: fix 3 intentionally planted bugs in a mini Colab notebook',
          'Track B: write a reusable `validate_batch(X, y)` helper that catches shape/NaN bugs early'
        ],
        visual: { type: 'pipeline-steps', caption: 'Calm Debugging Protocol: Read Bottom-Up', data: { steps: ['1. Read Last Line', '2. Find Line #', '3. Print Shape/Type', '4. Fix & Re-Run'] } }
      },
      S90: {
        keywords: ['3-Point Recap', 'First Script Review', 'Bridge to Vision', 'Module 7 Prep'],
        summary: 'Reviews students’ first working Python scripts and prepares the class to train a real end-to-end Convolutional Neural Network on images in Module 7.',
        takeaway: 'You now have the lifecycle blueprint, core Python fluency, and debugging calm needed to train a real CNN.',
        cues: [
          'Recap 3 anchors: 5-Step Lifecycle, Core Python (Lists/Dicts/Loops/Functions), and Bottom-Up Debugging',
          'Celebrate every Track A student who ran and fixed real Python code today',
          'Share Dr. Kamanlı’s 3 reference lectures on AI Project Lifecycle & Python Foundations',
          'Preview Module 7: resizing images, data augmentation, and training our first real CNN!'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 6 Synthesis → Training Our First CNN (Module 7)', data: { pillars: ['5-Step Lifecycle', 'Core 20% Python', 'Bottom-Up Debugging'], next: 'Next: 7. CNN Applications' } }
      }
    },

    /* ===================== MODULE 7: CNN Applications ===================== */
    M70: {
      S10: {
        keywords: ['First Vision Model', 'End-to-End CNN', 'Colab GPU', 'Module 7 Goal'],
        summary: 'Kicks off our first complete deep learning vision project: taking raw images all the way through preprocessing, CNN training, curve diagnosis, and confusion-matrix evaluation.',
        takeaway: 'Today you move from understanding CNNs to training and testing your own live image classifier.',
        cues: [
          'Connect Module 5 (CNN theory) + Module 6 (Python/Keras) into one working pipeline',
          'Switch Google Colab runtime to GPU (T4) together at the start of the session',
          'Walk through the 5 stages we will execute today: Prep → Augment → Build → Train → Audit',
          'Set expectation: accuracy alone is not enough — we will inspect real failure cases too'
        ],
        visual: { type: 'pipeline-steps', caption: 'Module 7 End-to-End Vision Pipeline', data: { steps: ['Resize & 0–1', 'Augment', 'CNN Layers', 'Train (Adam)', 'Confusion Matrix'] } }
      },
      S20: {
        keywords: ['Image Resize', '0–1 Normalization', 'Consistent Shape', 'Input Prep'],
        summary: 'Explains the two mandatory image preprocessing steps before any CNN sees a pixel: resizing all images to a uniform grid and scaling pixel values from 0–255 down to 0.0–1.0.',
        takeaway: 'Uniform dimensions let tensors batch together; 0–1 normalization keeps gradients stable and training fast.',
        cues: [
          'Show why mixed camera sizes (4000×3000 vs 640×480) cannot stack into one rectangular tensor',
          'Choose practical input sizes (e.g., 128×128 or 224×224) balancing detail vs. GPU memory',
          'Divide pixels by `255.0` so weights receive clean `0.0 – 1.0` numbers instead of huge `0 – 255` spikes',
          'Critical reminder: apply the EXACT same resize & scaling to Validation and Test images!'
        ],
        visual: { type: 'pipeline-steps', caption: 'Image Input Discipline: Resize & Normalize', data: { steps: ['Raw Photo (4K)', 'Resize (224×224)', 'Divide ÷ 255.0', 'Tensor [0.0..1.0]'] } }
      },
      S30: {
        keywords: ['Data Augmentation', 'Flip & Rotate', 'Small Datasets', 'Generalization'],
        summary: 'Shows how Data Augmentation artificially expands small image datasets on the fly using realistic flips, rotations, and brightness shifts to crush overfitting.',
        takeaway: 'Augmentation teaches the CNN to recognize the object — not the exact camera angle or lighting.',
        cues: [
          'Demonstrate safe transforms: horizontal flip, ±15° rotation, slight zoom, mild contrast jitter',
          'Domain caution! Never vertically flip a digit “6” (becomes “9”) or flip left/right medical laterality carelessly',
          'CRITICAL rule: apply augmentation ONLY to the Training set — NEVER to Validation or Test!',
          'Explain why on-the-fly Keras augmentation costs zero extra disk space'
        ],
        visual: { type: 'augment-grid', caption: 'On-the-Fly Data Augmentation (Training Set Only)', data: {} }
      },
      S40: {
        keywords: ['Conv2D', 'MaxPooling2D', 'Flatten + Dense', 'Keras Sequential'],
        summary: 'Translates our visual CNN diagram directly into ~12 readable lines of Keras code: alternating `Conv2D` + `MaxPooling2D` blocks followed by a classification head.',
        takeaway: 'Every block in code maps 1-to-1 to the theory: Conv2D finds features, MaxPool compresses, Dense decides.',
        cues: [
          'Walk line by line through `Conv2D(32, (3,3), activation="relu")` → `MaxPooling2D(2,2)`',
          'Explain why filter counts double as spatial size halves (32 → 64 → 128)',
          'Show `GlobalAveragePooling2D` / `Flatten` + `Dropout(0.3)` + final `Dense(num_classes, softmax)`',
          'Run `model.summary()` to inspect parameter counts at every layer'
        ],
        visual: { type: 'code-anatomy', caption: 'Assembling a Clean CNN in Keras (~10 Lines)', data: { title: 'cnn_model.py', lines: ['layers.Conv2D(32, 3, activation="relu"),', 'layers.MaxPooling2D(2),', 'layers.Conv2D(64, 3, activation="relu"),', 'layers.GlobalAveragePooling2D(), layers.Dense(k, "softmax")'] } }
      },
      S50: {
        keywords: ['Loss Function', 'Adam Optimizer', 'Epochs', 'Batch Size'],
        summary: 'Explains the four dials that control how a neural network trains: Loss (the scoreboard), Adam (smart weight updater), Batch Size (samples per step), and Epochs (full passes).',
        takeaway: 'Loss defines what “wrong” means; Adam adjusts weights; Batch Size balances GPU speed; Epochs set study rounds.',
        cues: [
          'Loss: `binary_crossentropy` (2 classes) vs. `sparse_categorical_crossentropy` (3+ classes)',
          'Optimizer: why `Adam(lr=1e-3)` is the reliable default starting point',
          'Batch Size (e.g., 32): feeding 32 images at once utilizes GPU parallelism cleanly',
          'Epochs: one full pass through the training set — pair with EarlyStopping to prevent over-training'
        ],
        visual: { type: 'pipeline-steps', caption: 'Training Loop Controls: Batch → Loss → Adam → Epoch', data: { steps: ['Batch (32 imgs)', 'Compute Loss', 'Adam Update', 'Repeat Epochs'] } }
      },
      S60: {
        keywords: ['Learning Curves', 'Train vs Val Loss', 'Early Stopping', 'Diagnosis'],
        summary: 'Teaches students to read Training vs. Validation Loss and Accuracy curves like an ECG monitor — spotting the exact epoch where learning stops and memorization begins.',
        takeaway: 'When Train Loss keeps dropping while Validation Loss bends upward, your model has started memorizing — stop there!',
        cues: [
          'Healthy curve: both Train and Val loss decline smoothly together',
          'Overfitting “V-shape”: Val loss bottoms out then climbs while Train loss hits near zero',
          'Underfitting: both curves stay flat and high (model too small or learning rate broken)',
          'Show how `ModelCheckpoint(save_best_only=True)` automatically keeps the peak epoch'
        ],
        visual: { type: 'fit-curves', caption: 'Reading Learning Curves: Healthy Convergence vs. Overfitting', data: { mode: 'learning-curve' } }
      },
      S70: {
        keywords: ['Live CNN Lab', 'Colab GPU Run', 'Unseen Inference', 'Prediction Test'],
        summary: 'Full hands-on lab in Google Colab: train our CNN on a real image dataset in under 2 minutes on GPU, then test it on brand-new unseen images.',
        takeaway: 'Watching your own trained CNN correctly classify unseen images turns deep learning into a real engineering superpower.',
        cues: [
          'Run `model.fit(...)` live and watch epoch-by-epoch train & val metrics update',
          'Plot the learning curves immediately after training completes',
          'Feed unseen test images (or student-uploaded samples) and inspect predicted class probabilities',
          'Highlight both confident hits AND interesting mistakes to dissect in 7.8'
        ],
        visual: { type: 'pipeline-steps', caption: 'Live Colab CNN Run: Train → Curve → Unseen Test', data: { steps: ['model.fit() GPU', 'Plot Val Curve', 'Load Unseen Img', 'Predict + Confidence'] } }
      },
      S80: {
        keywords: ['Confusion Matrix', 'Precision & Recall', 'F1-Score', 'Dual-Track'],
        summary: 'Moves beyond headline accuracy by building a Confusion Matrix and computing Precision, Recall, and F1-Score to see exactly WHICH classes the model confuses.',
        takeaway: 'A Confusion Matrix tells you not just how often the model is wrong, but exactly HOW it is wrong.',
        cues: [
          'Walk through TP, FP (False Alarm), FN (Missed Detection), and TN on a 2×2 clinical/industrial example',
          'Explain why missing a defect or disease (FN) is far costlier than a false alarm (FP)',
          'Show F1-Score as the harmonic balance between Precision and Recall',
          'Dual-Track task: Track A interprets the Confusion Matrix; Track B tunes augmentation/dropout to improve F1'
        ],
        visual: { type: 'confusion-iou', caption: 'Confusion Matrix: Precision, Recall & F1-Score Audit', data: { mode: 'confusion' } }
      },
      S90: {
        keywords: ['3-Point Recap', 'Error Analysis', 'Field Hardware', 'Module 8 Prep'],
        summary: 'Closes Module 7 with disciplined visual error analysis and bridges to Module 8: saving models, professional data labeling (YOLO/COCO), and deploying to NVIDIA Jetson Edge hardware.',
        takeaway: 'Always inspect your worst misclassified images — they tell you what data to collect or clean next.',
        cues: [
          'Recap 3 anchors: 0–1 Prep + Augmentation, Learning Curves, and Confusion Matrix / F1',
          'Show 3 misclassified test images: is it a blurry photo, a bad label, or a missing class example?',
          'Share Dr. Kamanlı’s 3 reference lectures on Fundamental CNN Applications',
          'Preview Module 8: TensorFlow saving, JSON/YOLO/COCO labeling, and NVIDIA Jetson Edge AI'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 7 Synthesis → From Cloud Notebook to Field Hardware', data: { pillars: ['Prep & Augmentation', 'Read Val Curves', 'Confusion Matrix & F1'], next: 'Next: 8. TF, Labeling & Jetson' } }
      }
    },

    /* ===================== MODULE 8: TF, Labeling & Jetson ===================== */
    M80: {
      S10: {
        keywords: ['Cloud to Field', 'Data Labeling', 'Edge AI', 'Module 8 Goal'],
        summary: 'Bridges the gap between a working Colab notebook and real industrial deployment: model saving, annotation standards, NumPy tensor fluency, and NVIDIA Jetson edge hardware.',
        takeaway: 'Production AI is a full system: clean annotations, portable saved models, and fast on-device inference.',
        cues: [
          'Ask: “Your CNN works in Colab — how do you actually put it on a factory camera or drone?”',
          'Map today’s 4 engineering pillars: Keras Saving, Annotation Standards, NumPy Tensors, and Jetson Edge AI',
          'Note that this module connects directly to GMM Engineering’s field edge deployments',
          'Preview the live NumPy + YOLO/COCO label inspection lab at 8.8'
        ],
        visual: { type: 'pipeline-steps', caption: 'Module 8 Roadmap: From Colab Prototype to Edge Device', data: { steps: ['Label Data', 'Train & Save .keras', 'NumPy Tensor Ops', 'Jetson Edge Run'] } }
      },
      S20: {
        keywords: ['TensorFlow / Keras', 'Model Saving', '.keras Format', 'Reproducible Load'],
        summary: 'Covers the clean TensorFlow/Keras serialization workflow: saving trained weights + architecture to a portable `.keras` or `SavedModel` artifact and reloading it for inference.',
        takeaway: 'Training happens once; saving a versioned model artifact lets any server or edge device run inference cleanly.',
        cues: [
          'Show `model.save("defect_v1.keras")` and `tf.keras.models.load_model(...)`',
          'Explain why you must also save class names and preprocessing specs alongside the weights',
          'Introduce lightweight export paths: TFLite / ONNX / TensorRT for edge acceleration',
          'Best practice: version every model with dataset version + validation F1 score'
        ],
        visual: { type: 'pipeline-steps', caption: 'Portable Model Lifecycle: Train → Save → Reload → Serve', data: { steps: ['model.fit()', 'save(".keras")', 'Export ONNX/TRT', 'Load & Predict'] } }
      },
      S30: {
        keywords: ['Annotation Quality', 'Data-Centric AI', 'Inter-Rater Agreement', 'Label Noise'],
        summary: 'Makes the case for Data-Centric AI: fixing 5% noisy or inconsistent bounding boxes almost always yields bigger accuracy gains than switching to a trendier neural architecture.',
        takeaway: 'A model can never be more consistent than the human labels it was trained to imitate.',
        cues: [
          'Show side-by-side: tight consistent box vs. sloppy loose box vs. missed object',
          'Explain why two labelers must follow a written Annotation Guide (Inter-Rater Agreement)',
          'Highlight active QA: auditing 10% of labels catches systemic bias before training wastes GPU hours',
          'Connect to clinical radiology labeling where expert consensus defines the gold standard'
        ],
        visual: { type: 'myth-shield', caption: 'Data-Centric Reality: Label Quality vs. Model Hype', data: { leftTitle: 'Noisy Labels', leftItems: ['Loose/inconsistent boxes', 'Missed edge objects', 'Conflicting class rules'], rightTitle: 'Gold Annotations', rightItems: ['Written labeling guide', 'Tight consistent bounds', 'QA review & consensus'] } }
      },
      S40: {
        keywords: ['JSON', 'YOLO (.txt)', 'COCO Format', 'Bounding Boxes'],
        summary: 'Compares the three industry-standard annotation formats — custom JSON, normalized YOLO `.txt` rows, and unified COCO JSON — so students can convert datasets effortlessly.',
        takeaway: 'YOLO stores normalized `class cx cy w h` per image; COCO stores pixel `[x, y, w, h]` in one master JSON.',
        cues: [
          'YOLO `.txt`: one text file per image, values normalized 0–1 (`0 0.52 0.48 0.24 0.30`)',
          'COCO `.json`: single manifest with `images`, `annotations`, and `categories` (supports polygons too!)',
          'Custom JSON: flexible key-value metadata for clinical or industrial pipelines',
          'Watch out for the #1 coordinate bug: mixing `[x_min, y_min, w, h]` with `[cx, cy, w, h]`!'
        ],
        visual: { type: 'label-formats', caption: 'Annotation Standards Compared: YOLO vs. COCO vs. JSON', data: {} }
      },
      S50: {
        keywords: ['NumPy Shape', 'Slicing', 'Broadcasting', 'Vectorization'],
        summary: 'Builds fluency in NumPy tensor manipulation — checking `.shape`, slicing regions of interest, and using vectorized broadcasting instead of slow Python loops.',
        takeaway: 'Think in `.shape` and vectorized array ops: one NumPy line runs 50×–100× faster than a Python for-loop.',
        cues: [
          'Always print `.shape` and `.dtype` first (e.g., `(32, 224, 224, 3)`, `float32`)',
          'Slicing crops an image ROI in one expression: `crop = img[y1:y2, x1:x2, :]`',
          'Broadcasting: `img / 255.0` or `(img - mean) / std` applies across all pixels instantly',
          'Explain `axis=0` (across batch) vs. `axis=-1` (across color channels)'
        ],
        visual: { type: 'tensor-dims', caption: 'NumPy Tensor Thinking: Shape, ROI Slicing & Broadcasting', data: {} }
      },
      S60: {
        keywords: ['Edge AI', 'Low Latency', 'Data Privacy', 'Cloud vs On-Device'],
        summary: 'Contrasts Cloud AI against On-Device Edge AI across four engineering axes: real-time latency, offline reliability, privacy/compliance, and recurring bandwidth cost.',
        takeaway: 'When milliseconds, offline factories, or private cameras matter, bring the AI model to the data at the Edge.',
        cues: [
          'Latency: a conveyor belt or brake system cannot wait 300ms for a cloud round-trip',
          'Privacy: hospital cameras and factory floors keep sensitive footage strictly local',
          'Reliability: Edge AI keeps working even when internet connectivity drops',
          'Hybrid pattern: train heavy models in Cloud, deploy compact optimized models to Edge'
        ],
        visual: { type: 'compare-flow', caption: 'Cloud AI vs. On-Device Edge AI Trade-Offs', data: { topLabel: 'Cloud AI (Massive Scale)', topNodes: ['Camera', 'Internet Upload', 'Cloud GPU', '150–500ms Latency'], bottomLabel: 'Edge AI (Local Real-Time)', bottomNodes: ['Camera', 'On-Device Jetson', 'Local Action', '5–25ms · Offline Safe'] } }
      },
      S70: {
        keywords: ['NVIDIA Jetson', 'TensorRT', 'FP16 / INT8', 'Real-Time Stream'],
        summary: 'Introduces the NVIDIA Jetson family (Orin Nano / NX / AGX) and the live edge inference pipeline: camera capture → preprocessing → TensorRT acceleration → actuator/alert.',
        takeaway: 'NVIDIA Jetson packs a low-power GPU into a palm-sized board, running real-time vision at 10–60 FPS via TensorRT.',
        cues: [
          'Compare Jetson Orin Nano (15W compact edge) up to AGX Orin (multi-camera robotics/industrial)',
          'Explain TensorRT optimization: layer fusion + FP16/INT8 quantization = 3×–5× faster inference',
          'Trace a real field pipeline: CSI/RTSP Camera → Resize → TensorRT Engine → PLC/Alert',
          'Highlight thermal & power budgets: edge engineering cares about Watts per FPS!'
        ],
        visual: { type: 'pipeline-steps', caption: 'NVIDIA Jetson Real-Time Edge Inference Flow', data: { steps: ['CSI / IP Camera', 'GPU Preproc', 'TensorRT (FP16)', '30+ FPS Action'] } }
      },
      S80: {
        keywords: ['NumPy Lab', 'Label Overlay', 'BBox Check', 'Dual-Track'],
        summary: 'Hands-on Colab lab combining NumPy image slicing/normalization with parsing and drawing a real YOLO/COCO bounding box overlay to verify annotation accuracy.',
        takeaway: 'Always render your parsed bounding boxes back onto sample images — visual overlay catches coordinate bugs in 2 seconds.',
        cues: [
          'Track A: slice an image patch with NumPy and plot a YOLO bounding box over a sample image',
          'Track B: write a clean YOLO-to-COCO coordinate converter function and verify round-trip accuracy',
          'Check for common off-by-one or swapped width/height bugs live',
          'Connect directly to how object detection and segmentation datasets are prepared for Kaggle'
        ],
        visual: { type: 'dual-track', caption: 'Module 8 Live Lab: NumPy Slicing & Label Verification', data: { trackA: ['Crop Image ROI', 'Plot YOLO Box Overlay', 'Verify Class Labels'], trackB: ['Code YOLO ↔ COCO Conv.', 'Benchmark Vectorized Op', 'Save & Reload .keras'], shared: 'Production-Ready Data & Tensor Skills' } }
      },
      S90: {
        keywords: ['3-Point Recap', 'End-to-End Flow', 'Capstone Prep', 'Module 9 Prep'],
        summary: 'Synthesizes the cloud-to-edge pipeline and previews our grand finale in Module 9: Kaggle competitions, pixel-level Image Segmentation, and the U-Net architecture.',
        takeaway: 'You now understand the full engineering chain from clean labeled data to real-time Edge AI hardware.',
        cues: [
          'Recap 3 anchors: Data-Centric Labeling (YOLO/COCO), NumPy Tensor Ops, and Cloud vs. Jetson Edge',
          'Invite questions about edge hardware, camera streams, or dataset annotation tools',
          'Share Dr. Kamanlı’s 4 reference lectures + academic papers on Vision & Edge systems',
          'Preview Module 9 Capstone: Kaggle discipline, U-Net Segmentation, IoU/Dice & Showcase!'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 8 Synthesis → Grand Finale Capstone (Module 9)', data: { pillars: ['Gold Labels (YOLO/COCO)', 'Vectorized NumPy', 'Jetson Edge Inference'], next: 'Next: 9. Kaggle & U-Net Final' } }
      }
    },

    /* ===================== MODULE 9: Kaggle & U-Net Final ===================== */
    M90: {
      S10: {
        keywords: ['Final Capstone', 'Kaggle Practice', 'U-Net Vision', 'Showcase Goal'],
        summary: 'Opens the grand finale module uniting everything from Modules 1–8: reproducible Kaggle competition discipline, pixel-precise U-Net image segmentation, and real clinical/industrial showcases.',
        takeaway: 'Module 9 turns your 8 weeks of foundations into portfolio-grade competitive and clinical AI practice.',
        cues: [
          'Celebrate reaching the final planet of the AI4LL curriculum!',
          'Frame today’s twin peaks: Competitive Reproducibility (Kaggle + CV) & Pixel-Level Vision (U-Net)',
          'Preview the real clinical/industrial walkthrough (including MRI segmentation & defect masking)',
          'Set the stage for students’ next learning path after graduation from AI4LL'
        ],
        visual: { type: 'summary-pillars', caption: 'Module 9 Capstone: Competitive & Clinical Vision Mastery', data: { pillars: ['Kaggle & Honest CV', 'U-Net Segmentation', 'IoU / Dice & Showcase'], next: 'Goal: Real-World Portfolio & Next Path' } }
      },
      S20: {
        keywords: ['Kaggle Datasets', 'Free Cloud GPUs', 'Public Notebooks', 'Reproducibility'],
        summary: 'Introduces Kaggle as the world’s largest open AI gym: free weekly GPU hours, thousands of curated datasets, versioned notebooks, and real-world engineering benchmarks.',
        takeaway: 'Kaggle is the fastest way to build a public, reproducible AI portfolio using free GPUs and real datasets.',
        cues: [
          'Walk through Kaggle’s 4 pillars: Datasets, Notebooks (free T4/P100 GPUs), Competitions, and Learn',
          'Show how to read winning solution write-ups to learn practical tricks textbooks never teach',
          'Emphasize reproducibility: pinning random seeds and logging every experiment cleanly',
          'Encourage every student to publish at least one clean baseline notebook after this course'
        ],
        visual: { type: 'hardware-compare', caption: 'Kaggle Ecosystem: Open Data, Free GPUs & Reproducible Code', data: { leftTitle: 'Open Datasets & Code', leftMeta: '100K+ Curated Sets', leftDesc: 'Versioned notebooks & winning write-ups', rightTitle: 'Free Cloud Compute', rightMeta: '30h/wk Free GPU', rightDesc: 'Zero-setup T4/P100 accelerators in browser' } }
      },
      S30: {
        keywords: ['K-Fold CV', 'Trust Your CV', 'Leaderboard Overfit', 'Experiment Log'],
        summary: 'Teaches the #1 rule of Kaggle Grandmasters and clinical AI alike: “Trust your local Cross-Validation” — never chase noisy public leaderboard spikes.',
        takeaway: 'A disciplined 5-Fold Cross-Validation score beats lucky leaderboard chasing every single time.',
        cues: [
          'Explain 5-Fold CV: every sample is validated out-of-fold once, giving a rock-solid average score',
          'Use GroupKFold for medical patients or video clips so no subject leaks across folds',
          'Explain the “Public vs. Private Leaderboard Shake-Up” trap when teams overfit public scores',
          'Keep an experiment log: only accept a change when OOF CV genuinely improves'
        ],
        visual: { type: 'data-split', caption: '5-Fold Cross-Validation: Honest Out-Of-Fold Discipline', data: { mode: 'kfold', folds: 5 } }
      },
      S40: {
        keywords: ['Classification', 'Object Detection', 'Pixel Masking', 'Segmentation'],
        summary: 'Contrasts image-level Classification (“what is in this photo?”), Detection (“where is the box?”), and Image Segmentation (“which exact pixels belong to the target?”).',
        takeaway: 'Segmentation assigns a class label to EVERY single pixel — essential when exact shape and area matter.',
        cues: [
          'Classification: one label for the whole image (e.g., “Road” or “Tumor Present”)',
          'Detection: rectangular bounding box around the object',
          'Segmentation: pixel-exact mask tracing curved boundaries (organ volume, road lanes, micro-cracks)',
          'Show why clinical MRI measurement and autonomous lane-keeping require pixel masks, not coarse boxes'
        ],
        visual: { type: 'compare-flow', caption: 'Vision Granularity: Classification → Detection → Segmentation', data: { topLabel: 'Image-Level / Box-Level', topNodes: ['Classification (1 Label)', 'Detection (Bounding Box)'], bottomLabel: 'Pixel-Level Precision', bottomNodes: ['Segmentation (Exact Pixel Mask)', 'Exact Area & Shape'] } }
      },
      S50: {
        keywords: ['Semantic Seg.', 'Instance Seg.', 'Class vs Object ID', 'Vision Choice'],
        summary: 'Clarifies the difference between Semantic Segmentation (all cars share one “car” mask) and Instance Segmentation (Car #1, Car #2, Car #3 each get distinct pixel masks).',
        takeaway: 'Use Semantic Segmentation for regions/tissues (“where is road/tumor?”) and Instance Segmentation when you must count individual objects.',
        cues: [
          'Semantic: groups all pixels of the same class together (ideal for sky, road, tumor area, crop field)',
          'Instance: separates overlapping objects of the same class (ideal for counting cells, people, or parts)',
          'Note Panoptic Segmentation combines both background stuff + countable foreground things',
          'Match the task complexity to what the business/clinical metric actually requires'
        ],
        visual: { type: 'compare-flow', caption: 'Semantic Segmentation vs. Instance Segmentation', data: { topLabel: 'Semantic Segmentation', topNodes: ['Every Car Pixel → Same Color', 'Great for Regions & Area'], bottomLabel: 'Instance Segmentation', bottomNodes: ['Car #1 ≠ Car #2 ≠ Car #3', 'Great for Counting & Tracking'] } }
      },
      S60: {
        keywords: ['U-Net', 'Encoder', 'Decoder', 'Skip Connections'],
        summary: 'Unpacks the iconic U-Net architecture: a contracting Encoder captures “what” is in the image, an expanding Decoder restores “where” it is, and Skip Connections preserve razor-sharp edges.',
        takeaway: 'U-Net’s secret weapon is Skip Connections — bridging fine spatial detail from the Encoder directly into the Decoder.',
        cues: [
          'Left side (Encoder / Contracting): Conv + Pool shrinks resolution to understand high-level context (“WHAT”)',
          'Bottom (Bottleneck): deepest compressed semantic representation',
          'Right side (Decoder / Expanding): upsampling rebuilds full-resolution pixel masks (“WHERE”)',
          'Horizontal Skip Connections: copy crisp edge maps across so fine boundaries are never blurred away'
        ],
        visual: { type: 'unet-arch', caption: 'U-Net Architecture: Encoder → Bottleneck → Decoder + Skip Connections', data: {} }
      },
      S70: {
        keywords: ['IoU (Jaccard)', 'Dice Coefficient', 'Overlap Metric', 'Class Imbalance'],
        summary: 'Explains why pixel accuracy misleads on small targets (a 98% background mask gets 98% accuracy by predicting nothing!) and introduces IoU and Dice overlap metrics.',
        takeaway: 'IoU = Intersection / Union and Dice = 2×Intersection / (A + B) measure true mask overlap even on tiny lesions.',
        cues: [
          'Expose the Pixel Accuracy trap: if a lesion covers 2% of an MRI, predicting all-black scores 98% accuracy!',
          'IoU (Jaccard): overlap area divided by combined union area (0.0 = miss, 1.0 = perfect match)',
          'Dice (F1 for pixels): `2 |A ∩ B| / (|A| + |B|)` — standard in medical imaging competitions',
          'Bonus tip: combining Binary Cross-Entropy + Dice Loss trains sharper segmentation boundaries'
        ],
        visual: { type: 'confusion-iou', caption: 'Segmentation Metrics: IoU (Jaccard) & Dice Overlap Intuition', data: { mode: 'iou' } }
      },
      S80: {
        keywords: ['Clinical Case', 'Industrial Case', 'Live Walkthrough', 'Student Showcase'],
        summary: 'Live end-to-end walkthrough of real clinical/industrial AI pipelines (including SUBÜ YAZEM & GMM Engineering MRI/vision cases) followed by student project highlights.',
        takeaway: 'Real-world AI combines clean data splits, explainable visual overlays, and human-in-the-loop verification.',
        cues: [
          'Walk through a real clinical MRI / industrial inspection case from raw scan to Grad-CAM/mask overlay',
          'Show how human-in-the-loop uncertainty flags protect safety in critical decisions',
          'Invite students to showcase their Colab experiments, PEAS designs, or Kaggle baselines',
          'Give constructive engineering feedback focused on data hygiene and clear metrics'
        ],
        visual: { type: 'dual-track', caption: 'Capstone Showcase: Clinical & Industrial AI in Action', data: { trackA: ['Inspect MRI / Defect Overlays', 'Present Domain PEAS Plan', 'Audit Metric Trade-offs'], trackB: ['Demo Colab / Kaggle Baseline', 'Show 5-Fold CV & IoU/F1', 'Discuss Edge Deployment'], shared: 'Evidence-First Engineering Showcase' } }
      },
      S90: {
        keywords: ['9-Module Synthesis', 'Next Path', 'Open Community', 'Graduation'],
        summary: 'Synthesizes the entire 9-module AI4LL journey from zero-jargon foundations to U-Net & Edge AI, and hands every participant a clear 90-day self-study and project roadmap.',
        takeaway: 'AI mastery is built by shipping small, honest, real-world projects — keep building with the YAZEM community!',
        cues: [
          'Zoom out across all 9 planets: Foundations (1–3) → Core Engineering (4–6) → Applied Vision & Edge (7–9)',
          'Give a concrete 30-60-90 day next path: 1 Kaggle baseline → 1 domain dataset → 1 deployed demo',
          'Share Assoc. Prof. Dr. Ali Furkan Kamanlı’s full YouTube playlist & DergiPark research archive',
          'Thank SUBÜ YAZEM, Asst. Prof. Dr. Onur Canpolat, and all participants — stay connected!'
        ],
        visual: { type: 'summary-pillars', caption: 'AI4LL Program Closing: Your 9-Module Mastery & Next Path', data: { pillars: ['Phase 1: AI & Agents', 'Phase 2: Math, ML & Python', 'Phase 3: CNN, Edge & U-Net'], next: 'Next: Ship Your First Portfolio Project!' } }
      }
    }
  };

  // University Classroom "Try With AI" Student Practice Prompts
  // Teaches learners HOW to prompt, test, and verify AI rather than passively reading.
  const CURATED_PROMPTS = {
    'M10.S30': 'Act as a university tutor. Compare writing traditional if/else rules vs. training a Machine Learning model to detect ripe tomatoes in photos. Give 1 concrete failure case for each, then ask me 1 quick check question.',
    'M10.S40': 'Explain AI > Machine Learning > Deep Learning > Generative AI using a hospital example in 4 short bullet points. Then quiz me with 2 real-world tools and ask me which layer each belongs to.',
    'M10.S50': 'Why did neural networks stall in the 1980s and explode after 2012? Compare Data, GPU Compute, and Transformer Architecture in a 3-row table with 1 real milestone year per row.',
    'M10.S60': 'Show me step-by-step how an LLM predicts the next token for "The trophy did not fit in the suitcase because it was too ___". Explain which word "it" attends to and list the top 3 next-token probabilities.',
    'M10.S80': 'Give me 3 short factual statements about Sakarya University of Applied Sciences — hide 1 subtle hallucination inside them and let me guess which one is fabricated before you reveal it.',
    'M20.S40': 'Explain why a 10-layer neural network without ReLU or Sigmoid collapses into a single straight line. Use a 2-line numerical example I can verify by hand.',
    'M20.S50': 'Walk me through 1 single training step (Forward Pass -> Loss -> Backpropagation -> Weight Update) with just 1 input x=2, weight w=0.5, target y=4, and learning rate 0.1. Show every number.',
    'M20.S60': 'Draw a small 6-node ASCII campus map and trace Breadth-First Search (BFS) vs. Depth-First Search (DFS) step-by-step from Entrance to Lab 110-A. Show the Queue vs. Stack at each step.',
    'M20.S70': 'Using a 6-city road graph with distances and straight-line heuristics h(n), trace A* search using f(n) = g(n) + h(n) and show which branch gets pruned.',
    'M30.S30': 'Help me build a PEAS table (Performance, Environment, Actuators, Sensors) for an autonomous greenhouse irrigation agent. Then point out 2 real-world sensor failures I must guard against.',
    'M40.S40': 'Write a 6-line Python/NumPy snippet for Google Colab that creates a 0D scalar, 1D vector, 2D grayscale image matrix, and 3D RGB image tensor, and prints each `.shape`.',
    'M40.S50': 'Give me a short Python example that accidentally causes Data Leakage by normalizing before splitting Train/Test — then show the corrected Zero-Leakage version and explain why.',
    'M50.S60': 'Show a 5x5 pixel matrix with a sharp vertical edge and multiply it step-by-step with a 3x3 vertical edge kernel [[-1,0,1],[-1,0,1],[-1,0,1]]. Explain why the center lights up.',
    'M60.S80': 'Give me a 10-line Python AI snippet with 2 intentional beginner bugs (a shape mismatch and a NameError). Do NOT show the fix yet — guide me to read the traceback bottom-up.',
    'M70.S60': 'Simulate a 10-epoch training log where Train Loss keeps dropping from 0.9 to 0.05 while Validation Loss bottoms at epoch 5 and rises. Ask me which epoch to save and why.',
    'M70.S80': 'Create a 2x2 Confusion Matrix for a factory defect detector (1000 parts, 20 real defects). Calculate Accuracy, Precision, Recall, and F1, and explain why 98% Accuracy can still be dangerous.',
    'M80.S40': 'Convert this YOLO bounding box `0 0.50 0.40 0.20 0.30` on a 640x480 image into COCO pixel format `[x_min, y_min, width, height]` step-by-step so I can verify the math.',
    'M90.S60': 'Explain U-Net Encoder, Bottleneck, Decoder, and Skip Connections using a medical MRI segmentation analogy. What happens to mask edges if we remove Skip Connections?',
    'M90.S70': 'Suppose a tumor covers only 2% of an MRI slice. Show mathematically why a model predicting all-zeros gets 98% Pixel Accuracy but 0.00 IoU and 0.00 Dice Score.'
  };

  function buildStudentAIPrompt(p, m, extra) {
    const key = `${p.id}.${m.code}`;
    if (CURATED_PROMPTS[key]) return CURATED_PROMPTS[key];
    const kws = (extra.keywords || []).slice(0, 3).join(', ');
    return `Act as a university AI mentor for "${m.num} ${m.title}" (Module ${p.num}: ${p.short}). Explain ${kws} with 1 concrete real-world example from engineering or healthcare, give a 5-line Google Colab check if relevant, and ask me 1 verification question so I prove I understood it.`;
  }

  // Merge per-lesson content directly onto window.AI4LL_DATA.planets[*].moons[*]
  if (window.AI4LL_DATA && Array.isArray(window.AI4LL_DATA.planets)) {
    window.AI4LL_DATA.planets.forEach((p) => {
      const pMap = LESSON_CONTENT[p.id];
      if (!pMap || !Array.isArray(p.moons)) return;
      p.moons.forEach((m) => {
        const extra = pMap[m.code];
        if (extra) {
          m.keywords = extra.keywords;
          m.summary = extra.summary;
          m.takeaway = extra.takeaway;
          m.cues = extra.cues;
          m.visual = extra.visual;
          m.aiPrompt = buildStudentAIPrompt(p, m, extra);
        }
      });
    });
  }
})();
