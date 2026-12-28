import { memo, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./ContactUs.css";

const ContactUs = () => {

    // =====================================
    // Form Reference and State
    // =====================================

    const form = useRef(null);

    const [isValid, setIsValid] = useState(false);
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState("");

    // =====================================
    // EmailJS Configuration
    // =====================================

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // =====================================
    // Validate Form
    // =====================================

    const validateForm = () => {

        if (!form.current) return;

        const fields = new FormData(form.current);

        const allFilled = ["name", "email", "subject", "message"]
            .every(field => fields.get(field)?.trim());

        setIsValid(
            form.current.checkValidity() && allFilled
        );
    };

    // =====================================
    // Send Message Using EmailJS
    // =====================================

    const sendEmail = async (e) => {

        e.preventDefault();

        if (!isValid || sending) return;

        setSending(true);
        setStatus("");

        try {

            // Verify EmailJS credentials

            console.log("Service ID:", serviceID);
            console.log("Template ID:", templateID);
            console.log("Public Key Loaded:", Boolean(publicKey));

            if (!serviceID || !templateID || !publicKey) {
                throw new Error(
                    "Missing EmailJS environment variables."
                );
            }

            // Send customer message

            const response = await emailjs.sendForm(
                serviceID,
                templateID,
                form.current,
                {
                    publicKey: publicKey
                }
            );

            // Successful response

            console.log("EmailJS Success:", response);

            setStatus("Your message was sent successfully!");

            // Reset form

            form.current.reset();
            setIsValid(false);

        } catch (error) {

            // Display error details

            console.error("EmailJS Error:", error);
            console.error("Error Status:", error.status);
            console.error(
                "Error Details:",
                error.text || error.message
            );

            setStatus(
                "Unable to send message. Please try again."
            );

        } finally {

            setSending(false);
        }
    };

    // =====================================
    // Contact Us Section
    // =====================================

    return (
        <section className="contact-section">
            <div className="contact-container">

                {/* Contact Header */}

                <h1>Contact Us</h1>

                <p>
                    Have a project in mind? Let's work together
                    to bring your ideas to life.
                </p>

                {/* Contact Form */}

                <form
                    ref={form}
                    onChange={validateForm}
                    onSubmit={sendEmail}
                    className="contact-form"
                >

                    {/* Full Name */}

                    <label htmlFor="name">Full Name</label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                    />

                    {/* Email Address */}

                    <label htmlFor="email">Email Address</label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email address"
                        required
                    />

                    {/* Subject */}

                    <label htmlFor="subject">Subject</label>

                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        placeholder="Enter your subject"
                        required
                    />

                    {/* Message */}

                    <label htmlFor="message">Message</label>

                    <textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your project..."
                        rows="6"
                        required
                    />

                    {/* Submit Button */}

                    <button
                        type="submit"
                        disabled={!isValid || sending}
                    >
                        {sending ? "Sending..." : "Send Message"}
                    </button>

                    {/* Form Status */}

                    <p className="form-status" role="status">
                        {status}
                    </p>

                </form>

            </div>
        </section>
    );
};

export default memo(ContactUs);