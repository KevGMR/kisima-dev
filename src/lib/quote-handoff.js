// src/lib/quote-handoff.js
const KEY = "kisima_quote_estimate";

export function saveEstimateForQuote(estimate) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(estimate));
  } catch (err) {
    console.warn("Could not save estimate to sessionStorage:", err);
  }
}

export function readEstimateForQuote() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearEstimateForQuote() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}

export function generateReference() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KC-${stamp}-${rand}`;
}