import { fireEvent, screen } from '@testing-library/react';
import copy from 'copy-to-clipboard';
import { describe, expect, it, vi } from 'vitest';
import { CopyableEmail } from '../../src/components/CopyableEmail';
import { renderFr } from '../helpers';

// The real library needs a working clipboard/execCommand; the contract under test is the call and the feedback gating.
vi.mock('copy-to-clipboard', () => ({ default: vi.fn(() => true) }));

describe('CopyableEmail', () => {
    it('links the address to a new email', async () => {
        await renderFr(<CopyableEmail email="emma@example.com" />);

        expect(screen.getByRole('link', { name: 'emma@example.com' }).getAttribute('href')).toBe(
            'mailto:emma@example.com',
        );
    });

    it('copies the address on click and confirms', async () => {
        vi.mocked(copy).mockResolvedValue(true);
        await renderFr(<CopyableEmail email="emma@example.com" />);
        fireEvent.click(screen.getByRole('button', { name: "Copier l'adresse" }));

        expect(await screen.findByText('Adresse copiée ✓')).toBeDefined();
        expect(copy).toHaveBeenCalledWith('emma@example.com');
    });

    it('does not show the copied feedback when the copy fails', async () => {
        vi.mocked(copy).mockResolvedValue(false);
        await renderFr(<CopyableEmail email="emma@example.com" />);
        fireEvent.click(screen.getByRole('button', { name: "Copier l'adresse" }));

        await screen.findByText("Copier l'adresse");
        expect(screen.queryByText('Adresse copiée ✓')).toBeNull();
    });
});
