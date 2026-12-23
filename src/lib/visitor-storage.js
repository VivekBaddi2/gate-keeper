import { visitors as sampleVisitors } from "@/data/visitor-samples";

export const VISITOR_STORAGE_KEY = "gatekeeper.visitors.v1";

const listeners = new Set();
let activeVisitorRecords = null;

const visitorStatuses = new Set([
  "pending",
  "approved",
  "rejected",
  "inside",
  "completed",
]);

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

export function subscribeToVisitorRecords(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getVisitorRecordsSnapshot() {
  return activeVisitorRecords;
}

export function getServerVisitorRecordsSnapshot() {
  return null;
}

export function initializeVisitorRecords() {
  if (activeVisitorRecords !== null) return;

  activeVisitorRecords = loadVisitorRecords();
  notifyListeners();
}

export function replaceVisitorRecords(visitors) {
  activeVisitorRecords = visitors;
  saveVisitorRecords(visitors);
  notifyListeners();
}

function isValidVisitor(visitor) {
  return (
    visitor !== null &&
    typeof visitor === "object" &&
    !Array.isArray(visitor) &&
    typeof visitor.id === "string" &&
    typeof visitor.name === "string" &&
    typeof visitor.purpose === "string" &&
    typeof visitor.host === "string" &&
    visitorStatuses.has(visitor.status)
  );
}

export function loadVisitorRecords() {
  if (typeof window === "undefined") return sampleVisitors;

  try {
    const storedRecords = window.localStorage.getItem(VISITOR_STORAGE_KEY);

    if (storedRecords === null) {
      saveVisitorRecords(sampleVisitors);
      return sampleVisitors;
    }

    const parsedRecords = JSON.parse(storedRecords);

    if (!Array.isArray(parsedRecords)) {
      saveVisitorRecords(sampleVisitors);
      return sampleVisitors;
    }

    const validRecords = parsedRecords.filter(isValidVisitor);

    if (validRecords.length !== parsedRecords.length) {
      saveVisitorRecords(validRecords);
    }

    return validRecords;
  } catch {
    saveVisitorRecords(sampleVisitors);
    return sampleVisitors;
  }
}

export function saveVisitorRecords(visitors) {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(visitors));
    return true;
  } catch {
    return false;
  }
}