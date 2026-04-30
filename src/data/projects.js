// 项目数据 —— 直接在这里编辑/添加项目
//
// 字段说明:
//   id          唯一字符串
//   title       项目名称
//   period      时间
//   role        角色
//   tags        小标签（class project / personal 等，显示在标题下方）
//   summary     一句话简介（折叠时显示）
//   problem     "Problem & Opportunity" 段落（可选）
//   goals       目标列表（可选）
//   contributions  "My Role" 列表（可选）
//   process     "Process & Approach" 列表（可选）
//   outcome     "Outcome & Next Steps" 列表（可选）
//   takeaways   "Takeaways" 列表（可选）
//   tech        技术栈数组
//   cover       封面图（已 import 的图片对象）
//   gallery     图片数组：[{ src, caption }]
//   links       { demo, github, figma }

import boubouLogo from "../assets/projects/boubou/logo.png";
import boubouDashboard from "../assets/projects/boubou/dashboard.png";
import boubouAddLog from "../assets/projects/boubou/add-log.png";
import boubouLog from "../assets/projects/boubou/log.png";
import boubouProfile from "../assets/projects/boubou/profile.png";

import sprintEda from "../assets/projects/sprint/eda-by-sex.png";
import sprintTreeMale from "../assets/projects/sprint/tree-male.png";
import sprintTreeFemale from "../assets/projects/sprint/tree-female.png";

import mjHome from "../assets/projects/memoryjar/homepage.png";
import mjEntry from "../assets/projects/memoryjar/entry.png";
import mjCalendar from "../assets/projects/memoryjar/calendar.png";
import mjCollection from "../assets/projects/memoryjar/collection.png";
import mjProfile from "../assets/projects/memoryjar/profile.png";

import interSignin from "../assets/projects/inter/signin.png";
import interOpportunities from "../assets/projects/inter/opportunities.png";
import interAssessment from "../assets/projects/inter/assessment_1.png";
import interConfidence from "../assets/projects/inter/confidence.png";

export const projects = [
  {
    id: "capstone",
    title: "11th & Pine: Immersive Storytelling Design",
    period: "January 2026 – June 2026",
    role: "Product / PM (Senior Capstone, 5-person team, sponsored by UW School of Drama)",
    tags: ["Capstone", "In Progress", "Product Design", "UX Design", "Frontend"],
    summary:
      "An INFO Capstone project, sponsored by the UW School of Drama, that maps CHOP (Capitol Hill Occupied Protest) oral histories onto the physical spaces where the events took place, turning a static digital archive into an embodied, walkable experience.",
    problem:
      "CHOP's history largely lives in digital archives that are hard to engage with or visualize spatially, and visitors to Capitol Hill have no way to imagine how everyday locations were shaped by the protest. Location-based storytelling can reconnect memory, space, and narrative, letting users walk through the neighborhood and encounter layered narratives tied to specific places.",
    goals: [
      "Make CHOP oral histories accessible through embodied, place-based interaction",
      "Translate static archival material into an immersive walking experience",
      "Build a testable end-to-end prototype that can be handed off to the sponsor",
    ],
    contributions: [
      "Led product strategy and cross-functional PM across UW Drama sponsors, faculty advisor, and the design / engineering team",
      "Ran weekly sponsor sync meetings, maintained backlog and milestones in Miro, and reported progress to capstone faculty",
      "Helped clarify MVP scope (GPS-triggered storytelling + a guided walking experience) and aligned team priorities behind it",
      "Conducted market research on location-based storytelling apps and competitive analysis of audio tours / locative media to inform design direction",
      "Co-led user research and usability testing with 8–10 participants; co-designed user flows and IA, synthesized findings into a prioritized feature roadmap",
      "Bridged design and engineering, contributing to discussions on how front-end interactions connect to back-end systems (GPS triggers, ECHOES API / data flow)",
      "Contributed to the React + Mapbox GL prototype: real-time walking simulation with dynamic map controls, GPS-based geofencing, off-route detection, and interactive UI components",
    ],
    process: [
      "Defined MVP scope around GPS-triggered storytelling and a guided walking experience",
      "Collaborated closely with sponsors to align design decisions with research goals and to understand constraints of the ECHOES platform",
      "Ran competitive analysis of audio tours / locative media apps to inform design direction",
      "Iteratively refined the user flow: Onboarding → Walking → Story Triggering → Viewing Full Archive",
      "Built high-fidelity Figma prototypes to simulate an end-to-end, testable user experience",
      "Incorporated ongoing feedback from instructors and sponsors to improve usability, clarity, and narrative flow",
    ],
    outcome: [
      "Project is ongoing; planned release Spring 2027",
      "Next: build out the testable React front-end prototype and integrate with ECHOES API or a mock back-end for GPS-triggered content",
      "Refine interaction details: onboarding, navigation cues, and audio transitions",
      "Run additional user testing to evaluate usability and immersion",
      "Document the technical architecture for clean handoff to follow-on development",
    ],
    takeaways: [
      "Got better at translating abstract concepts (digital archives, oral histories) into concrete UX flows",
      "Learned to design for real-world interaction (space, movement, and physical context), not just screens",
      "Practiced balancing creative ambition with technical feasibility under real sponsor constraints",
      "Early ambiguity in scope was the hardest part; consistent sponsor communication was what kept the project grounded in real-world goals",
    ],
    tech: ["React", "Mapbox GL", "Leaflet", "Tailwind CSS", "Figma", "Miro"],
    // cover / gallery 等 demo 出来后再补
    links: {
      // demo / GitHub / Figma 链接稍后补上
    },
  },

  {
    id: "salmon",
    title: "Commercial Salmon Disease Detector",
    period: "June 2025",
    role: "Data Scientist (INFO 371, 2-person team)",
    tags: ["Class Project", "Machine Learning"],
    summary:
      "Classification pipeline for flagging diseased salmon in commercial processing, built to hit a strict false-positive constraint without sacrificing detection.",
    problem:
      "Commercial salmon processors need to catch diseased fish early, but a noisy classifier creates real cost: false positives waste healthy product. The challenge was building a model that meets an operational false-positive ceiling while still catching as many true positives as possible.",
    contributions: [
      "Built classification models on salmon morphological data to identify diseased samples in processing pipelines",
      "Performed data preprocessing: handled missing values, applied one-hot encoding for categorical features, and normalized numeric inputs",
      "Implemented Logistic Regression (L2 regularization) and Random Forest models, with hyperparameter tuning for model selection",
      "Achieved a 0.028 false positive rate on the test set, meeting operational constraints while maintaining detection performance",
    ],
    process: [
      "Cleaned and prepared the morphological dataset (missing values, encoding, normalization)",
      "Trained baseline Logistic Regression with L2 regularization, then a Random Forest for comparison",
      "Tuned hyperparameters and selected the model that satisfied the false-positive constraint",
      "Evaluated on a held-out test set against the operational FPR target",
    ],
    outcome: [
      "Final model meets the deployment constraint (FPR ≤ 0.028) on held-out data",
      "Documented trade-offs between false-positive rate and recall, providing a basis for threshold selection in production",
    ],
    takeaways: [
      "Learned to design model selection around operational constraints, not just accuracy",
      "Reinforced the importance of disciplined preprocessing: small encoding/normalization choices changed model behavior noticeably",
    ],
    tech: ["Python", "scikit-learn", "Pandas", "NumPy", "Logistic Regression", "Random Forest"],
    // cover / gallery 等 code 改进后再补
    links: {
      // GitHub 链接等代码改完后再补
    },
  },

  {
    id: "sprint",
    title: "100m Sprint Performance Analysis",
    period: "June 2025",
    role: "Data Analyst (CSE 163, 2-person team)",
    tags: ["Class Project", "Data Science"],
    summary:
      "End-to-end analysis of what physical traits drive elite 100m sprint performance, combining 120 years of Olympic data with World Athletics records to model and predict sprint times.",
    problem:
      "Sprint performance depends on a tangle of interacting factors: age, height, weight, and sex. That interaction makes it a great fit for applying statistical testing and machine learning to ask: what physical traits actually correlate with running fast?",
    goals: [
      "Identify the peak performance age, height, and weight for male and female sprinters",
      "Predict 100m sprint times from athlete biometric features",
      "Validate findings with hypothesis testing rather than just visual inspection",
    ],
    contributions: [
      "Cleaned and merged two datasets (Kaggle Olympic athletes + World Athletics sprint records) on athlete name and year",
      "Performed exploratory analysis and feature engineering, including IQR outlier removal, name normalization, and sex-segmented aggregation",
      "Built and tuned predictive models: Linear Regression, Decision Tree Regression, and Decision Tree Classification (with GridSearchCV)",
      "Ran t-tests (α = 0.05) to verify whether the visually-suggested optimal values were statistically significant",
      "Wrote up methodology, results, and limitations in a final report",
    ],
    process: [
      "Filtered both datasets to 100m events only and merged on athlete + year",
      "Cleaned the merged data: handled missing values, normalized name formats, and removed outliers via IQR",
      "Explored the data by sex to surface patterns in age / height / weight vs. sprint time",
      "Built regression models to predict sprint times and classification trees to separate Elite vs. Competitive athletes",
      "Evaluated models using R² and Mean Squared Error, then compared across approaches",
    ],
    outcome: [
      "Identified statistically significant peak ages: 22 (male) and 32 (female)",
      "Found optimal builds: 183cm / 79kg (male) and 168cm / 59kg (female)",
      "Linear and tree models both surfaced height and sex as the strongest predictors of sprint time",
      "Future work: incorporate training-regimen data and explore non-linear models like gradient-boosted trees",
    ],
    takeaways: [
      "Got hands-on experience with the full data-science loop: cleaning, EDA, modeling, evaluation, and write-up",
      "Learned the value of pairing visual inspection with hypothesis testing before drawing conclusions",
      "Built intuition for when a simple linear model is enough vs. when a tree-based approach adds value",
    ],
    tech: [
      "Python", "Pandas", "NumPy", "scikit-learn",
      "Matplotlib", "Seaborn", "SciPy", "Jupyter",
    ],
    cover: sprintEda,
    gallery: [
      { src: sprintEda, caption: "Sprint time vs. age, height, and weight, split by sex" },
      { src: sprintTreeMale, caption: "Decision tree classifier: male sprinters (Elite vs. Competitive)" },
      { src: sprintTreeFemale, caption: "Decision tree classifier: female sprinters" },
    ],
    links: {
      github: "https://github.com/YifanJ6/100m-sprint-performance-analysis",
      demo: "",
    },
  },

  {
    id: "boubou",
    title: "BouBou: Bouldering Log App",
    period: "Summer 2025",
    role: "Front-end Developer (4-person team)",
    tags: ["Class Project", "Web Development"],
    summary:
      "A team-built React + Firebase web app that lets boulderers log climbs, track progress over time, and visualize trends.",
    problem:
      "Many climbers track their sends through fragmented tools: Notes apps, camera rolls, and scattered spreadsheets. We saw an opportunity for a lightweight, dedicated bouldering log that put logging, progression, and reflection in one place.",
    goals: [
      "Create a centralized tool for climbers to log bouldering sessions",
      "Enable users to visualize progress and improvement over time",
      "Support image uploads for each climb",
    ],
    contributions: [
      "Built core React components and managed application state with Hooks to support dynamic session logging",
      "Integrated Firebase Authentication and Realtime Database for secure user accounts and persistent climb data",
      "Collaborated with a 4-person team via Git/GitHub: pull request reviews, branch management, and merge-conflict resolution",
    ],
    process: [
      "Identified key user needs and core features through team discussion",
      "Built front-end components with React and JavaScript",
      "Integrated backend services with Firebase",
      "Refined features through iterative feedback",
    ],
    outcome: [
      "Delivered a functional web-app prototype with auth, logging, dashboard, and goal-setting flows",
      "Future improvements: more analytics, mobile optimization, richer progress visualizations",
    ],
    takeaways: [
      "Strengthened front-end skills in a real, multi-person project setting",
      "Gained hands-on experience with team-based Git workflows and code review",
    ],
    tech: ["React", "JavaScript", "Firebase Auth", "Firebase Realtime DB", "Git/GitHub"],
    cover: boubouLogo,
    gallery: [
      { src: boubouDashboard, caption: "Dashboard: current grade, check-in, goal, progress trend" },
      { src: boubouAddLog, caption: "Logging a new climb with date, location, difficulty, result, photo" },
      { src: boubouLog, caption: "Filterable log feed sorted by date" },
      { src: boubouProfile, caption: "Profile: settings, recent logs, sort preferences" },
    ],
    links: {
      github: "https://github.com/YifanJ6/project-BouBou",
      demo: "",
    },
  },

  {
    id: "memoryjar",
    title: "Memory Jar: Micro Journaling App",
    period: "February 2026",
    role: "Designer (INFO 442, individual project)",
    tags: ["Class Project", "UX Design"],
    summary:
      "A lightweight journaling concept that asks for one meaningful moment a day, designed to make reflection feel achievable instead of overwhelming.",
    problem:
      "Most journaling apps fail the same way: they ask too much. A blank page, a long prompt, a streak that punishes you for skipping a day, and the journaling habit dies in week two. Memory Jar reframes the prompt into a single, low-friction question, and rewards showing up rather than writing a lot.",
    contributions: [
      "Solo end-to-end design: research, concept, IA, wireframes, and high-fidelity mockups in Figma",
      "Designed the daily entry flow around a 100-character cap and an optional photo + color-of-the-day, removing typical journaling friction",
      "Built a year-view 'jar' visualization that turns showing up into a tangible artifact: each month is a jar that fills with colored stars",
    ],
    tech: ["Figma", "UX Design", "Wireframing", "Mobile Design"],
    galleryLayout: "mobile",
    gallery: [
      { src: mjHome,       caption: "Homepage: daily prompt and recent moments resurfaced" },
      { src: mjEntry,      caption: "Entry: 100-char cap, optional photo, color-of-the-day" },
      { src: mjCalendar,   caption: "Calendar: see which days you showed up" },
      { src: mjCollection, caption: "Year view: each month is a jar that fills with stars" },
      { src: mjProfile,    caption: "Profile: stats, friends, settings" },
    ],
    links: {
      figma:
        "https://www.figma.com/design/tJVL3iuRIbdkJm8uNl543r/INFO442-Individual-Prototype?node-id=0-1&t=fl2jVQNYkkvqPLCK-1",
    },
  },

  {
    id: "inter",
    title: "Inter: Internship Navigation App",
    period: "November 2025",
    role: "Designer (INFO 360, 3-person team)",
    tags: ["Class Project", "UX Design"],
    summary:
      "A UX concept that helps Chinese international students navigate U.S. internship searches, turning visa, requirement, and application uncertainty into structured guidance.",
    problem:
      "Chinese international students face a triple-layered uncertainty when looking for U.S. internships: visa constraints, opaque job requirements, and an unfamiliar application process. Existing job platforms treat all candidates the same. Inter is designed around the specific friction this audience hits, surfacing structured guidance and tailored recommendations instead of a generic feed.",
    contributions: [
      "Co-led design as one of three designers: research synthesis, ideation, wireframes, and high-fidelity mockups in Figma",
      "Shaped the information architecture around visa-status-aware filtering and step-by-step application guidance",
    ],
    tech: ["Figma", "UX Design", "Wireframing", "User Research"],
    cover: interOpportunities,
    gallery: [
      { src: interSignin,        caption: "Sign-in: quick brand intro and login flow" },
      { src: interAssessment,    caption: "Career path assessment: guided onboarding" },
      { src: interOpportunities, caption: "Recommended opportunities matched to user goals" },
      { src: interConfidence,    caption: "Confidence-moment journal tied to career events" },
    ],
    links: {
      figma:
        "https://www.figma.com/design/f2WUwcdFfItfaLDSFOclF7/360---Group-3-Ideation?node-id=0-1&t=Z9VkuwhucuYOt5hO-1",
    },
  },

  // 把后续项目加在这里 ——
];

export const skills = {
  Languages: ["Chinese (native)", "English (fluent)"],
  Programming: ["SQL", "Python (Pandas, NumPy, scikit-learn)", "R", "Java", "JavaScript"],
  "Data Analysis": ["EDA", "Statistical analysis", "Feature engineering", "Model evaluation"],
  "Data Visualization": ["Tableau", "Matplotlib", "Seaborn"],
  Tools: ["Git/GitHub", "Jupyter Notebook", "Excel", "Firebase", "Azure DevOps"],
  "Frontend & Product Development": ["React", "HTML/CSS", "Mapbox GL", "Figma"],
};

export const contact = {
  email: "jiyifan001@gmail.com",
  linkedin: "https://www.linkedin.com/in/yifan-ji-a225802a0",
  github: "https://github.com/YifanJ6",
  resume: "/Resume.pdf",
};
