import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Associate DevOps Engineer</h4>
                <h5>Txend Pvt. Ltd. — Lahore</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Automated 100% of deployments via GitLab CI/CD, deployed 20+
              microservices into AWS EKS Kubernetes clusters, and administered
              centralized logging with the ELK Stack.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Digitify Pvt Ltd — Lahore</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Implemented WAF rules mitigating SQL injection & DDoS attacks,
              built CI/CD pipelines reducing deployment time by 50%, and
              architected scalable AWS infrastructure for high-traffic workloads.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Mavric Systems — USA</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Upgraded CI/CD pipelines using GitHub Actions & AWS CodePipeline,
              designed scalable AWS infrastructure with Terraform achieving
              &gt;99.9% uptime SLA across multiple projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Cloud303 (Contract) — USA</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Resolved 120+ complex AWS infrastructure incidents, led cloud
              cost optimization reducing AWS spend by 28-35%, and re-architected
              IAM policies following least-privilege principles.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>LLM Trainer — Cloud Infrastructure</h4>
                <h5>Turing (Contract) — USA</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Training and fine-tuning LLMs to generate Infrastructure as Code,
              creating CI/CD validation pipelines for model-generated
              infrastructure, and strengthening IaC security compliance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
