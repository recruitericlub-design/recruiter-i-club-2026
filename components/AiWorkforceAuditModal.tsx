'use client';

import QuotaBookingModal from './QuotaBookingModal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  defaultSource?: string;
}

// Kept for compatibility with older imports. The previous version simulated
// an AI calculation with invented defaults, so it now opens the regular lead
// form with consent and honest next steps.
export default function AiWorkforceAuditModal({ isOpen, onClose, defaultSource = 'direct_modal' }: Props) {
  return <QuotaBookingModal isOpen={isOpen} onClose={onClose} source={defaultSource} />;
}
