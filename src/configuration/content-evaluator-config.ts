import { Static, Type } from "@sinclair/typebox";
import { commentType } from "./formatting-evaluator-config";

const reasoningEffortType = Type.Union(
  [
    Type.Literal("none"),
    Type.Literal("minimal"),
    Type.Literal("low"),
    Type.Literal("medium"),
    Type.Literal("high"),
    Type.Literal("xhigh"),
  ],
  {
    description: "Reasoning effort level for reasoning-capable models.",
    examples: ["medium", "low", "high"],
    default: "low",
  }
);

export function openAiType() {
  return Type.Object(
    {
      tokenCountLimit: Type.Integer({
        default: 124000,
        description:
          "Token count limit used when truncating prompt content before evaluation. If the content goes beyond the token limit, it will get truncated during evaluation.",
        examples: [124000],
      }),
      maxRetries: Type.Number({
        default: 10,
        description: "Maximum number of retries to make",
        examples: [10],
      }),
      reasoningEffort: reasoningEffortType,
    },
    { default: {} }
  );
}

export const contentEvaluatorConfigurationType = Type.Object({
  openAi: openAiType(),
  /**
   * Percentage (0.0-1.0) of reward to give to the original author when
   * "Originally posted by @username in URL" is detected
   */
  originalAuthorWeight: Type.Number({
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    default: 0.5,
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    description:
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
      "Percentage of reward given to original comment author when detected via 'Originally posted by' pattern. Value between 0.0 and 1.0.",
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    minimum: 0.0,
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    maximum: 1.0,
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    examples: [0.5, 0.22, 0.79, 0, 1],
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
  }),
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
  /**
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
   * Multipliers applied to different types of comments
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
   */
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
  multipliers: Type.Array(
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
    Type.Object({
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
      role: Type.Array(commentType, {
  /**
   * Weights for specialized prompt evaluations
   */
  specializedPromptWeights: Type.Object({
    relevanceToSpec: Type.Number({
      default: 0.5,
      description: "Weight for relevance to solving the specification score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    helpfulness: Type.Number({
      default: 0.3,
      description: "Weight for helpfulness in answering contributor questions score",
      minimum: 0.0,
      maximum: 1.0,
    }),
    researchValue: Type.Number({
      default: 0.2,
      description: "Weight for research and insights value score",
      minimum: 0.0,
      maximum: 1.0,
    }),
  }, {
    default: {
      relevanceToSpec: 0.5,
      helpfulness: 0.3,
      researchValue: 0.2,
    },
    description: "Weights for combining the three specialized prompt evaluation scores"
  }),
        description: "Roles that this multiplier applies to",
        examples: ['["PULL_ASSIGNEE", "PULL_AUTHOR", "PULL_COLLABORATOR"]'],
      }),
      relevance: Type.Optional(Type.Number({ description: "Relevance multiplier for this role", examples: ["2"] })),
    }),
    {
      default: [
        {
          role: ["ISSUE_SPECIFICATION"],
          relevance: 1,
        },
      ],
      description: "Multipliers applied to different types of comments",
    }
  ),
});

export type ContentEvaluatorConfiguration = Static<typeof contentEvaluatorConfigurationType>;
