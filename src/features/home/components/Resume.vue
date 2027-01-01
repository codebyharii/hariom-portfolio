<script setup lang="ts">
import photo from "../../../assets/photo.jpg";
import { resumeUrl } from "../../../content/social";

const jobs = [
  {
    "role": "Full Stack Developer, Macgence",
    "meta": "Remote · Aug 2026 – Present",
    "points": [
      "Engineered an AI-powered chatbot for the Macgence Data Marketplace using LLM APIs, helping users discover datasets, compare pricing options and get instant answers.",
      "Built full-stack features using Next.js, TypeScript, Node.js, Prisma and REST APIs, covering dataset listings, pricing options and sample uploads.",
      "Implemented secure authentication and an admin role system, including a 6-digit OTP password reset, email verification and invitation-based admin onboarding with Resend.",
      "Wrote automated tests for authentication flows and fixed edge cases to improve reliability in production."
    ]
  },
  {
    "role": "Full Stack Developer Intern, Brain Aura Innovations",
    "meta": "Remote · Jun 2026 – Aug 2026",
    "points": [
      "Built and shipped full-stack features end-to-end using React.js, Next.js, Node.js and REST APIs for production client-facing platforms.",
      "Collaborated with marketing and product stakeholders to turn requirements into responsive UI components and backend integrations.",
      "Owned database design, API development and production deployments (Vercel) for internal tools."
    ]
  }
];
const skills = [
  [
    "Languages",
    "Java, Python, JavaScript, TypeScript, C, C++, SQL"
  ],
  [
    "Frontend",
    "React.js, Next.js, Tailwind CSS"
  ],
  [
    "Backend",
    "Spring Boot, Express.js, Node.js, Prisma, RESTful API Design, Maven"
  ],
  [
    "Databases",
    "PostgreSQL, MySQL, MongoDB"
  ],
  [
    "DevOps & Infrastructure",
    "Docker, GitHub Actions, Load Balancing, Cloudflare"
  ],
  [
    "AI-Assisted Development",
    "Claude CLI, Claude API, Google Gemini API, Hugging Face, Prompt Engineering, RAG"
  ],
  [
    "Tools & Platforms",
    "Git, GitHub, Postman, Linux, IntelliJ IDEA, Vercel"
  ]
];
const links = [
  [
    "Download Resume",
    resumeUrl
  ],
  [
    "bytevanta.in",
    "https://www.bytevanta.in/"
  ],
  [
    "GitHub",
    "https://github.com/codebyharii"
  ],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/mrhari009/"
  ],
  [
    "X (Twitter)",
    "https://x.com/HariomS41254755"
  ],
  [
    "LeetCode",
    "https://leetcode.com/u/codebyhari/"
  ],
  [
    "hariom.info07@gmail.com",
    "mailto:hariom.info07@gmail.com"
  ],
  [
    "+91 947-356-2113",
    "tel:+919473562113"
  ]
];
</script>

<template>
  <section class="resume">
    <div class="resume-inner">
      <img class="resume-photo" :src="photo" alt="Hari Om Singh" loading="lazy" />
      <p class="resume-lead">Full Stack Developer | Next.js, AI &amp; Spring Boot</p>
      <p>Full Stack Developer at Macgence building AI-powered products with Next.js, TypeScript, Node.js, and LLM APIs.</p>
      <p>
        <template v-for="([label, url], i) in links" :key="url">
          <template v-if="i"> · </template><a :href="url" target="_blank" rel="noopener">{{ label }}</a>
        </template>
      </p>

      <h2>Experience</h2>
      <article v-for="job in jobs" :key="job.role">
        <h3>{{ job.role }}</h3>
        <p class="resume-meta">{{ job.meta }}</p>
        <ul>
          <li v-for="point in job.points" :key="point">{{ point }}</li>
        </ul>
      </article>

      <h2>Education</h2>
      <h3>B.Tech, Computer Science Engineering</h3>
      <p class="resume-meta">KIET Group of Institutions, Ghaziabad (AKTU) · 2024 – May 2027</p>

      <h2>Skills</h2>
      <p v-for="[name, list] in skills" :key="name"><strong>{{ name }}:</strong> {{ list }}</p>

      <h2>Achievements</h2>
      <ul>
        <li>Smart India Hackathon 2025, Internal Finalist: 44th rank among 600 teams at institute level.</li>
        <li>INNOTECH’24, project presentation participant at departmental level, KIET.</li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.resume {
  width: 100%;
  padding: var(--space-xxxl) var(--space-outer);
  color: var(--color-text-400);
  line-height: 1.5;

  &-inner {
    max-width: 760px;
    margin: 0 auto;
  }

  &-photo {
    display: block;
    width: min(260px, 70%);
    margin: 0 auto var(--space-xl);
    border-radius: var(--radius-lg);
  }

  a {
    text-decoration: underline;
  }

  &-lead {
    font-size: var(--font-size-title-xs);
    font-weight: 900;
    margin-bottom: var(--space-sm);
  }

  h2 {
    font-size: var(--font-size-title-sm);
    font-weight: 900;
    margin: var(--space-xxl) 0 var(--space-md);
  }

  h3 {
    font-size: var(--font-size-lg);
    font-weight: 700;
    margin-top: var(--space-md);
  }

  &-meta {
    color: var(--color-text-300);
  }

  ul {
    list-style: disc;
    padding-left: 1.4em;
  }
}
</style>
