import copy from 'copy-to-clipboard';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CopyFeedbackController } from '../services/CopyFeedbackController';

type CopyableEmailProps = { email: string };

// A mailto link next to a "copy the address" button with its own temporary confirmation.
export function CopyableEmail({ email }: CopyableEmailProps) {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);
    const feedback = useMemo(() => new CopyFeedbackController(setCopied), []);

    useEffect(() => () => feedback.dispose(), [feedback]);

    // The confirmation only shows on an actual copy: copy-to-clipboard resolves false when every strategy failed.
    async function handleCopy() {
        if (await copy(email)) {
            feedback.confirm();
        }
    }

    return (
        <span className="contact__email">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" className="contact__copy" onClick={handleCopy} aria-live="polite">
                <span className="icon icon--copy" aria-hidden="true" />
                {copied ? t('contact.copied') : t('contact.copy')}
            </button>
        </span>
    );
}
