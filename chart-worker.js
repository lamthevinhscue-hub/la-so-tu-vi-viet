let engine;

async function loadEngine() {
  importScripts("./runtime/pyodide.js");
  const runtime = await self.loadPyodide({ indexURL: new URL("./runtime/", self.location.href).href });
  const response = await fetch("./engine.zip");
  if (!response.ok) throw new Error("Missing chart engine");
  runtime.unpackArchive(await response.arrayBuffer(), "zip", { extractDir: "/tuvi" });
  runtime.runPython(`
import json
import sys
sys.path.insert(0, "/tuvi")
from calculator import calculate

def calculate_json(form):
    try:
        return json.dumps({"chart": calculate(json.loads(form))}, ensure_ascii=False)
    except ValueError as error:
        return json.dumps({"error": str(error)}, ensure_ascii=False)
`);
  return runtime.globals.get("calculate_json");
}

self.addEventListener("message", async ({ data: { id, input } }) => {
  let calculate;
  try {
    calculate = await (engine ??= loadEngine());
  } catch {
    engine = undefined;
    self.postMessage({ id, error: "Chưa tải được bộ tính. Kiểm tra kết nối rồi thử lại." });
    return;
  }

  try {
    const result = JSON.parse(calculate(JSON.stringify(input)));
    self.postMessage({ id, ...result });
  } catch {
    self.postMessage({ id, error: "Không thể lập lá số với dữ liệu này. Hãy kiểm tra thông tin sinh và thử lại." });
  }
});
