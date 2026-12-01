import { CONTACT, WHATSAPP_ICON_PATH } from "@/shared/contact";

type Props = {
    className?: string;
    light?: boolean;
};

export default function ContactButtons({ className = "", light = false }: Props) {
    const tone = light ? "contact-btn--light" : "contact-btn--dark";
    return (
        <div className={`contact-btns ${className}`.trim()}>
            <a
                className={`contact-btn contact-btn--whatsapp ${tone}`}
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={WHATSAPP_ICON_PATH} />
                </svg>
                Chat on WhatsApp
            </a>
            <a className={`contact-btn ${tone}`} href={CONTACT.emailHref}>
                Send an email
            </a>
            <a className={`contact-btn ${tone}`} href={CONTACT.upworkHref} target="_blank" rel="noopener noreferrer">
                Hire me on Upwork
            </a>
        </div>
    );
}
