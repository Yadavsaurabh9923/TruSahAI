"use client"

import { useState } from "react"

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        location: "",
        businessName: "",
        message: "",
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log(formData)
        alert("Thank you! We will contact you soon.")
    }

    return (
        <section className="px-6 py-20 bg-background transition-colors duration-300">
            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <div className="mb-12 mt-6 text-center">
                    <h1 className="text-3xl sm:text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap">
                        Register Your Interest
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        We’d love to connect with you. Fill the form below and our team will reach out to you.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-12">

                    {/* Row 1 */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <label className="block mb-3 text-sm font-semibold text-foreground">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="w-full border-b border-neutral-300 dark:border-neutral-700
        bg-transparent
        text-neutral-900 dark:text-neutral-100
        placeholder-neutral-400 dark:placeholder-neutral-500
        py-3
        focus:border-neutral-900 dark:focus:border-neutral-100
        focus:outline-none
        transition duration-200"
                            />
                        </div>

                        <div>
                            <label className="block mb-3 text-sm font-semibold text-foreground">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full border-b border-neutral-300 dark:border-neutral-700
        bg-transparent
        text-neutral-900 dark:text-neutral-100
        placeholder-neutral-400 dark:placeholder-neutral-500
        py-3
        focus:border-neutral-900 dark:focus:border-neutral-100
        focus:outline-none
        transition duration-200"
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <label className="block mb-3 text-sm font-semibold text-foreground">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                className="w-full border-b border-neutral-300 dark:border-neutral-700
        bg-transparent
        text-neutral-900 dark:text-neutral-100
        placeholder-neutral-400 dark:placeholder-neutral-500
        py-3
        focus:border-neutral-900 dark:focus:border-neutral-100
        focus:outline-none
        transition duration-200"
                            />
                        </div>

                        <div>
                            <label className="block mb-3 text-sm font-semibold text-foreground">
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="City / State"
                                className="w-full border-b border-neutral-300 dark:border-neutral-700
        bg-transparent
        text-neutral-900 dark:text-neutral-100
        placeholder-neutral-400 dark:placeholder-neutral-500
        py-3
        focus:border-neutral-900 dark:focus:border-neutral-100
        focus:outline-none
        transition duration-200"
                            />
                        </div>
                    </div>

                    {/* Business Name */}
                    <div>
                        <label className="block mb-3 text-sm font-semibold text-foreground">
                            Business Name
                        </label>
                        <input
                            type="text"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleChange}
                            placeholder="Enter your business name"
                            className="w-full border-b border-neutral-300 dark:border-neutral-700
      bg-transparent
      text-neutral-900 dark:text-neutral-100
      placeholder-neutral-400 dark:placeholder-neutral-500
      py-3
      focus:border-neutral-900 dark:focus:border-neutral-100
      focus:outline-none
      transition duration-200"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block mb-3 text-sm font-semibold text-foreground">
                            Message
                        </label>
                        <textarea
                            name="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your requirements..."
                            className="w-full border-b border-neutral-300 dark:border-neutral-700
      bg-transparent
      text-neutral-900 dark:text-neutral-100
      placeholder-neutral-400 dark:placeholder-neutral-500
      py-3
      focus:border-neutral-900 dark:focus:border-neutral-100
      focus:outline-none
      transition duration-200 resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4 text-center">
                        <button
                            type="submit"
                            className="px-12 py-3 bg-neutral-900 dark:bg-neutral-100
      text-white dark:text-neutral-900
      font-semibold rounded-full
      hover:opacity-90 transition duration-300"
                        >
                            Submit
                        </button>
                    </div>

                </form>
            </div>
        </section>
    )
}