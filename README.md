# Pathan Khadhar Hameed Khan

**Machine Learning Engineer** · NLP · Computer Vision · MLOps

📍 East Newark, NJ, USA &nbsp;·&nbsp; 🌐 [Live Portfolio](https://hameed1117.github.io) &nbsp;·&nbsp; 💼 [LinkedIn](https://www.linkedin.com/in/pathankhadhar/) &nbsp;·&nbsp; 📧 pathanhameed1117@gmail.com

---

## About

Machine Learning Engineer with hands-on industry and research experience building and deploying production ML systems across **NLP, computer vision, deep learning, and MLOps**.

Currently shipping production ML systems inside a regulated banking environment. Previously progressed from data engineering and early ML prototyping to owning full model lifecycles as a Data Scientist, with a year of applied research at a graduate ML lab in between.

Driven by the challenge of making ML systems **reliable, observable, and genuinely useful** once they leave the notebook.

> Seeking **Machine Learning Engineer**, **AI Engineer**, **Applied Scientist**, or **Data Scientist** roles.

---

## Highlights

| | |
|---|---|
| **5+** years shipping ML | **7,500+** users served by internal GenAI tools |
| **10K+** docs indexed in production RAG | **86%** held-out test accuracy on CNN+LSTM classifier |
| **28%** drop in unplanned model-degradation incidents | **137.7** RL agent reward · 81% above baseline |

---

## Experience

### Machine Learning Engineer · *Sep 2025 – Present*
**Regulated Banking · Remote · North America**

- Built and deployed supervised ML models for **real-time transaction fraud detection** with XGBoost and PyTorch on high-volume financial data.
- Developed NLP pipelines using Hugging Face Transformers and spaCy to extract structured information from mortgage applications, credit memos, and compliance reports.
- Built **RAG components with LangChain + FAISS** for an internal GenAI platform serving **7,500+ users** on Azure with strict governance.
- Implemented **MLflow-tracked pipelines** with automated drift detection and retraining on Azure ML — reduced unplanned degradation incidents by **28%**.

### Research Assistant · *Aug 2024 – May 2025*
**Applied ML Research Lab · Newark, NJ**

- Designed feature-engineering pipelines on **500K+ samples**, cutting downstream training time by **40%**.
- Trained **CNN + LSTM classifiers** in PyTorch on high-dimensional sequence data — **86% accuracy** via systematic ablation.
- Applied PCA, hierarchical clustering, Random Forest, and XGBoost across **3 concurrent lab projects**.

### Data Scientist · *Aug 2022 – Dec 2023*
**Healthcare · Insurance · Financial Services · India**

- Owned end-to-end ML development — XGBoost classifiers outperformed legacy rule-based systems by **18%** via Bayesian HPO and stratified CV.
- Built NLP models (NLTK · spaCy · HF Transformers) for NER and multi-label tagging — cut manual annotation effort by **45%**.
- Containerized models as **Flask + Docker microservices** handling **10K+ daily inference requests at sub-1.5s latency**.

### Machine Learning Associate · *May 2020 – Jul 2022*
**Enterprise IT Services · India**

- Built ETL pipelines (Pandas · NumPy · PostgreSQL) — cut data processing time by **35%**.
- Prototyped anomaly detection on operational logs — reduced QA false-positive escalations by **22%**.
- Shipped PyTest suites with **85%+ coverage** wired into Jenkins CI/CD.

---

## Tech Stack

**Languages** — Python (Expert) · SQL (Advanced) · R · Bash

**Deep Learning** — PyTorch · TensorFlow · Keras · Hugging Face Transformers · PEFT / LoRA · Stable-Baselines3

**NLP & Generative AI** — BERT · GPT · LLaMA 2/3 · RAG · FAISS · LangChain · LangGraph · QLoRA · spaCy · NLTK · Sentence Transformers

**Computer Vision** — OpenCV · YOLO (v5/v7/v8) · MediaPipe · Object Detection · Multi-Object Tracking · Edge Deployment

**MLOps** — MLflow · Docker · FastAPI · Flask · CI/CD · Drift Detection · A/B Testing · Model Versioning

**Robotics & UAV** — DroneKit · ArduPilot · MAVLink · Microsoft AirSim · Sensor Fusion

**Cloud & Infra** — AWS (EC2, S3) · GCP · Azure ML · Jenkins · Git

**Data Engineering** — Pandas · NumPy · ETL · PostgreSQL · MySQL · Feature Engineering · Scikit-learn · XGBoost · LightGBM

---

## Selected Projects

### 🚁 Autonomous Drone Navigation via Deep Reinforcement Learning
`PyTorch` · `Microsoft AirSim` · `DroneKit` · `Stable-Baselines3` · `Gymnasium` · `LiDAR`

- Trained a **Recurrent PPO agent with LSTM memory** for 3D waypoint navigation — **137.7 average reward (81% over baseline)** with a **zero-collision rate** on unseen evaluation maps across **196,608 training timesteps**.
- Engineered a custom Gymnasium environment with continuous **6-DOF action space**, multi-sensor LiDAR fusion, dynamic obstacle spawning, and dense reward shaping — ran **44 structured ablations**.
- Built a sensor-fusion pipeline merging LiDAR, velocity, and GPS deltas — **cut collision events by 73%** vs single-sensor baselines.
- Bridged sim-to-real via a DroneKit/MAVLink hardware-abstraction layer for direct ArduPilot deployment.

### 🧠 Production RAG Pipeline · Local LLM + Real-Time Web Grounding
`LangChain` · `LangGraph` · `LLaMA 2 7B` · `FAISS` · `FastAPI` · `Docker`

- Shipped a production RAG on a **locally-hosted quantized LLaMA 2 7B (GGUF · 4-bit)** with end-to-end latency **under 2 seconds and zero cloud-API dependency**.
- Multi-stage **LangGraph pipeline** with dynamic query routing, semantic re-ranking, and live web grounding via Serper.dev — substantially cut hallucinations.
- Ingestion & chunking for PDF / HTML / text with 300-token overlap, metadata filtering, and incremental FAISS updates — **scaled to 10K+ documents** without full re-indexing.
- Containerized with Docker, served via FastAPI with request queuing, response caching, and structured errors.

---

## Education

**M.S. in Data Science** · New Jersey Institute of Technology, Newark, NJ
*Jan 2024 – May 2025* · **GPA 3.65 / 4.0**

> Artificial Intelligence · Machine Learning · Deep Learning · Reinforcement Learning · NLP · Big Data Analytics · Applied Statistics · DBMS · Web Systems Development

---

## Certifications

- **Python for Data Science, AI & Development** — IBM
- **Data Analysis with Python** — IBM

---

## About This Repository

This repo hosts my personal portfolio website — a single self-contained HTML file featuring live **Three.js 3D scenes** throughout:

- An animated **neural-network graph** with pulsing signal flow in the hero
- A drifting **particle starfield** background with mouse parallax
- A **draggable 3D skill constellation** mapping every tool in my stack
- Live **mini-scenes per project** — a drone tracing waypoints with LiDAR rays, and a document constellation orbiting an LLM core
- A slow-rotating **wireframe torus knot** in the contact section

Built with HTML, CSS, vanilla JavaScript, and Three.js — no framework, no build step. Fonts: Space Grotesk + JetBrains Mono.

### Run locally

Just open `index.html` in any modern browser. No build, no install.

---

## Contact

📧 **pathanhameed1117@gmail.com**
📞 **+1 · 862 · 424 · 0662**
💼 **[linkedin.com/in/pathankhadhar](https://www.linkedin.com/in/pathankhadhar/)**
🐙 **[github.com/Hameed1117](https://github.com/Hameed1117)**

---

<sub>© 2026 Pathan Khadhar Hameed Khan</sub>
