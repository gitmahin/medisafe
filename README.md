<div align="center">
 
# 💊 MediSafe
 
### Building a Trusted Medicine Ecosystem
 
*AI-powered medicine registry and supply chain transparency platform, making genuine medicines accessible and traceable.*
 
<br/>
 
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
 
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![AWS EKS](https://img.shields.io/badge/AWS_EKS-FF9900?style=for-the-badge&logo=amazoneks&logoColor=white)
 
<br/>
 
[🚀 Getting Started](#-getting-started) •
[🏗️ Architecture](#%EF%B8%8F-architecture) •
[🧰 Tech Stack](#-technology-stack) •
[🤝 Contributing](#-contributing)
 
<br/>
 
![Status](https://img.shields.io/badge/status-in%20design-orange?style=flat-square)
![Architecture](https://img.shields.io/badge/architecture-microservices-blueviolet?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)
 
</div>
 
---
 
## 🌍 About
 
**MediSafe** connects **pharmaceutical manufacturers**, **medicine providers**, **retailers**, and the **general public** through a single, unified digital ecosystem.
 
By improving medicine traceability, providing real-time stock availability, and making reliable medicine information easy to access, MediSafe aims to **reduce counterfeit medicines** and **improve access to essential healthcare**.
 
> 🎯 **Our mission:** make genuine medicines accessible and traceable for everyone.
 
---
 
## 🏗️ Architecture
 
MediSafe follows a **microservices-based architecture**, where each service can be developed, deployed, and scaled independently.
 
```mermaid
flowchart TB
    Users["👥 Manufacturers • Providers • Retailers • Public"] --> GW["🌐 API Gateway"]
 
    GW --> Chat["💬 Chat Service<br/>(Node.js)"]
    GW --> Notify["🔔 Notification Service<br/>(Node.js)"]
    GW --> Core["⚙️ Compute-Intensive Services<br/>(Go)"]
    GW --> Report["📊 Reporting & Analytics<br/>(Python)"]
 
    Chat --> AI["🤖 Groq API<br/>GPT-OSS 120B"]
    Notify --> Email["✉️ Resend"]
 
    Chat --> DB[("🐘 PostgreSQL")]
    Core --> DB
    Report --> DB
```
 
Infrastructure is planned around **Docker**, **Kubernetes**, and **AWS Elastic Kubernetes Service (EKS)**.
 
---
 
## 🧰 Technology Stack
 
| Technology | Purpose |
|---|---|
| ![Node.js](https://img.shields.io/badge/-Node.js-339933?logo=nodedotjs&logoColor=white) | Chat and notification services |
| ![Go](https://img.shields.io/badge/-Go-00ADD8?logo=go&logoColor=white) | Computationally intensive services |
| ![Python](https://img.shields.io/badge/-Python-3776AB?logo=python&logoColor=white) | Reporting, analytics, and data visualization |
| ![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-4169E1?logo=postgresql&logoColor=white) | Relational data management |
| ![Kubernetes](https://img.shields.io/badge/-Kubernetes-326CE5?logo=kubernetes&logoColor=white) | Container orchestration |
| ![AWS EKS](https://img.shields.io/badge/-AWS_EKS-FF9900?logo=amazoneks&logoColor=white) | Cloud infrastructure and deployment |
| ![Matplotlib](https://img.shields.io/badge/-Matplotlib-11557C?logo=plotly&logoColor=white) | Reports and data visualization |
| ![Resend](https://img.shields.io/badge/-Resend-000000?logo=maildotru&logoColor=white) | Email delivery and notifications |
| ![Groq](https://img.shields.io/badge/-Groq_API-F55036?logoColor=white) | AI-powered features using GPT-OSS 120B |
 
---
 
## 🚀 Getting Started
 
> ⚠️ MediSafe is currently in the design phase. The steps below are a template to be updated as services are built.
 
```bash
# Clone the repository
git clone https://github.com/<your-org>/medisafe.git
cd medisafe
 
# Copy environment variables
cp .env.example .env
 
# Start services locally
docker compose up --build
```
 
### Environment Variables
 
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `GROQ_API_KEY` | API key for Groq (GPT-OSS 120B) |
| `RESEND_API_KEY` | API key for Resend email delivery |
 
---
 
## 🤝 Contributing
 
Contributions are welcome! To get started:
 
1. 🍴 Fork the repository
2. 🌱 Create your branch: `git checkout -b feature/amazing-feature`
3. 💾 Commit your changes: `git commit -m "Add amazing feature"`
4. 🚀 Push to the branch: `git push origin feature/amazing-feature`
5. 🔃 Open a Pull Request
 
---

<div align="center">
 
**Made with ❤️ for safer, more accessible healthcare**
 
💊 *MediSafe: Genuine Medicines. Transparent Supply. Trusted Care.*
 
</div>
 
