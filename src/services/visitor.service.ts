import { api } from "../lib/api";

const VISITOR_STORAGE_KEY = "lottoscope_visitor_id";

function getVisitorId(): string {
  let visitorId = localStorage.getItem(VISITOR_STORAGE_KEY);

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem(VISITOR_STORAGE_KEY, visitorId);
  }

  return visitorId;
}

export async function trackVisitor(): Promise<void> {
  try {
    const visitorId = getVisitorId();

    const response = await fetch(`${api.baseUrl}/visitors/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ visitorId }),
    });

    if (!response.ok) {
      console.warn("Visitor tracking request failed.");
    }
  } catch {
    console.warn("Unable to track visitor.");
  }
}
