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
        title: "AI Agent with an MCP Tool (n8n Demo)",
        image: asset("/assets/imgs/tech/agents.svg"),
        video: asset("/assets/videos/mcp-agent-demo.mp4"),
        tags: ["n8n", "AI Agent", "MCP", "Ollama"],
        problem: "AI assistants are more useful when they can call tools, but connecting each tool one by one is slow.",
        solution:
            "An n8n AI agent runs a local Ollama model and calls a tool through the Model Context Protocol (MCP). A second n8n workflow acts as the MCP server and offers a Calculator tool.",
        outcome:
            "Tested with a sample question: the agent called the tool and replied correctly. This is a small practice demo with one simple tool, not a client system.",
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
