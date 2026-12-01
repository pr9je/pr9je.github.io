/* EDIT HERE: one object per project. verified:true only when checked against the repo.
   Leave repo "" until the link exists; the GitHub button is then hidden. */
const GH = "https://github.com/pr9je/";
const PENDING = "Add verified results from your notebook before publishing.";
const PROJECTS = [
 {t:"Netflix – Data Exploration & Visualisation",cat:["Data Analytics"],verified:true,repo:GH+"Netflix_-Data_Exploration_and_Visualisation",
  problem:"Understand the composition and trends of Netflix's content catalogue: movies vs TV shows, genres, countries, ratings, durations and additions over time.",
  approach:"Cleaned missing values, unnested multi-valued columns (country, cast, director, genres), engineered date features, then ran univariate and bivariate EDA with a USA-specific deep dive.",
  tools:["Python","Pandas","NumPy","Matplotlib","Seaborn","Plotly Express","Colab"],
  result:"Analyses cover content mix, top genres, countries, actors and directors, ratings, durations and addition trends (charts in the repo)."},
 {t:"Target Brazil – SQL Business Case",cat:["Data Analytics"],repo:"",problem:"SQL analysis of an e-commerce business case.",approach:"SQL queries for business questions.",tools:["SQL"],result:PENDING},
 {t:"Walmart – Confidence Interval & CLT",cat:["Data Analytics"],repo:"",problem:"Estimate spending behaviour using confidence intervals and the Central Limit Theorem.",approach:"Statistical inference in Python.",tools:["Python","Statistics"],result:PENDING},
 {t:"Yulu – Hypothesis Testing",cat:["Data Analytics"],repo:"",problem:"Test which factors affect shared-bike demand.",approach:"Hypothesis tests on demand data.",tools:["Python","Statistics"],result:PENDING},
 {t:"Aerofit – Descriptive Statistics & Probability",cat:["Data Analytics"],repo:"",problem:"Profile customers by product using descriptive statistics and probability.",approach:"Descriptive analysis in Python.",tools:["Python","Pandas"],result:PENDING},
 {t:"Global Superstore – Sales Insights Dashboard",cat:["Business Intelligence","Data Analytics"],repo:GH+"Global-Superstore-Analysis",problem:"Give business users a self-serve view of sales and profit by region and category.",approach:"Interactive Tableau dashboard with filters and calculated fields.",tools:["Tableau"],result:PENDING},
 {t:"Delhivery – Feature Engineering",cat:["Machine Learning"],repo:"",problem:"Prepare logistics data for analysis through feature engineering.",approach:"Feature creation and cleaning in Python.",tools:["Python","Pandas"],result:PENDING},
 {t:"Introduction to ML & Neural Networks",cat:["Machine Learning","Deep Learning"],repo:GH+"intro-to-ml-and-nn",problem:"Foundational ML and neural-network practice, including a LoanTap logistic-regression case.",approach:"Logistic regression and neural-network basics.",tools:["Python","Scikit-learn"],result:PENDING},
 {t:"Ensemble Learning",cat:["Machine Learning"],repo:GH+"Ensemble-Learning",problem:"Compare ensemble methods on the Ola case.",approach:"Bagging and boosting models.",tools:["Python","Scikit-learn"],result:PENDING},
 {t:"Zee – Recommendation Systems",cat:["Machine Learning"],repo:"",problem:"Build a recommendation system for a media platform.",approach:"Recommender techniques in Python.",tools:["Python"],result:PENDING},
 {t:"AI-Infused Learning I",cat:["Generative AI"],repo:GH+"AI-Infused-Learning-I",problem:"Generative AI coursework.",approach:"LLM-based exercises.",tools:["Python","LLMs"],result:PENDING},
 {t:"AI-Infused Learning II",cat:["Generative AI"],repo:GH+"AI-Infused-Learning-II",problem:"Generative AI coursework, part II.",approach:"LLM-based exercises.",tools:["Python","LLMs"],result:PENDING},
 {t:"HVAC VRF/VRV Multi-Agent System",cat:["AI Agents"],repo:"",problem:"Apply multi-agent AI to HVAC VRF/VRV engineering questions.",approach:"Agent workflows.",tools:["Python","LangGraph"],result:PENDING},
 {t:"AI Production Self-Healing Agent",cat:["AI Agents"],status:"In development",repo:"",problem:"An agent that detects and fixes production issues.",approach:"In development.",tools:["Python"],result:"In development; no results yet."},
 {t:"MLOps Learning & Implementation",cat:["MLOps"],repo:GH+"mlops_scaler",problem:"Learn and implement MLOps practices.",approach:"See repository.",tools:["Python"],result:PENDING}
];
const CATEGORIES = ["All Projects","Data Analytics","Machine Learning","Deep Learning","Generative AI","AI Agents","MLOps","Business Intelligence"];
