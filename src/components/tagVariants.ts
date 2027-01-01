export type TagVariant = "spring" | "react" | "mysql" | "maven" | "python" | "ml" | "fastapi" | "next" | "postgresql" | "rag";

export const tagLabels = {"spring": "Spring Boot", "react": "React.js", "mysql": "MySQL", "maven": "Maven", "python": "Python", "ml": "Machine Learning", "fastapi": "FastAPI", "next": "Next.js", "postgresql": "PostgreSQL", "rag": "RAG"} as const satisfies Record<TagVariant, string>;
