/* =============================================================================
 *  YOUR PROJECTS — this is the ONLY file you need to edit to add/change projects.
 * =============================================================================
 *
 *  HOW TO ADD A PROJECT
 *  --------------------
 *  Copy one of the blocks below and change the values. Fields:
 *
 *    title       (required)  Name of the project.
 *    type        (required)  The category it belongs to. Use one of the
 *                            categories defined in CATEGORIES below, or add a
 *                            new one there.
 *    summary     (required)  One or two sentences shown on the card.
 *    details     (optional)  A longer description shown when expanded.
 *    tech        (optional)  Array of tools/tech tags, e.g. ["Python", "PyTorch"].
 *    year        (optional)  Year or timeframe, e.g. "2025".
 *    status      (optional)  "Live", "In progress", "Prototype", "Archived", etc.
 *    links       (optional)  Array of { label, url }. Use for demos, code,
 *                            write-ups, videos, papers. Leave [] if none — the
 *                            hub is view-only, so links are optional.
 *
 *  The order categories appear on the page is the order of CATEGORIES below.
 * ---------------------------------------------------------------------------*/

// Define your categories (types) here. `id` must match the `type` you use on
// each project. `blurb` is a short line shown under the category heading.
const CATEGORIES = [
  {
    id: "generative-ai",
    name: "Generative AI & LLMs",
    blurb: "Projects built on large language models, chatbots, and generative systems.",
  },
  {
    id: "nlp",
    name: "Natural Language Processing",
    blurb: "Text understanding, classification, sentiment, and language analysis.",
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    blurb: "Image and video understanding, detection, and recognition.",
  },
  {
    id: "ml",
    name: "Machine Learning & Prediction",
    blurb: "Predictive models, forecasting, and classical ML pipelines.",
  },
  {
    id: "agents",
    name: "Agents & Automation",
    blurb: "Autonomous agents, tool-use, and workflow automation.",
  },
  {
    id: "data",
    name: "Data & Analytics",
    blurb: "Data pipelines, dashboards, and analysis projects.",
  },
];

// Your projects. Edit freely — add, remove, reorder.
const PROJECTS = [
  {
    title: "Personal Knowledge Assistant",
    type: "generative-ai",
    summary:
      "A retrieval-augmented chatbot that answers questions from a private document collection with cited sources.",
    details:
      "Built an end-to-end RAG pipeline: documents are chunked and embedded into a vector store, and a language model answers questions grounded in the retrieved passages. Includes source citations so answers can be verified.",
    tech: ["Python", "LangChain", "OpenAI API", "FAISS", "Streamlit"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Résumé Tailoring Assistant",
    type: "generative-ai",
    summary:
      "Takes a résumé and a job description and rewrites bullet points to highlight the most relevant experience.",
    details:
      "Uses prompt engineering to match a candidate's experience against a target role, suggesting rephrased accomplishments and surfacing skill gaps.",
    tech: ["Python", "LLM Prompting", "Gradio"],
    year: "2025",
    status: "Live",
    links: [],
  },
  {
    title: "Product Review Sentiment Analyzer",
    type: "nlp",
    summary:
      "Classifies thousands of customer reviews as positive, negative, or neutral and highlights the topics driving each.",
    details:
      "Fine-tuned a transformer model for sentiment classification and layered topic extraction on top to explain the 'why' behind each rating trend.",
    tech: ["Python", "Hugging Face", "scikit-learn", "pandas"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "News Topic Classifier",
    type: "nlp",
    summary:
      "Automatically sorts news articles into categories like politics, sports, tech, and business.",
    details:
      "A supervised text-classification model trained on a labeled news corpus, with evaluation showing strong per-category precision and recall.",
    tech: ["Python", "TF-IDF", "Logistic Regression", "NLTK"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Handwritten Digit Recognizer",
    type: "computer-vision",
    summary:
      "A neural network that recognizes handwritten digits with high accuracy from image input.",
    details:
      "A convolutional neural network trained on the MNIST dataset, achieving strong test accuracy. A classic project demonstrating the full CV training loop.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Real-Time Object Detection Demo",
    type: "computer-vision",
    summary:
      "Detects and labels common objects in a webcam feed in real time with bounding boxes.",
    details:
      "Applied a pre-trained detection model to a live video stream, drawing labeled bounding boxes around detected objects at interactive frame rates.",
    tech: ["Python", "OpenCV", "YOLO", "PyTorch"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Housing Price Predictor",
    type: "ml",
    summary:
      "Predicts home sale prices from features like size, location, and age using a regression model.",
    details:
      "An end-to-end regression pipeline with feature engineering, model comparison, and cross-validation to estimate housing prices and explain the biggest price drivers.",
    tech: ["Python", "scikit-learn", "pandas", "Matplotlib"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Customer Churn Model",
    type: "ml",
    summary:
      "Flags customers likely to cancel a subscription so they can be retained proactively.",
    details:
      "A classification model that scores churn risk from usage and account data, with feature-importance analysis to guide retention strategy.",
    tech: ["Python", "XGBoost", "pandas", "SHAP"],
    year: "2025",
    status: "Complete",
    links: [],
  },
  {
    title: "Research Assistant Agent",
    type: "agents",
    summary:
      "An autonomous agent that searches the web, reads sources, and writes a cited summary on a topic.",
    details:
      "Coordinates multiple tool calls — web search, page fetching, and summarization — to research a question and return a structured, referenced report.",
    tech: ["Python", "LLM Agents", "Tool Use", "Web Search API"],
    year: "2025",
    status: "In progress",
    links: [],
  },
  {
    title: "Email Triage Automation",
    type: "agents",
    summary:
      "Reads incoming messages, drafts replies, and sorts them into priority buckets automatically.",
    details:
      "An automation that classifies incoming email by intent and urgency, then drafts context-aware replies for quick human review.",
    tech: ["Python", "LLM Prompting", "Automation"],
    year: "2025",
    status: "Prototype",
    links: [],
  },
  {
    title: "Sales Analytics Dashboard",
    type: "data",
    summary:
      "An interactive dashboard turning raw sales data into trends, forecasts, and KPIs at a glance.",
    details:
      "Cleans and aggregates transactional data, then surfaces revenue trends, top products, and a simple forecast in an interactive dashboard.",
    tech: ["Python", "pandas", "Plotly", "SQL"],
    year: "2024",
    status: "Complete",
    links: [],
  },
  {
    title: "Data Cleaning Pipeline",
    type: "data",
    summary:
      "A reusable pipeline that validates, cleans, and standardizes messy real-world datasets.",
    details:
      "Handles missing values, type coercion, deduplication, and validation checks, producing analysis-ready data with a quality report.",
    tech: ["Python", "pandas", "Great Expectations"],
    year: "2024",
    status: "Complete",
    links: [],
  },
];

// Make the data available to the app.
window.HUB_DATA = { CATEGORIES, PROJECTS };
