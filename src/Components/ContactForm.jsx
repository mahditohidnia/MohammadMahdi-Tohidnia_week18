
import { useState } from "react";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function ContactForm({
  initialData,
  contacts,
  editingId,
  onSubmit,
  onClose,
}) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "وارد کردن نام الزامی است.";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "وارد کردن نام خانوادگی الزامی است.";
    }

    if (!form.email.trim()) {
      newErrors.email = "وارد کردن ایمیل الزامی است.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "فرمت ایمیل معتبر نیست.";
    } else if (
      contacts.some(
        (contact) =>
          contact.email.toLowerCase() ===
            form.email.trim().toLowerCase() &&
          contact.id !== editingId
      )
    ) {
      newErrors.email = "این ایمیل قبلاً ثبت شده است.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "وارد کردن شماره تماس الزامی است.";
    } else if (!/^09\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "شماره تماس باید ۱۱ رقم باشد.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="modal form-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <span className="modal-icon">✎</span>

            <h2>
              {editingId ? "ویرایش مخاطب" : "افزودن مخاطب جدید"}
            </h2>

            <p>اطلاعات مخاطب را وارد کنید.</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="firstName">نام</label>

            <input
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="مثلاً محمد"
            />

            {errors.firstName && (
              <small className="error">{errors.firstName}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">نام خانوادگی</label>

            <input
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="مثلاً احمدی"
            />

            {errors.lastName && (
              <small className="error">{errors.lastName}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">ایمیل</label>

            <input
              id="email"
              name="email"
              type="email"
              dir="ltr"
              value={form.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
            />

            {errors.email && (
              <small className="error">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">شماره تماس</label>

            <input
              id="phone"
              name="phone"
              type="tel"
              dir="ltr"
              value={form.phone}
              onChange={handleChange}
              placeholder="09123456789"
            />

            {errors.phone && (
              <small className="error">{errors.phone}</small>
            )}
          </div>

          <div className="form-buttons">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              انصراف
            </button>

            <button type="submit" className="submit-button">
              ادامه
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
