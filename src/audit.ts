const input = await new Response(Bun.stdin.stream()).text();
const pairs = new Map<string, string>();
for (const line of input.split("\n")) {
  const m = line.match(/^\+\s*"(name|license)"\s*:\s*"([^"]+)"/);
  if (m) pairs.set(m[1], m[2]);
}
for (const k of [...pairs.keys()].sort()) {
  console.log(`${k}=${pairs.get(k)}`);
}