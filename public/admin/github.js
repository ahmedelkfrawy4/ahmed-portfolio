// Talks to GitHub for the dashboard. Every save is a commit marked [skip ci],
// so Netlify does not rebuild. publish() adds one plain commit, which Netlify builds.

export const REPO = "ahmedelkfrawy4/ahmed-portfolio";
export const BRANCH = "main";
export const SITE = "https://ahmedelkfrawy.com";
const API = "https://api.github.com";
const TOKEN_KEY = "elk-admin-token";

export const SKIP = "[skip ci]";

let token = null;
try { token = localStorage.getItem(TOKEN_KEY); } catch {}

export const hasToken = () => !!token;
export function setToken(t) {
  token = t || null;
  try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch {}
}

export class GitHubError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(path.startsWith("http") ? path : API + path, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg =
      res.status === 401 ? "Your GitHub token is invalid or has expired." :
      res.status === 403 && /rate limit/i.test(data?.message || "") ? "GitHub rate limit reached. Try again in a few minutes." :
      res.status === 403 || res.status === 404 ? "This token can't access the ahmed-portfolio repository. Check that it has Contents: Read and write." :
      data?.message || `GitHub error ${res.status}`;
    throw new GitHubError(res.status, msg);
  }
  return data;
}

// ── text ⇄ base64 (UTF-8 safe, so Arabic text survives) ──
export function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
export function fromBase64(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
export function bufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

const enc = (p) => p.split("/").map(encodeURIComponent).join("/");

// ── account ──
export async function whoAmI() {
  const [user, repo] = await Promise.all([api("/user"), api(`/repos/${REPO}`)]);
  if (!repo?.permissions?.push) throw new GitHubError(403, "This token can read the repository but can't save. Give it Contents: Read and write.");
  return { login: user.login, name: user.name || user.login, avatar: user.avatar_url };
}

// ── files ──
export async function listDir(path) {
  const items = await api(`/repos/${REPO}/contents/${enc(path)}?ref=${BRANCH}`);
  return Array.isArray(items) ? items : [];
}

export async function readJson(path) {
  const f = await api(`/repos/${REPO}/contents/${enc(path)}?ref=${BRANCH}`);
  return { path, sha: f.sha, data: JSON.parse(fromBase64(f.content)) };
}

async function currentSha(path) {
  try { return (await api(`/repos/${REPO}/contents/${enc(path)}?ref=${BRANCH}`)).sha; }
  catch (e) { if (e.status === 404) return undefined; throw e; }
}

/** Save base64 content. Retries once with a fresh sha if the file changed meanwhile. */
async function putBase64(path, base64, message, sha) {
  const body = (s) => ({ message: `${SKIP} Dashboard: ${message}`, content: base64, branch: BRANCH, ...(s ? { sha: s } : {}) });
  try {
    return await api(`/repos/${REPO}/contents/${enc(path)}`, { method: "PUT", body: body(sha) });
  } catch (e) {
    if (e.status === 409 || e.status === 422) {
      return await api(`/repos/${REPO}/contents/${enc(path)}`, { method: "PUT", body: body(await currentSha(path)) });
    }
    throw e;
  }
}

export async function writeJson(path, data, message, sha) {
  const res = await putBase64(path, toBase64(JSON.stringify(data, null, 2) + "\n"), message, sha);
  return { path, sha: res.content.sha, data };
}

export async function deleteFile(path, message, sha) {
  return api(`/repos/${REPO}/contents/${enc(path)}`, {
    method: "DELETE",
    body: { message: `${SKIP} Dashboard: ${message}`, sha: sha || (await currentSha(path)), branch: BRANCH },
  });
}

/** Upload a binary file into public/…; returns the site path (e.g. /uploads/x.jpg). */
export async function uploadFile(repoPath, base64, message) {
  await putBase64(repoPath, base64, message, await currentSha(repoPath));
  return repoPath.replace(/^public/, "");
}

/** Preview URL for a site path like /projects/x/cover.jpg — works before publishing too. */
export function rawUrl(sitePath) {
  if (!sitePath) return "";
  if (/^https?:/.test(sitePath)) return sitePath;
  return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/public${sitePath.startsWith("/") ? "" : "/"}${sitePath}`;
}

// ── history & publishing ──
export async function commits(since) {
  const q = new URLSearchParams({ sha: BRANCH, per_page: "100", ...(since ? { since } : {}) });
  const list = await api(`/repos/${REPO}/commits?${q}`);
  return list.map((c) => ({
    sha: c.sha,
    message: c.commit.message.split("\n")[0],
    date: c.commit.committer?.date || c.commit.author?.date,
    skipped: /\[(skip ci|ci skip|skip netlify)\]/i.test(c.commit.message),
  }));
}

/** One commit without [skip ci] on top of main, so Netlify builds everything saved so far. */
export async function publish() {
  const ref = await api(`/repos/${REPO}/git/ref/heads/${BRANCH}`);
  const head = await api(`/repos/${REPO}/git/commits/${ref.object.sha}`);
  const commit = await api(`/repos/${REPO}/git/commits`, {
    method: "POST",
    body: { message: "Publish changes from the dashboard", tree: head.tree.sha, parents: [head.sha] },
  });
  await api(`/repos/${REPO}/git/refs/heads/${BRANCH}`, { method: "PATCH", body: { sha: commit.sha } });
  return commit.sha;
}
