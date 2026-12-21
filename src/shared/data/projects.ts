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
        title: "Video-to-Content Drafts (n8n Practice Demo)",
        image: asset("/assets/imgs/tech/pipeline.svg"),
        video: asset("/assets/videos/video-to-content-demo.mp4"),
        tags: ["n8n", "Whisper", "Ollama", "Content Drafts"],
        problem: "Turning one short video into posts for several platforms is slow, repetitive manual work.",
        solution:
            "An n8n workflow receives a video, turns the speech into text with a local Whisper server, and asks a small local model (qwen2.5:3b through Ollama) to write LinkedIn, Facebook and WhatsApp drafts.",
        outcome:
            "Tested on one short video: the workflow returns drafts and a status that says a human must review before posting. Nothing is posted automatically. A small model can add small details, so every draft needs review. This is a practice demo, not a client system.",
    },
];
