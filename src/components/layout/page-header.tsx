import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  actions?: ReactNode;
};

export function PageHeader({
  title,
  actions,
}: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex items-center justify-between border-b border-border pb-4">

      <div className="flex items-center gap-3">

        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-zinc-700 p-2 transition hover:bg-zinc-800 active:scale-95"
        >
          <ArrowLeft size={20} />
        </button>

        <h1 className="text-2xl font-bold">
          {title}
        </h1>

      </div>

      {actions}

    </div>
  );
}