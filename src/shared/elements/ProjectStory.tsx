import type { Project } from "@/shared/data/projects";

const STEPS = [
    { key: "problem", label: "Problem" },
    { key: "solution", label: "Solution" },
    { key: "outcome", label: "Outcome" },
] as const;

export default function ProjectStory({ project }: { project: Project }) {
    return (
        <dl className="project-story">
            {STEPS.map((step) => (
                <div key={step.key} className="project-story__item">
                    <dt className="project-story__label">{step.label}</dt>
                    <dd className="project-story__text">{project[step.key]}</dd>
                </div>
            ))}
        </dl>
    );
}
