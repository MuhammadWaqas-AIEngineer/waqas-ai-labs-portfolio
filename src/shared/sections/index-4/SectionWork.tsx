import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import { PROJECTS } from "@/shared/data/projects";

export default function SectionWork() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30">
            <section className="work-teaser rounded-5 mx-lg-3 mx-2 bg-neutral-0 border-100">
                <div className="container">
                    <div className="row align-items-end g-3 mb-50">
                        <div className="col-lg-8">
                            <span className="work-teaser__eyebrow">Featured work</span>
                            <h3 className="reveal-text mb-0">
                                <RevealText>Recent automation and AI projects</RevealText>
                            </h3>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <Link to="/portfolio" className="contact-btn contact-btn--light">
                                View all projects
                            </Link>
                        </div>
                    </div>
                    <div className="row g-4">
                        {PROJECTS.map((project) => (
                            <div key={project.title} className="col-lg-4 col-md-6">
                                <Link to="/portfolio" className="work-card">
                                    <div className="work-card__img">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            width={800}
                                            height={600}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="work-card__body">
                                        <h5 className="work-card__title">{project.title}</h5>
                                        <p className="work-card__text">{project.outcome}</p>
                                        <div className="work-card__tags">
                                            {project.tags.slice(0, 3).map((tag) => (
                                                <span key={tag} className="tool-chip">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
