import answer from "../../../assets/projects/recall-answer.jpg";
import docs from "../../../assets/projects/recall-docs.jpg";

import type { ProjectContent } from "../../types";

export default {
  title: "Recall",
  theme: "light",
  tags: ["next", "fastapi", "postgresql", "python", "rag"],
  description:
    "Ask a question about your files and email, and get an answer that links to the file and page it came from.",
  live: "https://recall.xatom.in",
  source: "https://github.com/codebyharii/multi-source-rag-search",
  blog: "/blog",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: answer,
        alt: "Recall product preview: an answer with two numbered citations and the source email beside it",
        caption: "Product preview",
      },
    },
    {
      type: "list",
      props: {
        title: "What I built",
        items: [
          "Hybrid search: ChromaDB vectors and BM25 keywords, merged with reciprocal rank fusion.",
          "Numbered citations with file and page. Numbers that point to no source are removed before the answer is saved.",
          "Agentic search: the model plans its own queries, checks the results and can search once more.",
          "Parsers for PDF, DOCX, TXT, CSV and XLSX, plus a read-only IMAP email sync.",
          "Model fallback from Groq to Gemini to OpenRouter, or a local Ollama model.",
          "An MCP server, so Claude Desktop and other apps can search the same sources.",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Measured result",
        text: "On a reproducible benchmark of 60 questions over 12 look-alike manuals, adding BM25 to vector search put the right passage first 73% of the time instead of 58%. The set is small and synthetic, and it measures search, not the written answers.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: docs,
        alt: "Recall developer docs page explaining the system end to end",
        caption: "Developer docs",
      },
    },
  ],
} as const satisfies ProjectContent;
