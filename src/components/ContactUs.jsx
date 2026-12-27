import { memo, useState, useRef } from 'react';
import emailjs from "@emailjs/browser";
import "./ContactUs.css";


const ContactUs = () => {
    const form = useRef(null);

    const [isValid, setIsValid] = useState(false);
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState("");

    // Validate form
    const validateForm = () => {

        if (!form.current) return;

        const fields = new FormData(form.current);

        const allFilled = ["name", "email", "subject", "message"]
            .every(field => fields.get(field)?.trim());

        setIsValid(
            form.current.checkValidity() && allFilled
        );
    };

    // Send message using EmailJS
    const sendEmail = async (e) => {

        e.preventDefault();

        if (!isValid || sending) return;

        setSending(true);
        setStatus("");

        try {

            await emailjs.sendForm(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                form.current,
                {
                    publicKey: "YOUR_PUBLIC_KEY"
                }
            );

            setStatus("Your message was sent successfully!");

            form.current.reset();
            setIsValid(false);

        } catch (error) {

            console.error(error);

            setStatus("Unable to send message. Please try again.");

        } finally {

            setSending(false);
        }
    };

    return (
        <section className="contact-section">
            <div className="contact-container">

                <h1>Contact Us</h1>

                <p>
                    Have a project in mind? Let's work together
                    to bring your ideas to life.
                </p>

                <form
                    ref={form}
                    onChange={validateForm}
                    onSubmit={sendEmail}
                    className="contact-form"
                >

                    <label htmlFor="name">Full Name</label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                    />

                    <label htmlFor="email">Email Address</label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email address"
                        required
                    />

                    <label htmlFor="subject">Subject</label>

                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        placeholder="Enter your subject"
                        required
                    />

                    <label htmlFor="message">Message</label>

                    <textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your project..."
                        rows="6"
                        required
                    />

                    <button
                        type="submit"
                        disabled={!isValid || sending}
                    >
                        {sending ? "Sending..." : "Send Message"}
                    </button>

                    <p className="form-status" role="status">
                        {status}
                    </p>

                </form>
            </div>
        </section>
  );
};

export default memo(ContactUs);