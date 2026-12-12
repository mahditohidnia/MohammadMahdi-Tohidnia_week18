import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { createContactSchema } from "../Validation/contactSchema";
import FormField from "./FormField.jsx";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function ContactForm({ initialData, contacts, editingId, onSubmit, onClose }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      ...emptyForm,
      ...initialData,
    },

    resolver: yupResolver(createContactSchema(contacts, editingId)),
  });

  useEffect(() => {
    reset({
      ...emptyForm,
      ...initialData,
    });
  }, [initialData, reset]);

  const submitHandler = (data) => {
    const contactData = {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
    };

    onSubmit(contactData);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-form-title"
      onMouseDown={onClose}
    >
      <div
        className="modal form-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <span className="modal-icon">✎</span>

            <h2 id="contact-form-title">
              {editingId ? "ویرایش مخاطب" : "افزودن مخاطب جدید"}
            </h2>

            <p>اطلاعات مخاطب را وارد کنید.</p>
          </div>

          <button type="button" className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(submitHandler)} noValidate>
          <FormField
            id="firstName"
            label="نام"
            placeholder="مثلاً محمد"
            error={errors.firstName?.message}
            {...register("firstName")}
          />

          <FormField
            id="lastName"
            label="نام خانوادگی"
            placeholder="مثلاً احمدی"
            error={errors.lastName?.message}
            {...register("lastName")}
          />

          <FormField
            id="email"
            label="ایمیل"
            type="email"
            dir="ltr"
            placeholder="example@gmail.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <FormField
            id="phone"
            label="شماره تماس"
            type="tel"
            dir="ltr"
            placeholder="09123456789"
            error={errors.phone?.message}
            {...register("phone")}
          />

          <div className="form-buttons">
            <button type="button" className="cancel-button" onClick={onClose}>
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
