import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>Dashboard Earth</h4>
                  <p>Cloud Infrastructure</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>GitHub Actions, AWS CodePipeline, dbt, Lightdash, Terraform</p>
            </div>
            <WorkImage image="/images/project-dashboard-earth.png" alt="Dashboard Earth" link="https://www.dashboard.earth/" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>High Rewards</h4>
                  <p>AWS Infrastructure</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>EC2, RDS, VPC, ALB, Auto Scaling, Terraform, CloudWatch</p>
            </div>
            <WorkImage image="/images/project-high-reward.png" alt="High Rewards" link="https://highrewardsapp.com/" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Touch Tight</h4>
                  <p>CI/CD & Automation</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>GitHub Actions, AWS CodePipeline, Bash/Shell, Lightdash</p>
            </div>
            <WorkImage image="/images/project-touch-tight.png" alt="Touch Tight" link="https://www.touchtight.com/" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>04</h3>
                <div>
                  <h4>Derm To Door</h4>
                  <p>Healthcare Platform</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>AWS EC2, RDS, S3, CloudFront, WAF, CI/CD, Terraform</p>
            </div>
            <WorkImage image="/images/project-dermtodoor.png" alt="Derm To Door" link="https://dermtodoor.app/" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>05</h3>
                <div>
                  <h4>AWS Security Posture</h4>
                  <p>Cloud Security</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Security Hub, Inspector, IAM, S3, RDS, EBS Encryption</p>
            </div>
            <WorkImage image="/images/project-aws-security.svg" alt="AWS Security" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>06</h3>
                <div>
                  <h4>EKS Microservices</h4>
                  <p>Container Orchestration</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Kubernetes, Helm Charts, EKS, ELK Stack, GitLab CI/CD</p>
            </div>
            <WorkImage image="/images/project-eks-microservices.svg" alt="EKS Microservices" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
