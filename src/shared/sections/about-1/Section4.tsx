import RevealText from "@/shared/effects/RevealText";
import ContactButtons from "@/shared/elements/ContactButtons";
import { CONTACT, WHATSAPP_ICON_PATH } from "@/shared/contact";

// About 1 Section 4 - Contact Us / Get in touch

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const SCROLL_ROTATE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M53.5715 0H46.4286V41.3778L17.17 12.1193L12.1193 17.17L41.3778 46.4286H0V53.5715H41.3778L12.1193 82.83L17.17 87.8805L46.4286 58.622V100H53.5715V58.622L82.83 87.8805L87.8805 82.83L58.622 53.5715H100V46.4286H58.622L87.8805 17.17L82.83 12.1193L53.5715 41.3778V0Z"
            fill="currentColor"
        />
    </svg>
);

const OFFICE_ICON_1 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 40V20H0L20 0L40 20V40H20Z" fill="currentColor" />
        <path d="M0 20L20 40H0V20Z" fill="currentColor" />
    </svg>
);

const OFFICE_ICON_2 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 20V10L30 0H40V10L30 20H20Z" fill="currentColor" />
        <path d="M20 30V20H10L20 10L10 0H0V20H10L0 30V40H10L20 30Z" fill="currentColor" />
        <path d="M20 30L30 40H40V20H30L20 30Z" fill="currentColor" />
    </svg>
);

const SOCIAL_ITEMS = [
    {
        label: "WhatsApp",
        href: CONTACT.whatsappHref,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d={WHATSAPP_ICON_PATH} fill="currentColor" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/muhammad-waqas-ai-automation",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                    fill="currentColor"
                />
            </svg>
        ),
    },
    {
        label: "GitHub",
        href: "https://github.com/MuhammadWaqas-AIEngineer",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                    fill="currentColor"
                />
            </svg>
        ),
    },
    {
        label: "Upwork",
        href: "https://www.upwork.com/freelancers/~01b13476cc8b6884d4",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden>
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.731 7.649c-.849 2.183-2.062 3.838-3.21 3.838-1.227 0-1.956-1.17-1.956-3.108 0-3.063 1.551-5.217 3.757-5.217 1.354 0 2.469.918 3.104 2.426l-1.695 2.061zm1.885-7.649C11.954 0 9.773 1.98 8.74 4.908 8.12 3.254 7.073 2.156 5.67 2.156c-.374 0-.76.066-1.155.197C5.263.93 5.91.344 6.83.163L6.495 0C3.204.386 1.075 3.254 1.075 7.38c0 2.829 1.383 4.647 3.604 4.647 1.66 0 3.026-1.065 3.887-3.02.425 1.93 1.555 3.02 3.109 3.02 1.82 0 3.327-1.386 4.325-3.964V16h2V0h-3.384z"
                    fill="currentColor"
                />
            </svg>
        ),
    },
];

const EMAIL = "muhammadwaqas56762@gmail.com";

const OFFICES = [
    {
        icon: OFFICE_ICON_1,
        title: "Email & phone",
        lines: [
            { label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
            { label: "Phone", text: CONTACT.phone, href: CONTACT.phoneHref },
            { label: "WhatsApp", text: "Chat on WhatsApp", href: CONTACT.whatsappHref },
        ],
    },
    {
        icon: OFFICE_ICON_2,
        title: "Work with me",
        lines: [
            {
                label: "Upwork",
                text: "View my Upwork profile",
                href: "https://www.upwork.com/freelancers/~01b13476cc8b6884d4",
            },
        ],
    },
];

function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Project inquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Section4({ classList = "" }: { classList?: string }) {
    return (
        <section className={`sec-4-about pt-120 pb-120 ${classList}`.trim()}>
            <div className="container">
                <div className="row g-4 align-items-end mb-50">
                    <div className="col-lg-6">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">Contact</span>
                                <span className="text-2">Contact</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h1 className="alt-section-title fz-ds-1 lh-1 fw-500 mb-30 reveal-text mb-0">
                            <RevealText>Get in touch</RevealText>
                        </h1>
                    </div>
                    <div className="col-xxl-4 col-lg-6 col-md-8 ms-lg-auto text-lg-end">
                        <div className="scroll-rotate d-lg-inline-block d-none">{SCROLL_ROTATE_SVG}</div>
                        <p className="fz-font-lg pt-lg-4 mb-0">
                            Tell me about the process you want to automate <br />
                            or the AI tool you want to build.
                        </p>
                        <ContactButtons light className="justify-content-lg-end mt-4" />
                    </div>
                </div>

                <div className="row">
                    <div className="col-xxl-4 col-lg-5">
                        <div className="row g-4">
                            {OFFICES.map((office, i) => (
                                <div key={i} className="col-lg-12 col-md-6">
                                    <div className={`d-flex gap-4 ${i === 1 ? "pt-lg-5" : ""}`}>
                                        <div className="icon">{office.icon}</div>
                                        <div>
                                            <h6 className="fw-600">{office.title}</h6>
                                            <div className="d-flex flex-wrap gap-md-5 gap-4">
                                                <span className="fz-font-md neutral-500">
                                                    {office.lines.map((line, j) => (
                                                        <span key={j} className="d-block">
                                                            {line.label}:{" "}
                                                            <span className="neutral-900">
                                                                <a
                                                                    href={line.href}
                                                                    {...(line.href.startsWith("http")
                                                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                                                        : {})}
                                                                >
                                                                    {line.text}
                                                                </a>
                                                            </span>
                                                        </span>
                                                    ))}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="row">
                            <div className="col-xxl-6 col-lg-8 mx-auto">
                                <ul className="at-social-list list-unstyled d-flex flex-wrap gap-md-4 gap-3 pt-50">
                                    {SOCIAL_ITEMS.map((item, i) => (
                                        <li key={i}>
                                            <a
                                                href={item.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="at-social__link d-flex align-items-center gap-2"
                                                aria-label={item.label}
                                            >
                                                {item.icon}
                                                <span className="fw-500">{item.label}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="col-lg-3 col-md-4" />
                        </div>
                    </div>
                    <div className="col-xxl-8 col-lg-7 ms-auto pt-lg-0 pt-30">
                        <form className="sec-4-about-form" onSubmit={handleSubmit}>
                            <div className="sec-4-about-form__field">
                                <input
                                    type="text"
                                    className="sec-4-about-form__input"
                                    name="name"
                                    placeholder="Your name *"
                                    required
                                    aria-label="Your name"
                                />
                            </div>
                            <div className="sec-4-about-form__field">
                                <input
                                    type="email"
                                    className="sec-4-about-form__input"
                                    name="email"
                                    placeholder="Your email *"
                                    required
                                    aria-label="Your email"
                                />
                            </div>
                            <div className="sec-4-about-form__field">
                                <textarea
                                    className="sec-4-about-form__input sec-4-about-form__textarea"
                                    name="message"
                                    placeholder="Your message *"
                                    rows={5}
                                    required
                                    aria-label="Your message"
                                />
                            </div>
                            <div className="sec-4-about-form__actions">
                                <button type="submit" className="sec-4-about-form__btn at-btn">
                                    <span>
                                        <span className="text-1 text-capitalize">Send Message</span>
                                        <span className="text-2 text-capitalize">Send Message</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </button>
                            </div>
                            <p className="sec-4-about-form__disclaimer">
                                Sending opens your email app with this message ready to go.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
