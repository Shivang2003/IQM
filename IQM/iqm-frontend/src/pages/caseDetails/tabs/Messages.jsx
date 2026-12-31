
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Mail, Paperclip, Reply, Forward } from "lucide-react";
import { getCaseMails } from "../../../services/cases/caseService";

export default function Messages({ caseId }) {
  const [selectedMessage, setSelectedMessage] = useState(null);

  const {
    data: thread,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["case-messages", caseId],
    queryFn: () => getCaseMails(caseId),
    enabled: !!caseId,
  });

  if (isLoading) {
    return <p className="p-5 text-sm text-gray-500">Loading messages...</p>;
  }

  if (isError) {
    return <p className="p-5 text-sm text-red-500">Failed to load messages.</p>;
  }

  const messages = thread?.messages || [];

  const activeMessage =
    messages.find((message) => message.messageId === selectedMessage) ||
    messages[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-[500px]">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-gray-50">
          <h3 className="font-semibold text-gray-800">Email thread</h3>
          <p className="text-xs text-gray-500">
            {messages.length} messages
          </p>
        </div>

        {messages.map((message) => (
          <button
            key={message.messageId}
            type="button"
            onClick={() => setSelectedMessage(message.messageId)}
            className={`w-full text-left p-4 outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 shadow-none appearance-none transition-colors ${
              activeMessage?.messageId === message.messageId
                ? "bg-blue-50"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            <div className="flex justify-between gap-2">
              <span className="text-sm font-semibold text-gray-800">
                {message.from.name}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(message.sentAt).toLocaleString()}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-1">
              {message.direction}
            </p>

            <p className="text-sm text-gray-700 mt-2 truncate">
              {message.subject}
            </p>
          </button>
        ))}
      </div>

      <div className="lg:col-span-2 bg-white rounded-lg overflow-hidden shadow-sm">
        {activeMessage && (
          <>
            <div className="p-5 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-800">
                {activeMessage.subject}
              </h2>

              <span className="text-xs text-blue-600">
                {activeMessage.direction}
              </span>
            </div>

            <div className="p-5 bg-white">
              <p className="text-sm font-semibold text-gray-800">
                {activeMessage.from.name}
              </p>

              <p className="text-xs text-gray-500">
                {activeMessage.from.email}
              </p>

              <p className="text-xs text-gray-500 mt-2">
                To: {activeMessage.to.map((item) => item.email).join(", ")}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(activeMessage.sentAt).toLocaleString()}
              </p>
            </div>

            <div className="p-5 min-h-[250px]">
              <p className="text-sm text-gray-700 whitespace-pre-line leading-7">
                {activeMessage.body}
              </p>

              {activeMessage.repliedTo && (
                <div className="mt-4 border-l-4 border-gray-300 pl-4 text-sm text-gray-500">
                  <p className="font-medium">
                    From: {activeMessage.repliedTo.from.name}
                  </p>

                  <p className="text-xs text-gray-400">
                    {activeMessage.repliedTo.from.email}
                  </p>

                  <p className="mt-2 whitespace-pre-wrap">
                    {activeMessage.repliedTo.body}
                  </p>
                </div>
              )}

              {activeMessage.attachments?.map((file) => (
                <div key={file.id} className="flex items-center gap-2 mt-3">
                  <Paperclip size={15} />
                  <span className="text-sm">{file.name}</span>
                </div>
              ))}
            </div>

            <div className="p-4 flex gap-3 bg-gray-50">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 outline-none focus:outline-none"
              >
                <Reply size={16} /> Reply
              </button>

              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-md hover:bg-gray-100 outline-none focus:outline-none"
              >
                <Forward size={16} /> Forward
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
