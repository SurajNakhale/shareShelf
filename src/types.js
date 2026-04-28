import z from "zod";


export const SignupSchema = z.object({
    name: z.string().min(2).max(30),
    email: z.string().email(),
    password: z.string()
})


export const SigninSchema = z.object({
    email: z.string().email(),
    password: z.string()
})

export const householdSchema = z.object({
    name: z.string()
})

export const itemSchema = z.object({
    name: z.string(),
    category: z.string(),
    status: z.string(),
    quantity: z.number(),
    expiryDate: z.date().default(() => 
        new Date(Date.now() + 3* 24 * 60 * 60 * 1000)
    )
})