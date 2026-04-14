import Link from "next/link";
import { players, type Player } from "@/data/players";

export default function PlayersPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h1 className="text-2xl font-extrabold">Pro Players</h1>
        <p className="mt-2 text-zinc-600">
          Browse CS2 pro player settings and gear.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((p: Player) => (
          <Link
            key={p.slug}
            href={`/players/${p.slug}`}
            className="rounded-2xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-lg font-bold">{p.name}</div>
                <div className="text-sm text-zinc-500">
                  {p.team ?? "—"} • {p.role ?? "Pro"}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 px-2 py-1 text-xs font-semibold text-zinc-700">
                View
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-zinc-500">DPI</div>
                <div className="font-semibold">{p.dpi ?? "—"}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">eDPI</div>
                <div className="font-semibold">{p.edpi ?? "—"}</div>
              </div>
              <div className="col-span-2">
                <div className="text-xs text-zinc-500">Resolution</div>
                <div className="font-semibold">{p.resolution ?? "—"}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
