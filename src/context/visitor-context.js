"use client";

import { createContext, useContext, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { visitors as sampleVisitors } from "@/data/visitor-samples";

const VisitorContext = createContext(null);

export function VisitorProvider({ children }) {
  const [visitors, setVisitors] = useState(sampleVisitors);
  const visitorsRef = useRef(sampleVisitors);

  function commitVisitors(nextVisitors) {
    visitorsRef.current = nextVisitors;
    setVisitors(nextVisitors);
  }

  function addVisitor(formValues) {
    const visitor = {
      ...formValues,
      id: uuidv4(),
      entryTime: "--",
      visitDay: "today",
      status: "pending",
    };

    commitVisitors([visitor, ...visitorsRef.current]);
    return visitor;
  }

  function resolveApproval(visitorId, decision) {
    if (decision !== "approved" && decision !== "rejected") {
      return { success: false, message: "Choose approve or reject to continue." };
    }

    const visitor = visitorsRef.current.find((item) => item.id === visitorId);

    if (!visitor || visitor.status !== "pending") {
      return {
        success: false,
        message: "This visitor is no longer awaiting approval.",
      };
    }

    const updatedVisitor = {
      ...visitor,
      status: decision,
      ...(decision === "approved" ? { qrToken: uuidv4() } : {}),
    };
    const nextVisitors = visitorsRef.current.map((item) =>
      item.id === visitorId ? updatedVisitor : item,
    );

    commitVisitors(nextVisitors);
    return { success: true, visitor: updatedVisitor };
  }

  return (
    <VisitorContext.Provider value={{ visitors, addVisitor, resolveApproval }}>
      {children}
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