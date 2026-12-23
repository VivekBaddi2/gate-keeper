"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { v4 as uuidv4 } from "uuid";
import {
  getServerVisitorRecordsSnapshot,
  getVisitorRecordsSnapshot,
  initializeVisitorRecords,
  replaceVisitorRecords,
  subscribeToVisitorRecords,
} from "@/lib/visitor-storage";

const VisitorContext = createContext(null);

export function VisitorProvider({ children }) {
  const visitors = useSyncExternalStore(
    subscribeToVisitorRecords,
    getVisitorRecordsSnapshot,
    getServerVisitorRecordsSnapshot,
  );
  const isLoaded = visitors !== null;
  const currentVisitors = visitors ?? [];

  useEffect(() => {
    initializeVisitorRecords();
  }, []);

  function commitVisitors(nextVisitors) {
    replaceVisitorRecords(nextVisitors);
  }

  function addVisitor(formValues) {
    if (!isLoaded) {
      return { success: false, message: "Visitor records are still loading." };
    }

    const visitor = {
      ...formValues,
      id: uuidv4(),
      entryTime: "--",
      visitDay: "today",
      status: "pending",
    };

    commitVisitors([visitor, ...getVisitorRecordsSnapshot()]);
    return { success: true, visitor };
  }

  function updateVisitor(visitorId, updates) {
    const visitor = getVisitorRecordsSnapshot()?.find((item) => item.id === visitorId);

    if (!visitor) {
      return { success: false, message: "Visitor record could not be found." };
    }

    const updatedVisitor = { ...visitor, ...updates };
    const nextVisitors = getVisitorRecordsSnapshot().map((item) =>
      item.id === visitorId ? updatedVisitor : item,
    );

    commitVisitors(nextVisitors);
    return { success: true, visitor: updatedVisitor };
  }

  function resolveApproval(visitorId, decision) {
    if (!isLoaded) {
      return { success: false, message: "Visitor records are still loading." };
    }

    if (decision !== "approved" && decision !== "rejected") {
      return { success: false, message: "Choose approve or reject to continue." };
    }

    const visitor = getVisitorRecordsSnapshot()?.find((item) => item.id === visitorId);

    if (!visitor || visitor.status !== "pending") {
      return {
        success: false,
        message: "This visitor is no longer awaiting approval.",
      };
    }

    return updateVisitor(visitorId, {
      status: decision,
      ...(decision === "approved" ? { qrToken: uuidv4() } : {}),
    });
  }

  function checkInVisitor(visitorId) {
    if (!isLoaded) {
      return { success: false, message: "Visitor records are still loading." };
    }

    const visitor = getVisitorRecordsSnapshot()?.find((item) => item.id === visitorId);

    if (!visitor) {
      return { success: false, message: "Visitor record could not be found." };
    }

    if (visitor.status === "inside" || visitor.checkInTime) {
      return { success: false, message: "This visitor has already checked in." };
    }

    if (visitor.status !== "approved") {
      return {
        success: false,
        message: "Only approved visitors can check in.",
      };
    }

    return updateVisitor(visitorId, {
      status: "inside",
      checkInTime: new Date().toISOString(),
    });
  }

  function checkOutVisitor(visitorId) {
    if (!isLoaded) {
      return { success: false, message: "Visitor records are still loading." };
    }

    const visitor = getVisitorRecordsSnapshot()?.find((item) => item.id === visitorId);

    if (!visitor) {
      return { success: false, message: "Visitor record could not be found." };
    }

    if (visitor.status === "completed" || visitor.checkOutTime) {
      return { success: false, message: "This visitor has already checked out." };
    }

    if (visitor.status !== "inside") {
      return {
        success: false,
        message: "Only visitors currently inside can check out.",
      };
    }

    return updateVisitor(visitorId, {
      status: "completed",
      checkOutTime: new Date().toISOString(),
    });
  }

  return (
    <VisitorContext.Provider
      value={{
        visitors: currentVisitors,
        isLoaded,
        addVisitor,
        updateVisitor,
        resolveApproval,
        checkInVisitor,
        checkOutVisitor,
      }}
    >
      {isLoaded ? (
        children
      ) : (
        <div className="visitor-data-loading" role="status" aria-live="polite">
          Loading visitor records...
        </div>
      )}
    </VisitorContext.Provider>
  );
}

export function useVisitorState() {
  const context = useContext(VisitorContext);

  if (!context) {
    throw new Error("useVisitorState must be used within VisitorProvider.");
  }

  return context;
}