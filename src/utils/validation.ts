import * as Yup from "yup";

export const messageValue1 = {
  name: "",
  subject: "",
  email: "",
  message: "",
  attachmentFile: null,
};

export const messValue = {
  name: "",
  subject: "",
  email: "",
  message: "",
  acceptTerms: false,
};

export const messSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  subject: Yup.string()
    .required("Subject is required")
    .min(2, "Subject must be at least 5 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  message: Yup.string().min(1, "Message must be at least 1 characters"),
  acceptTerms: Yup.boolean()
    .oneOf([true], "You must accept the T&C")
    .required("You must accept the T&C"),
});

export const messageSchema = Yup.object().shape({
  name: Yup.string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters"),

  subject: Yup.string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  message: Yup.string().min(1, "Message must be at least 1 characters"),
});
