"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { PortfolioProject, ProjectUpsertInput } from "@/types/portfolio";

interface ProjectManagerProps {
  projects: PortfolioProject[];
  onRefresh: () => Promise<void>;
}

const IMAGE_PRESETS = [
  { label: "Court Split", value: "/media/project-court-1.svg" },
  { label: "Telemetry Grid", value: "/media/project-court-2.svg" },
  { label: "Bento White", value: "/media/project-court-3.svg" },
  { label: "Apex Target", value: "/media/project-court-4.svg" },
];

const EMPTY_FORM: ProjectUpsertInput = {
  title: "",
  summary: "",
  category: "Web Experience",
  year: "2026",
  client: "Independent",
  tags: ["Next.js", "GSAP", "Tailwind"],
  imageUrl: "/media/project-court-1.svg",
  liveUrl: "",
  repoUrl: "",
  metricsHighlight: "99 Lighthouse",
  displayOrder: 1,
  isPublished: true,
};

export function ProjectManager({ projects, onRefresh }: ProjectManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectUpsertInput>(EMPTY_FORM);
  const [tagsText, setTagsText] = useState("Next.js, GSAP, Tailwind");
  const [uploadingImg, setUploadingImg] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleCoverUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload gagal.");
      setForm((prev) => ({ ...prev, imageUrl: data.url! }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload gambar gagal.");
    } finally {
      setUploadingImg(false);
    }
  }

  function openCreate() {
    setEditingId(null);
    const nextOrder = projects.length + 1;
    setForm({ ...EMPTY_FORM, displayOrder: nextOrder });
    setTagsText(EMPTY_FORM.tags.join(", "));
    setError("");
    setFormOpen(true);
  }

  function openEdit(project: PortfolioProject) {
    setEditingId(project.id);
    setForm({
      title: project.title,
      summary: project.summary,
      category: project.category,
      year: project.year,
      client: project.client,
      tags: project.tags,
      imageUrl: project.imageUrl,
      liveUrl: project.liveUrl,
      repoUrl: project.repoUrl,
      metricsHighlight: project.metricsHighlight,
      displayOrder: project.displayOrder,
      isPublished: project.isPublished,
    });
    setTagsText(project.tags.join(", "));
    setError("");
    setFormOpen(true);
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const payload: ProjectUpsertInput = {
        ...form,
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to save project.");

      setFormOpen(false);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(projectId: string) {
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/projects/${projectId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete project.");
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleTogglePublish(project: PortfolioProject) {
    setBusy(true);
    try {
      await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !project.isPublished }),
      });
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-slate-900">
            Projects Showcase CRUD
          </h2>
          <p className="text-sm text-slate-600">
            Manage cards displayed in your Horizontal Scroll Showcase.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border-2 border-[#0B3B8C] bg-slate-50 p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#0B3B8C]">
              {editingId ? "Edit Project" : "New Project"}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="cursor-pointer rounded-lg p-1.5 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Project Title
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={form.displayOrder}
                onChange={(e) =>
                  setForm({
                    ...form,
                    displayOrder: Number(e.target.value) || 1,
                  })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Summary
            </label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Client
              </label>
              <input
                type="text"
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Year
              </label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Key Metric
              </label>
              <input
                type="text"
                value={form.metricsHighlight}
                onChange={(e) =>
                  setForm({ ...form, metricsHighlight: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Cover Image (Upload, URL, atau Preset)
              </label>
              <input
                type="file"
                accept="image/*"
                disabled={uploadingImg}
                onChange={handleCoverUpload}
                className="mb-2 w-full cursor-pointer text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                />
                <select
                  aria-label="Choose SVG cover preset"
                  value={
                    IMAGE_PRESETS.some((p) => p.value === form.imageUrl)
                      ? form.imageUrl
                      : ""
                  }
                  onChange={(e) => {
                    if (e.target.value)
                      setForm({ ...form, imageUrl: e.target.value });
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                >
                  <option value="">Preset...</option>
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.value} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Live URL
              </label>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Repository URL
              </label>
              <input
                type="url"
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) =>
                  setForm({ ...form, isPublished: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 accent-[#0B3B8C]"
              />
              <span>Publish to public portfolio</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="cursor-pointer rounded-xl bg-[#0B3B8C] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#07255B]"
              >
                {busy ? "Saving..." : editingId ? "Update Project" : "Create Project"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Project List */}
      <div className="space-y-3">
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
            No projects yet. Click &ldquo;Add Project&rdquo; to publish your
            first case study.
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 p-4 transition-colors duration-200 hover:border-[#0B3B8C] sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <img
                  src={project.imageUrl || "/media/project-court-1.svg"}
                  alt={project.title}
                  className="h-16 w-24 shrink-0 rounded-xl border border-slate-200 object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#0B3B8C] px-2 py-0.5 text-[11px] font-bold text-white">
                      #{project.displayOrder}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {project.category} · {project.year}
                    </span>
                    {!project.isPublished && (
                      <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-700">
                        Draft
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-slate-900">
                    {project.title}
                  </h3>
                  <p className="line-clamp-1 text-sm text-slate-600">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  title={project.isPublished ? "Hide from public" : "Publish"}
                  onClick={() => handleTogglePublish(project)}
                  disabled={busy}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors duration-200 hover:bg-slate-100"
                >
                  {project.isPublished ? (
                    <Eye className="h-4 w-4 text-[#0B3B8C]" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 transition-colors duration-200 hover:border-[#0B3B8C] hover:text-[#0B3B8C]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${project.title}`}
                  onClick={() => handleDelete(project.id)}
                  disabled={busy}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-red-200 text-red-600 transition-colors duration-200 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
