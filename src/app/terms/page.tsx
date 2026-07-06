import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/legal/legal-page-shell';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Paynis Private Exchange',
};

export default function TermsPage() {
  return (
    <LegalPageShell title="Terms and Conditions" updatedAt="July 6, 2026">
      <p>
        These Terms and Conditions govern access to and use of Paynis Private Exchange, a private platform for crypto
        exchanges to FIAT and FIAT to crypto operated by Paynis PE LLC, registered in the United States and regulated by
        Fintrack.
      </p>
      <p>
        By using Paynis Private Exchange, you confirm that the information you provide is accurate, that you are legally
        permitted to use digital asset and FIAT exchange services in your jurisdiction, and that you will not use the
        platform for prohibited, fraudulent, or unlawful activity.
      </p>
      <p>
        Exchange availability, processing times, supported assets, supported payment methods, limits, and settlement
        options may vary by country, compliance review, network conditions, and liquidity availability. Paynis may
        refuse, pause, or cancel an exchange where required for compliance, risk, or operational reasons.
      </p>
      <p>
        You are responsible for reviewing exchange details before submitting a request, including wallet addresses, bank
        details, recipient information, fees, rates, and any applicable third-party charges. Blockchain transfers may be
        irreversible once submitted to a network.
      </p>
      <p>
        Paynis may update these Terms from time to time. Continued use of the platform after updates means you accept
        the revised Terms. If you do not agree, you should stop using Paynis Private Exchange.
      </p>
    </LegalPageShell>
  );
}
