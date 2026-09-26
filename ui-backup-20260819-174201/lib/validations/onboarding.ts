import { z } from "zod";

export const onboardingStep1Schema = z.object({
  businessName: z.string().min(2, "Business name is required."),
  businessType: z.enum(["individual", "partnership", "pvt_ltd", "proprietorship"], {
    required_error: "Please choose your business type.",
  }),
  gst: z
    .string()
    .optional()
    .refine((val) => !val || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(val), {
      message: "Invalid GST number format.",
    }),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
});

export const onboardingStep2Schema = z.object({
  meesho: z.boolean(),
  amazon: z.boolean(),
  flipkart: z.boolean(),
}).refine((d) => d.meesho || d.amazon || d.flipkart, {
  message: "Select at least one marketplace.",
  path: ["meesho"],
});

export const onboardingStep3Schema = z.object({
  catalogSize: z.enum(["1-50", "51-500", "500+"], { required_error: "Catalog size is required." }),
  monthlyOrders: z.enum(["<100", "100-1000", "1000-10000", "10000+"], {
    required_error: "Monthly order range is required.",
  }),
  primaryGoal: z.enum(["grow_sales", "reduce_returns", "improve_listing", "automate_ops"], {
    required_error: "Choose your primary goal.",
  }),
});

export type OnboardingStep1Values = z.infer<typeof onboardingStep1Schema>;
export type OnboardingStep2Values = z.infer<typeof onboardingStep2Schema>;
export type OnboardingStep3Values = z.infer<typeof onboardingStep3Schema>;

