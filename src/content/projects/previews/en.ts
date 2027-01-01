import t0 from "../../../assets/thumbnails/ecommerce.svg";
import t1 from "../../../assets/thumbnails/lung-cancer.svg";
import recall from "../../../assets/thumbnails/recall.jpg";

import type { ProjectPreview } from "../../types";

export default [
  { title: "Recall", slug: "recall", thumbnail: recall, description: "Multi-source RAG search with citations" },
  { title: "E-Commerce Platform", slug: "ecommerce", thumbnail: t0, description: "Spring Boot and React" },
  { title: "Lung Cancer Detection", slug: "lung-cancer", thumbnail: t1, description: "Machine learning with Python" },
] as const satisfies ProjectPreview[];
