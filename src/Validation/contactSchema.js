import * as yup from "yup";

export const createContactSchema = (contacts, editingId) => {
  return yup.object({
    firstName: yup.string().trim().required("وارد کردن نام الزامی است."),

    lastName: yup
      .string()
      .trim()
      .required("وارد کردن نام خانوادگی الزامی است."),

    email: yup
      .string()
      .trim()
      .lowercase()
      .email("فرمت ایمیل معتبر نیست.")
      .required("وارد کردن ایمیل الزامی است.")
      .test("unique-email", "این ایمیل قبلاً ثبت شده است.", (value) => {
        if (!value) return true;
        return !contacts.some(
          (contact) =>
            (contact.email ?? "").toLowerCase() === value &&
            String(contact.id) !== String(editingId),
        );
      }),

    phone: yup
      .string()
      .trim()
      .matches(/^09\d{9}$/, {
        message: "شماره تماس باید ۱۱ رقم باشد.",
        excludeEmptyString: true,
      })
      .required("وارد کردن شماره تماس الزامی است."),
  });
};
