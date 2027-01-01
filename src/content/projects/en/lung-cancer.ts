import type { ProjectContent } from "../../types";

export default {
  "title": "Lung Cancer Detection",
  "theme": "light",
  "tags": [
    "python",
    "ml",
    "fastapi"
  ],
  "description": "Early lung cancer detection using machine learning.",
  "source": "https://github.com/codebyharii/lung-cancer-detection",
  "components": [
    {
      "type": "list",
      "props": {
        "title": "What I did",
        "items": [
          "Built classification models (Logistic Regression, Random Forest, CNN) on medical imaging and patient data.",
          "Performed data preprocessing, feature extraction and model evaluation with Pandas, NumPy, Scikit-learn and TensorFlow."
        ]
      }
    }
  ]
} as const satisfies ProjectContent;
