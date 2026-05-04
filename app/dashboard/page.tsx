"use client";

import { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import { MoreVertical } from "lucide-react";

// TYPES
type Job = {
  id: string;
  role: string;
  company: string;
  tags: string[];
  description?: string;
  column: string;
};

type Column = {
  title: string;
  color: string;
  jobs: Job[];
};

export default function DashboardPage() {
  const [columns, setColumns] = useState<Column[]>([
    {
      title: "Wish List",
      color: "from-cyan-500 to-blue-500",
      jobs: [],
    },
    {
      title: "Applied",
      color: "from-purple-500 to-pink-500",
      jobs: [],
    },
    {
      title: "Interviewing",
      color: "from-green-500 to-emerald-500",
      jobs: [],
    },
    {
      title: "Offer",
      color: "from-yellow-400 to-orange-500",
      jobs: [],
    },
    {
      title: "Rejected",
      color: "from-red-500 to-pink-500",
      jobs: [],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [activeColumn, setActiveColumn] = useState<number | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const [form, setForm] = useState({
    role: "",
    company: "",
    tags: "",
    description: "",
  });

  // CLOSE MENU
  useEffect(() => {
    const closeMenu = () => setMenuOpenId(null);
    window.addEventListener("click", closeMenu);
    return () => window.removeEventListener("click", closeMenu);
  }, []);

  // FETCH JOBS
  const fetchJobs = async () => {
    const res = await fetch("/api/jobs");
    const data = await res.json();

    const jobs: Job[] = data.map((job: any) => ({
      id: job.id, // MUST exist from API
      role: job.role,
      company: job.company,
      tags: job.tags || [],
      description: job.description || "",
      column: job.column,
    }));

    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        jobs: jobs.filter((j) => j.column === col.title),
      }))
    );
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // DRAG
  const onDragEnd = async (result: any) => {
    if (!result.destination) return;

    const sourceColIndex = columns.findIndex(
      (c) => c.title === result.source.droppableId
    );
    const destColIndex = columns.findIndex(
      (c) => c.title === result.destination.droppableId
    );

    const sourceJobs = [...columns[sourceColIndex].jobs];
    const destJobs = [...columns[destColIndex].jobs];

    const [movedJob] = sourceJobs.splice(result.source.index, 1);
    movedJob.column = columns[destColIndex].title;

    destJobs.splice(result.destination.index, 0, movedJob);

    const newColumns = [...columns];
    newColumns[sourceColIndex].jobs = sourceJobs;
    newColumns[destColIndex].jobs = destJobs;

    setColumns(newColumns);

    await fetch("/api/jobs", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: movedJob.id,
        column: movedJob.column,
      }),
    });
  };

  // ADD JOB
  const addJob = async () => {
    if (activeColumn === null) return;

    await fetch("/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        role: form.role,
        company: form.company,
        tags: form.tags.split(",").map((t) => t.trim()),
        description: form.description,
        column: columns[activeColumn].title,
      }),
    });

    await fetchJobs();

    setShowModal(false);
    setForm({ role: "", company: "", tags: "", description: "" });
  };

  // DELETE
  const deleteJob = async (id: string) => {
    await fetch(`/api/jobs?id=${id}`, {
      method: "DELETE",
    });
    await fetchJobs();
  };

  return (
    <main className="min-h-screen bg-[#f6f7fb]">
      {/* HEADER */}
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-pink-500">
            Job Tracker
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Dashboard</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-500 text-white font-semibold">
              R
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="px-6 py-8">
        <h2 className="text-4xl font-bold mb-1">Job Hunt</h2>
        <p className="text-gray-500">
          Track your job applications
        </p>

        {/* BOARD */}
        <div className="mt-8 overflow-x-auto pb-6">
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex gap-6 min-w-max px-2">
              {columns.map((column) => (
                <Droppable
                  droppableId={column.title}
                  key={column.title}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="w-[340px] shrink-0 rounded-3xl bg-white p-4 shadow-lg border border-gray-100"
                    >
                      {/* HEADER */}
                      <div className="mb-4 flex items-center justify-between">
                        <div
                          className={`px-4 py-2 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${column.color}`}
                        >
                          {column.title} ({column.jobs.length})
                        </div>
                      </div>

                      {/* JOBS */}
                      <div className="space-y-4">
                        {column.jobs.map((job, index) => (
                          <Draggable
                            key={job.id}
                            draggableId={job.id}
                            index={index}
                          >
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className="group relative rounded-2xl border bg-white p-4 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
                              >
                                {/* MENU */}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setMenuOpenId(
                                      menuOpenId === job.id
                                        ? null
                                        : job.id
                                    );
                                  }}
                                  className="absolute right-3 top-3 text-gray-400 opacity-0 group-hover:opacity-100 transition"
                                >
                                  <MoreVertical size={16} />
                                </button>

                                {menuOpenId === job.id && (
                                  <div className="absolute right-3 top-8 bg-white border rounded-md shadow-md text-sm z-10">
                                    <button
                                      onClick={() =>
                                        deleteJob(job.id)
                                      }
                                      className="block px-3 py-2 hover:bg-gray-100 text-red-500"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                )}

                                <h3 className="font-semibold text-sm text-gray-900">
                                  {job.role}
                                </h3>

                                <p className="text-xs text-gray-500">
                                  {job.company}
                                </p>

                                {job.description && (
                                  <p className="text-xs mt-2 text-gray-600 leading-relaxed">
                                    {job.description}
                                  </p>
                                )}

                                <div className="mt-3 flex flex-wrap gap-2">
                                  {job.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-medium text-blue-600"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}

                        {provided.placeholder}

                        {/* ADD */}
                        <button
                          onClick={() => {
                            const index = columns.findIndex(
                              (c) => c.title === column.title
                            );
                            setActiveColumn(index);
                            setShowModal(true);
                          }}
                          className="w-full rounded-xl border border-dashed py-2 text-sm text-gray-500 hover:bg-gray-100"
                        >
                          + Add Job
                        </button>
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </DragDropContext>
        </div>
      </section>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-lg font-semibold">
              Add Job Application
            </h2>

            <input
              placeholder="Role"
              className="mb-3 w-full rounded-md border p-2"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            />

            <input
              placeholder="Company"
              className="mb-3 w-full rounded-md border p-2"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
            />

            <input
              placeholder="Tags (comma separated)"
              className="mb-3 w-full rounded-md border p-2"
              value={form.tags}
              onChange={(e) =>
                setForm({ ...form, tags: e.target.value })
              }
            />

            <textarea
              placeholder="Description"
              className="mb-4 w-full rounded-md border p-2"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button
                onClick={addJob}
                className="rounded bg-pink-500 px-4 py-2 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}