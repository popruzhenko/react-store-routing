import * as yup from "yup"

const cityRegex = /^[a-zA-Zа-яА-ЯёЁ\s'-]+$/;
const zipRegex = /^[0-9\-]{3,10}$/;

export const shippingSchema = yup.object({
    address: yup
        .string()
        .trim()
        .min(5, "Address is too short")
        .max(100, "Address is too long")
        .required("Address is required"),
    apartment: yup
        .string()
        .trim()
        .max(50, "Apartment is too long")
        .optional(),
    city: yup
        .string()
        .trim()
        .min(2, "City must be at least 2 characters")
        .matches(cityRegex, "City can contain only letters")
        .required("City is required"),
    countryOrRegion: yup
        .string()
        .required("Country/Region is required"),
    state: yup
        .string()
        .required("State is required"),
    zip: yup
        .string()
        .trim()
        .matches(zipRegex, "Enter a valid ZIP code")
        .required("ZIP code is required"),
});

export type ShippingFormData = yup.InferType<typeof shippingSchema>