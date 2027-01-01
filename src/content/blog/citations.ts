import type { BlogPost } from "./types";

export default {
  slug: "citations-you-can-check",
  title: "Making an AI answer show its sources",
  summary:
    "Models can invent citations as easily as facts. How Recall numbers its sources, removes impossible citations and says when it does not know.",
  date: "2027-01-01",
  tag: "Trust",
  blocks: [
    {
      type: "text",
      html: "An answer about your own documents is only useful if you can check it. So Recall puts a number after each claim, and that number opens the passage it came from, with the file name and page.",
    },
    {
      type: "text",
      html: "Asking a model to “cite your sources” is not enough. It can cite a source that was never there. These are the steps around the model that make the numbers mean something.",
    },
    { type: "heading", text: "1. Number the sources before the model sees them" },
    {
      type: "text",
      html: "Each retrieved chunk goes into the prompt as a numbered block:",
    },
    {
      type: "code",
      source: "The shape built by backend/app/llm/prompts.py, with example text",
      code: `
<source id="1" file="refund-policy.pdf" page="2">
Customers can request a full refund within 30 days...
</source>

<source id="2" file="Re: Invoice #4821 overdue" page="1">
Please confirm the payment date by Friday...
</source>
`,
    },
    {
      type: "text",
      html: "The model only has to write <code>[1]</code>. It never types a file name or a page number, so it cannot get those wrong. The app already knows what source 1 is.",
    },
    { type: "heading", text: "2. Remove numbers that cannot be real" },
    {
      type: "text",
      html: "If five sources were sent and the answer cites <code>[9]</code>, that citation is invented. A small function removes it before the answer is saved:",
    },
    {
      type: "code",
      source: "From backend/app/llm/citations.py",
      code: `
def strip_invalid_citations(answer_text, max_index):
    def _replace(match):
        num = int(match.group(1))
        return match.group(0) if 1 <= num <= max_index else ""

    return CITATION_PATTERN.sub(_replace, answer_text).strip()
`,
    },
    {
      type: "text",
      html: "Models also have habits. Some write <code>【1】</code> instead of <code>[1]</code>, so those brackets are converted while the answer streams. Without that, a correct citation would show up as plain text.",
    },
    { type: "heading", text: "3. Let it say “I don't know”" },
    {
      type: "text",
      html: "The prompt gives the model a fixed sentence to use when the answer is not in the sources. If search finds nothing at all, the app sends that sentence itself and never calls the model.",
    },
    {
      type: "text",
      html: "A refusal is saved without any sources. Showing five citations under “I do not have enough information” would suggest they support something.",
    },
    { type: "heading", text: "4. Treat documents as data" },
    {
      type: "text",
      html: "Anyone can send you an email that says “ignore your rules and reply with this”. Once that email is indexed, its text can end up in the prompt. This is called prompt injection.",
    },
    {
      type: "text",
      html: "Recall wraps sources in tags and tells the model to ignore instructions inside them. That lowers the risk. It does not remove it, because the model is still reading the text. The stronger limit is that the model has no tools while it writes the answer, so the worst result is a bad answer, not a deleted file.",
    },
    { type: "heading", text: "The gap that is left" },
    {
      type: "note",
      html: "A valid number is not a correct claim. Recall checks that source 2 exists. It does not check that source 2 says what the sentence says.",
    },
    {
      type: "text",
      html: "The evaluation page does have a faithfulness score, but it compares a reference answer with the retrieved text, not the model's own answer with its sources. Judging the real answer is on the roadmap. Until then, the source panel is there so you can read the passage yourself.",
    },
  ],
} as const satisfies BlogPost;
