import { env } from "cloudflare:workers";

const encoder = new TextEncoder();
function password() { return String((env as unknown as Record<string, unknown>).ADMIN_PASSWORD ?? ""); }
function toHex(bytes: ArrayBuffer) { return [...new Uint8Array(bytes)].map(v => v.toString(16).padStart(2,"0")).join(""); }
async function signature(value:string) {
  const key = await crypto.subtle.importKey("raw",encoder.encode(password()),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return toHex(await crypto.subtle.sign("HMAC",key,encoder.encode(value)));
}
export async function createToken() { const timestamp=Date.now().toString(); return `${timestamp}.${await signature(timestamp)}`; }
export async function isAuthorized(request:Request) {
  const token=request.headers.get("Authorization")?.replace(/^Bearer\s+/,"") ?? "";
  const [timestamp,sig]=token.split(".");
  if (!timestamp || !sig || Date.now()-Number(timestamp)>2*60*60*1000 || Number(timestamp)>Date.now()+60000) return false;
  return sig === await signature(timestamp);
}
export function checkPassword(candidate:string) { return Boolean(password()) && candidate === password(); }
