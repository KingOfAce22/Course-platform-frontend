/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  FileUp,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import api from "../../api";

const emptyForm = {
  title: "",
  description: "",
  price: "",
};

function getErrorMessage(error, fallback) {
  const data = error?.response?.data;

  if (typeof data === "string" && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;

  return fallback;
}

function isPdfFile(file) {
  return (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}

// Handles common response structures from Spring Boot.
function getCreatedCourseId(data) {
  return (
    data?.id ??
    data?.courseId ??
    data?.course?.id ??
    data?.data?.id ??
    data?.data?.courseId ??
    null
  );
}

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editingCourse, setEditingCourse] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [showForm, setShowForm] = useState(false);

  const [pdfFile, setPdfFile] = useState(null);
  const pdfInputRef = useRef(null);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Load all courses.
  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/courses");

      setCourses(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      console.error("Load courses error:", err);

      setError(
        getErrorMessage(err, "Unable to load courses.")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Reset modal fields.
  const resetForm = () => {
    setEditingCourse(null);
    setForm({ ...emptyForm });
    setPdfFile(null);

    if (pdfInputRef.current) {
      pdfInputRef.current.value = "";
    }
  };

  // Open Add Course modal.
  const openCreateForm = () => {
    resetForm();
    setError("");
    setNotice("");
    setShowForm(true);
  };

  // Open Edit Course modal.
  const openEditForm = (course) => {
    resetForm();

    setEditingCourse(course);

    setForm({
      title: course.title ?? "",
      description: course.description ?? "",
      price: String(course.price ?? ""),
    });

    setError("");
    setNotice("");
    setShowForm(true);
  };

  // Close modal.
  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    resetForm();
    setError("");
  };

  // Handle text inputs.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // Handle PDF selection.
  const handlePdfChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    setError("");
    setNotice("");

    if (file && !isPdfFile(file)) {
      setPdfFile(null);
      event.target.value = "";
      setError("Please select a valid PDF file.");
      return;
    }

    setPdfFile(file);
  };

  // Upload PDF for a course.
  const uploadCoursePdf = async (courseId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    await api.post(
      `/api/courses/${courseId}/pdf`,
      formData
    );
  };

  // Create or update course and optionally upload its PDF.
  const handleSave = async (event) => {
    event.preventDefault();

    setError("");
    setNotice("");

    const title = form.title.trim();
    const description = form.description.trim();
    const price = Number(form.price);

    // Validation.
    if (!title || !description) {
      setError("Title and description are required.");
      return;
    }

    if (
      form.price.trim() === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setError("Enter a valid price that is zero or greater.");
      return;
    }

    if (description.length > 2000) {
      setError("Description cannot exceed 2000 characters.");
      return;
    }

    if (pdfFile && !isPdfFile(pdfFile)) {
      setError("Please select a valid PDF file.");
      return;
    }

    const payload = {
      title,
      description,
      price: price.toFixed(2),
    };

    setSaving(true);

    try {
      let courseId;
      let successMessage;

      if (editingCourse) {
        // Update existing course.
        await api.put(
          `/api/courses/${editingCourse.id}`,
          payload
        );

        courseId = editingCourse.id;
        successMessage = "Course updated successfully.";
      } else {
        // Create new course.
        const response = await api.post(
          "/api/courses",
          payload
        );

        courseId = getCreatedCourseId(response.data);
        successMessage = "Course created successfully.";
      }

      // Upload PDF if the user selected one.
      if (pdfFile) {
        if (!courseId) {
          setShowForm(false);
          resetForm();

          await loadCourses();

          setError(
            "Course was saved, but the PDF could not be uploaded because the create API did not return the course ID. Please edit the course and upload the PDF."
          );

          return;
        }

        try {
          await uploadCoursePdf(courseId, pdfFile);
          successMessage += " PDF uploaded successfully.";
        } catch (uploadError) {
          console.error("PDF upload error:", uploadError);

          setShowForm(false);
          resetForm();

          await loadCourses();

          setError(
            getErrorMessage(
              uploadError,
              "Course was saved, but PDF upload failed. Please edit the course and try uploading the PDF again."
            )
          );

          return;
        }
      }

      // Close and reset modal after success.
      setShowForm(false);
      resetForm();

      await loadCourses();

      setNotice(successMessage);
    } catch (err) {
      console.error("Save course error:", err);

      setError(
        getErrorMessage(
          err,
          "Could not save the course. Please check the fields and try again."
        )
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete course.
  const handleDelete = async (course) => {
    const confirmed = window.confirm(
      `Delete "${course.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setNotice("");
    setDeletingId(course.id);

    try {
      await api.delete(`/api/courses/${course.id}`);

      setNotice(`"${course.title}" was deleted successfully.`);

      await loadCourses();
    } catch (err) {
      console.error("Delete course error:", err);

      setError(
        getErrorMessage(
          err,
          "Could not delete this course. It may be linked to purchases."
        )
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Filter courses.
  const filteredCourses = courses.filter((course) => {
    const query = search.toLowerCase();

    return (
      String(course.title ?? "")
        .toLowerCase()
        .includes(query) ||
      String(course.description ?? "")
        .toLowerCase()
        .includes(query) ||
      String(course.id ?? "").includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            Catalog
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Manage courses
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create, update, delete, and manage course PDFs.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={loadCourses}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-950 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            <Plus size={17} />
            Add course
          </button>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            aria-label="Dismiss error"
            onClick={() => setError("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Success message */}
      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <span>{notice}</span>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setNotice("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
        >
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2
                  id="course-modal-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {editingCourse ? "Edit course" : "Add a course"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add course details and upload the course PDF.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={21} />
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSave}>
              <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                {/* Course title */}
                <div>
                  <label
                    htmlFor="course-title"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    Course title
                  </label>

                  <input
                    id="course-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    maxLength={255}
                    placeholder="e.g. Java Full Stack Development"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="course-description"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    Description
                  </label>

                  <textarea
                    id="course-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    maxLength={2000}
                    rows={5}
                    placeholder="Describe what students will learn..."
                    className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {form.description.length}/2000
                  </p>
                </div>

                {/* Price */}
                <div>
                  <label
                    htmlFor="course-price"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    Price (INR ₹)
                  </label>

                  <input
                    id="course-price"
                    name="price"
                    type="number"
                    min="0"
                    max="99999999.99"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    required
                    placeholder="499.00"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:max-w-xs"
                  />
                </div>

                {/* PDF uploader - available in Add and Edit */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Course PDF
                  </label>

                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex flex-1 items-start gap-3">
                        <div className="rounded-lg bg-white p-3 text-emerald-800 shadow-sm">
                          <FileUp size={22} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {pdfFile
                              ? pdfFile.name
                              : "Upload course PDF"}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {editingCourse
                              ? "Select a new PDF if you want to replace the existing file."
                              : "Select the PDF students will receive after purchasing this course."}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            PDF files only
                          </p>
                        </div>
                      </div>

                      <label
                        htmlFor="course-pdf"
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        <FileUp size={16} />
                        Choose PDF
                      </label>

                      <input
                        ref={pdfInputRef}
                        id="course-pdf"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handlePdfChange}
                        className="hidden"
                      />
                    </div>

                    {pdfFile && (
                      <div className="mt-4 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                        <p className="min-w-0 truncate text-xs font-medium text-emerald-800">
                          Selected: {pdfFile.name}
                        </p>

                        <button
                          type="button"
                          onClick={() => {
                            setPdfFile(null);

                            if (pdfInputRef.current) {
                              pdfInputRef.current.value = "";
                            }
                          }}
                          className="ml-3 shrink-0 rounded-md p-1 text-emerald-800 hover:bg-emerald-100"
                          aria-label="Remove selected PDF"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Modal error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}
              </div>

              {/* Modal footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 px-6 py-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      {editingCourse ? (
                        <Pencil size={16} />
                      ) : (
                        <Plus size={17} />
                      )}

                      {editingCourse
                        ? "Save changes"
                        : "Create course"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4">
        <Search size={19} className="shrink-0 text-slate-400" />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search courses by title, description, or ID..."
          className="w-full bg-transparent py-4 text-sm outline-none"
        />

        <span className="whitespace-nowrap text-xs text-slate-400">
          {filteredCourses.length} courses
        </span>
      </div>

      {/* Course list */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-3 p-12 text-sm text-slate-500">
            <LoaderCircle
              className="animate-spin"
              size={20}
            />
            Loading courses...
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-12 text-center">
            <BookOpen
              className="mx-auto text-slate-300"
              size={36}
            />

            <h2 className="mt-4 font-semibold text-slate-800">
              No courses found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new course.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                      <BookOpen size={22} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-bold text-slate-900">
                          {course.title}
                        </h2>

                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                          ID: {course.id}
                        </span>
                      </div>

                      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-500">
                        {course.description}
                      </p>

                      <p className="mt-3 text-lg font-bold text-emerald-900">
                        ₹
                        {Number(course.price).toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Edit and Delete */}
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(course)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(course)}
                      disabled={deletingId === course.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      {deletingId === course.id ? (
                        <LoaderCircle
                          size={15}
                          className="animate-spin"
                        />
                      ) : (
                        <Trash2 size={15} />
                      )}

                      {deletingId === course.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
