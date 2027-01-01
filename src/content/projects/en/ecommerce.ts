import type { ProjectContent } from "../../types";

export default {
  "title": "E-Commerce Platform",
  "theme": "dark",
  "tags": [
    "spring",
    "react",
    "mysql",
    "maven"
  ],
  "description": "Transaction-processing backend built with Spring Boot (REST APIs, MVC) and a React.js frontend.",
  "source": "https://github.com/codebyharii/ecommerce-webise-using-spring-boot",
  "components": [
    {
      "type": "list",
      "props": {
        "title": "What I did",
        "items": [
          "Built a transaction-processing backend handling order lifecycle, cart state and product catalog.",
          "Designed a relational MySQL schema with Maven for dependency management.",
          "Implemented user authentication, product CRUD and order-state management."
        ]
      }
    }
  ]
} as const satisfies ProjectContent;
