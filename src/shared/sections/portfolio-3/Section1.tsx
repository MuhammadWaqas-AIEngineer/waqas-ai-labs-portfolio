import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import ProjectStory from "@/shared/elements/ProjectStory";
import ContactButtons from "@/shared/elements/ContactButtons";
import { PROJECTS } from "@/shared/data/projects";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export default function Section1() {
    return (
        <section className="sec-1-portfolio-3 overflow-hidden pt-150 pb-110 border-bottom-100">
            <div className="container pb-60">
                <div className="row g-4 align-items-end">
                    <div className="col-xxl-8 col-lg-7">
                        <h1 className="fz-ds-1 fw-500 reveal-text">
                            <RevealText>What I&apos;ve Built</RevealText>
                        </h1>
                        <p className="fz-font-lg neutral-900 mb-0">
                            Automation and AI systems designed to remove manual work.
                        </p>
                    </div>
                    <div className="col-xxl-4 col-lg-5 ms-lg-auto">
                        <ContactButtons light className="justify-content-lg-end" />
                    </div>
                    <div className="col-12">
                        <div className="border-bottom-100 pb-30" />
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row g-4">
                    {PROJECTS.map((project, index) => (
                        <div key={project.title} className="col-12">
                            <div className="card_case__studies-list card_case__studies">
                                <div className="card_case__studies-card">
                                    <div className="card_case__studies-left">
                                        <span className="card_case__studies-featured-tag">
                                            {index === 0 ? "Featured project" : `Project 0${index + 1}`}
                                        </span>
                                        <h4 className="card_case__studies-title">{project.title}</h4>
                                        <ProjectStory project={project} />
                                        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mt-auto pt-40">
                                            <div className="card_case__studies-tags">
                                                {project.tags.map((tag) => (
                                                    <span key={tag} className="card_case__studies-tag">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <Link to="/contact" className="card_case__studies-link text-white">
                                                <span className="text-white text-nowrap">Discuss a similar build</span>
                                                {PLUS_ICON}
                                            </Link>
                                            {project.doc && (
                                                <a
                                                    href={project.doc}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="card_case__studies-link text-white"
                                                >
                                                    <span className="text-white text-nowrap">View sample handover pack</span>
                                                    {PLUS_ICON}
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <div className="card_case__studies-right">
                                        <div className="card_case__studies-thumb anim-zoomin">
                                            {project.video ? (
                                                <video
                                                    src={project.video}
                                                    poster={project.image}
                                                    className="w-100 h-100"
                                                    controls
                                                    controlsList="nodownload noplaybackrate"
                                                    disablePictureInPicture
                                                    onContextMenu={(e) => e.preventDefault()}
                                                    muted
                                                    playsInline
                                                    preload="metadata"
                                                    aria-label={`${project.title} demo video`}
                                                />
                                            ) : (
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    width={800}
                                                    height={600}
                                                    className="w-100 h-100"
                                                    loading="lazy"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
