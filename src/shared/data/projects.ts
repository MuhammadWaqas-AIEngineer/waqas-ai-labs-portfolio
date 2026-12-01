import { asset } from "@/shared/asset";
export type Project = {
    title: string;
    image: string;
    tags: string[];
    problem: string;
    solution: string;
    outcome: string;
};

export const PROJECTS: Project[] = [
    {
        title: "Automated Lead Capture & Outreach System",
        image: asset("/assets/imgs/tech/leads.svg"),
        tags: ["n8n", "Webhooks", "Email Automation", "CRM Sync"],
        problem: "New leads arrived from forms and messages, then waited on manual copy-paste and follow-up.",
        solution:
            "An n8n pipeline captures each lead through a webhook, syncs it to the CRM, and triggers automated email notifications and outreach.",
        outcome: "Every inquiry is captured, logged, and followed up without manual work.",
    },
    {
        title: "AI Workspace Assistant via MCP",
        image: asset("/assets/imgs/tech/agents.svg"),
        tags: ["Claude", "MCP", "Google Workspace"],
        problem:
            "Answers lived across documents, email, and spreadsheets, so finding and acting on them meant constant context-switching.",
        solution:
            "Claude connected to Google Workspace resources through MCP, so the assistant can read and work with real company data.",
        outcome: "One AI assistant that can look things up and act across the workspace on request.",
    },
    {
        title: "Automated Video-to-Content Pipeline",
        image: asset("/assets/imgs/tech/pipeline.svg"),
        tags: ["AI Transcription", "Content Repurposing", "Multi-platform"],
        problem: "Turning each video into posts for multiple platforms was slow, repetitive manual work.",
        solution:
            "AI transcription feeds an automated workflow that repurposes one video into content for each platform.",
        outcome: "One recording becomes a full set of platform-ready content with minimal manual effort.",
    },
];
