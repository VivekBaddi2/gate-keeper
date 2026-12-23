"use client";

import { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import VisitorDetails from "@/components/visitors/visitor-details";
import VisitorForm from "@/components/visitors/visitor-form";
import VisitorTable from "@/components/visitors/visitor-table";
import { visitors as sampleVisitors } from "@/data/visitor-samples";

export default function VisitorsPage() {
  const [visitors, setVisitors] = useState(sampleVisitors);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  useEffect(() => {
    if (!isFormOpen && !selectedVisitor) return undefined;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsFormOpen(false);
        setSelectedVisitor(null);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isFormOpen, selectedVisitor]);

  const filteredVisitors = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return visitors.filter((visitor) => {
      const matchesSearch =
        visitor.name.toLowerCase().includes(normalizedSearch) ||
        (visitor.company ?? "").toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "all" || visitor.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [visitors, search, statusFilter]);

  function handleAddVisitor(formValues) {
    const newVisitor = {
      ...formValues,
      id: uuidv4(),
      entryTime: "--",
      visitDay: "today",
      status: "pending",
    };

    setVisitors((currentVisitors) => [newVisitor, ...currentVisitors]);
    setIsFormOpen(false);
  }

  return (
    <div className="visitors-page">
      <div className="visitors-page-heading">
        <div>
          <h2>Visitors</h2>
          <p>Manage facility visitors and their entry/exit records.</p>
        </div>
        <button
          className="primary-action"
          type="button"
          onClick={() => setIsFormOpen(true)}
        >
          <Plus aria-hidden="true" />
          Add Visitor
        </button>
      </div>

      <section className="visitor-directory dashboard-panel">
        <div className="visitor-directory-toolbar">
          <div className="visitor-search-wrap">
            <Search aria-hidden="true" />
            <label className="sr-only" htmlFor="visitor-search">
              Search by visitor name or company
            </label>
            <input
              id="visitor-search"
              type="search"
              placeholder="Search name or company"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="visitor-filter-wrap">
            <SlidersHorizontal aria-hidden="true" />
            <label className="sr-only" htmlFor="visitor-status-filter">
              Filter visitors by status
            </label>
            <select
              id="visitor-status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="inside">Inside</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <span className="visitor-results-count">
            {filteredVisitors.length} {filteredVisitors.length === 1 ? "visitor" : "visitors"}
          </span>
        </div>

        <VisitorTable
          visitors={filteredVisitors}
          onSelectVisitor={setSelectedVisitor}
        />
      </section>

      {isFormOpen && (
        <VisitorForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleAddVisitor}
        />
      )}
      {selectedVisitor && (
        <VisitorDetails
          visitor={selectedVisitor}
          onClose={() => setSelectedVisitor(null)}
        />
      )}
    </div>
  );
}