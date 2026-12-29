import { useQuery } from "@tanstack/react-query";
import { getCaseStages } from "../../../services/cases/caseService";
import RenderTable from "../../../components/ui/dataTable/RenderTable";

export default function Summary({ caseId }) {
  const {
    data: stagesData,
    isLoading: stagesLoading,
    isError: stagesError,
  } = useQuery({
    queryKey: ["case-stages", caseId],
    queryFn: () => getCaseStages(caseId),
    enabled: !!caseId,
  });

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-4 py-3">
          <h2 className="font-semibold text-gray-800">Stages</h2>
        </div>

        {stagesLoading ? (
          <p className="p-4 text-sm text-gray-500">
            Loading stages...
          </p>
        ) : stagesError ? (
          <p className="p-4 text-sm text-red-500">
            Failed to load stages.
          </p>
        ) : (
          <RenderTable response={stagesData} />
        )}
      </div>
    </div>
  );
}