import { useTranslation } from 'react-i18next';
import { CopyableEmail } from './components/CopyableEmail';
import { contactPhoto } from './data/photos';
import { BOOKING_EMAIL, EMAIL, LINKS, mailto, SectionTag } from './shared';

// Page 6 of the EPK: the booking call, the email address, the set formats and the press kit download.
export function Contact() {
    const { t } = useTranslation();

    return (
        <section id="contact" className="contact">
            <img
                className="contact__banner"
                src={contactPhoto.photo}
                srcSet={`${contactPhoto.photoSmall} 1200w, ${contactPhoto.photo} ${contactPhoto.width}w`}
                sizes="100vw"
                alt={t(contactPhoto.alt)}
                loading="lazy"
            />
            <div className="section container">
                <SectionTag label={t('contact.tag')} />
                <h2 className="h2 contact__title">{t('contact.title')}</h2>
                <p className="contact__text">{t('contact.text')}</p>

                <div className="contact__body">
                    <ul className="contact__rows">
                        <li>
                            <span className="mono-label">{t('contact.email')}</span>
                            <CopyableEmail email={EMAIL} />
                        </li>
                        <li>
                            <span className="mono-label">{t('contact.booking')}</span>
                            <div className="contact__booking">
                                <a href={LINKS.kulturBooking} target="_blank" rel="noreferrer">
                                    {t('contact.bookingPartner')}
                                </a>
                                <p>{t('contact.bookingContact')}</p>
                                <CopyableEmail email={BOOKING_EMAIL} />
                            </div>
                        </li>
                    </ul>

                    <div className="card contact__formats">
                        <span className="mono-label card__kicker">{t('contact.formatsTitle')}</span>
                        <p>{t('contact.formatsText')}</p>
                    </div>
                </div>

                <div className="contact__links">
                    <a href={mailto(t('contact.pressSubject'))}>
                        <span className="mono-label">{t('contact.press')}</span>
                        <span className="contact__link-title">{t('contact.pressRequest')}</span>
                    </a>
                    <a href="/UNSQWARE-EPK-2027.pdf" download target="_blank" rel="noopener noreferrer">
                        <span className="mono-label">{t('contact.kit')}</span>
                        <span className="contact__link-title">{t('contact.download')}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
