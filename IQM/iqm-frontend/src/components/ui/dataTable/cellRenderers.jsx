const pillColors = {
  red: "bg-red-100 text-red-700",
  yellow: "bg-yellow-100 text-yellow-700",
  green: "bg-green-100 text-green-700",
  blue: "bg-blue-100 text-blue-700",
  gray: "bg-gray-100 text-gray-700",
};

const renderers = {
  crud: {
    pill: (cell) => (
      <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          pillColors[cell.subType.color] || pillColors.gray
        }`}
      >
        {cell.value}
      </span>
    ),

    bold: (cell) => (
      <span className="font-semibold text-gray-900">
        {cell.value}
      </span>
    ),
  },
};

export const renderCell = (cell) => {
  if (!cell) return null;

  if (cell.type === "text") {
    return <span>{cell.value}</span>;
  }

  if (cell.type === "crud") {
    const renderer = renderers.crud[cell.subType?.type];

    if (renderer) {
      return renderer(cell);
    }
  }

  return <span>{cell.value ?? ""}</span>;
};