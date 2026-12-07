
import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  UserRoundPlus,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  Database,
} from "lucide-react";

import toast, { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const API_URL = "https://student-management-system-u94w.onrender.com/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Loading and connection states
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Fetch students
  useEffect(() => {
    let isMounted = true;

    const fetchStudents = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch student records.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid response received from server.");
        }

        if (isMounted) {
          setStudents(data);
        }
      } catch (error) {
        console.error("Error fetching students:", error);

        if (isMounted) {
          setFetchError(
            "Unable to connect to the backend. Please make sure your server and MongoDB are running."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  // Dashboard statistics
  const totalStudents = students.length;

  const totalCourses = new Set(
    students
      .map((student) => student.course?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  const averageAge = students.length
    ? Math.round(
        students.reduce(
          (total, student) => total + (Number(student.age) || 0),
          0
        ) / students.length
      )
    : 0;

  // Add student
  const addStudent = (student, studentId) => {
    const newStudent = {
      _id: studentId,
      ...student,
    };

    setStudents((prevStudents) => [
      ...prevStudents,
      newStudent,
    ]);

    toast.success("Student added successfully!");
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete student");
      }

      setStudents((prevStudents) =>
        prevStudents.filter((student) => student._id !== id)
      );

      if (editingStudent?._id === id) {
        setEditingStudent(null);
      }

      toast.success("Student deleted successfully!");
      return true;
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.error(error.message || "Failed to delete student");
      return false;
    }
  };

  // Select student for editing
  const editStudent = (student) => {
    setEditingStudent(student);
  };

  // Update student
  const updateStudent = (updatedStudent) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student._id === updatedStudent._id
          ? updatedStudent
          : student
      )
    );

    setEditingStudent(null);
    toast.success("Student updated successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "12px",
            background: "#ffffff",
            color: "#334155",
            fontSize: "14px",
            fontWeight: "500",
          },
          success: {
            iconTheme: {
              primary: "#16a34a",
              secondary: "#ffffff",
            },
          },
        }}
      />

      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

        {/* Dashboard Heading */}
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
              <Sparkles size={16} />
              STUDENT OVERVIEW
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Here's what's happening with your students.
            </p>
          </div>

          {/* Backend Connection Status */}
          <div
            className={`flex items-center gap-2 self-start rounded-xl border px-4 py-2.5 shadow-sm sm:self-auto ${
              loading
                ? "border-blue-200 bg-blue-50"
                : fetchError
                ? "border-red-200 bg-red-50"
                : "border-emerald-200 bg-emerald-50"
            }`}
          >
            {loading ? (
              <LoaderCircle
                size={16}
                className="animate-spin text-blue-600"
              />
            ) : fetchError ? (
              <AlertCircle size={16} className="text-red-600" />
            ) : (
              <Database size={16} className="text-emerald-600" />
            )}

            <span
              className={`text-sm font-medium ${
                loading
                  ? "text-blue-700"
                  : fetchError
                  ? "text-red-700"
                  : "text-emerald-700"
              }`}
            >
              {loading
                ? "Connecting..."
                : fetchError
                ? "Backend Unavailable"
                : "MongoDB Connected"}
            </span>
          </div>
        </section>

        {/* Statistics Cards */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Total Students */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3">
                <Users className="text-blue-600" size={23} />
              </div>

              <span className="text-xs font-semibold text-blue-600">
                STUDENTS
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {loading ? "--" : totalStudents}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Total registered students
            </p>
          </div>

          {/* Total Courses */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-violet-50 p-3">
                <BookOpen className="text-violet-600" size={23} />
              </div>

              <span className="text-xs font-semibold text-violet-600">
                COURSES
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {loading ? "--" : totalCourses}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Different courses enrolled
            </p>
          </div>

          {/* Average Age */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3">
                <GraduationCap className="text-emerald-600" size={23} />
              </div>

              <span className="text-xs font-semibold text-emerald-600">
                AVERAGE AGE
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {loading ? "--" : averageAge}
              {!loading && (
                <span className="ml-1 text-base font-medium text-slate-400">
                  years
                </span>
              )}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Average student age
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

          {/* Student Form */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <UserRoundPlus size={19} className="text-blue-600" />
              <h3 className="font-semibold text-slate-800">
                Student Registration
              </h3>
            </div>

            <StudentForm
              onAddStudent={addStudent}
              editingStudent={editingStudent}
              onUpdateStudent={updateStudent}
            />
          </div>

          {/* Student List */}
          <div className="min-w-0 lg:col-span-2">

            {/* Loading State */}
            {loading && (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                <LoaderCircle
                  size={38}
                  className="animate-spin text-blue-600"
                />

                <h3 className="mt-4 font-semibold text-slate-800">
                  Loading Students...
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Please wait while we fetch your records.
                </p>
              </div>
            )}

            {/* Error State */}
            {!loading && fetchError && (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-6 text-center shadow-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                  <AlertCircle size={28} className="text-red-600" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Connection Failed
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {fetchError}
                </p>

                <button
                  type="button"
                  onClick={() => setRetryCount((prev) => prev + 1)}
                  className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Student Directory */}
            {!loading && !fetchError && (
              <StudentList
                students={students}
                onDeleteStudent={deleteStudent}
                onEditStudent={editStudent}
              />
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 py-5 text-center">
          <p className="text-xs text-slate-400">
            StudentHub © 2026 · Built with React, Tailwind CSS & MongoDB
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
