import type { BlogPost } from "./types";

export default {
  slug: "hybrid-search-benchmark",
  title: "Adding keyword search moved the right passage to first place more often",
  summary:
    "Vector search alone ranked the right passage first for 58% of questions. Adding BM25 made it 73%. Here is the code and the benchmark.",
  date: "2027-01-01",
  tag: "Search",
  blocks: [
    {
      type: "text",
      html: "Vector search is good at meaning. Ask about “money back” and it can find a paragraph about refunds. It is weaker at exact strings such as an error code, an invoice number or a product name, because two different codes can look almost the same as vectors.",
    },
    {
      type: "text",
      html: "BM25 is the opposite. It is a classic keyword ranking method: it scores a chunk by the words it shares with the question, and rare words count for more. It knows nothing about meaning, but it does not confuse two invoice numbers.",
    },
    { type: "heading", text: "The two scores cannot be added" },
    {
      type: "text",
      html: "Recall runs both searches and takes up to 20 chunks from each. The vector score is between 0 and 1. A BM25 score has no upper limit. Adding them would let one side win for no good reason.",
    },
    {
      type: "text",
      html: "Reciprocal rank fusion avoids this by ignoring the scores and using only the position in each list:",
    },
    {
      type: "code",
      source: "From backend/app/retrieval/hybrid.py, shortened",
      code: `
RRF_K = 60

for chunk_list in ranked_lists:
    for rank, chunk in enumerate(chunk_list, start=1):
        scores[chunk.vector_id] = (
            scores.get(chunk.vector_id, 0.0) + 1.0 / (RRF_K + rank)
        )
`,
    },
    {
      type: "text",
      html: "A chunk that is first in one list and missing from the other scores 1/61, about 0.016. A chunk that is fifth in both scores 2/65, about 0.031. Agreement between two different methods beats one strong opinion.",
    },
    { type: "heading", text: "Measuring it" },
    {
      type: "text",
      html: "I wanted a test that is hard in the way real document folders are hard: many files that look alike. The benchmark generates 12 product manuals with the same headings and the same filler text. Only the facts differ. That gives 60 chunks and 60 questions, such as “Which product shows error AT-6305?”",
    },
    {
      type: "table",
      head: ["Search", "Right passage first", "In the top 5", "MRR"],
      rows: [
        ["Vector only", "58%", "98%", "0.72"],
        ["Vector + BM25", "73%", "100%", "0.85"],
      ],
      caption:
        "60 questions, no reranker. MRR is the average of 1 / rank of the right passage, so 1.0 would mean always first.",
    },
    {
      type: "text",
      html: "Vector search nearly always had the right passage somewhere in the top five. What it got wrong was the order, and that is what the second search improved.",
    },
    { type: "heading", text: "What these numbers do not prove" },
    {
      type: "list",
      items: [
        "The documents are made up and the set is small. Real files will give different numbers.",
        "Product names and codes appear in many of the questions, which suits keyword search.",
        "It measures search only. It says nothing about the quality of the written answer.",
      ],
    },
    {
      type: "text",
      html: "I still find it useful, because anyone can run it again after a change. It takes one command from the <code>backend</code> folder:",
    },
    { type: "code", code: "python -m eval.benchmark" },
    { type: "heading", text: "The cost of keeping it simple" },
    {
      type: "text",
      html: "The BM25 step loads the matching chunks from Postgres and scores them in memory for every question. That keeps the system small, with no extra search server. It would not hold up for one user with a very large library, and Postgres full-text search would be the next thing to try.",
    },
    {
      type: "text",
      html: "There is also a cross-encoder reranker in the code. Its library is not installed in the production image, so it does not run on the live site, and I left it out of the table.",
    },
  ],
} as const satisfies BlogPost;
