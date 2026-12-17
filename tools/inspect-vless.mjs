#!/usr/bin/env node
/**
 * Zero-dependency CLI inspector for VLESS / VMess / Trojan / Shadowsocks / subscription URLs.
 * Usage: node tools/inspect-vless.mjs "vless://..."
 * Online version with QR generator: https://www.tuzvpn.com/tools/vless
 */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function mask(value) {
  if (!value) return "-";
  if (value.length <= 10) return `${value.slice(0, 3)}...`;
  return `${value.slice(0, 6)}...${value.slice(-4)}`;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function inspect(raw) {
  const input = (raw || "").trim();
  if (!input) {
    console.error("Usage: node tools/inspect-vless.mjs \"vless://...\"");
    process.exit(1);
  }

  const lower = input.toLowerCase();
  if (lower.startsWith("https://") || lower.startsWith("http://")) {
    const url = new URL(input);
    console.log("Type:       Subscription URL");
    console.log(`Host:       ${url.hostname}`);
    console.log(`Security:   ${url.protocol === "https:" ? "HTTPS (OK)" : "HTTP (unencrypted)"}`);
    console.log("Note:       Compatible with Happ, v2RayTun, v2rayNG, Hiddify, Streisand.");
    return;
  }

  if (lower.startsWith("vmess://")) {
    const json = JSON.parse(Buffer.from(input.slice(8), "base64").toString("utf8"));
    console.log("Type:       VMess");
    console.log(`Name:       ${json.ps || "-"}`);
    console.log(`Server:     ${json.add}:${json.port}`);
    console.log(`Transport:  ${json.net || "tcp"}`);
    console.log(`Security:   ${json.tls || "none"}`);
    console.log(`SNI:        ${json.sni || json.host || "-"}`);
    console.log(`ID:         ${mask(json.id)}`);
    return;
  }

  if (lower.startsWith("vless://") || lower.startsWith("trojan://")) {
    const proto = lower.startsWith("vless://") ? "VLESS" : "Trojan";
    const url = new URL(input);
    const q = url.searchParams;
    const defaultSecurity = proto === "Trojan" ? "tls" : "none";
    const security = (q.get("security") || defaultSecurity).toLowerCase();
    const transport = (q.get("type") || q.get("net") || "tcp").toLowerCase();
    const explicitSni = (q.get("sni") || "").trim();
    const sni = explicitSni || (q.get("host") || "").trim() || "-";
    const pbk = (q.get("pbk") || "").trim();
    const fp = (q.get("fp") || "").trim() || "-";
    const flow = (q.get("flow") || "").trim() || "-";
    const sid = (q.get("sid") || "").trim();
    const user = safeDecode(url.username);

    console.log(`Type:       ${proto}`);
    console.log(`Name:       ${url.hash ? safeDecode(url.hash.slice(1)) : "-"}`);
    console.log(`Server:     ${url.hostname}:${url.port || (proto === "Trojan" ? "443" : "?")}`);
    console.log(`Transport:  ${transport}`);
    console.log(`Security:   ${security}`);
    console.log(`SNI:        ${sni}`);
    console.log(`Flow:       ${flow}`);
    console.log(`FP:         ${fp}`);
    console.log(`PBK:        ${mask(pbk)}`);
    console.log(`SID:        ${sid || "-"}`);
    console.log(`Credential: ${mask(user)}${proto === "VLESS" ? (UUID_RE.test(user) ? " (valid UUID)" : " (INVALID UUID)") : ""}`);

    const warnings = [];
    if (proto === "VLESS" && !UUID_RE.test(user)) warnings.push("Invalid UUID format");
    if (security === "reality") {
      if (!pbk || !explicitSni) {
        warnings.push("Reality requires both pbk and explicit sni");
      } else {
        const pbkNorm = pbk.replace(/-/g, "+").replace(/_/g, "/");
        const pbkLen = Buffer.from(pbkNorm, "base64").length;
        if (pbkLen !== 32) warnings.push(`Reality pbk must decode to 32 bytes (got ${pbkLen})`);
        if (/\s|\/|:/.test(explicitSni) || !explicitSni.includes(".")) warnings.push("Invalid Reality SNI hostname");
      }
      if (sid && (sid.length % 2 !== 0 || !/^[0-9a-f]{2,16}$/i.test(sid))) {
        warnings.push("Reality sid must be an even-length hex string up to 16 chars");
      }
    } else if (security !== "reality") {
      warnings.push("No Reality masking (may be throttled by DPI)");
    }
    if (transport === "xhttp" || transport === "splithttp") warnings.push("XHTTP requires updated client version");

    if (warnings.length) {
      console.log("\nWarnings:");
      for (const w of warnings) console.log(`  - ${w}`);
    } else {
      console.log("\nStatus:     OK (Reality parameters present)");
    }
    return;
  }

  if (lower.startsWith("ss://")) {
    const body = input.slice(5);
    const hashIdx = body.indexOf("#");
    const name = hashIdx >= 0 ? safeDecode(body.slice(hashIdx + 1)) : "-";
    const main = (hashIdx >= 0 ? body.slice(0, hashIdx) : body).split("?")[0];
    let method = "-";
    let hostPort = "";
    if (main.includes("@")) {
      const idx = main.lastIndexOf("@");
      const credRaw = main.slice(0, idx);
      hostPort = main.slice(idx + 1);
      const cred = credRaw.includes(":")
        ? safeDecode(credRaw)
        : Buffer.from(credRaw.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
      method = cred.split(":")[0] || "-";
    } else {
      const dec = Buffer.from(main.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
      const idx = dec.lastIndexOf("@");
      if (idx > 0) {
        method = dec.slice(0, idx).split(":")[0] || "-";
        hostPort = dec.slice(idx + 1);
      }
    }
    console.log("Type:       Shadowsocks");
    console.log(`Name:       ${name}`);
    console.log(`Server:     ${hostPort || "-"}`);
    console.log(`Method:     ${method}`);
    console.log("\nWarnings:");
    console.log("  - Classic Shadowsocks without Reality is often blocked by DPI");
    return;
  }

  console.error("Unsupported URI scheme. Supported: vless://, vmess://, trojan://, ss://, https://");
  process.exit(1);
}

try {
  inspect(process.argv[2]);
} catch (err) {
  console.error(`Parse error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
