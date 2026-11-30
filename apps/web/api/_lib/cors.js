const ALLOWED_ORIGIN = "chrome-extension://clploogmlpocoolonhlogblopobiccgb";

export function applyCors(req, res) {
  const origin = req.headers.origin;
  const site = req.headers["sec-fetch-site"];
  const mode = req.headers["sec-fetch-mode"];
  const dest = req.headers["sec-fetch-dest"];

  const originOk = origin && ALLOWED_ORIGIN.includes(origin);
  const extensionFetchOk =
    !origin && site === "none" && mode === "cors" && dest === "empty";

  if (!originOk && !extensionFetchOk) {
    res.status(403).json({ error: "Forbidden" });
    return true;
  }

  if (originOk) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return true;
  }
  return false;
}
