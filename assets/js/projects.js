/* =============================================================================
 *  YOUR PROJECTS — this is the main file you edit to add/change projects.
 * =============================================================================
 *
 *  Each project supports these fields:
 *
 *    title       (required)  Name of the project.
 *    type        (required)  Category id it belongs to (see CATEGORIES below).
 *    summary     (required)  One line shown on the gallery card.
 *    description (optional)  A paragraph shown on the project's detail view.
 *    highlights  (optional)  Array of "the good stuff" — the strongest points,
 *                            shown as a bulleted list on the detail view.
 *    image       (optional)  A screenshot. Either a path like
 *                            "assets/img/my-shot.png" or a full URL. Leave null
 *                            and a clean placeholder is shown automatically.
 *    tech        (optional)  Array of tools/tech, e.g. ["Python", "PyTorch"].
 *    year        (optional)  e.g. "2025".
 *    status      (optional)  "Live", "Prototype", "In progress", etc.
 *    links       (optional)  Array of { label, url } — demo, code, write-up.
 * ---------------------------------------------------------------------------*/

const CATEGORIES = [
  {
    id: "generative-ai",
    name: "Generative AI & LLMs",
    blurb: "Systems built on large language models — assistants, RAG, and generation.",
  },
  {
    id: "nlp",
    name: "Natural Language Processing",
    blurb: "Understanding text: classification, sentiment, and language analysis.",
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    blurb: "Making sense of images and video — detection and recognition.",
  },
  {
    id: "ml",
    name: "Machine Learning & Prediction",
    blurb: "Predictive models, forecasting, and classic ML pipelines.",
  },
  {
    id: "agents",
    name: "Agents & Automation",
    blurb: "Autonomous agents, tool use, and end-to-end workflow automation.",
  },
  {
    id: "data",
    name: "Data & Analytics",
    blurb: "Pipelines, dashboards, and turning raw data into insight.",
  },
];

const PROJECTS = [
  {
    title: "Personal Knowledge Assistant",
    type: "generative-ai",
    summary: "A chatbot that answers questions from your own documents, with cited sources.",
    description:
      "An end-to-end retrieval-augmented generation (RAG) system. Documents are split, embedded, and stored in a vector database; when you ask a question, the most relevant passages are retrieved and passed to a language model, which answers using only that grounded context and shows its sources.",
    highlights: [
      "Answers are grounded in your documents, not the model's guesswork",
      "Every answer cites the exact passages it came from",
      "Handles hundreds of documents with sub-second retrieval",
      "Swappable models — works with hosted or local LLMs",
    ],
    image: null,
    tech: ["Python", "LangChain", "OpenAI API", "FAISS", "Streamlit"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Résumé Tailoring Assistant",
    type: "generative-ai",
    summary: "Rewrites résumé bullets to match a specific job description.",
    description:
      "Paste in a résumé and a target job posting and the assistant rephrases each accomplishment to foreground the most relevant experience, while flagging skills the posting wants that the résumé doesn't yet show.",
    highlights: [
      "Matches your experience to a specific role in seconds",
      "Surfaces missing keywords recruiters screen for",
      "Keeps your voice — rewrites, doesn't fabricate",
    ],
    image: null,
    tech: ["Python", "LLM Prompting", "Gradio"],
    year: "2025",
    status: "Live",
    links: [],
  },
  {
    title: "Product Review Sentiment Analyzer",
    type: "nlp",
    summary: "Classifies thousands of reviews and explains what's driving each trend.",
    description:
      "A fine-tuned transformer scores customer reviews as positive, negative, or neutral, and a topic layer on top explains the 'why' behind each rating shift so teams can act on it.",
    highlights: [
      "Processes thousands of reviews in one pass",
      "Goes beyond the score to name the topics behind it",
      "Strong per-class precision and recall on held-out data",
    ],
    image: null,
    tech: ["Python", "Hugging Face", "scikit-learn", "pandas"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "News Topic Classifier",
    type: "nlp",
    summary: "Automatically sorts articles into politics, sports, tech, and more.",
    description:
      "A supervised text-classification model trained on a labeled news corpus, with a clean evaluation showing where it's confident and where it isn't.",
    highlights: [
      "Categorizes articles instantly at scale",
      "Transparent evaluation with a full confusion matrix",
      "Lightweight enough to run anywhere",
    ],
    image: null,
    tech: ["Python", "TF-IDF", "Logistic Regression", "NLTK"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Handwritten Digit Recognizer",
    type: "computer-vision",
    summary: "A neural network that reads handwritten digits with high accuracy.",
    description:
      "A convolutional neural network trained on the MNIST dataset — the full computer-vision training loop, from data pipeline to evaluation, demonstrated end to end.",
    highlights: [
      "High test accuracy on unseen handwriting",
      "Clean, well-documented training pipeline",
      "Visualizes what each layer learns",
    ],
    image: null,
    tech: ["Python", "TensorFlow", "Keras", "NumPy"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Real-Time Object Detection",
    type: "computer-vision",
    summary: "Detects and labels objects in a live webcam feed as it happens.",
    description:
      "Applies a pre-trained detection model to a live video stream, drawing labeled bounding boxes around objects at interactive frame rates.",
    highlights: [
      "Runs in real time on a standard laptop",
      "Recognizes dozens of everyday object classes",
      "Adjustable confidence threshold for precision vs. recall",
    ],
    image: null,
    tech: ["Python", "OpenCV", "YOLO", "PyTorch"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Housing Price Predictor",
    type: "ml",
    summary: "Estimates home sale prices and explains the biggest price drivers.",
    description:
      "An end-to-end regression pipeline with feature engineering, model comparison, and cross-validation — built not just to predict, but to explain which features move the price.",
    highlights: [
      "Compares several models and picks the best by cross-validation",
      "Explains the top drivers behind each estimate",
      "Reusable pipeline from raw data to prediction",
    ],
    image: null,
    tech: ["Python", "scikit-learn", "pandas", "Matplotlib"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Customer Churn Model",
    type: "ml",
    summary: "Flags customers likely to cancel so they can be retained early.",
    description:
      "A classification model that scores churn risk from usage and account data, paired with feature-importance analysis that turns the prediction into a retention strategy.",
    highlights: [
      "Identifies at-risk customers before they leave",
      "SHAP analysis shows why each customer is flagged",
      "Tuned for the business cost of a missed churn",
    ],
    image: null,
    tech: ["Python", "XGBoost", "pandas", "SHAP"],
    year: "2025",
    status: "Complete",
    links: [],
  },
  {
    title: "Research Assistant Agent",
    type: "agents",
    summary: "Searches the web, reads sources, and writes a cited summary.",
    description:
      "An autonomous agent that coordinates several tools — web search, page fetching, and summarization — to research a question and return a structured, referenced report.",
    highlights: [
      "Plans and executes a multi-step research task on its own",
      "Cites every source it draws from",
      "Returns a structured report, not just a wall of text",
    ],
    image: null,
    tech: ["Python", "LLM Agents", "Tool Use", "Web Search API"],
    year: "2025",
    status: "In progress",
    links: [],
  },
  {
    title: "Email Triage Automation",
    type: "agents",
    summary: "Reads incoming mail, drafts replies, and sorts by priority.",
    description:
      "An automation that classifies incoming email by intent and urgency, then drafts a context-aware reply for quick human review — turning an inbox into a short approval queue.",
    highlights: [
      "Sorts a full inbox by urgency automatically",
      "Drafts replies you just review and send",
      "Keeps a human in the loop for every send",
    ],
    image: null,
    tech: ["Python", "LLM Prompting", "Automation"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Sales Analytics Dashboard",
    type: "data",
    summary: "Turns raw sales data into trends, forecasts, and KPIs at a glance.",
    description:
      "Cleans and aggregates transactional data, then surfaces revenue trends, top products, and a simple forecast in an interactive dashboard built for non-technical readers.",
    highlights: [
      "One screen from raw data to decision-ready KPIs",
      "Interactive filters by product, region, and time",
      "Built-in short-term revenue forecast",
    ],
    image: null,
    tech: ["Python", "pandas", "Plotly", "SQL"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Data Cleaning Pipeline",
    type: "data",
    summary: "Validates, cleans, and standardizes messy real-world datasets.",
    description:
      "A reusable pipeline that handles missing values, type coercion, deduplication, and validation checks — producing analysis-ready data plus a quality report every time.",
    highlights: [
      "Turns messy inputs into analysis-ready data automatically",
      "Validation checks catch bad data before it spreads",
      "Emits a quality report you can trust and share",
    ],
    image: null,
    tech: ["Python", "pandas", "Great Expectations"],
    year: "2024",
    status: "Complete",
    links: [],
  },
];

window.HUB_DATA = { CATEGORIES, PROJECTS };
