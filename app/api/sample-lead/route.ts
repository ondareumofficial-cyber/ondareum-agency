import { postAgencyInquiry } from "@/lib/apps-script-client";
import { handleSampleLead, createDedupStore } from "@/lib/sample-lead";

const dedup = createDedupStore();

export async function POST(request: Request) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const result = await handleSampleLead({
    body,
    ip: clientIp(request),
    now: Date.now(),
    dedup,
    post: postAgencyInquiry,
  });

  return Response.json(result.body, { status: result.status });
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
