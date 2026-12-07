
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Calendar,
  BookOpen,
  Phone,
  UserPlus,
  Save,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

const API_URL = "https://student-management-system-u94w.onrender.com/api/students";

const StudentForm = ({
  onAddStudent,
  editingStudent,
  onUpdateStudent,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [phone, setPhone] = useState("");

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name || "");
      setEmail(editingStudent.email || "");
      setAge(editingStudent.age?.toString() || "");
      setCourse(editingStudent.course || "");
      setPhone(editingStudent.phone || "");
    } else {
      resetForm();
    }

    setErrors({});
    setFormError("");
  }, [editingStudent]);

  // Reset form
  const resetForm = () => {
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setPhone("");
    setErrors({});
    setFormError("");
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Student name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!age) {
      newErrors.age = "Age is required";
    } else if (
      !Number.isInteger(Number(age)) ||
      Number(age) < 1 ||
      Number(age) > 999
    ) {
      newErrors.age = "Enter a valid age";
    }

    if (!course.trim()) {
      newErrors.course = "Course is required";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(phone.trim())) {
      newErrors.phone = "Enter a 10-digit phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");

    if (!validateForm()) return;

    const studentData = {
      name: name.trim(),
      email: email.trim(),
      age: Number(age),
      course: course.trim(),
      phone: phone.trim(),
    };

    setSubmitting(true);

    try {
      if (editingStudent) {
        const response = await fetch(
          `${API_URL}/${editingStudent._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(studentData),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to update student");
        }

        onUpdateStudent({
          ...editingStudent,
          ...studentData,
        });
      } else {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(studentData),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to add student");
        }

        onAddStudent(studentData, data.studentId);
        resetForm();
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormError(error.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // Reusable input styling
  const inputClass = (field) =>
    `w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
      errors[field]
        ? "border-red-300 focus:border-red-400 focus:ring-red-100"
        : "border-slate-200 focus:border-blue-500 focus:ring-blue-50"
    }`;

  // Reusable input component
  const renderInput = ({
    label,
    field,
    value,
    onChange,
    placeholder,
    icon: Icon,
    type = "text",
    min,
    max,
  }) => (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        <Icon
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type={type}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass(field)}
        />
      </div>

      {errors[field] && (
        <p className="mt-1.5 text-xs font-medium text-red-500">
          {errors[field]}
        </p>
      )}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Form Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200">
            {editingStudent ? (
              <Save size={21} />
            ) : (
              <UserPlus size={21} />
            )}
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editingStudent ? "Update Student" : "Add New Student"}
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              {editingStudent
                ? "Modify the student's information"
                : "Enter student details to register"}
            </p>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="space-y-5 p-6">

        {formError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {formError}
          </div>
        )}

        {renderInput({
          label: "Full Name",
          field: "name",
          value: name,
          onChange: setName,
          placeholder: "Enter student's full name",
          icon: User,
        })}

        {renderInput({
          label: "Email Address",
          field: "email",
          value: email,
          onChange: setEmail,
          placeholder: "student@example.com",
          icon: Mail,
          type: "email",
        })}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {renderInput({
            label: "Age",
            field: "age",
            value: age,
            onChange: setAge,
            placeholder: "Enter age",
            icon: Calendar,
            type: "number",
            min: 1,
            max: 999,
          })}

          {renderInput({
            label: "Course",
            field: "course",
            value: course,
            onChange: setCourse,
            placeholder: "e.g. B-Tech",
            icon: BookOpen,
          })}
        </div>

        {renderInput({
          label: "Phone Number",
          field: "phone",
          value: phone,
          onChange: setPhone,
          placeholder: "10-digit phone number",
          icon: Phone,
          type: "tel",
        })}

        {/* Buttons */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
          <button
            type="submit"
            disabled={submitting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Please wait...
              </>
            ) : editingStudent ? (
              <>
                <Save size={18} />
                Update Student
              </>
            ) : (
              <>
                <UserPlus size={18} />
                Add Student
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RotateCcw size={16} />
            Clear
          </button>
        </div>

      </form>
    </div>
  );
};

export default StudentForm;
