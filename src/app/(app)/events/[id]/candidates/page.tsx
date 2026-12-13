import { pageTitle } from "@/lib/brand";
import { notFound } from "next/navigation";
import { CompanyName } from "@/components/app/company-name";
import { PageHeader } from "@/components/app/page-header";
import { VenueColorDot } from "@/components/app/venue-color";
import { requireMember } from "@/lib/auth";
import { getAcademyBadges } from "@/lib/data/academy";
import { formatShortJa } from "@/lib/date";
import { getMasters } from "@/lib/data/masters";
import { siteUrl } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { CandidatePicker, type Candidate } from "./candidate-picker";

export const metadata = { title: pageTitle("候補を探す") };

export default async function CandidatesPage({ params }: PageProps<"/events/[id]/candidates">) {
  await requireMember();
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: ev }, { data: reqs }, { data: asg }, { data: candidates }, { data: tpl }, masters] = await Promise.all([
    supabase
      .from("events")
      .select("id, date, start_time, end_time, meeting_time, meeting_place, belongings, venue:venues(name, address, color), client:companies(name)")
      .eq("id", id)
      .maybeSingle(),
    supabase.from("event_requirements").select("role_id, required_count").eq("event_id", id),
    supabase.from("assignments").select("role_id, status").eq("event_id", id),
    supabase.rpc("event_candidates", { p_event_id: id }),
    supabase.from("message_templates").select("body").eq("kind", "offer").maybeSingle(),
    getMasters(),
  ]);
  if (!ev) notFound();
  const ids = (candidates ?? []).map((c) => c.staff_id);
  const [{ data: tokens }, academy] = await Promise.all([supabase.from("staff").select("id, mypage_token").in("id", ids), getAcademyBadges(ids)]);
  const tokenMap = new Map((tokens ?? []).map((t) => [t.id, t.mypage_token]));

  const roles = masters.roles
    .filter((r) => r.is_active || reqs?.some((q) => q.role_id === r.id))
    .map((r) => ({
      id: r.id,
      name: r.name,
      required: reqs?.find((q) => q.role_id === r.id)?.required_count ?? 0,
      confirmed: (asg ?? []).filter((a) => a.role_id === r.id && a.status === "confirmed").length,
    }))
    .filter((r) => r.required > 0 || r.confirmed > 0);

  return (
    <>
      <PageHeader
        title="候補を探す"
        description={
          <span className="flex flex-col">
            <span className="flex items-center gap-1.5 font-medium text-[#344054]">
              <VenueColorDot color={ev.venue?.color} />
              {`${formatShortJa(ev.date)} ${ev.venue?.name ?? ""}`}
            </span>
            {ev.client?.name && (
              <span>
                <CompanyName name={ev.client.name} />
              </span>
            )}
          </span>
        }
        back={`/events/${id}`}
      />
      <details className="px-4 pb-2 text-sm text-muted-foreground">
        <summary className="w-fit cursor-pointer select-none hover:text-foreground">並び順について</summary>
        <p className="pt-1">○ → △ → 未提出 → ×・NG・同日に別現場。同じ順位の中はランク → 平均獲得件数（直近3か月）の順です。帽子の札はアカデミーの称号と稼働判断です（順番には使っていません）。</p>
      </details>
      <CandidatePicker
        eventId={id}
        roles={roles}
        candidates={(candidates ?? []).map((c) => ({ ...c, mypage_token: tokenMap.get(c.staff_id) ?? "", academy: academy.get(c.staff_id) ?? null })) as Candidate[]}
        template={tpl?.body ?? ""}
        event={{ ...ev, venue: ev.venue }}
        siteUrl={siteUrl()}
      />
    </>
  );
}
