import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import ProjectStory from "@/shared/elements/ProjectStory";
import { PROJECTS } from "@/shared/data/projects";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const DIAMOND_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="83" height="83" viewBox="0 0 83 83" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
            fill="currentColor"
        />
    </svg>
);

const STACK = ["n8n", "Claude", "MCP", "Google Workspace", "Webhooks", "OpenAI", "Supabase", "React"];

export default function Section4() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30">
            <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0 border-100">
                <div className="container">
                    <div className="row align-items-end g-4">
                        <div className="col-xxl-6 col-lg-6">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">FEATURED PROJECTS</span>
                                    <span className="text-2">FEATURED PROJECTS</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </span>
                            <h3 className="reveal-text mb-0">
                                <RevealText>Proof of work: real problems, automated</RevealText>
                            </h3>
                        </div>
                        <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                            <div
                                className="at-btn-group at-btn-group-transparent at_fade_anim"
                                data-delay=".5"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <Link className="at-btn-circle" to="/portfolio-3" aria-label="View all projects">
                                    {ARROW_CIRCLE}
                                </Link>
                                <Link className="at-btn z-index-1" to="/portfolio-3">
                                    View All Projects
                                </Link>
                                <Link className="at-btn-circle" to="/portfolio-3" aria-label="View all projects">
                                    {ARROW_CIRCLE}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container pt-70">
                    <div className="row g-4">
                        {PROJECTS.map((project, index) => (
                            <div key={project.title} className="col-12">
                                <div className="card_case__studies-list">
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
                                                <Link to="/contact-2" className="card_case__studies-link text-white">
                                                    <span className="text-white text-nowrap">Build something similar</span>
                                                    {PLUS_ICON}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="card_case__studies-right">
                                            <div className="card_case__studies-thumb anim-zoomin">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    width={800}
                                                    height={600}
                                                    className="w-100 h-100"
                                                    loading="lazy"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="container pt-120">
                    <div className="row g-5">
                        <div className="col-lg-6 col-12">
                            <div className="award-description d-flex gap-5 pe-lg-5">
                                <div className="icon">{DIAMOND_ICON}</div>
                                <div className="content">
                                    <h5 className="revert-text mb-0 reveal-text">
                                        <RevealText>
                                            Waqas AI Labs builds autonomous agents, n8n automation systems, and
                                            Claude-powered tools. Every project is designed to remove manual work and give
                                            teams their hours back.
                                        </RevealText>
                                    </h5>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <span className="neutral-500 fw-600 text-uppercase">tools I build with</span>
                            <div className="d-flex align-items-center flex-wrap gap-3 pt-30">
                                {STACK.map((t) => (
                                    <span key={t} className="tool-chip">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
