import type { BlogPost } from "./types";

export default {
  slug: "agentic-search-with-limits",
  title: "Agentic search in under 100 lines, with a hard stop",
  summary:
    "Letting the model plan its own searches can help with questions that have several parts. Limits keep it from getting slow or doing worse than a normal search.",
  date: "2027-01-01",
  tag: "Agents",
  blocks: [
    {
      type: "text",
      html: "Take a question like “Who leads the project, and when does their contract end?” The name is in one place and the date is in another. One search for the whole sentence may find only half of it.",
    },
    {
      type: "text",
      html: "In agentic mode, Recall lets the model write its own search queries, look at the results and search again if something is missing. The whole thing is one Python file of 95 lines, with no agent framework.",
    },
    { type: "heading", text: "The loop" },
    {
      type: "steps",
      items: [
        ["Plan", "The model replies with up to three short search queries, as JSON."],
        ["Search", "Each query runs through the same hybrid search as a normal question. Your original question is always searched too."],
        ["Merge", 'All result lists are combined with <a href="/blog/hybrid-search-benchmark">rank fusion</a>, and the best eight chunks are kept.'],
        ["Review", "The model sees the first 300 characters of each chunk and says whether that is enough. If not, it suggests different queries."],
        ["Search once more", "A second round runs, and then it stops, whatever the model thinks."],
      ],
    },
    { type: "heading", text: "Every part has a limit" },
    {
      type: "code",
      source: "From backend/app/retrieval/agentic.py",
      code: `
MAX_QUERIES = 3
MAX_ROUNDS = 2
MAX_CHUNKS = 8
`,
    },
    {
      type: "text",
      html: "The worst case can be worked out before it runs: four searches in the first round, three in the second, and two extra model calls for planning and review. An open-ended loop has no such number, and on a free model quota that matters.",
    },
    {
      type: "text",
      html: "Queries that were already tried are skipped. If the review step only repeats itself, there is nothing new to search and the loop ends early.",
    },
    { type: "heading", text: "When the model misbehaves" },
    {
      type: "text",
      html: "Sometimes the model replies with text around the JSON, or with no JSON at all. The parser takes the first valid JSON object it finds and ignores the rest. If there is none, or the call fails, the plan is simply empty.",
    },
    {
      type: "text",
      html: "An empty plan is safe, because the original question is always in the list. The search then behaves like a normal one. A test covers exactly this:",
    },
    {
      type: "code",
      source: "From backend/tests/test_agentic.py",
      code: `
async def test_bad_model_reply_still_searches_the_question():
    searched, chunks = await _run(
        ScriptedLLM("sorry, I cannot", "also not json")
    )
    assert searched == ["who is the lead?"]
    assert len(chunks) == 1
`,
    },
    {
      type: "text",
      html: "I like this rule for any optional AI step: decide what happens when it returns nonsense, and make that case the ordinary path.",
    },
    { type: "heading", text: "Show the work" },
    {
      type: "text",
      html: "Planning takes time, and a silent screen feels broken. Each step is streamed to the chat as it happens, such as “Planning the search” or “Searching: contract end date”. It also helps with trust, because you can see when it searched for the wrong thing.",
    },
    { type: "heading", text: "When not to use it" },
    {
      type: "text",
      html: "It is a switch in the chat bar, not the default. A simple question does not need a plan, and the extra model calls only make it slower. I also have not benchmarked agentic mode yet. The numbers I have published are for the normal search.",
    },
  ],
} as const satisfies BlogPost;
