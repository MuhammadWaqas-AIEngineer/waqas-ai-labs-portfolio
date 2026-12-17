import { asset } from "@/shared/asset";
export type Project = {
    title: string;
    image: string;
    video?: string;
    doc?: string;
    tags: string[];
    problem: string;
    solution: string;
    outcome: string;
};

export const PROJECTS: Project[] = [
    {
        title: "Website Lead Capture Workflow (n8n Demo)",
        image: asset("/assets/imgs/tech/leads.svg"),
        video: asset("/assets/videos/lead-capture-demo.mp4"),
        doc: asset("/assets/docs/client-handover-website-lead-capture.html"),
        tags: ["n8n", "Webhooks", "Google Sheets", "Gmail"],
        problem: "Website enquiries needed manual copy-paste into a sheet, and nobody confirmed receipt to the sender.",
        solution:
            "An n8n workflow receives each enquiry through a webhook, checks that an email address is present, saves the lead as a new Google Sheets row, and sends an automatic confirmation email.",
        outcome:
            "Tested end to end with sample data: each lead is saved and confirmed automatically. Built as a practice project, not a client delivery.",
    },
    {
        title: "AI Lead Qualification with Local LLM (n8n + Ollama)",
        image: asset("/assets/imgs/tech/agents.svg"),
        video: asset("/assets/videos/lead-capture-explainer-silent.mp4"),
        tags: ["n8n", "Ollama", "Local LLM", "Webhooks"],
        problem: "Every website enquiry needed a person to read it and decide how urgent it was before anyone replied.",
        solution:
            "An n8n workflow receives each enquiry through a webhook, sends the message to a small local AI model running on Ollama, and returns a hot, warm or cold label.",
        outcome:
            "The full path works: webhook, local model and response. Label accuracy is still being tuned, so this is a practice project and not a finished client system.",
    },
    {
        title: "AI Workspace Assistant via MCP",
        image: asset("/assets/imgs/tech/agents.svg"),
        video: asset("/assets/videos/mcp-explainer-silent.mp4"),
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
