import type { BlogPost } from "./types";

export default {
  slug: "how-recall-works",
  title: "How Recall answers a question from your files and email",
  summary:
    "The whole system in one read: what happens when you upload a file, what happens when you ask, and why each step is there.",
  date: "2027-01-01",
  tag: "Overview",
  blocks: [
    {
      type: "text",
      html: 'The answer to a work question is often split. The refund rule is in a PDF, and the exception someone agreed to is in an email. I built <a href="https://recall.xatom.in" target="_blank" rel="noopener">Recall</a> to search both and show where each fact came from.',
    },
    {
      type: "text",
      html: "The method is called RAG, retrieval-augmented generation. First find the relevant text, then let a language model write an answer from that text only. The model is never trained on your files.",
    },
    { type: "heading", text: "When you upload a file" },
    {
      type: "steps",
      items: [
        ["Accept", "The API takes PDF, DOCX, TXT, CSV and XLSX files up to 25 MB. A SHA-256 hash catches the same file uploaded twice."],
        ["Reply early", "The document is saved as <code>queued</code> and the API answers at once. Parsing and embedding are slow, so they run in the background."],
        ["Parse", "Each file type has its own parser. Page numbers stay attached to the text, because citations need them later."],
        ["Chunk", "Text is cut into pieces of about 2,000 characters. Each piece also carries the last 250 characters of the one before it."],
        ["Store twice", "The text goes to Postgres, and a vector of the same text goes to ChromaDB."],
      ],
    },
    {
      type: "text",
      html: "Chunks never cross a page. A sentence that runs over a page break gets cut, and that is a real cost. In return, every chunk has exactly one page number, so a citation can say “page 3” and mean it.",
    },
    { type: "heading", text: "Email goes through the same path" },
    {
      type: "text",
      html: "A mailbox connects over IMAP, which works with most providers, so I did not need a separate integration for each. The inbox is opened read-only, and the app password is encrypted before it is saved. Quoted replies and signatures are removed so the same paragraph is not indexed five times in one thread.",
    },
    {
      type: "text",
      html: "After that, an email is a document with one page. Search does not need to know the difference.",
    },
    { type: "heading", text: "When you ask a question" },
    {
      type: "steps",
      items: [
        ["Check", "The access token says who you are. Every search is limited to your own <code>user_id</code>."],
        ["Search two ways", 'Vector search finds similar meaning and BM25 finds matching words. <a href="/blog/hybrid-search-benchmark">The next post</a> shows why both are needed.'],
        ["Add openings", "The first chunk of each matched document is added, for up to three documents."],
        ["Build the prompt", "Every chunk becomes a numbered source with its file name and page."],
        ["Stream", "The answer arrives word by word over Server-Sent Events."],
        ["Check and save", "Citation numbers that point to no source are removed, then the answer is stored."],
      ],
    },
    {
      type: "text",
      html: "The “add openings” step came from a bug. Asking who wrote a paper failed, because the title page lists names but rarely contains the word “author”. Neither search could match it. Adding the first chunk of each matched document fixed that.",
    },
    { type: "heading", text: "Postgres is the source of truth" },
    {
      type: "text",
      html: "The ChromaDB files sit on the server's own disk, which can be wiped by a restart. So on startup the app checks whether the vector store is empty, and if it is, rebuilds it from the chunks in Postgres. Losing the vectors costs some time. Losing the text would cost the data.",
    },
    { type: "heading", text: "What it does not do yet" },
    {
      type: "list",
      items: [
        "Scanned PDFs do not work, because there is no OCR.",
        "“How many” questions over a large sheet are unreliable. The model sees a few chunks, not every row.",
        "In the chat you choose one to three documents before asking.",
        "The original uploaded files may not survive a server restart. Their text does.",
      ],
    },
    {
      type: "text",
      html: 'The frontend is Next.js on Vercel, and the backend is FastAPI in Docker on Azure. You can try it at <a href="https://recall.xatom.in" target="_blank" rel="noopener">recall.xatom.in</a>; the demo limits how many questions each account can ask.',
    },
  ],
} as const satisfies BlogPost;
