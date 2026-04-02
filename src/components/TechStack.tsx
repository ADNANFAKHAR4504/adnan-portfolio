import { useEffect, useRef } from "react";
import "./styles/TechStack.css";

const techItems = [
  { name: "AWS", icon: "/images/aws.png" },
  { name: "GCP", icon: "/images/gcp.png" },
  { name: "Docker", icon: "/images/docker.png" },
  { name: "Kubernetes", icon: "/images/kubernetes.png" },
  { name: "Terraform", icon: "/images/terraform.png" },
  { name: "Ansible", icon: "/images/ansible.png" },
  { name: "Prometheus", icon: "/images/prometheus.png" },
  { name: "Grafana", icon: "/images/grafana.png" },
  { name: "Linux", icon: "/images/linux.png" },
  { name: "Jenkins", icon: "/images/jenkins.png" },
  { name: "GitHub Actions", icon: "/images/githubactions.png" },
  { name: "Helm", icon: "/images/helm.png" },
  { name: "ELK Stack", icon: "/images/elk.png" },
  { name: "Python", icon: "/images/python.png" },
  { name: "Bash", icon: "/images/bash.png" },
  { name: "Vault", icon: "/images/vault.png" },
];

const TechStack = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".tech-card");
    if (!cards) return;

    const handleMouseMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
      });
    };

    gridRef.current?.addEventListener("mousemove", handleMouseMove);
    return () => {
      gridRef.current?.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="techstack">
      <h2>My Techstack</h2>
      <div className="tech-grid" ref={gridRef}>
        {techItems.map((item, index) => (
          <div
            className="tech-card"
            key={index}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="tech-card-glow"></div>
            <div className="tech-card-content">
              <div className="tech-icon-wrap">
                <img src={item.icon} alt={item.name} />
              </div>
              <span>{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
