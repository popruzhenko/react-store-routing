import * as yup from 'yup'

const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s'-]+$/;
const phoneRegex = /^\+?[0-9\s\-]{7,15}$/;

export const contactSchema = yup.object({
    firstName: yup
        .string()
        .trim()
        .min(2, "First name must be at least 2 characters")
        .max(50, "First name is too long")
        .matches(nameRegex, "First name can contain only letters")
        .required('First name is required'),
    lastName: yup
        .string()
        .trim()
        .min(2, "Last name must be at least 2 characters")
        .max(50, "Last name is too long")
        .matches(nameRegex, "Last name can contain only letters")
        .required("Last name is required"),
    email: yup
        .string()
        .email('Invalid email format')
        .required('Email is required'),
    phone: yup
        .string()
        .matches(phoneRegex, "Enter a valid phone number")
        .required('Phone number is required'),
})

export type ContactFormData = yup.InferType<typeof contactSchema>