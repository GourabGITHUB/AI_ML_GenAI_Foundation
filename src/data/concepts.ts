import { ConceptDefinition } from '../types';

export const KEY_CONCEPTS: ConceptDefinition[] = [
  {
    id: 'supervised-learning',
    term: 'Supervised Learning',
    summary: 'Machine learning paradigm where models learn mappings from input features X to targets y using labeled pairs.',
    targetSectionId: 'sec-2-1'
  },
  {
    id: 'unsupervised-learning',
    term: 'Unsupervised Learning',
    summary: 'ML paradigm that identifies hidden patterns, structure, clusters, or lower dimensions in unlabeled data.',
    targetSectionId: 'sec-2-2'
  },
  {
    id: 'self-supervised-learning',
    term: 'Self-Supervised Learning',
    summary: 'Learning method where targets are created automatically from the input data itself (e.g., next-token prediction).',
    targetSectionId: 'sec-2-3'
  },
  {
    id: 'reinforcement-learning',
    term: 'Reinforcement Learning',
    summary: 'Learning through interaction where an agent takes actions in an environment to maximize cumulative reward.',
    targetSectionId: 'sec-2-4'
  },
  {
    id: 'gradient-descent',
    term: 'Gradient Descent',
    summary: 'An iterative optimization algorithm that updates parameters in the direction that reduces the loss function.',
    targetSectionId: 'sec-4-5'
  },
  {
    id: 'backpropagation',
    term: 'Backpropagation',
    summary: 'Algorithmic procedure using the chain rule to compute gradients of loss with respect to every weight in a neural network.',
    targetSectionId: 'sec-4-6'
  },
  {
    id: 'precision-recall',
    term: 'Precision & Recall',
    summary: 'Key classification metrics: Precision measures positive accuracy (TP/(TP+FP)); Recall measures coverage (TP/(TP+FN)).',
    targetSectionId: 'sec-6'
  },
  {
    id: 'overfitting',
    term: 'Overfitting',
    summary: 'When a model performs exceptionally on training data but poorly on unseen test data due to memorizing noise.',
    targetSectionId: 'sec-8-2'
  },
  {
    id: 'embeddings',
    term: 'Embeddings',
    summary: 'Learned numerical vector representations where semantically related concepts are positioned close together geometrically.',
    targetSectionId: 'sec-14'
  },
  {
    id: 'rag',
    term: 'RAG (Retrieval-Augmented Generation)',
    summary: 'Architecture that enhances an LLM by dynamically retrieving external relevant context before generating answers.',
    targetSectionId: 'sec-15'
  },
  {
    id: 'lora',
    term: 'LoRA (Low-Rank Adaptation)',
    summary: 'Parameter-efficient fine-tuning technique freezing base weights and training small adapter matrices.',
    targetSectionId: 'sec-10'
  },
  {
    id: 'transformer',
    term: 'Transformer',
    summary: 'Neural network architecture relying on self-attention mechanisms to process sequence data in parallel.',
    targetSectionId: 'sec-13'
  },
  {
    id: 'kv-cache',
    term: 'KV Cache',
    summary: 'Caching key/value states of earlier tokens during generation to avoid recomputing attention mechanisms.',
    targetSectionId: 'sec-13'
  },
  {
    id: 'agentic-ai',
    term: 'Agentic AI',
    summary: 'LLM systems equipped with goal-driven loops, tool usage, planning, memory, and reflection to complete complex tasks.',
    targetSectionId: 'sec-18'
  },
  {
    id: 'rlhf',
    term: 'RLHF & DPO',
    summary: 'Alignment methods optimizing LLM outputs toward human preferences using reward models or direct preference pairs.',
    targetSectionId: 'sec-19'
  }
];
