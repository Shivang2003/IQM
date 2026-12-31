import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  Shield,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
} from "lucide-react";
import { getCaseInsights } from "../../../services/cases/caseService";

export default function AllInsights() {
  const { caseId } = useParams();

  const [feedback, setFeedback] = useState({});
  const {
    data: insights,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["caseInsights", caseId],
    queryFn: () => getCaseInsights(caseId),
    enabled: !!caseId,
  });

  const handleFeedback = (questionId, value) => {
    setFeedback((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === value ? null : value,
    }));
  };

  if (isLoading) {
    return <div className="p-6 text-gray-500">Loading insights...</div>;
  }

  if (isError || !insights) {
    return <div className="p-6 text-red-500">Failed to load case insights.</div>;
  }

  const classificationList = [
      {
        label: "REQUEST TYPE",
        value: insights.classification.requestType,
        bold: true,
      },
      {
        label: "CONFIDENCE",
        value: `${insights.classification.confidence}%`,
        bold: true,
      },
      {
        label: "SUGGESTED PRIORITY",
        value: insights.classification.suggestedPriority,
      },
      {
        label: "SENTIMENT",
        value: insights.classification.sentiment,
      },
      {
        label: "ANSWER COVERAGE",
        value: `${insights.classification.answerCoverage}% of questions`,
      },
    ];

  const handleUseInReply = () => {
    const draftedAnswers = insights.questions
      .filter((item) => item.hasDraft)
      .map(
        (item) =>
          `${item.question}\n${item.draftAnswer}`
      )
      .join("\n\n");

    console.log("Draft answers to use in reply:", draftedAnswers);
  };

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {insights.title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {insights.description}
          </p>
        </div>

        <button
          onClick={handleUseInReply}
          className="flex shrink-0 items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 hover:bg-violet-100"
        >
          <ArrowLeft size={16} />
          Use in reply
        </button>
      </div>

      {/* Questions */}
      {insights.questions.map((item) => (
        <div
          key={item.questionId}
          className="rounded-xl border border-gray-200 bg-white p-4"
        >
          {/* Question */}
          <div className="flex items-start gap-3">
            <span className="rounded-md bg-violet-600 px-2 py-1 text-xs font-bold text-white">
              {item.questionId}
            </span>

            <h3 className="text-sm font-semibold leading-6 text-gray-800">
              {item.question}
            </h3>
          </div>

          {/* SME Warning */}
          {item.warning && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-100 px-3 py-3 text-sm text-amber-800">
              <AlertTriangle size={17} />
              {item.warning.message}
            </div>
          )}

          {/* Draft Answer */}
          {item.hasDraft && (
            <>
              <div className="mt-3 rounded-lg bg-violet-50 px-4 py-3 text-sm leading-7 text-gray-700 whitespace-pre-wrap">
                {item.draftAnswer}
              </div>

              {/* Reference and Feedback */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-800">
                    {item.confidence}%
                  </span>

                  {item.knowledgeReference && (
                    <span className="flex items-center gap-1 rounded-md border border-violet-200 px-2 py-1 text-xs text-violet-700">
                      <Shield size={14} />
                      {item.knowledgeReference.referenceId} ·{" "}
                      {item.knowledgeReference.title}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      handleFeedback(item.questionId, "helpful")
                    }
                    className={`transition ${
                      feedback[item.questionId] === "helpful"
                        ? "text-green-600"
                        : "text-gray-400 hover:text-green-600"
                    }`}
                    title="Helpful"
                  >
                    <ThumbsUp size={19} />
                  </button>

                  <button
                    onClick={() =>
                      handleFeedback(item.questionId, "notHelpful")
                    }
                    className={`transition ${
                      feedback[item.questionId] === "notHelpful"
                        ? "text-red-600"
                        : "text-gray-400 hover:text-red-600"
                    }`}
                    title="Not helpful"
                  >
                    <ThumbsDown size={19} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
      {/* Classification */}
<div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
  {/* Header */}
  <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
    <h2 className="text-lg font-semibold text-gray-800">
      Classification
    </h2>

    <button
      onClick={() => refetch()}
      disabled={isFetching}
      className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
    >
      <RefreshCw
        size={16}
        className={isFetching ? "animate-spin" : ""}
      />
      {isFetching ? "Re-running..." : "Re-run"}
    </button>
  </div>

  {/* Classification Details */}
  <div className="px-6 py-3">
    {classificationList.map((item) => (
      <div
        key={item.label}
        className="flex items-center justify-between border-b border-dashed border-gray-200 py-3 last:border-b-0"
      >
        <span className="text-sm font-semibold text-gray-500">
          {item.label}
        </span>

        <span
          className={`text-sm text-gray-800 ${
            item.bold ? "font-semibold" : "font-normal"
          }`}
        >
          {item.value}
        </span>
      </div>
    ))}

    {/* Entities */}
    <div className="flex items-center justify-between py-3">
      <span className="text-sm font-semibold text-gray-500">
        ENTITIES
      </span>

      <div className="flex flex-wrap justify-end gap-2">
        {insights.classification.entities.map((entity) => (
          <span
            key={entity}
            className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
          >
            {entity}
          </span>
        ))}
      </div>
    </div>
  </div>
</div>
    </div>
  );
}