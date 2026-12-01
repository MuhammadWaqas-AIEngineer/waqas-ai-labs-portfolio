import RevealText from "@/shared/effects/RevealText";
import ContactButtons from "@/shared/elements/ContactButtons";
import { CONTACT } from "@/shared/contact";

export default function SectionCta() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30 pb-30">
            <section className="home-cta rounded-5 mx-lg-3 mx-2 p-relative fix">
                <div className="container p-relative z-1">
                    <div className="row justify-content-center text-center">
                        <div className="col-xl-8 col-lg-10">
                            <span className="home-cta__eyebrow">Let&apos;s work together</span>
                            <h2 className="home-cta__title reveal-text text-white">
                                <RevealText>Tell me what slows your team down. I&apos;ll automate it.</RevealText>
                            </h2>
                            <p className="home-cta__text">
                                Message me on WhatsApp for the quickest reply, or reach out by email or Upwork.
                            </p>
                            <ContactButtons className="justify-content-center" />
                            <p className="home-cta__phone">
                                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                                <span aria-hidden="true"> · </span>
                                <a href={CONTACT.emailHref}>{CONTACT.email}</a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
