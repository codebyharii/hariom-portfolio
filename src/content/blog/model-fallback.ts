import type { BlogPost } from "./types";

export default {
  slug: "model-fallback-and-local-models",
  title: "What to do when the AI provider fails",
  summary:
    "Recall tries Groq, then Gemini, then OpenRouter, and can also use a model on your own computer. The rules that keep this from going wrong.",
  date: "2027-01-01",
  tag: "Reliability",
  blocks: [
    {
      type: "text",
      html: "Recall runs on free model plans. They hit rate limits, models get retired, and sometimes a provider is just down. If the app depends on one of them, it goes down too.",
    },
    {
      type: "text",
      html: "So every provider sits behind the same small interface: messages go in, pieces of text come out. A fallback client holds a list of them and tries each in order.",
    },
    { type: "heading", text: "Not every error deserves a retry" },
    {
      type: "table",
      head: ["What happened", "What Recall does"],
      rows: [
        ["Rate limit, server error or failed connection", "Wait 0.8 seconds, try the same provider once more"],
        ["Bad key or retired model (401, 404)", "Go straight to the next provider"],
        ["No data for 45 seconds", "Go to the next provider, do not wait again"],
        ["An empty reply", "Go to the next provider"],
      ],
      caption: "These rules are covered by tests in backend/tests/test_llm_fallback.py.",
    },
    {
      type: "text",
      html: "One trap: a request can return status 200 and still fail. With streaming, the connection opens successfully and the error arrives later, inside the stream. Checking the status code alone misses it, so the parser also looks for an error in each event.",
    },
    { type: "heading", text: "Never switch in the middle of an answer" },
    {
      type: "text",
      html: "This is the rule I care about most. If Groq fails after half a sentence, it is tempting to let Gemini continue. But Gemini would start its own answer from the beginning, and the user would read two answers joined together.",
    },
    {
      type: "code",
      source: "From FallbackLLMClient in backend/app/llm/client.py, shortened",
      code: `
try:
    async for token in client.stream(messages):
        if token:
            emitted_any = True
            yield token
    if emitted_any:
        return
except Exception as exc:
    if emitted_any:
        raise          # the user has seen text: stop here
    if attempt < retries and is_retryable(exc):
        await asyncio.sleep(backoff)
        continue
    break              # nothing shown yet: next provider
`,
    },
    {
      type: "text",
      html: "Once a single word has been shown, a failure becomes an error message. That is less smooth, but it is honest.",
    },
    { type: "heading", text: "Running the model on your own computer" },
    {
      type: "text",
      html: "Recall can also use Ollama. The server finds the sources and builds the prompt, your browser sends it to the model on your machine, and the finished answer goes back to be saved. There is no model cost, and no cloud model sees the prompt.",
    },
    {
      type: "text",
      html: "To be clear about privacy: your documents are still stored on the Recall server so they can be searched. Only the writing step is local.",
    },
    { type: "text", html: "Three things needed fixing before local answers were usable:" },
    {
      type: "list",
      items: [
        "<strong>Context size.</strong> Ollama's default window was 4,096 tokens, which is too small for a prompt full of document text. Recall asks for 16,384.",
        "<strong>Hidden reasoning.</strong> On a laptop, letting the model think first made answers several times slower. Recall turns it off.",
        "<strong>Cloud models in the local list.</strong> Ollama also lists models that run on its own servers, with names ending in <code>cloud</code>. Offering those as “local” would be false, so they are hidden.",
      ],
    },
    { type: "heading", text: "Or bring your own AI app" },
    {
      type: "text",
      html: "The third option skips Recall's models completely. A small MCP server lets Claude Desktop, or any app that supports the Model Context Protocol, search your Recall sources through two read-only tools. That app then writes the answer, so Recall's prompt rules and <a href=\"/blog/citations-you-can-check\">citation checks</a> do not apply there.",
    },
    {
      type: "text",
      html: 'All of this is in the <a href="https://github.com/codebyharii/multi-source-rag-search" target="_blank" rel="noopener">public repository</a>, if you want to read the full version.',
    },
  ],
} as const satisfies BlogPost;
