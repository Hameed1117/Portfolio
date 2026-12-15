/*
  SITE CONTENT
  ------------
  This is the only file you need to edit to update the website.

  To add a project: copy one block inside `projects`, paste it where you want
  it to appear, and change the text.
    areas  : any of "robotics", "ai", "ml" (decides which filter shows it)
    metrics: up to 3 short numbers, written as ["value", "label"]
    details: the bullet points shown when the card is opened
    links  : optional, written as { label: "Name", url: "https://..." }

  To add a job, add a block inside `experience`.
  To change the typing line in the hero, edit `roles`.
*/
window.SITE = {
  name: "Khadhar Hameed Khan Pathan",
  email: "pathankhadhar007@gmail.com",
  github: "https://github.com/Hameed1117",
  linkedin: "https://www.linkedin.com/in/khadharpathan",
  cv: "assets/Khadhar_CV.pdf",
  timezone: "America/New_York",

  roles: [
    "build vision systems for drones.",
    "ship LLM agents that use tools.",
    "train RL policies in simulation.",
    "run ML pipelines in production."
  ],

  intro: "AI and ML engineer based in New Jersey, with an M.S. in Data Science from NJIT. I design LLM agents, vision systems and production ML pipelines.",

  stats: [
    { value: 91, suffix: "%", label: "field detection accuracy, up from 72%" },
    { value: 35, suffix: "+", label: "typed tools in my MCP server" },
    { value: 137.7, decimals: 1, suffix: "", label: "average reward in AirSim" },
    { value: 100, suffix: "K+", label: "records processed every day" }
  ],

  about: [
    "I am an AI and ML engineer based in East Newark, New Jersey, with an M.S. in Data Science from NJIT. My work spans LLM agents, computer vision, reinforcement learning and production machine learning.",
    "Across my roles I have delivered ML systems for enterprise clients, built perception and flight software for field robotics, and designed an LLM assistant for a pharmacy.",
    "My research interests center on how agents learn from experience and plan ahead, and on what language models depend on internally."
  ],


  interests: [
    {
      id: "robotics",
      title: "Robotics",
      text: "Perception, control and autonomy for drones and ground platforms, including detection, tracking, gimbal stabilization and ArduPilot flight stacks."
    },
    {
      id: "ai",
      title: "AI",
      text: "LLM agents, tool use and retrieval, alongside research into what language models rely on internally."
    },
    {
      id: "ml",
      title: "Machine learning",
      text: "Forecasting, evaluation and MLOps, from feature engineering through to retraining in production."
    }
  ],

  projects: [
    {
      title: "Wildlife monitoring drones",
      org: "Kashmir World Foundation",
      period: "Sep 2025 to May 2026",
      areas: ["robotics", "ml"],
      summary: "Detection, tracking and flight software for aerial and ground platforms that monitor wildlife in the field.",
      metrics: [["72% to 91%", "field detection accuracy"], ["65%", "less camera shake"], ["30 FPS", "video stabilized"]],
      details: [
        "Engineered a PID controlled gimbal stabilization system for 30 FPS video, which raised field target detection accuracy from 72% to 91% and cut camera shake by 65%.",
        "Built detection, tracking and inference pipelines with OpenCV, YOLO and PyTorch.",
        "Wrote a DroneKit flight stack on ArduPilot with custom MAVLink protocols, for aerial and ground robots.",
        "Integrated fixed sensor networks with mobile robots and deployed deep learning models for automated wildlife detection and behavior analysis, alongside an interdisciplinary research team."
      ],
      stack: ["OpenCV", "YOLO", "PyTorch", "DroneKit", "ArduPilot", "MAVLink", "PID control"]
    },
    {
      title: "Drone navigation with RL",
      org: "Course project",
      period: "",
      areas: ["robotics", "ml"],
      summary: "A Recurrent PPO agent trained in Microsoft AirSim for collision free waypoint navigation.",
      metrics: [["137.7", "average episode reward"], ["81%", "improvement"], ["44", "training sessions compared"]],
      details: [
        "Trained a Recurrent PPO agent with an LSTM policy to a 137.7 average episode reward, an 81% improvement, after 196,608 timesteps.",
        "Created the custom Gymnasium environment: continuous 3D action space, LiDAR sensor fusion and reward shaping for obstacle avoidance.",
        "Compared configurations across 44 training sessions."
      ],
      stack: ["Python", "PyTorch", "Microsoft AirSim", "DroneKit", "Gymnasium"]
    },
    {
      title: "Voity",
      org: "On device speech and intent recognition",
      period: "",
      areas: ["ai", "ml"],
      summary: "Offline voice control for the desktop, built around a four stage intent classifier.",
      metrics: [["4", "classifier stages"], ["7B", "local fallback model"]],
      details: [
        "Built the speech pipeline on WhisperKit, with a classifier that tries an exact match first, then quantized MiniLM embeddings on ONNX Runtime, then phonetic edit distance, and finally a local Qwen2.5 7B served with mlx_lm.",
        "Designed an online learning rule that tunes matching thresholds from user feedback, a deliberately simple and interpretable alternative to a trained model.",
        "Ported the OS integration layer to Python with PyObjC and ctypes, covered by pytest."
      ],
      stack: ["Swift", "Python", "WhisperKit", "ONNX Runtime", "mlx_lm", "Qwen2.5 7B", "PyObjC", "pytest"]
    },
    {
      title: "Multi Gmail MCP",
      org: "Model Context Protocol server",
      period: "",
      areas: ["ai"],
      summary: "A Python server that gives an LLM safe access to several Gmail accounts at once.",
      metrics: [["35+", "typed tools"], ["Per account", "strict isolation"]],
      details: [
        "Implemented 35+ typed tools that let an agent search, triage, draft and send mail across accounts, with OAuth2 account linking and Fernet encrypted tokens.",
        "Added safety controls: per account scoping, opt in flags for risky actions, read only mode, send rate limits, and handling of email content that resists prompt injection.",
        "Shipped it to Google Cloud Run with Cloud Build, with releases gated by a pytest suite on a mocked Gmail client."
      ],
      stack: ["Python", "FastAPI", "Starlette", "Gmail API", "OAuth2", "Cloud Run", "Firestore", "pytest"]
    },
    {
      title: "Pharmacy patient assistant",
      org: "Branch Brook Pharmacy",
      period: "May 2026 to Present",
      areas: ["ai", "ml"],
      summary: "An LLM assistant for prescriptions and refills, with the analytics and reporting pipelines that support it.",
      metrics: [["25%", "better support efficiency"], ["600+", "monthly conversations"], ["30%", "faster reporting"]],
      details: [
        "Architected the assistant with RAG on Gemini 2.5 Flash and Llama 3.3 70B via Groq, improving support efficiency by 25% across 600+ monthly interactions.",
        "Analyzed 3,000+ monthly records across 600+ patient profiles with SQL and Python.",
        "Automated the ETL pipelines and Tableau dashboards, cutting reporting turnaround by 30% and manual processing by 20%."
      ],
      stack: ["RAG", "Gemini 2.5 Flash", "Llama 3.3 70B", "Groq", "SQL", "Python", "Tableau", "ETL"]
    },
    {
      title: "Attention head importance",
      org: "Research, sole author",
      period: "Preprint, Dec 2026",
      areas: ["ai"],
      summary: "What changes inside a language model when attention heads are pruned, and why accuracy alone misses it.",
      metrics: [["5", "models"], ["124M to 2.6B", "parameters"]],
      details: [
        "Tested whether accuracy captures what pruning changes, across GPT 2 Small and Medium, Qwen2.5 1.5B, Llama 3.2 1B and Gemma 2 2B, on GSM8K and TriviaQA.",
        "Showed that accuracy hides task specific head effects, and measured them with logit difference and KL divergence.",
        "Designed the experiments, ran the analysis and wrote the manuscript."
      ],
      stack: ["Attention head pruning", "Logit difference", "KL divergence", "GSM8K", "TriviaQA"],
      links: [{ label: "Preprint on Zenodo", url: "https://zenodo.org/records/25176776" }]
    },
    {
      title: "Local LLM chatbot",
      org: "Quantized LLaMA 2 7B",
      period: "",
      areas: ["ai"],
      summary: "A retrieval and web search chatbot on a locally hosted 7B model, with no cloud API costs.",
      metrics: [["95%", "factual accuracy"], ["< 2 s", "per response"]],
      details: [
        "Combined a locally hosted quantized LLaMA 2 7B with FAISS retrieval to reach 95% factual accuracy in under 2 seconds per response.",
        "Added live web search through the Serper.dev API, with 300 token context optimization to ground answers in current sources."
      ],
      stack: ["Python", "LangChain", "LLaMA 2 7B (GGUF)", "FAISS", "Flask", "Serper.dev"]
    },
    {
      title: "ML for enterprise clients",
      org: "Cryoknox IT Solutions",
      period: "Jan 2022 to Dec 2023",
      areas: ["ml", "ai"],
      summary: "Two years delivering ML for enterprise clients: a support agent, HR analytics, price estimation and MLOps.",
      metrics: [["89%", "query resolution"], ["92%", "forecast accuracy"], ["100K+", "records a day"]],
      details: [
        "Built a RAG support agent with LangChain and FAISS that reached 89% query resolution and cut ticket volume by 35%, at under 2 seconds latency.",
        "Delivered the full ML pipeline for an HR analytics platform serving 500+ enterprise users, with XGBoost and Random Forest attrition and performance forecasts at 92% accuracy.",
        "Deployed a price estimation system handling 200+ daily quotes for 15+ client companies at 94% accuracy, shrinking quote time from 2 hours to under 30 seconds.",
        "Set up Python and SQL preprocessing and MLOps pipelines running over 100K+ records daily, with automated feature engineering and retraining that lifted model performance by 15% and cut operations overhead by 40%."
      ],
      stack: ["Python", "SQL", "LangChain", "FAISS", "XGBoost", "Random Forest", "MLOps"]
    }
  ],

  experience: [
    { role: "Data Analyst", org: "Branch Brook Pharmacy", place: "Newark, NJ", period: "May 2026 to Present" },
    { role: "Computer Vision Engineer", org: "Kashmir World Foundation", place: "Great Falls, VA", period: "Sep 2025 to May 2026" },
    { role: "Machine Learning Engineer", org: "Cryoknox IT Solutions", place: "Vijayawada, India", period: "Jan 2022 to Dec 2023" }
  ],

  education: [
    { degree: "M.S. in Data Science", school: "New Jersey Institute of Technology", period: "May 2025" },
    { degree: "B.Tech in Electronics and Communication Engineering", school: "Jawaharlal Nehru Technological University Kakinada", period: "2022" }
  ],

  stack: [
    { group: "Learning", items: ["PyTorch", "TensorFlow", "Scikit learn", "XGBoost", "PPO", "Stable Baselines3", "Gymnasium", "ONNX Runtime"] },
    { group: "LLMs", items: ["Agentic AI", "Model Context Protocol", "Tool use", "RAG", "LangChain", "Hugging Face Transformers", "Fine tuning", "Prompt engineering", "WhisperKit", "mlx_lm"] },
    { group: "Vision and control", items: ["OpenCV", "YOLO", "Detectron2", "MediaPipe", "DroneKit", "ArduPilot", "MAVLink", "Microsoft AirSim", "PID control", "LiDAR sensor fusion"] },
    { group: "Engineering", items: ["Python", "Swift", "SQL", "R", "Java", "FastAPI", "Flask", "OAuth2", "Docker", "Git", "MLflow", "AWS", "GCP", "pytest", "Tableau"] }
  ],

  writing: [
    {
      title: "Measuring Attention Head Importance Below the Accuracy Floor",
      meta: "Preprint, Zenodo, December 2026",
      url: "https://zenodo.org/records/25176776",
      doi: "10.5281/zenodo.25176776"
    }
  ],

  contactLine: "Open to conversations and collaboration."
};
