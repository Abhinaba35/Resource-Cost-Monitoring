import { FaTrash } from "react-icons/fa";

export default function ResourceCard({ resource, onDelete }) {
  return (
    <div className="card flex flex-col gap-3 p-4 transition-all duration-200 hover:border-gray-500 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-100">{resource.name}</h3>
        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs capitalize text-gray-900">
          {resource.type}
        </span>
      </div>
      <div className="flex justify-between text-sm text-slate-400">
        <span>{resource.department}</span>
        <span className="font-semibold text-slate-100">
          ${Number(resource.cost_per_month).toFixed(2)}/mo
        </span>
      </div>
      <button
        onClick={() => onDelete(resource.id)}
        className="mt-2 self-end rounded-lg border border-gray-600 px-3 py-1.5 text-xs text-gray-200 transition-colors hover:bg-gray-800"
      >
        <FaTrash />
      </button>
    </div>
  );
}
