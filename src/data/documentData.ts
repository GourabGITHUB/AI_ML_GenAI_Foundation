import { DocumentSection } from '../types';

export const DOCUMENT_METADATA = {
  title: 'AI / ML / Deep Learning / GenAI Foundations',
  subtitle: 'Intelligent, deduplicated, context-corrected study document',
  sourceDoc: 'AIbasics(1).txt',
  stats: 'Source reviewed: 1,887 lines • Reorganized without intentional loss of substantive knowledge',
  lastUpdated: 'August 2026',
  estimatedReadingTimeMinutes: 28,
  totalSections: 24,
  totalQAs: 21
};

export const DOCUMENT_SECTIONS: DocumentSection[] = [
  {
    id: 'sec-0',
    number: '0',
    title: 'How this document was transformed',
    level: 1,
    nodes: [
      {
        id: 'node-0-1',
        type: 'paragraph',
        text: 'The source was reviewed across all 1,887 lines. Repeated explanations, duplicated tables, repeated Q&A material, fragmented equations, spelling/formatting noise, and contradictory statements were consolidated into one coherent learning path. The resulting document keeps the source\'s examples, terminology, formulas, operational perspective, Python examples, GenAI/RAG connections, and interview-style takeaways while removing repetition.'
      },
      {
        id: 'node-0-2',
        type: 'bullet_list',
        items: [
          'Duplicates were merged rather than repeated verbatim.',
          'Broken equations and malformed table rows were normalized.',
          'Topics were reordered so prerequisites appear before dependent concepts.',
          'Context was corrected where a statement was materially misleading or technically too absolute.',
          'Claims that depend on model/version specifics were rewritten as examples or caveats rather than universal facts.',
          'The practical AI Engineer / MLOps perspective was retained throughout.',
          'Source examples such as customer clustering, server-failure prediction, regression, RAG, RLHF, routing, and quantization were preserved.'
        ]
      },
      {
        id: 'node-0-3',
        type: 'subheading',
        subheadingTitle: 'Editorial corrections that materially improve accuracy'
      },
      {
        id: 'node-0-4',
        type: 'line_map_table',
        tableData: {
          headers: ['Source idea', 'Cleaned interpretation'],
          rows: [
            ['LLMs are pre-trained using a form of supervised learning to predict the next word.', 'Modern LLM pretraining is generally self-supervised: the training text supplies its own targets, such as the next token. Supervised fine-tuning can be used later.'],
            ['You can\'t have Agentic behavior without Reinforcement principles.', 'Agents can be built without RL. Tool use, planning, state, memory, and feedback loops can produce agentic behavior; RL is one possible training/optimization method.'],
            ['Embeddings work through unsupervised techniques.', 'Embeddings are learned representations. They can arise from self-supervised, supervised, or other objectives; vector similarity itself is not synonymous with unsupervised learning.'],
            ['LLM prompt is the input vector.', 'A prompt is input text. It is tokenized, converted into embeddings/representations, and then processed by the model.'],
            ['GPT-4 has over a trillion parameters.', 'The source uses this as a scale example, but exact parameter counts for proprietary models are not necessarily public. Treat such figures as unverified unless the provider publishes them.'],
            ['Fine-tuning adjusts just the last few layers.', 'Fine-tuning may update all model weights or a subset. Parameter-efficient methods such as LoRA update small adapter parameters while freezing most base weights.'],
            ['A gradient of zero means you are at a peak or valley.', 'A zero gradient can occur at a local minimum, local maximum, or saddle point.'],
            ['RAG finds relevant chunks using clustering logic.', 'Typical RAG retrieval uses vector similarity / nearest-neighbor search, often accelerated by ANN indexes; clustering may be used in some systems but is not the basic retrieval mechanism.'],
            ['Each billion parameters loaded into memory increases time per token.', 'Model size generally increases memory and computation requirements, but latency depends on architecture, hardware, quantization, batching, parallelism, serving stack, and sequence length.'],
            ['High temperature causes hallucinations.', 'Higher temperature increases sampling randomness. It can increase variability and sometimes reduce factual reliability, but hallucinations have many causes and are not caused by temperature alone.']
          ]
        }
      }
    ]
  },
  {
    id: 'sec-1',
    number: '1',
    title: 'Machine Learning: The Core Idea',
    level: 1,
    nodes: [
      {
        id: 'node-1-1',
        type: 'paragraph',
        text: 'Machine Learning (ML) is a way of building systems that learn patterns or relationships from data rather than requiring every decision rule to be written explicitly by a programmer.'
      },
      {
        id: 'node-1-2',
        type: 'table',
        tableData: {
          headers: ['Paradigm', 'What the human supplies', 'What the system learns'],
          rows: [
            ['Traditional programming', 'Data + explicit rules', 'Applies the rules to produce output'],
            ['Machine learning', 'Data + target/feedback or structure objective', 'Model parameters/rules that map inputs to useful outputs']
          ]
        }
      },
      {
        id: 'node-1-3',
        type: 'callout',
        calloutType: 'formula',
        text: 'A useful shorthand is: Traditional Programming = Data + Rules → Output; Machine Learning = Data + Output/Objective → Learned Model.'
      },
      {
        id: 'node-1-4',
        type: 'paragraph',
        text: 'Important nuance: supervised ML uses labeled examples, but not all ML is supervised. Unsupervised, self-supervised, and reinforcement learning use different sources of learning signals.'
      }
    ]
  },
  {
    id: 'sec-2',
    number: '2',
    title: 'The Major Learning Paradigms',
    level: 1,
    nodes: [
      {
        id: 'node-2-1-tbl',
        type: 'table',
        tableData: {
          headers: ['Paradigm', 'Input / feedback', 'Primary objective', 'Examples'],
          rows: [
            ['Supervised learning', 'Labeled input-output pairs', 'Predict a known target', 'Fraud detection, lead scoring, classification, regression'],
            ['Unsupervised learning', 'Unlabeled inputs', 'Discover structure/patterns', 'Clustering, anomaly detection, PCA, association rules'],
            ['Self-supervised learning', 'Data creates its own target from the input', 'Learn useful representations/prediction ability', 'Next-token prediction, masked-token objectives'],
            ['Reinforcement learning', 'Environment, actions, rewards', 'Maximize cumulative reward', 'Games, robotics, sequential decision systems, RLHF-style optimization']
          ]
        }
      },
      {
        id: 'node-2-1-sub',
        type: 'subheading',
        subheadingTitle: '2.1 Supervised Learning'
      },
      {
        id: 'node-2-1-p',
        type: 'paragraph',
        text: 'The model receives examples where the desired answer is known. It learns a mapping from features X to a target y.'
      },
      {
        id: 'node-2-1-list',
        type: 'bullet_list',
        items: [
          'Classification: predicts discrete categories, such as Spam/Not Spam.',
          'Regression: predicts continuous numerical values, such as price, demand, or latency.',
          'The data can be structured or unstructured. For example, labeled cat/dog images are unstructured inputs but form a supervised learning task because labels are supplied.'
        ]
      },
      {
        id: 'node-2-1-genai',
        type: 'callout',
        calloutType: 'info',
        text: 'GenAI connection: next-token prediction is commonly trained self-supervised, while later supervised instruction tuning may use human-created prompt-response examples.'
      },
      {
        id: 'node-2-2-sub',
        type: 'subheading',
        subheadingTitle: '2.2 Unsupervised Learning'
      },
      {
        id: 'node-2-2-p',
        type: 'paragraph',
        text: 'No target label is supplied. The system attempts to identify useful structure in X.'
      },
      {
        id: 'node-2-2-list',
        type: 'bullet_list',
        items: [
          'Clustering: group similar data points.',
          'Association / pattern mining: identify relationships such as products that are frequently purchased together.',
          'Dimensionality reduction: represent data with fewer dimensions while preserving useful structure.',
          'Anomaly detection: identify observations that differ substantially from the learned normal pattern.'
        ]
      },
      {
        id: 'node-2-2-note',
        type: 'paragraph',
        text: 'Unsupervised learning is independent of supervised learning. A human may choose an algorithm or parameters such as the requested number of clusters, but the desired semantic labels for those clusters do not need to be supplied.'
      },
      {
        id: 'node-2-3-sub',
        type: 'subheading',
        subheadingTitle: '2.3 Self-Supervised Learning'
      },
      {
        id: 'node-2-3-p',
        type: 'paragraph',
        text: 'Self-supervised learning creates a training target from the data itself. For example, from "The cat sat on the mat," the system can hide "sat" and train the model to predict it. This supplies a supervision signal without a human labeling every example.'
      },
      {
        id: 'node-2-3-note',
        type: 'callout',
        calloutType: 'insight',
        text: 'This is a central idea in modern language-model pretraining and explains how systems can learn from very large collections of raw text.'
      },
      {
        id: 'node-2-4-sub',
        type: 'subheading',
        subheadingTitle: '2.4 Reinforcement Learning'
      },
      {
        id: 'node-2-4-p',
        type: 'paragraph',
        text: 'Reinforcement Learning (RL) learns through interaction. An agent observes a state, takes an action, receives feedback/reward, and uses that experience to improve future decisions.'
      },
      {
        id: 'node-2-4-tbl',
        type: 'table',
        tableData: {
          headers: ['Element', 'Meaning', 'Example'],
          rows: [
            ['Agent', 'Decision-making system', 'Robot, game player, software agent'],
            ['Environment', 'World in which actions occur', 'Chess board, maze, market, tool/API environment'],
            ['State S', 'Current situation', 'Board position, current task state'],
            ['Action A', 'Choice made by the agent', 'Move a piece, call a tool, turn left'],
            ['Reward R', 'Evaluation signal', 'Positive reward for progress, penalty for failure']
          ]
        }
      },
      {
        id: 'node-2-4-exp',
        type: 'bullet_list',
        items: [
          'Exploration: try unfamiliar actions to discover whether they produce better outcomes.',
          'Exploitation: use actions already known to work.',
          'The objective is usually cumulative reward, not merely immediate reward; a short-term sacrifice can be useful if it improves the long-term result.'
        ]
      },
      {
        id: 'node-2-4-agentic',
        type: 'paragraph',
        text: 'Agentic AI does not require reinforcement learning. Agents can use explicit planning, tool selection, state tracking, reflection/verification, or deterministic policies. RL is especially relevant when behavior is optimized from reward or preference signals.'
      }
    ]
  },
  {
    id: 'sec-3',
    number: '3',
    title: 'ML Workflow and Python Tooling',
    level: 1,
    nodes: [
      {
        id: 'node-3-p',
        type: 'paragraph',
        text: 'A practical ML workflow resembles an SDLC for data: collect data, clean it, choose a model, train it, evaluate it, and then monitor it in production.'
      },
      {
        id: 'node-3-list',
        type: 'numbered_list',
        items: [
          'Data collection — gather raw material from CSVs, APIs, databases, documents, or other sources.',
          'Preprocessing — handle missing values, duplicates, inconsistent formats, categorical variables, scaling, and feature preparation.',
          'Model selection — choose an appropriate algorithm or architecture.',
          'Training — optimize model parameters using the training data.',
          'Evaluation — test generalization on data not used to fit the model.'
        ]
      },
      {
        id: 'node-3-libs',
        type: 'subheading',
        subheadingTitle: 'Core Python libraries'
      },
      {
        id: 'node-3-tbl',
        type: 'table',
        tableData: {
          headers: ['Library / family', 'Typical role'],
          rows: [
            ['NumPy', 'Numerical arrays and mathematical operations'],
            ['Pandas', 'Tabular data manipulation through DataFrames'],
            ['Matplotlib / Seaborn', 'Visualization, trends, distributions, and outliers'],
            ['Scikit-learn', 'Classical ML algorithms, preprocessing, model selection, and evaluation']
          ]
        }
      },
      {
        id: 'node-3-ex',
        type: 'subheading',
        subheadingTitle: 'Example: server-failure classification'
      },
      {
        id: 'node-3-code',
        type: 'code_block',
        language: 'python',
        code: `from sklearn.linear_model import LogisticRegression

# Temperature -> 0: Healthy, 1: Fail
X = [[30], [40], [50], [80], [90], [100]]
y = [0, 0, 0, 1, 1, 1]

model = LogisticRegression()
model.fit(X, y)

prediction = model.predict([[85]])
print(f"Prediction for 85°C: {prediction}")`
      },
      {
        id: 'node-3-explain',
        type: 'paragraph',
        text: 'Here X contains the features and y contains the target. The model learns parameters during fit() and uses them to predict the class for new input.'
      },
      {
        id: 'node-3-params',
        type: 'subheading',
        subheadingTitle: 'Parameters: weights and biases'
      },
      {
        id: 'node-3-params-list',
        type: 'bullet_list',
        items: [
          'Parameters are internal values learned from data.',
          'Weights control the strength/influence of inputs or connections.',
          'Biases provide an offset that increases the flexibility of the function.',
          'Parameters are updated by an optimization process during training.'
        ]
      }
    ]
  },
  {
    id: 'sec-4',
    number: '4',
    title: 'How Models Learn: Forward Pass, Loss, Gradients, Backpropagation',
    level: 1,
    nodes: [
      {
        id: 'node-4-intro',
        type: 'paragraph',
        text: 'At a high level, a trainable model repeatedly makes a prediction, measures error, computes gradients, updates parameters, and repeats.'
      },
      {
        id: 'node-4-1',
        type: 'subheading',
        subheadingTitle: '4.1 Model as a function'
      },
      {
        id: 'node-4-1-p',
        type: 'paragraph',
        text: 'A simple linear model can be written as:'
      },
      {
        id: 'node-4-1-formula',
        type: 'math_formula',
        text: 'y = w x + b'
      },
      {
        id: 'node-4-1-defs',
        type: 'paragraph',
        text: 'x = input; w = learned weight; b = learned bias; y = prediction.'
      },
      {
        id: 'node-4-2',
        type: 'subheading',
        subheadingTitle: '4.2 Initialization'
      },
      {
        id: 'node-4-2-p1',
        type: 'paragraph',
        text: 'Before the first forward pass, a neural network needs parameter values. Weights are commonly initialized with small values using schemes such as Xavier/Glorot or He initialization; biases are often initialized to zero or a small constant.'
      },
      {
        id: 'node-4-2-p2',
        type: 'paragraph',
        text: 'Random or otherwise symmetry-breaking initialization is important in multi-neuron networks. If all neurons began with identical parameters, they could receive identical gradients and learn the same features, wasting model capacity.'
      },
      {
        id: 'node-4-3',
        type: 'subheading',
        subheadingTitle: '4.3 Forward pass'
      },
      {
        id: 'node-4-3-p',
        type: 'paragraph',
        text: 'The input flows through the model\'s layers and produces a prediction. A simplified neuron computes a weighted sum plus bias and then applies an activation function.'
      },
      {
        id: 'node-4-3-callout',
        type: 'callout',
        calloutType: 'info',
        text: 'Forward pass → prediction'
      },
      {
        id: 'node-4-4',
        type: 'subheading',
        subheadingTitle: '4.4 Loss function'
      },
      {
        id: 'node-4-4-p',
        type: 'paragraph',
        text: 'A loss function quantifies how poorly the current prediction satisfies the training objective.'
      },
      {
        id: 'node-4-4-list',
        type: 'bullet_list',
        items: [
          'For supervised regression, Mean Squared Error (MSE) is a common example.',
          'For classification and language-model token prediction, cross-entropy is common.',
          'For unsupervised objectives, loss can measure reconstruction error, distance/compactness, likelihood, information loss, or another task-specific structure.'
        ]
      },
      {
        id: 'node-4-4-note',
        type: 'paragraph',
        text: 'High loss means the current model output is poor relative to the objective; low loss means it better satisfies the objective.'
      },
      {
        id: 'node-4-5',
        type: 'subheading',
        subheadingTitle: '4.5 Gradients and gradient descent'
      },
      {
        id: 'node-4-5-p',
        type: 'paragraph',
        text: 'A gradient describes how the loss changes when a parameter changes slightly. Gradient descent updates parameters in the direction that reduces the loss.'
      },
      {
        id: 'node-4-5-formula',
        type: 'math_formula',
        text: 'w \\leftarrow w - \\eta \\cdot \\frac{\\partial L}{\\partial w}'
      },
      {
        id: 'node-4-5-eta',
        type: 'paragraph',
        text: 'η (eta) is the learning rate. A large learning rate can overshoot useful regions; a very small one can make training slow.'
      },
      {
        id: 'node-4-5-intuition',
        type: 'callout',
        calloutType: 'insight',
        text: 'Intuition: imagine the loss as the height of a landscape and model parameters as your position. The gradient points toward steepest local increase; gradient descent moves in the opposite direction.'
      },
      {
        id: 'node-4-6',
        type: 'subheading',
        subheadingTitle: '4.6 Backpropagation'
      },
      {
        id: 'node-4-6-p',
        type: 'paragraph',
        text: 'Backpropagation is an algorithmic procedure for efficiently computing gradients in neural networks using the chain rule. It determines how much each parameter contributed to the loss. An optimizer then uses those gradients to update the parameters.'
      },
      {
        id: 'node-4-6-steps',
        type: 'numbered_list',
        items: [
          'Initialize parameters.',
          'Perform a forward pass.',
          'Compute the loss.',
          'Backpropagate the loss to compute parameter gradients.',
          'Update parameters with an optimizer.',
          'Repeat across batches and training iterations.'
        ]
      },
      {
        id: 'node-4-6-loop',
        type: 'callout',
        calloutType: 'formula',
        text: 'Compact loop: Initialize → Forward Pass → Loss → Backward Pass → Update → Repeat.'
      }
    ]
  },
  {
    id: 'sec-5',
    number: '5',
    title: 'Supervised Learning in Depth: Regression vs. Classification',
    level: 1,
    nodes: [
      {
        id: 'node-5-1',
        type: 'subheading',
        subheadingTitle: '5.1 Regression — "How much?"'
      },
      {
        id: 'node-5-1-p',
        type: 'paragraph',
        text: 'Regression predicts a continuous numerical target. The model learns a relationship between one or more input variables and a numeric outcome.'
      },
      {
        id: 'node-5-1-list',
        type: 'bullet_list',
        items: [
          'Sales forecasting',
          'Used-car price prediction',
          'Medical-cost estimation',
          'Simplified stock-trend modeling',
          'Property valuation',
          'Server-latency prediction'
        ]
      },
      {
        id: 'node-5-1-code',
        type: 'code_block',
        language: 'python',
        code: `from sklearn.linear_model import LinearRegression

X = [
    [800, 2],
    [1200, 3],
    [1500, 3],
    [2000, 4]
]
y = [40, 65, 80, 120]

model = LinearRegression()
model.fit(X, y)

print(model.predict([[1400, 3]]))`
      },
      {
        id: 'node-5-2',
        type: 'subheading',
        subheadingTitle: '5.2 Classification — "Which one?"'
      },
      {
        id: 'node-5-2-p',
        type: 'paragraph',
        text: 'Classification predicts a discrete category.'
      },
      {
        id: 'node-5-2-list',
        type: 'bullet_list',
        items: [
          'Binary classification: two classes, such as Yes/No or Spam/Not Spam.',
          'Multiclass classification: one class selected from three or more classes, such as Cat/Dog/Bird.',
          'Multilabel classification: multiple labels can be true simultaneously.',
          'Cybersecurity: Normal traffic vs. Attack.',
          'Medical imaging: Tumor vs. No Tumor.',
          'Agent routing: Search task vs. Calculation task.'
        ]
      },
      {
        id: 'node-5-tbl',
        type: 'table',
        tableData: {
          headers: ['Feature', 'Regression', 'Classification'],
          rows: [
            ['Output', 'Continuous number', 'Discrete label/category'],
            ['Question', 'How much / how many?', 'Which class / what kind?'],
            ['Typical metrics', 'MSE and related error metrics', 'Accuracy, precision, recall, F1, etc.'],
            ['Common algorithms', 'Linear/Ridge/Lasso, tree-based regression, boosting', 'Logistic regression, trees, SVM, KNN, neural networks']
          ]
        }
      },
      {
        id: 'node-5-trap',
        type: 'callout',
        calloutType: 'warning',
        text: 'Logistic regression: the naming trap. Despite its name, logistic regression is a classification algorithm. It uses a sigmoid transformation to produce a value between 0 and 1, often interpreted as a probability for a binary class. A threshold such as 0.5 may be used, but the threshold is a design choice and can be changed to trade precision against recall.'
      },
      {
        id: 'node-5-genai',
        type: 'callout',
        calloutType: 'info',
        text: 'GenAI connection: Next-token prediction can be viewed as a multiclass classification problem over the model\'s vocabulary: for the current context, the model assigns a score/probability to each possible next token.'
      }
    ]
  },
  {
    id: 'sec-6',
    number: '6',
    title: 'Precision, Recall, and F1',
    level: 1,
    nodes: [
      {
        id: 'node-6-p1',
        type: 'paragraph',
        text: 'Precision asks: of the cases predicted positive, how many were actually positive?'
      },
      {
        id: 'node-6-f1',
        type: 'math_formula',
        text: '\\text{Precision} = \\frac{TP}{TP + FP}'
      },
      {
        id: 'node-6-p2',
        type: 'paragraph',
        text: 'Recall asks: of all actual positive cases, how many did the model identify?'
      },
      {
        id: 'node-6-f2',
        type: 'math_formula',
        text: '\\text{Recall} = \\frac{TP}{TP + FN}'
      },
      {
        id: 'node-6-list',
        type: 'bullet_list',
        items: [
          'TP (True Positive): correctly predicted positive.',
          'FP (False Positive): incorrectly predicted positive.',
          'FN (False Negative): actual positive that was missed.',
          'High precision means fewer false alarms.',
          'High recall means fewer missed positives.'
        ]
      },
      {
        id: 'node-6-p3',
        type: 'paragraph',
        text: 'A stricter classifier can increase precision while reducing recall; a more permissive classifier can do the opposite. F1-score is often used when a balance between precision and recall is desirable.'
      }
    ]
  },
  {
    id: 'sec-7',
    number: '7',
    title: 'Unsupervised Learning in Depth',
    level: 1,
    nodes: [
      {
        id: 'node-7-1',
        type: 'subheading',
        subheadingTitle: '7.1 Clustering'
      },
      {
        id: 'node-7-1-p',
        type: 'paragraph',
        text: 'Clustering groups observations that are similar under the chosen representation and distance/similarity measure.'
      },
      {
        id: 'node-7-1-list',
        type: 'bullet_list',
        items: [
          'Customer segmentation',
          'Document/topic organization',
          'Image-color compression',
          'Initial exploratory analysis'
        ]
      },
      {
        id: 'node-7-kmeans',
        type: 'subheading',
        subheadingTitle: 'K-Means'
      },
      {
        id: 'node-7-kmeans-p',
        type: 'paragraph',
        text: 'K-Means chooses K cluster centers and iteratively alternates between assigning each point to its nearest center and recomputing the centers from the assigned points.'
      },
      {
        id: 'node-7-kmeans-steps',
        type: 'numbered_list',
        items: [
          'Initialize K centers.',
          'Measure each point\'s distance to each center.',
          'Assign each point to its nearest center.',
          'Recompute each center as the mean of its assigned points.',
          'Repeat until assignments/centers stabilize or the stopping criterion is met.'
        ]
      },
      {
        id: 'node-7-scaling-note',
        type: 'paragraph',
        text: 'Euclidean distance is common. Feature scaling is important when variables have very different numerical scales; otherwise a large-scale feature such as annual spend can dominate a smaller-scale feature such as purchase frequency.'
      },
      {
        id: 'node-7-kmeans-code',
        type: 'code_block',
        language: 'python',
        code: `import pandas as pd
from sklearn.cluster import KMeans

data = {
    "customer_id": [1, 2, 3, 4, 5, 6],
    "annual_spend": [200, 1500, 300, 2500, 1200, 100],
    "purchase_frequency": [2, 15, 3, 20, 10, 1]
}

df = pd.DataFrame(data)
X = df[["annual_spend", "purchase_frequency"]]

model = KMeans(n_clusters=3, random_state=42)
df["segment"] = model.fit_predict(X)

print(df)`
      },
      {
        id: 'node-7-2',
        type: 'subheading',
        subheadingTitle: '7.2 Association / market-basket analysis'
      },
      {
        id: 'node-7-2-p',
        type: 'paragraph',
        text: 'Association methods identify recurring relationships among items or events, such as "customers who buy X also tend to buy Y." Applications include recommendations and analysis of co-occurring behaviors.'
      },
      {
        id: 'node-7-3',
        type: 'subheading',
        subheadingTitle: '7.3 Dimensionality reduction'
      },
      {
        id: 'node-7-3-p',
        type: 'paragraph',
        text: 'Dimensionality reduction represents data using fewer dimensions while attempting to preserve useful information or structure. PCA (Principal Component Analysis) is a classic technique. Reducing feature count can simplify models and reduce compute, while methods such as t-SNE or UMAP are often used primarily for visualization.'
      },
      {
        id: 'node-7-3-curse',
        type: 'callout',
        calloutType: 'warning',
        text: 'The source also connects dimensionality reduction to the Curse of Dimensionality: high-dimensional spaces can become difficult to model and search efficiently.'
      },
      {
        id: 'node-7-4',
        type: 'subheading',
        subheadingTitle: '7.4 Other unsupervised algorithms'
      },
      {
        id: 'node-7-4-tbl',
        type: 'table',
        tableData: {
          headers: ['Task', 'Algorithms mentioned in the source', 'Typical role'],
          rows: [
            ['Clustering', 'K-Means, Hierarchical Clustering, DBSCAN, Gaussian Mixture Models', 'Find groups / density structure'],
            ['Dimensionality reduction', 'PCA, t-SNE, Autoencoders', 'Compress or visualize representations'],
            ['Association', 'Apriori', 'Discover item relationships']
          ]
        }
      },
      {
        id: 'node-7-ops',
        type: 'paragraph',
        text: 'Operational uses include anomaly detection, exploratory analysis, and helping human labelers group similar data before labeling.'
      }
    ]
  },
  {
    id: 'sec-8',
    number: '8',
    title: 'Training, Validation, Testing, and Generalization',
    level: 1,
    nodes: [
      {
        id: 'node-8-1',
        type: 'subheading',
        subheadingTitle: '8.1 Dataset split'
      },
      {
        id: 'node-8-1-tbl',
        type: 'table',
        tableData: {
          headers: ['Split', 'Typical share in the source', 'Purpose'],
          rows: [
            ['Training', '70–80%', 'Learn model parameters'],
            ['Validation', '10–15%', 'Tune hyperparameters, compare models, monitor overfitting, decide when to stop'],
            ['Test', '10–15%', 'Final unbiased evaluation after model decisions are complete']
          ]
        }
      },
      {
        id: 'node-8-1-note',
        type: 'paragraph',
        text: 'The exact percentages are not universal; the important principle is that the final test set must remain independent of model-development decisions.'
      },
      {
        id: 'node-8-param-vs-hyper',
        type: 'subheading',
        subheadingTitle: 'Parameters vs. hyperparameters'
      },
      {
        id: 'node-8-param-tbl',
        type: 'table',
        tableData: {
          headers: ['Parameters', 'Hyperparameters'],
          rows: [
            ['Learned by the model during training', 'Chosen/tuned by the practitioner or training system'],
            ['Directly influence predictions', 'Control training behavior or model structure'],
            ['Updated by optimization', 'Often selected using validation performance'],
            ['Usually very numerous in neural networks', 'Usually much fewer']
          ]
        }
      },
      {
        id: 'node-8-hyper-ex',
        type: 'paragraph',
        text: 'Examples of hyperparameters from the source: learning rate, batch size, number of epochs, number of layers, hidden-layer size, dropout rate, and weight decay.'
      },
      {
        id: 'node-8-2',
        type: 'subheading',
        subheadingTitle: '8.2 Overfitting and underfitting'
      },
      {
        id: 'node-8-2-tbl',
        type: 'table',
        tableData: {
          headers: ['Condition', 'Training error', 'Test error', 'Interpretation', 'Typical remedies'],
          rows: [
            ['Underfitting', 'High', 'High', 'Model is too simple or insufficiently trained', 'Increase useful features/capacity; train longer; improve representation'],
            ['Good fit', 'Low', 'Low', 'Learns useful patterns and generalizes', 'Maintain and monitor'],
            ['Overfitting', 'Low', 'High', 'Memorizes training-specific noise', 'Regularization, dropout, early stopping, more/diverse data, simpler model']
          ]
        }
      },
      {
        id: 'node-8-reg-p',
        type: 'paragraph',
        text: 'Regularization constrains the model to improve generalization. L2 regularization/weight decay penalizes large weights; L1 regularization encourages sparsity. Dropout randomly removes activations during training. Early stopping monitors validation performance and stops training when it begins to deteriorate.'
      },
      {
        id: 'node-8-3',
        type: 'subheading',
        subheadingTitle: '8.3 Generalization'
      },
      {
        id: 'node-8-3-p',
        type: 'paragraph',
        text: 'Generalization is the ability to perform well on new data rather than merely memorizing training examples. The generalization gap is the difference between training performance and performance on held-out or real-world data.'
      },
      {
        id: 'node-8-3-list',
        type: 'bullet_list',
        items: [
          'Data diversity improves robustness across conditions.',
          'Model complexity should match the problem and data.',
          'More high-quality, representative data generally helps.',
          'Cross-validation estimates performance across multiple splits.',
          'Hold-out testing keeps a final set untouched until the end.',
          'Out-of-distribution testing probes behavior on data unlike the training distribution.',
          'Production monitoring should watch for data drift: the real-world input distribution changes over time.'
        ]
      },
      {
        id: 'node-8-3-llm',
        type: 'callout',
        calloutType: 'insight',
        text: 'For LLMs, the source connects strong generalization to zero-shot instruction following: a model can perform tasks without task-specific fine-tuning because it learned broad patterns during pretraining. This should be treated as a capability, not a guarantee of correctness.'
      }
    ]
  },
  {
    id: 'sec-9',
    number: '9',
    title: 'Classical ML Algorithms: Practical Map',
    level: 1,
    nodes: [
      {
        id: 'node-9-tbl',
        type: 'table',
        tableData: {
          headers: ['Family', 'Algorithm', 'Best-known role'],
          rows: [
            ['Linear', 'Linear Regression', 'Continuous prediction; simple trends and forecasting'],
            ['Linear', 'Logistic Regression', 'Fast, interpretable classification'],
            ['Tree', 'Decision Tree', 'Rule-like decisions on tabular data'],
            ['Tree ensemble', 'Random Forest', 'Robust tabular prediction through many trees'],
            ['Boosting', 'Gradient Boosting / XGBoost', 'High-performance tabular prediction'],
            ['Distance', 'KNN', 'Predict using nearby labeled examples'],
            ['Distance / clustering', 'K-Means', 'Group unlabeled data'],
            ['Margin-based', 'SVM', 'Find a separating hyperplane with a large margin'],
            ['Probabilistic', 'Naive Bayes', 'Classification using probabilistic assumptions'],
            ['Neural', 'Artificial Neural Network', 'Learn complex nonlinear patterns']
          ]
        }
      },
      {
        id: 'node-9-p1',
        type: 'paragraph',
        text: 'The source emphasizes tree-based models for tabular data and linear models for speed and interpretability. Hybrid systems can combine an LLM with classical ML—for example, extracting structured fields from documents with an LLM and then feeding those fields into XGBoost.'
      },
      {
        id: 'node-9-p2',
        type: 'paragraph',
        text: 'A routing layer can also use a small classifier to decide whether a request should go to a cheaper or more capable model. Vector retrieval uses nearest-neighbor-style similarity search rather than literally being the same thing as KNN classification.'
      }
    ]
  },
  {
    id: 'sec-10',
    number: '10',
    title: 'Deep Learning and Neural Networks',
    level: 1,
    nodes: [
      {
        id: 'node-10-intro',
        type: 'paragraph',
        text: 'Deep Learning (DL) is a subset of ML based on artificial neural networks with multiple layers. A major advantage is learned feature extraction: instead of manually specifying all useful features, the network can learn representations from raw or lightly processed inputs.'
      },
      {
        id: 'node-10-neuron',
        type: 'subheading',
        subheadingTitle: 'Neuron intuition'
      },
      {
        id: 'node-10-neuron-list',
        type: 'bullet_list',
        items: [
          'Receive inputs.',
          'Weight their contributions.',
          'Add a bias.',
          'Apply a nonlinear activation.',
          'Pass the resulting signal onward.'
        ]
      },
      {
        id: 'node-10-anatomy',
        type: 'subheading',
        subheadingTitle: 'Network anatomy'
      },
      {
        id: 'node-10-anatomy-tbl',
        type: 'table',
        tableData: {
          headers: ['Component', 'Role'],
          rows: [
            ['Input layer', 'Receives numerical representations of the data'],
            ['Hidden layers', 'Apply learned transformations and build representations'],
            ['Output layer', 'Produces the final prediction or output scores']
          ]
        }
      },
      {
        id: 'node-10-depth',
        type: 'paragraph',
        text: 'Depth refers primarily to the number of layers in the network. More depth can provide greater representational capacity, but usually increases compute, memory, latency, and training cost. Depth can also contribute to optimization difficulties such as vanishing gradients.'
      },
      {
        id: 'node-10-fwd',
        type: 'subheading',
        subheadingTitle: 'Forward pass in a neural network'
      },
      {
        id: 'node-10-fwd-steps',
        type: 'numbered_list',
        items: [
          'Convert the input into numerical representations.',
          'Pass the representation through layers of weighted transformations.',
          'Apply activation functions.',
          'Produce output scores or predictions.'
        ]
      },
      {
        id: 'node-10-image-note',
        type: 'paragraph',
        text: 'The source uses an image example where early layers can detect edges, later layers combine them into shapes, and deeper layers can represent complex objects. This is an intuition rather than a strict rule about exactly what each layer learns.'
      },
      {
        id: 'node-10-scale',
        type: 'subheading',
        subheadingTitle: 'Parameters and scale'
      },
      {
        id: 'node-10-scale-p',
        type: 'paragraph',
        text: 'A parameter is a learned numerical value such as a weight or bias. A model with 7 billion parameters contains roughly 7 billion learned numbers. If each were stored using 2 bytes, a simplified raw-weight estimate would be about 14 GB, before accounting for runtime overhead, activations, KV cache, framework memory, and other requirements.'
      },
      {
        id: 'node-10-scale-note',
        type: 'paragraph',
        text: 'Parameter count is not identical to intelligence. More parameters can increase capacity, but data quality, architecture, training, inference method, and evaluation all matter.'
      },
      {
        id: 'node-10-quant',
        type: 'subheading',
        subheadingTitle: 'Quantization and LoRA'
      },
      {
        id: 'node-10-quant-list',
        type: 'bullet_list',
        items: [
          'Quantization stores weights using lower-precision representations such as 8-bit or 4-bit formats, reducing memory and often improving serving efficiency, usually with some quality trade-off.',
          'LoRA (Low-Rank Adaptation) freezes most base-model weights and trains a much smaller set of adapter parameters, making parameter-efficient fine-tuning practical.',
          'Fine-tuning can update all parameters or only selected/adapter parameters; it does not inherently mean changing only the last layers.'
        ]
      }
    ]
  },
  {
    id: 'sec-11',
    number: '11',
    title: 'Activation Functions',
    level: 1,
    nodes: [
      {
        id: 'node-11-intro',
        type: 'paragraph',
        text: 'Activation functions introduce nonlinearity. Without them, stacking linear layers would still collapse into a single linear transformation, limiting the network\'s ability to model complex relationships.'
      },
      {
        id: 'node-11-tbl',
        type: 'table',
        tableData: {
          headers: ['Function', 'Typical range / behavior', 'Common use'],
          rows: [
            ['ReLU', 'max(0, x); output ≥ 0', 'Hidden layers in many neural networks'],
            ['Sigmoid', '0 to 1', 'Binary classification probability output'],
            ['Softmax', 'Outputs form a probability distribution summing to 1', 'Mutually exclusive multiclass prediction / next-token distribution']
          ]
        }
      },
      {
        id: 'node-11-modern',
        type: 'paragraph',
        text: 'Modern LLMs often use activation functions such as GELU or SiLU rather than plain ReLU. Sigmoid is common for binary outputs; multilabel problems often use independent sigmoids because multiple labels can be true simultaneously.'
      },
      {
        id: 'node-11-gradients',
        type: 'paragraph',
        text: 'Very deep networks can experience vanishing gradients when gradients shrink as they are propagated backward. Modern architectures use techniques such as residual connections and carefully chosen normalization/activation schemes to improve optimization.'
      }
    ]
  },
  {
    id: 'sec-12',
    number: '12',
    title: 'LLM Fundamentals',
    level: 1,
    nodes: [
      {
        id: 'node-12-sub1',
        type: 'subheading',
        subheadingTitle: 'What makes an LLM large?'
      },
      {
        id: 'node-12-list1',
        type: 'bullet_list',
        items: [
          'Large parameter count relative to classical ML models.',
          'Very large and diverse training corpora, including text, code, books, web data, and other sources depending on the model.',
          'Transformer-based architectures in the modern LLM era.',
          'Training objectives centered on predicting tokens or otherwise learning useful language representations.'
        ]
      },
      {
        id: 'node-12-note1',
        type: 'paragraph',
        text: 'The word "large" is not defined by one universal parameter threshold; scale is relative and also includes data and compute.'
      },
      {
        id: 'node-12-sub2',
        type: 'subheading',
        subheadingTitle: 'Tokens'
      },
      {
        id: 'node-12-p2',
        type: 'paragraph',
        text: 'A token is a unit produced by a tokenizer. It may be a whole word, a subword, punctuation, a number fragment, a character, or a special/control token. Exact tokenization depends on the tokenizer.'
      },
      {
        id: 'node-12-rule',
        type: 'callout',
        calloutType: 'formula',
        text: 'Rule of thumb: 1 token ≈ 0.75 words or about 4 English characters. This is only an approximation and varies substantially by language, formatting, and tokenizer.'
      },
      {
        id: 'node-12-metered',
        type: 'paragraph',
        text: 'Tokens matter operationally because API usage is commonly metered in tokens and context windows are measured in tokens.'
      },
      {
        id: 'node-12-sub3',
        type: 'subheading',
        subheadingTitle: 'Context window'
      },
      {
        id: 'node-12-p3',
        type: 'paragraph',
        text: 'The context window is the amount of tokenized information a model can process as context in a request/sequence. It is not literally a permanent memory store. If input plus required output exceeds the model\'s supported context, the system may reject, truncate, or otherwise limit the request depending on the interface.'
      },
      {
        id: 'node-12-sub4',
        type: 'subheading',
        subheadingTitle: 'Temperature'
      },
      {
        id: 'node-12-p4',
        type: 'paragraph',
        text: 'Temperature modifies the sharpness of the probability distribution used during sampling. Lower temperature generally makes output more deterministic; higher temperature generally increases variability. Low temperature is often preferred for precise, repeatable tasks such as coding or extraction, while higher temperature can be useful for creative generation. Temperature is not a direct hallucination control.'
      }
    ]
  },
  {
    id: 'sec-13',
    number: '13',
    title: 'Transformers and Self-Attention',
    level: 1,
    nodes: [
      {
        id: 'node-13-intro',
        type: 'paragraph',
        text: 'The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," enabled highly parallelizable sequence processing and strong handling of long-range relationships.'
      },
      {
        id: 'node-13-attn',
        type: 'subheading',
        subheadingTitle: 'Self-attention'
      },
      {
        id: 'node-13-attn-p',
        type: 'paragraph',
        text: 'Self-attention allows each token representation to incorporate information from other relevant tokens in the sequence. For example, in "The animal didn\'t cross the street because it was too tired," attention can help connect "it" with "animal" based on learned contextual patterns.'
      },
      {
        id: 'node-13-enc-dec',
        type: 'subheading',
        subheadingTitle: 'Encoder vs. decoder'
      },
      {
        id: 'node-13-enc-tbl',
        type: 'table',
        tableData: {
          headers: ['Architecture', 'Primary role', 'Example'],
          rows: [
            ['Encoder', 'Build contextual representations of input', 'BERT; useful for classification, retrieval/representation, NER'],
            ['Decoder', 'Generate a sequence token by token', 'GPT-style decoder-only LLMs'],
            ['Encoder-decoder', 'Encode input and decode an output sequence', 'Classic translation/summarization architectures']
          ]
        }
      },
      {
        id: 'node-13-pos',
        type: 'subheading',
        subheadingTitle: 'Positional information'
      },
      {
        id: 'node-13-pos-p',
        type: 'paragraph',
        text: 'Because Transformers process tokens in parallel, the model needs information about token order. Positional information is incorporated into token representations so sequences such as "Dog bites man" and "Man bites dog" are distinguishable.'
      },
      {
        id: 'node-13-scaling',
        type: 'subheading',
        subheadingTitle: 'Scaling'
      },
      {
        id: 'node-13-scaling-p',
        type: 'paragraph',
        text: 'Transformer systems can scale with more parameters, data, and compute. The source describes improved capabilities and emergent behavior at scale; in practice, capability growth depends on architecture, training data, optimization, evaluation, and the particular task.'
      },
      {
        id: 'node-13-kv',
        type: 'subheading',
        subheadingTitle: 'KV cache'
      },
      {
        id: 'node-13-kv-p',
        type: 'paragraph',
        text: 'During autoregressive inference, key/value (KV) states from earlier tokens can be cached so the model does not recompute the same attention information from scratch for every newly generated token. KV-cache memory is an important production LLM serving consideration.'
      }
    ]
  },
  {
    id: 'sec-14',
    number: '14',
    title: 'Tokenization, Embeddings, and Vector Spaces',
    level: 1,
    nodes: [
      {
        id: 'node-14-tok',
        type: 'subheading',
        subheadingTitle: 'Tokenization'
      },
      {
        id: 'node-14-tok-p',
        type: 'paragraph',
        text: 'Tokenization maps raw text into token IDs. Vocabularies can contain whole words, subwords, punctuation, numbers, whitespace-related tokens, and special tokens. Common words may tokenize efficiently while rare words, code, or unusual languages may produce more tokens.'
      },
      {
        id: 'node-14-emb',
        type: 'subheading',
        subheadingTitle: 'Embeddings'
      },
      {
        id: 'node-14-emb-p1',
        type: 'paragraph',
        text: 'An embedding is a vector representation learned so that useful relationships can be expressed geometrically. Embeddings can represent tokens, words, sentences, document chunks, images, queries, or other objects depending on the model.'
      },
      {
        id: 'node-14-emb-p2',
        type: 'paragraph',
        text: 'The source uses the "king/queen" example: learned representations can place semantically related concepts in useful relative positions. The exact dimensions are not clean human-readable features; meaning is distributed across many coordinates.'
      },
      {
        id: 'node-14-vec-vs-emb',
        type: 'subheading',
        subheadingTitle: 'Vector space vs. embedding space'
      },
      {
        id: 'node-14-vec-p',
        type: 'paragraph',
        text: 'A vector space is a mathematical structure supporting operations such as vector addition and scalar multiplication. An embedding space is a learned vector space whose geometry has been shaped by a training objective so that distances, directions, or neighborhoods carry useful semantic information.'
      },
      {
        id: 'node-14-vec-list',
        type: 'bullet_list',
        items: [
          'Vector = list of numerical coordinates.',
          'Dimension = one coordinate/component.',
          'Vector space = mathematical geometry in which vectors can be combined/scaled.',
          'Embedding space = learned geometry in which relative positions encode useful information.',
          'Similarity is learned; the vector-space definition alone does not guarantee that "king" and "queen" will be close.'
        ]
      },
      {
        id: 'node-14-dist',
        type: 'subheading',
        subheadingTitle: 'Distance and similarity'
      },
      {
        id: 'node-14-dist-tbl',
        type: 'table',
        tableData: {
          headers: ['Measure', 'Intuition', 'Common role'],
          rows: [
            ['Cosine similarity', 'Angle/directional similarity', 'Text and embedding retrieval'],
            ['Euclidean distance (L2)', 'Straight-line distance', 'Geometry where magnitude matters'],
            ['Dot product', 'Combines direction and magnitude', 'Attention calculations and vector retrieval']
          ]
        }
      }
    ]
  },
  {
    id: 'sec-15',
    number: '15',
    title: 'RAG and Vector Search',
    level: 1,
    nodes: [
      {
        id: 'node-15-intro',
        type: 'paragraph',
        text: 'Retrieval-Augmented Generation (RAG) augments an LLM with externally retrieved information rather than relying only on information encoded in its parameters.'
      },
      {
        id: 'node-15-steps',
        type: 'numbered_list',
        items: [
          'Ingest source data.',
          'Split documents into useful chunks.',
          'Create embeddings for documents/chunks.',
          'Store vectors and metadata in a retrieval system/vector database.',
          'Embed the user\'s query.',
          'Retrieve the most similar/relevant chunks using vector similarity, keyword search, hybrid retrieval, or other retrieval methods.',
          'Insert retrieved context into the prompt.',
          'Generate an answer grounded in that context.',
          'Optionally validate the answer and citations.'
        ]
      },
      {
        id: 'node-15-useful',
        type: 'paragraph',
        text: 'RAG is particularly useful when information is private, domain-specific, frequently changing, or too large to place directly in every prompt.'
      },
      {
        id: 'node-15-vdb',
        type: 'paragraph',
        text: 'The source names vector databases such as Pinecone, Milvus, and Weaviate as examples. The engineering goal is relevant retrieval, not merely storing embeddings.'
      },
      {
        id: 'node-15-debug',
        type: 'subheading',
        subheadingTitle: 'RAG failure/debugging checklist'
      },
      {
        id: 'node-15-debug-steps',
        type: 'numbered_list',
        items: [
          'Check retrieval: Are the relevant chunks being returned?',
          'Check the prompt: Is retrieved context inserted correctly and clearly?',
          'Check the model: Is the model capable of answering from the supplied context?',
          'Check evaluation and logs: Can you reproduce, measure, and compare failures?'
        ]
      },
      {
        id: 'node-15-ann',
        type: 'subheading',
        subheadingTitle: 'Semantic search and ANN'
      },
      {
        id: 'node-15-ann-p1',
        type: 'paragraph',
        text: 'Keyword search primarily matches lexical terms. Vector search compares representations to retrieve semantically related content even when the exact words differ.'
      },
      {
        id: 'node-15-ann-p2',
        type: 'paragraph',
        text: 'At large scale, approximate nearest-neighbor (ANN) indexes such as HNSW avoid comparing every query vector with every stored vector. Normalization can simplify cosine-similarity calculations. Dimensionality-reduction techniques such as t-SNE or UMAP are often used for visualization rather than primary retrieval.'
      }
    ]
  },
  {
    id: 'sec-16',
    number: '16',
    title: 'Prompt Engineering vs. Fine-Tuning',
    level: 1,
    nodes: [
      {
        id: 'node-16-tbl',
        type: 'table',
        tableData: {
          headers: ['Approach', 'What changes', 'Best fit'],
          rows: [
            ['Prompt engineering', 'Instructions, examples, constraints, context supplied at inference time', 'Fast iteration and task adaptation within the model\'s supported context'],
            ['Fine-tuning', 'Model parameters or adapter parameters are trained on a specific dataset', 'Persistent behavior/style/domain adaptation when prompting alone is insufficient'],
            ['RAG', 'External information is retrieved and added at inference time', 'Current/private/factual knowledge without retraining the base model']
          ]
        }
      },
      {
        id: 'node-16-note',
        type: 'paragraph',
        text: 'Fine-tuning is generally more expensive and time-consuming than changing a prompt, and it requires an appropriate training dataset and evaluation process.'
      }
    ]
  },
  {
    id: 'sec-17',
    number: '17',
    title: 'Training vs. Inference',
    level: 1,
    nodes: [
      {
        id: 'node-17-trn',
        type: 'subheading',
        subheadingTitle: 'Training'
      },
      {
        id: 'node-17-trn-list',
        type: 'bullet_list',
        items: [
          'Goal: learn model parameters that minimize the training objective.',
          'Process: forward pass → loss → backpropagation → optimizer update.',
          'Resources: high compute, memory, storage, and time requirements.',
          'Output: a trained model artifact/checkpoint.'
        ]
      },
      {
        id: 'node-17-inf',
        type: 'subheading',
        subheadingTitle: 'Inference'
      },
      {
        id: 'node-17-inf-p',
        type: 'paragraph',
        text: 'Inference is the use of the trained model to produce predictions or generated outputs. The parameters are normally not updated during ordinary inference.'
      },
      {
        id: 'node-17-auto',
        type: 'paragraph',
        text: 'For an autoregressive LLM, generation repeatedly predicts the next token, updates the active sequence/context, and continues until a stopping condition is reached.'
      },
      {
        id: 'node-17-cost',
        type: 'subheading',
        subheadingTitle: 'Latency and cost'
      },
      {
        id: 'node-17-cost-tbl',
        type: 'table',
        tableData: {
          headers: ['Factor', 'Typical effect'],
          rows: [
            ['Model size / parameter count', 'More computation and memory can increase latency and infrastructure requirements'],
            ['Prompt/context length', 'More input processing; can increase time-to-first-token and memory use'],
            ['Output length', 'More generated tokens increase generation time and token cost'],
            ['Batching / throughput', 'Improves utilization but can affect individual request latency'],
            ['Quantization / hardware', 'Can reduce memory and improve serving efficiency'],
            ['External tool calls', 'Add network and execution latency in agentic workflows'],
            ['Pricing tier', 'Directly affects API cost'],
            ['Input/output token counts', 'Common direct billing drivers']
          ]
        }
      },
      {
        id: 'node-17-ttft',
        type: 'callout',
        calloutType: 'info',
        text: 'TTFT (Time to First Token) measures the delay from submitting a request to receiving the first generated token. Streaming improves perceived responsiveness by showing tokens as they arrive, while non-streaming waits for the full response.'
      }
    ]
  },
  {
    id: 'sec-18',
    number: '18',
    title: 'Agentic AI',
    level: 1,
    nodes: [
      {
        id: 'node-18-p',
        type: 'paragraph',
        text: 'A simple LLM application often follows prompt → response. An agentic system adds a goal-oriented control loop in which the model can select actions/tools, observe results, and continue until the goal is met or a stopping condition is reached.'
      },
      {
        id: 'node-18-tbl',
        type: 'table',
        tableData: {
          headers: ['Component', 'Typical agent behavior'],
          rows: [
            ['Goal', 'What the system is trying to accomplish'],
            ['Reasoning/planning', 'Determine a useful next step'],
            ['Tool/API', 'Perform an external action or retrieve information'],
            ['Observation', 'Read the tool result'],
            ['State/memory', 'Keep track of relevant progress'],
            ['Iteration', 'Choose another action or finish'],
            ['Verification', 'Check whether the result is acceptable']
          ]
        }
      },
      {
        id: 'node-18-ex',
        type: 'paragraph',
        text: 'Example: an agent receives a research task, searches a source, evaluates the result, searches again if needed, and finally synthesizes the answer. This behavior can be implemented with prompting and orchestration; RL is optional.'
      }
    ]
  },
  {
    id: 'sec-19',
    number: '19',
    title: 'RLHF and Preference Optimization',
    level: 1,
    nodes: [
      {
        id: 'node-19-p',
        type: 'paragraph',
        text: 'The source highlights RLHF (Reinforcement Learning from Human Feedback) as an alignment technique. A simplified RLHF pipeline is:'
      },
      {
        id: 'node-19-steps',
        type: 'numbered_list',
        items: [
          'Generate candidate responses.',
          'Humans rank or compare responses.',
          'Train a reward model (or otherwise derive a preference signal) from those judgments.',
          'Optimize the language model toward higher reward/preference scores.'
        ]
      },
      {
        id: 'node-19-dpo',
        type: 'paragraph',
        text: 'The source also mentions DPO (Direct Preference Optimization), a preference-optimization approach that can train from preference pairs without using the same explicit reward-model-plus-RL pipeline.'
      },
      {
        id: 'node-19-roles',
        type: 'bullet_list',
        items: [
          'AI Engineer: implement or integrate alignment/fine-tuning methods.',
          'AI Ops/MLOps: manage the high compute, experiment tracking, evaluation, and serving implications.',
          'GenAI Specialist: understand behavior changes and risks such as over-optimization or excessive refusal.'
        ]
      }
    ]
  },
  {
    id: 'sec-20',
    number: '20',
    title: 'Operational AI / MLOps View',
    level: 1,
    nodes: [
      {
        id: 'node-20-mon',
        type: 'subheading',
        subheadingTitle: 'Monitoring depends on the task'
      },
      {
        id: 'node-20-mon-list',
        type: 'bullet_list',
        items: [
          'Regression: monitor prediction error and error drift.',
          'Classification: monitor precision, recall, class distribution, calibration where relevant, and false-positive/false-negative costs.',
          'Unsupervised systems: monitor cluster stability, anomaly rates, distribution shifts, and downstream usefulness because there may be no simple ground-truth label.',
          'LLM/RAG systems: monitor retrieval quality, prompt/context assembly, model output quality, latency, token usage, cost, and evaluation scores.'
        ]
      },
      {
        id: 'node-20-drift',
        type: 'subheading',
        subheadingTitle: 'Data drift and leakage'
      },
      {
        id: 'node-20-drift-p1',
        type: 'paragraph',
        text: 'Data drift occurs when production input distributions change. A model trained on one era or user population may degrade when behavior changes.'
      },
      {
        id: 'node-20-drift-p2',
        type: 'paragraph',
        text: 'Data leakage occurs when information that would not be available at prediction time, or information from a protected test set, enters training or model selection. For time-dependent prediction, future information must not leak backward into earlier training examples.'
      },
      {
        id: 'node-20-parity',
        type: 'subheading',
        subheadingTitle: 'Production parity'
      },
      {
        id: 'node-20-parity-p',
        type: 'paragraph',
        text: 'A test environment should resemble production closely enough that evaluation is meaningful. Differences in data preprocessing, model versions, tokenization, hardware, prompts, or serving configuration can create deployment surprises.'
      }
    ]
  },
  {
    id: 'sec-21',
    number: '21',
    title: 'A Unified Mental Model',
    level: 1,
    nodes: [
      {
        id: 'node-21-tbl',
        type: 'table',
        tableData: {
          headers: ['Layer', 'Question to ask', 'Key concepts'],
          rows: [
            ['Data', 'What information do we have?', 'Collection, cleaning, labels, chunks, features'],
            ['Learning objective', 'What does "good" mean?', 'Loss, reward, similarity, reconstruction'],
            ['Model', 'How is the relationship represented?', 'Parameters, architecture, neural network, Transformer'],
            ['Optimization', 'How does it improve?', 'Gradient, backpropagation, optimizer, learning rate'],
            ['Evaluation', 'Did it actually learn?', 'Validation, test, precision, recall, generalization'],
            ['Knowledge augmentation', 'How do we provide changing/private information?', 'RAG, retrieval, vector database'],
            ['Serving', 'How do we run it efficiently?', 'Latency, TTFT, batching, quantization, KV cache'],
            ['Agentic control', 'How does it act toward a goal?', 'Tools, actions, observations, state, planning, verification'],
            ['Operations', 'How do we keep it reliable?', 'Drift, leakage prevention, logs, evals, cost, monitoring']
          ]
        }
      }
    ]
  },
  {
    id: 'sec-22',
    number: '22',
    title: 'Interview / Quick-Revision Questions',
    level: 1,
    nodes: [
      {
        id: 'qa-1',
        type: 'qa_pair',
        qa: {
          question: 'Can unsupervised learning exist without supervised learning?',
          answer: 'Yes. It is an independent ML paradigm and can discover structure without human-provided target labels.'
        }
      },
      {
        id: 'qa-2',
        type: 'qa_pair',
        qa: {
          question: 'What is the difference between regression and classification?',
          answer: 'Regression predicts continuous numerical values; classification predicts discrete labels.'
        }
      },
      {
        id: 'qa-3',
        type: 'qa_pair',
        qa: {
          question: 'Why is logistic regression used for classification?',
          answer: 'It maps a linear score through a sigmoid to produce a binary-class probability-like output.'
        }
      },
      {
        id: 'qa-4',
        type: 'qa_pair',
        qa: {
          question: 'What is a parameter?',
          answer: 'A learned internal model value, such as a weight or bias.'
        }
      },
      {
        id: 'qa-5',
        type: 'qa_pair',
        qa: {
          question: 'What is a hyperparameter?',
          answer: 'A training/model setting selected or tuned by the practitioner, such as learning rate, batch size, epochs, depth, dropout, or weight decay.'
        }
      },
      {
        id: 'qa-6',
        type: 'qa_pair',
        qa: {
          question: 'What does a loss function do?',
          answer: 'It quantifies how well the model satisfies its training objective.'
        }
      },
      {
        id: 'qa-7',
        type: 'qa_pair',
        qa: {
          question: 'What does a gradient tell us?',
          answer: 'How the loss changes locally when a parameter changes.'
        }
      },
      {
        id: 'qa-8',
        type: 'qa_pair',
        qa: {
          question: 'What is backpropagation?',
          answer: 'An efficient chain-rule procedure for computing gradients through a neural network.'
        }
      },
      {
        id: 'qa-9',
        type: 'qa_pair',
        qa: {
          question: 'Why initialize neural-network weights with symmetry-breaking values?',
          answer: 'To prevent neurons from remaining identical and learning the same features.'
        }
      },
      {
        id: 'qa-10',
        type: 'qa_pair',
        qa: {
          question: 'What is overfitting?',
          answer: 'The model performs very well on training data but poorly on unseen data because it has learned training-specific noise or details.'
        }
      },
      {
        id: 'qa-11',
        type: 'qa_pair',
        qa: {
          question: 'How can overfitting be reduced?',
          answer: 'Use validation-based early stopping, regularization, dropout, better/more diverse data, suitable model capacity, or other generalization techniques.'
        }
      },
      {
        id: 'qa-12',
        type: 'qa_pair',
        qa: {
          question: 'Why use a validation set?',
          answer: 'To make model-development decisions such as hyperparameter tuning, model selection, and early stopping without touching the final test set.'
        }
      },
      {
        id: 'qa-13',
        type: 'qa_pair',
        qa: {
          question: 'Why use a test set?',
          answer: 'To obtain a final unbiased estimate after development decisions are complete.'
        }
      },
      {
        id: 'qa-14',
        type: 'qa_pair',
        qa: {
          question: 'What is an embedding?',
          answer: 'A learned numerical vector representation whose geometry can encode useful semantic or structural relationships.'
        }
      },
      {
        id: 'qa-15',
        type: 'qa_pair',
        qa: {
          question: 'What is RAG?',
          answer: 'A system pattern that retrieves relevant external information and supplies it to a generative model as context.'
        }
      },
      {
        id: 'qa-16',
        type: 'qa_pair',
        qa: {
          question: 'What is the difference between prompt engineering and fine-tuning?',
          answer: 'Prompt engineering changes instructions/context at inference; fine-tuning changes learned parameters or adapters using training data.'
        }
      },
      {
        id: 'qa-17',
        type: 'qa_pair',
        qa: {
          question: 'What is temperature?',
          answer: 'A sampling control that changes the sharpness/randomness of generated outputs.'
        }
      },
      {
        id: 'qa-18',
        type: 'qa_pair',
        qa: {
          question: 'What is TTFT?',
          answer: 'Time to First Token—the delay from request submission until the first generated token is returned.'
        }
      },
      {
        id: 'qa-19',
        type: 'qa_pair',
        qa: {
          question: 'What is a Transformer?',
          answer: 'A neural-network architecture built around attention mechanisms and highly parallel sequence processing.'
        }
      },
      {
        id: 'qa-20',
        type: 'qa_pair',
        qa: {
          question: 'Why is positional information needed?',
          answer: 'Because parallel token processing does not by itself encode sequence order.'
        }
      },
      {
        id: 'qa-21',
        type: 'qa_pair',
        qa: {
          question: 'What is a logit?',
          answer: 'A model\'s raw, unnormalized score for a possible output token/class before a probability transformation such as softmax.'
        }
      },
      {
        id: 'qa-22',
        type: 'qa_pair',
        qa: {
          question: 'Why is softmax used for next-token prediction?',
          answer: 'It converts the vocabulary\'s scores into a probability distribution over mutually exclusive next-token choices.'
        }
      },
      {
        id: 'qa-23',
        type: 'qa_pair',
        qa: {
          question: 'Why use sigmoid for multilabel classification?',
          answer: 'Each label can be independently true, so separate probabilities are appropriate; softmax would force competition among labels.'
        }
      },
      {
        id: 'qa-24',
        type: 'qa_pair',
        qa: {
          question: 'Why is depth expensive?',
          answer: 'More layers generally mean more computation, memory use, latency, and training cost.'
        }
      },
      {
        id: 'qa-25',
        type: 'qa_pair',
        qa: {
          question: 'What is LoRA?',
          answer: 'A parameter-efficient fine-tuning method that trains small low-rank adapter parameters while freezing most base weights.'
        }
      },
      {
        id: 'qa-26',
        type: 'qa_pair',
        qa: {
          question: 'What is quantization?',
          answer: 'Reducing numerical precision of model weights/activations to reduce memory and improve efficiency, usually with a quality trade-off.'
        }
      }
    ]
  },
  {
    id: 'sec-23',
    number: '23',
    title: 'Source Coverage / Line-by-Line Consolidation Map',
    level: 1,
    nodes: [
      {
        id: 'node-23-p',
        type: 'paragraph',
        text: 'The original 1,887-line source was not treated as a collection of independent paragraphs. Each line was reviewed for one of four dispositions: retain, merge, correct, or remove as formatting/duplication. The map below shows where the substantive source blocks were consolidated.'
      },
      {
        id: 'node-23-tbl',
        type: 'line_map_table',
        tableData: {
          headers: ['Source lines', 'Primary content', 'Disposition in cleaned document'],
          rows: [
            ['1–88', 'ML definition; supervised, unsupervised, RL; independence of unsupervised learning; structured vs. unstructured data', 'Sections 1–2; duplicate tables merged; agent/RL claim softened'],
            ['81–150', 'ML workflow, Python libraries, sklearn example, features/targets, parameters', 'Sections 3 and 4; formatting and code normalized'],
            ['141–270', 'Model function, loss, gradient descent, backpropagation, initialization, transfer learning', 'Section 4; repeated explanations consolidated'],
            ['261–401', 'Supervised vs. unsupervised depth, K-Means, self-supervision, embeddings', 'Sections 5 and 7; technical context corrected'],
            ['393–486', 'Regression, classification, metrics, logistic regression, GenAI/agent connections', 'Sections 5–6; duplicate definitions removed'],
            ['478–644', 'Training loop, forward pass, loss, backpropagation, gradients, gradient descent', 'Section 4 and 17; repeated training loop merged'],
            ['637–691', 'Reinforcement learning, exploration/exploitation, agentic AI', 'Sections 2.4 and 18; RL requirement corrected'],
            ['685–748', 'Tokens, context, temperature, hallucinations, RAG, embeddings, prompt vs. fine-tuning, latency/cost, agents', 'Sections 12, 15–18; definitions normalized'],
            ['742–804', 'Unsupervised learning industry uses', 'Section 7; merged with earlier unsupervised material'],
            ['799–842', 'RL, RLHF, DPO, AI Engineer/MLOps roles', 'Section 19; duplicate RL basics consolidated'],
            ['834–982', 'Train/validation/test, parameters vs. hyperparameters, over/underfitting, regularization', 'Section 8; repeated explanations merged'],
            ['974–1019', 'Generalization, OOD testing, data drift, deployment', 'Section 8 and 20; duplicate concepts consolidated'],
            ['1022–1102', 'Classical ML algorithm families and algorithm lists', 'Section 9; lists consolidated into one reference table'],
            ['1105–1145', 'Precision, recall, F1', 'Section 6; formulas corrected and normalized'],
            ['1153–1318', 'Deep learning, neural networks, forward pass, logits, softmax, vanishing gradients', 'Sections 10–11; duplicated definitions merged'],
            ['1324–1400+', 'Inference latency, weights/biases, fine-tuning, quantization, LoRA, activations', 'Sections 10–11 and 17'],
            ['later source blocks through 1887', 'LLMs, Transformers, tokenization, embeddings, vector spaces, RAG, retrieval, operational concerns', 'Sections 12–18; repeated Transformer/vector-space material consolidated']
          ]
        }
      }
    ]
  },
  {
    id: 'sec-24',
    number: '24',
    title: 'Final Study Summary',
    level: 1,
    nodes: [
      {
        id: 'node-24-p1',
        type: 'paragraph',
        text: 'The most important conceptual chain is:'
      },
      {
        id: 'node-24-chain1',
        type: 'callout',
        calloutType: 'formula',
        text: 'Data → Representation → Model → Prediction → Loss/Objective → Gradients/Feedback → Parameter Updates → Evaluation → Deployment → Monitoring'
      },
      {
        id: 'node-24-p2',
        type: 'paragraph',
        text: 'For GenAI, extend that chain with:'
      },
      {
        id: 'node-24-chain2',
        type: 'callout',
        calloutType: 'insight',
        text: 'Tokens → Embeddings/Representations → Transformer Attention → Next-Token Scores → Sampling → RAG/Tools → Agentic Loops'
      },
      {
        id: 'node-24-takeaway',
        type: 'paragraph',
        text: 'For an AI Engineer/MLOps perspective, the key question is not only "Can the model predict?" but also: Can it generalize, can we evaluate it, can we ground it in current/private information, can we serve it within latency/cost limits, and can we monitor and debug it reliably in production?'
      }
    ]
  }
];
