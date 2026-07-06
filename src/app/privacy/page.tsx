import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Paynis Private Exchange',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-8 py-16 text-primary">
      <h1 className="text-4xl font-medium tracking-[-0.8px]">Privacy Policy</h1>
      <p className="mt-4 text-muted-foreground">Last updated: July 6, 2026</p>
      <div className="mt-10 space-y-6 text-base leading-7 text-muted-foreground">
        <p>
          This Privacy Policy explains how Paynis PE LLC collects, uses, stores, and protects information when you use
          Paynis Private Exchange, our private crypto-to-FIAT and FIAT-to-crypto exchange platform.
        </p>
        <p>
          We may collect account details, contact information, identity and compliance information, transaction details,
          wallet addresses, payment information, device data, and communications that you provide or generate while
          using the platform.
        </p>
        <p>
          We use this information to provide exchange services, verify eligibility, satisfy compliance obligations,
          prevent fraud and abuse, process transactions, respond to support requests, improve the platform, and maintain
          security.
        </p>
        <p>
          We may share information with service providers, liquidity partners, compliance vendors, financial partners,
          regulators, and law enforcement where necessary to operate Paynis Private Exchange, meet legal obligations, or
          protect users and the platform.
        </p>
        <p>
          We apply reasonable administrative, technical, and organizational safeguards to protect information. You may
          contact Paynis to request access, correction, or deletion of your personal information, subject to compliance,
          legal, and recordkeeping requirements.
        </p>
      </div>
    </main>
  );
}
