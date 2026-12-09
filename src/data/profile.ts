// All site content lives here. Edit this file to update the website —
// the components only render what is defined below.

export type AreaId = "cv" | "vlm" | "llm" | "autonomy" | "science";

export const site = {
  name: "Ajay Wanekar",
  firstName: "Ajay",
  fullName: "Ajay Devidas Wanekar",
  description:
    "Ajay Wanekar, AI/ML engineer and M.Tech student at IIT Hyderabad, working on computer vision, vision-language models, LLMs and agentic AI.",
  badge: "AI / ML Engineer · IIT Hyderabad",
  since: "/Building since 2023",
  location: "Hyderabad, India",
  email: "gs25mtech14301@iith.ac.in",
  // Main profile (home, projects): latest AI resume. Company pages keep their own earlier resume.
  resume: "/ajay-wanekar-resume-ai.pdf",
  companyResume: "/ajay-wanekar-resume.pdf",
  photo: "/ajay-wanekar.jpg",
  // Empty links are hidden on the site.
  github: "https://github.com/ajaywanekar",
  linkedin: "https://www.linkedin.com/in/ajaywanekar/",
};

export const hello = {
  short: "I'm Ajay, an AI/ML engineer and M.Tech student at IIT Hyderabad.",
  paragraphs: [
    "I build perception and multimodal AI: from sonar and near-infrared object detection for autonomous vessels, to vision-language models, to LLM systems that retrieve, reason and respond.",
    "Over 2+ years across three IIT Hyderabad labs, I've built datasets from scratch, fine-tuned VLMs and published my research at IEEE.",
  ],
  facts: [
    { label: "Now", value: "M.Tech, Energy Science & Technology, IIT Hyderabad (2027)" },
    { label: "Before", value: "B.E. Electrical Engineering, SPPU (2022)" },
    { label: "Labs", value: "LFOVIA · TIHAN · WINET" },
    { label: "Based in", value: "Hyderabad, India" },
  ],
};

export const statement =
  "I engineer computer vision, vision-language and agentic AI, taking sensor data through fine-tuned models to systems that perceive, reason and act, and I lead that work from plan to delivery.";

export const areas: { id: AreaId; label: string; color: string; tags: string[] }[] = [
  { id: "cv", label: "Computer Vision", color: "#5ab0ff", tags: ["Detection", "Tracking", "Re-identification"] },
  { id: "vlm", label: "Vision-Language Models", color: "#8b7cff", tags: ["Florence-2", "Qwen2-VL", "Llama 3.2 Vision", "OCR"] },
  { id: "llm", label: "LLMs & RAG", color: "#d07cff", tags: ["Hybrid retrieval", "Semantic search", "Intent classification", "STT / TTS"] },
  { id: "autonomy", label: "Autonomous Systems", color: "#ffb547", tags: ["Sonar", "Near-infrared", "AUVs & ASVs"] },
  { id: "science", label: "ML for Science", color: "#4fd1a5", tags: ["Gaussian Processes", "XGBoost", "LOOCV"] },
];

export type Experience = {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  tags: string[];
  areas: AreaId[];
};

export const experience: Experience[] = [
  {
    id: "exp-lfovia",
    role: "Project Associate",
    org: "LFOVIA Lab, IIT Hyderabad",
    period: "Sep 2024 – Jul 2025",
    summary:
      "Evaluated and fine-tuned vision-language models (Florence-2 Base/Large, Llama 3.2 Vision and Qwen2-VL) for multimodal text-image understanding and text recognition (OCR), and benchmarked task-specific models including RetinaFace, DeepFace and Siamese architectures for targeted detection, face analysis and visual tracking / re-identification.",
    tags: ["VLMs", "Fine-tuning", "OCR", "Face analysis", "Re-identification"],
    areas: ["vlm", "cv"],
  },
  {
    id: "exp-tihan",
    role: "Junior Research Assistant",
    org: "TIHAN, IIT Hyderabad",
    period: "Nov 2023 – Jul 2024",
    summary:
      "Worked on multimodal maritime perception: developed and curated near-infrared and sonar datasets, and built sensor-specific preprocessing, annotation, data-quality and model-training pipelines for robust object detection in complex maritime environments, resulting in an IEEE conference publication.",
    tags: ["Maritime perception", "Near-infrared", "Sonar", "Object detection"],
    areas: ["cv", "autonomy"],
  },
  {
    id: "exp-winet",
    role: "Research Intern",
    org: "WINET Lab, IIT Hyderabad",
    period: "Jul 2023 – Nov 2023",
    summary:
      "Built foundational sonar-based underwater object-detection datasets with annotation, Python preprocessing, data augmentation and markup pipelines to improve data quality and model robustness. Published at IEEE i-COSTE 2023.",
    tags: ["Sonar", "Dataset curation", "Data augmentation"],
    areas: ["cv", "autonomy"],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  context?: string;
  metric: { value: string; label: string };
  problem: string;
  approach: string[];
  result: string;
  tech: string[];
  areas: AreaId[];
  // Look of the planet drawn on the project's cover.
  planet: { from: string; to: string; ring?: string };
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "conversational-ai",
    title: "Multi-Channel Conversational AI Platform",
    subtitle: "LLMs · Hybrid RAG · Voice",
    metric: { value: "4", label: "channels, one platform" },
    problem:
      "Customer-care conversations are split across voice, chat and email, and each channel needs fast, accurate, multilingual answers grounded in customer data.",
    approach: [
      "Multi-tenant platform unifying voice, chat and email",
      "Real-time speech-to-text / text-to-speech with multilingual support",
      "Hybrid RAG (semantic + keyword retrieval) with LLM-based intent classification",
    ],
    result:
      "Low-latency customer-care interactions across channels, with answers grounded in each business's own data.",
    tech: ["LLMs", "Hybrid RAG", "Semantic search", "STT / TTS", "Intent classification", "Python"],
    areas: ["llm"],
    planet: { from: "#e3a8ff", to: "#5b2a9e", ring: "#d07cff" },
  },
  {
    id: "vlm-evaluation",
    title: "Vision-Language Models vs Task-Specific Detectors",
    subtitle: "VLMs · Computer Vision · Benchmarking",
    metric: { value: "5", label: "vision tasks benchmarked" },
    problem:
      "Can general-purpose vision-language models replace the separate, task-specific detectors usually built for each computer vision problem?",
    approach: [
      "Evaluated VLMs on object detection, segmentation, age & gender classification, crowd analysis and action recognition",
      "Curated and annotated RGB and depth datasets with structured preprocessing, labeling and quality validation",
      "Benchmarked and fine-tuned models in Python pipelines using precision / recall and IoU",
      "Fine-tuned and evaluated the VLMs for text recognition (OCR), reading text directly from images",
    ],
    result:
      "A standardized evaluation pipeline comparing VLMs with conventional detectors, with more consistent training data and more scalable, efficient data processing.",
    tech: ["Florence-2", "Qwen2-VL", "Llama 3.2 Vision", "OCR", "PyTorch", "RGB-D"],
    areas: ["vlm", "cv"],
    planet: { from: "#b9c6ff", to: "#2b2f9e" },
  },
  {
    id: "maritime-perception",
    title: "Maritime Perception with Sonar & Near-Infrared",
    subtitle: "Autonomous vessels · Object detection",
    context: "WINET Lab & TIHAN, IIT Hyderabad · 2023–24",
    metric: { value: "2", label: "IEEE papers" },
    problem:
      "Autonomous underwater and surface vehicles must detect objects where cameras struggle (murky water, low light and glare), and labeled sonar and near-infrared data is scarce.",
    approach: [
      "Built sonar and near-infrared datasets from the ground up",
      "Sensor-specific preprocessing, annotation and augmentation pipelines",
      "Trained and evaluated object-detection models for complex maritime scenes",
    ],
    result:
      "Two papers at IEEE i-COSTE 2023: one on sonar-based detection for AUVs and one on near-infrared detection for ASVs.",
    tech: ["Sonar", "Near-infrared", "Object detection", "Python", "Data augmentation"],
    areas: ["cv", "autonomy"],
    planet: { from: "#8fd3ff", to: "#0b3d7a", ring: "#5ab0ff" },
    links: [
      { label: "Sonar paper (IEEE)", href: "https://ieeexplore.ieee.org/abstract/document/10500768" },
      { label: "Near-infrared paper (IEEE)", href: "https://ieeexplore.ieee.org/abstract/document/10500797" },
    ],
  },
  {
    id: "reactor-ml-thesis",
    title: "Hybrid ML for a Methane-Coupling Plasma Reactor",
    subtitle: "M.Tech thesis · ML for Science",
    context: "M.Tech thesis · IIT Hyderabad",
    metric: { value: "0.996", label: "cross-validated R²" },
    problem:
      "Predicting the performance of a non-oxidative methane coupling DBD reactor normally takes costly experimental trials, and only 24 experiments were available.",
    approach: [
      "Benchmarked Linear Regression, Random Forest, XGBoost and Gaussian Process Regression",
      "One-hot feature engineering and leave-one-out cross-validation for small-data generalization",
      "Feature-importance analysis and a study of extrapolation and confounding limits",
      "Recently adopted the RRSI technique to rigorously verify that model improvements are real, not noise",
    ],
    result:
      "Gaussian Process Regression reached cross-validated R² up to 0.996 across six outputs (CH₄ conversion, H₂ and C₂–C₄ selectivities), pointing to Bayesian Optimization for experiment-guided tuning.",
    tech: ["Gaussian Processes", "XGBoost", "Random Forest", "scikit-learn", "LOOCV", "RRSI"],
    areas: ["science"],
    planet: { from: "#ffd59a", to: "#a1461f" },
  },
  {
    id: "battery-health",
    title: "Lithium-Ion Battery Health and Remaining Life",
    subtitle: "Energy storage · ML for Science",
    context: "Open project · NASA battery ageing data",
    metric: { value: "3.1%", label: "SOH error on unseen cells" },
    problem:
      "Battery storage systems and EVs need to know how healthy each cell is and how many cycles it has left, using only signals a battery management system sees in normal use.",
    approach: [
      "Health features from partial voltage, temperature and charging signals, never the full-discharge capacity (that would leak the answer)",
      "Compared Linear Regression, Random Forest, XGBoost and Gaussian Process Regression, always tested on a battery the model never saw",
      "Remaining life to 70% health from predicted SOH and the training cells' fade rate",
      "Gaussian Process uncertainty band calibrated without touching the test cell",
    ],
    result:
      "XGBoost reached 3.1% SOH error (R² 0.86) across 4 cells and 636 cycles; remaining life within 20.5 cycles on average. The 95% band covers 92% of cycles but is wide, because only four cells are available.",
    tech: ["Python", "XGBoost", "Gaussian Processes", "scikit-learn", "Plotly", "Battery analytics"],
    areas: ["science"],
    planet: { from: "#a8f0c6", to: "#1f6b4a" },
    links: [
      { label: "Live dashboard", href: "https://ajaywanekar.github.io/battery-health-ml/results/dashboard.html" },
      { label: "Code (GitHub)", href: "https://github.com/ajaywanekar/battery-health-ml" },
    ],
  },
  {
    id: "wind-turbine",
    title: "Wind Turbine Performance and Energy Loss",
    subtitle: "Wind energy · SCADA analytics",
    context: "Open project · 3.6 MW turbine, one year of SCADA data",
    metric: { value: "806 MWh", label: "lost energy found" },
    problem:
      "A wind turbine loses energy to stops, underperformance and curtailment, and the operator needs to know where and how much from its 10-minute SCADA data.",
    approach: [
      "Learned the turbine's real power curve with the IEC-style method of bins, with robust outlier removal",
      "XGBoost expected-power model on wind speed and direction, trained Jan–Sep and tested Oct–Dec",
      "Labelled every record as normal, underperforming, stopped or curtailed",
      "Estimated lost energy per category and month, plus capacity factor and availability",
    ],
    result:
      "806 MWh lost in a year (461 MWh from stops); capacity factor 34.9%, availability 94.3%. The expected-power model cut error to 119 kW vs 196 kW for the manufacturer curve.",
    tech: ["Python", "XGBoost", "Pandas", "Plotly", "SCADA", "Power curves"],
    areas: ["science"],
    planet: { from: "#c7e8ff", to: "#2a5d8a", ring: "#8cc8ff" },
    links: [
      { label: "Live dashboard", href: "https://ajaywanekar.github.io/wind-turbine-performance/results/dashboard.html" },
      { label: "Code (GitHub)", href: "https://github.com/ajaywanekar/wind-turbine-performance" },
    ],
  },
];

export type Publication = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  areas: AreaId[];
  url?: string;
};

export const publications: Publication[] = [
  {
    id: "pub-sonar-auv",
    title:
      "Novel Approach to Underwater Object Detection Using Sonar Sensors for Autonomous Underwater Vehicles (AUVs)",
    authors: ["Wanekar A. D.", "Mannam N. P. B.", "Rajalakshmi P."],
    venue: "IEEE i-COSTE 2023, pp. 1–5",
    year: 2023,
    areas: ["cv", "autonomy"],
    url: "https://ieeexplore.ieee.org/abstract/document/10500768",
  },
  {
    id: "pub-nir-asv",
    title:
      "Object Detection and Classification for Autonomous Surface Vehicles (ASVs) Through Near-Infrared Imaging",
    authors: ["Wanekar A. D.", "Mannam N. P. B.", "Rajalakshmi P."],
    venue: "IEEE i-COSTE 2023, pp. 1–6",
    year: 2023,
    areas: ["cv", "autonomy"],
    url: "https://ieeexplore.ieee.org/abstract/document/10500797",
  },
];

// `kind` is the small label on the card (defaults to "Hackathon").
export const achievements: { title: string; event: string; url?: string; urlLabel?: string; kind?: string; anchor?: string }[] = [
  {
    title: "Finalist",
    event: "Build Your Bharat Hackathon 2026, Next Bharat Ventures (Suzuki Innovation Center)",
    anchor: "#build-your-bharat",
  },
  {
    title: "Top 10, All India",
    event: "Meta × Pragati AI Hackathon",
    url: "https://www.facebook.com/photo/?fbid=773214201874755",
    urlLabel: "View announcement",
  },
  { title: "2nd Place", event: "AI and X Hackathon, IIT Hyderabad" },
  {
    kind: "Certification",
    title: "Japanese",
    event: "Learn to Read and Write in Japanese: From Zero to Hero (Udemy, November 2026)",
    url: "https://ude.my/UC-4fef3161-6be4-4fba-8272-64a692969c69",
    urlLabel: "View certificate",
  },
];

export const skills: { group: string; color: string; items: string[] }[] = [
  { group: "Languages", color: "#ffb547", items: ["Python", "SQL"] },
  {
    group: "ML",
    color: "#4fd1a5",
    items: ["PyTorch", "TensorFlow", "CUDA", "scikit-learn", "NumPy", "Pandas", "Gaussian Processes", "XGBoost", "Random Forest"],
  },
  {
    group: "Vision",
    color: "#5ab0ff",
    items: ["YOLO", "CNNs", "RetinaFace", "DeepFace", "Siamese networks", "Object detection", "Tracking", "Segmentation"],
  },
  {
    group: "VLMs",
    color: "#8b7cff",
    items: ["Florence-2", "Qwen2-VL", "Llama 3.2 Vision", "OCR / text recognition", "Multimodal data"],
  },
  {
    group: "LLMs",
    color: "#d07cff",
    items: ["Transformers", "LLM fine-tuning", "RAG", "Hybrid retrieval", "Semantic search", "Intent classification", "STT / TTS"],
  },
];

export const now = {
  updated: "November 2026",
  statement:
    "Exploring how vision-language models and agentic systems can give autonomous systems and edge AI a higher-level, semantic understanding of the world.",
  items: [
    "Completing my M.Tech thesis on ML-guided reactor optimization at IIT Hyderabad",
    "Building with agentic AI: systems that perceive, reason and act",
    "Looking at how multimodal models can run closer to the edge",
    "Learning Japanese: certified in reading and writing Japanese (Udemy, November 2026)",
  ],
};

// "Beyond the lab": personal photos shown last on the home page, after all professional sections.
// Photos live in public/life (cropped, resized, metadata stripped).
// Japanese certificate, shown with the "Learning Japan" photos on the home page and company pages.
export const japaneseCert = {
  text: "Certified: Learn to Read and Write in Japanese, From Zero to Hero (Udemy, November 2026).",
  url: "https://ude.my/UC-4fef3161-6be4-4fba-8272-64a692969c69",
};

// Home-page-only additions to "Beyond the lab" (not used on the company pages).
export const japaneseCertPhoto = {
  src: "/life/japanese-certificate.jpg",
  alt: "Udemy certificate of completion: Learn to Read and Write in Japanese, From Zero to Hero",
  caption: "Certified: Learn to Read and Write in Japanese, From Zero to Hero (Udemy, November 2026).",
  contain: true,
};

export const hackathonGroup = {
  id: "build-your-bharat",
  label: "Hackathon",
  title: "Build Your Bharat 2026, finalist",
  wide: true,
  photos: [
    { src: "/life/byb-pitch.jpg", alt: "Pitching LightSpeakAI to the jury at the Build Your Bharat Hackathon", caption: "Pitching LightSpeakAI to the jury in the finals." },
    { src: "/life/byb-team.jpg", alt: "Team LightSpeakAI at the Build Your Bharat Hackathon", caption: "Team LightSpeakAI at Suzuki Innovation Center." },
    { src: "/life/byb-cohort.jpg", alt: "Group photo of the Build Your Bharat Hackathon cohort", caption: "The Build Your Bharat 2026 cohort, Next Bharat Ventures." },
    { src: "/life/byb-certificate.jpg", alt: "Build Your Bharat Hackathon certificate for Team LightSpeakAI", caption: "Certificate from Next Bharat Ventures, Team LightSpeakAI.", contain: true },
  ],
};

export const beyond = {
  statement:
    "Curiosity does not stop when the lab closes. I build things for fun, learn from people who have gone further than me, and I am deeply curious about Japan, its language and its design.",
  groups: [
    {
      label: "Creativity",
      title: "Building for fun",
      photos: [
        { src: "/life/robot-face.jpg", alt: "Small robot with a cat face on a 2-inch LCD", caption: "A desk companion I built: a 2-inch LCD face, speaker, touch and motion sensors." },
        { src: "/life/robot-case.jpg", alt: "Purple 3D-printed cat-shaped case", caption: "Its 3D-printed cat case, front." },
      ],
    },
    {
      label: "Curiosity",
      title: "Learning Japan",
      photos: [
        { src: "/life/hiragana-worksheet.jpg", alt: "Handwritten hiragana practice worksheet", caption: "Hiragana Lesson 1, in my own handwriting, with pronunciation notes." },
        { src: "/life/hiragana-practice.jpg", alt: "Class screen showing the day's hiragana practice set", caption: "Today's practice set: vowels and the K-row, stroke order first." },
        { src: "/life/hiragana-class.jpg", alt: "Japanese class with a hiragana chart on the screen", caption: "Japanese class: working through the hiragana chart." },
        { src: "/life/guidebook.jpg", alt: "Japanese travel guidebook about India", caption: "India through Japanese eyes: the Chikyu no Arukikata guide." },
        { src: "/life/seiko.jpg", alt: "Seiko chronograph on a wrist", caption: "Japanese design up close: a Seiko chronograph." },
      ],
    },
    {
      label: "Encouragement",
      title: "Learning from others",
      photos: [
        { src: "/life/astronaut-talk.jpg", alt: "Talk by astronaut Group Captain Shubhanshu Shukla at IIT Hyderabad", caption: "Listening to Group Captain Shubhanshu Shukla, Axiom-4 pilot, at IIT Hyderabad." },
        { src: "/life/bookstore.jpg", alt: "Bookshelf of non-fiction books", caption: "Reading beyond AI: startups, money and the mind." },
        { src: "/life/iith-sunrise.jpg", alt: "IIT Hyderabad tower at sunrise", caption: "Sunrise at IIT Hyderabad." },
        { src: "/life/campus-evening.jpg", alt: "Campus buildings at sunset", caption: "Evening light on campus." },
      ],
    },
  ],
};
