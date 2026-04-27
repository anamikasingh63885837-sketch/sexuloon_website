import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import type { Doctor } from "@/lib/data/doctors";

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function DoctorCard({ doctor, large }: { doctor: Doctor; large?: boolean }) {
  return (
    <article className="group rounded-xl border border-neutral-200 bg-neutral-0 p-4 lift-on-hover">
      <div className="flex items-start gap-4">
        <div className={`relative shrink-0 ${large ? "h-[160px] w-[160px]" : "h-20 w-20"}`}>
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(31,72,66,1) 0%, rgba(54,126,107,1) 100%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl opacity-25"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.7), transparent 60%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`font-heading font-bold text-neutral-50 ${
                large ? "text-display" : "text-h2"
              }`}
            >
              {initials(doctor.name)}
            </span>
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-h5 text-neutral-900">{doctor.name}</h3>
          <p className="mt-0.5 text-sm text-neutral-600">{doctor.qualifications}</p>
          <p className="mt-0.5 font-mono text-xs text-neutral-500">Reg. {doctor.regNumber}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="verified">
              <ShieldCheck className="h-3 w-3" /> NMC verified
            </Badge>
            <span className="text-xs text-neutral-500">{doctor.experienceYears}+ years</span>
          </div>
          <ul className="mt-2 flex flex-wrap gap-1">
            {doctor.languages.map((l) => (
              <li
                key={l}
                className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs text-neutral-700"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {large && doctor.bio && (
        <p className="mt-4 border-t border-neutral-100 pt-4 text-sm leading-relaxed text-neutral-700">
          {doctor.bio}
        </p>
      )}
    </article>
  );
}
