import { CONTACT } from "@/shared/contact";

export default function Topbar() {
    return (
        <div className="topbar container-2200 d-none d-md-block bg-neutral-900 changeless mx-lg-3 mx-2">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center gap-3">
                            <div className="date">
                                <p className="fz-font-label text-white my-0">
                                    Muhammad Waqas — AI Automation Engineer &amp; Vibe Coding Specialist
                                </p>
                            </div>
                            <div className="d-flex align-items-center gap-4 topbar-links">
                                <a href={CONTACT.phoneHref} className="fz-font-label text-white fw-500">
                                    <span>{CONTACT.phone}</span>
                                </a>
                                <a
                                    href={CONTACT.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="fz-font-label text-white fw-500"
                                >
                                    <span>WhatsApp</span>
                                </a>
                                <a href={CONTACT.emailHref} className="fz-font-body text-white fw-500">
                                    <span>{CONTACT.email}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
