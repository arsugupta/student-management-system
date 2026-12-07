
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Pencil,
  Trash2,
  GraduationCap,
  Phone,
  Calendar,
  UserRound,
  X,
  AlertTriangle,
  LoaderCircle,
} from "lucide-react";

const StudentList = ({
  students,
  onDeleteStudent,
  onEditStudent,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Unique courses
  const courses = useMemo(
    () => [
      "All",
      ...new Set(
        students
          .map((student) => student.course?.trim())
          .filter(Boolean)
      ),
    ],
    [students]
  );

  // Search and filter
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        student.name?.toLowerCase().includes(search) ||
        student.email?.toLowerCase().includes(search) ||
        student.course?.toLowerCase().includes(search) ||
        student.phone?.includes(search);

      const matchesCourse =
        selectedCourse === "All" ||
        student.course?.trim() === selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }, [students, searchTerm, selectedCourse]);

  // Avatar initials
  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  // Course badge colors
  const getCourseColor = (course = "") => {
    const colors = [
      "bg-blue-50 text-blue-700",
      "bg-violet-50 text-violet-700",
      "bg-emerald-50 text-emerald-700",
      "bg-orange-50 text-orange-700",
      "bg-pink-50 text-pink-700",
    ];

    const index =
      course
        .split("")
        .reduce((total, char) => total + char.charCodeAt(0), 0) %
      colors.length;

    return colors[index];
  };

  // Open confirmation modal
  const handleDeleteClick = (student) => {
    setSelectedStudent(student);
  };

  // Confirm deletion
  const confirmDelete = async () => {
    if (!selectedStudent || deleting) return;

    setDeleting(true);

    try {
      await onDeleteStudent(selectedStudent._id);
      setSelectedStudent(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-blue-50 p-2">
                <Users size={19} className="text-blue-600" />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Student Directory
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Manage and view all registered students.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
            {students.length}{" "}
            {students.length === 1 ? "Student" : "Students"}
          </span>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:px-6">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, email, course..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
          >
            {courses.map((course) => (
              <option key={course} value={course}>
                {course === "All" ? "All Courses" : course}
              </option>
            ))}
          </select>
        </div>

        {/* Student Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Student
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Course
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Age
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student._id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {getInitials(student.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800">
                          {student.name}
                        </p>
                        <p className="max-w-[190px] truncate text-xs text-slate-500">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getCourseColor(student.course)}`}
                    >
                      <GraduationCap size={14} />
                      {student.course}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" />
                      {student.age}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Phone size={14} className="text-slate-400" />
                      {student.phone}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditStudent(student)}
                        title="Edit student"
                        aria-label={`Edit ${student.name}`}
                        className="rounded-lg border border-blue-100 bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteClick(student)}
                        title="Delete student"
                        aria-label={`Delete ${student.name}`}
                        className="rounded-lg border border-red-100 bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <UserRound size={25} className="text-slate-400" />
            </div>

            <h3 className="font-semibold text-slate-800">
              {students.length === 0
                ? "No students registered yet"
                : "No matching students found"}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {students.length === 0
                ? "Add your first student using the registration form."
                : "Try changing your search or course filter."}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-col gap-1 border-t border-slate-100 bg-slate-50/70 px-6 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing {filteredStudents.length} of {students.length} students
          </p>

          <p className="text-xs font-medium text-slate-400">
            StudentHub Directory
          </p>
        </div>
      </div>

      {/* Custom Delete Confirmation Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setSelectedStudent(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <AlertTriangle size={27} className="text-red-600" />
            </div>

            <div className="mt-4 text-center">
              <h3
                id="delete-modal-title"
                className="text-xl font-bold text-slate-900"
              >
                Delete Student?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-800">
                  {selectedStudent.name}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setSelectedStudent(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Delete Student
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentList;
