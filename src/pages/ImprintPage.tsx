import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LegalPage, LegalSection, ValueOr } from '../components/LegalPage';
import { LEGAL, LEGAL_UPDATED } from '../data/legalData';
import { COMPANY } from '../data/siteData';

const { registeredAddress: address } = COMPANY;
const { email, phone } = COMPANY.contact as Record<'email' | 'phone', string>;

function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mt-5 max-w-[68ch]">
      {rows.map(([term, value]) => (
        <div key={term} className="grid gap-x-6 gap-y-1 border-t border-line py-4 last:border-b sm:grid-cols-[13rem_1fr]">
          <dt className="text-ink-muted">{term}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: 'company',
    title: 'Company',
    body: (
      <Details
        rows={[
          ['Legal name', COMPANY.legalName],
          ['Trading as', COMPANY.brandName],
          ['Legal form', 'Private limited company (India)'],
          [
            'Registered office',
            <address key="address" className="not-italic">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.cityStatePin}
              <br />
              {address.country}
            </address>,
          ],
          ['Represented by', <ValueOr key="directors" value={LEGAL.directors} missing="name of director(s)" />],
        ]}
      />
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <Details
        rows={[
          ['Email', <ValueOr key="email" value={email} missing="official company email" href={`mailto:${email}`} />],
          [
            'Phone',
            <ValueOr key="phone" value={phone} missing="official phone number" href={`tel:${phone.replace(/[^+\d]/g, '')}`} />,
          ],
          ['Contact form', <Link key="form" to="/contact">Send us a message</Link>],
        ]}
      />
    ),
  },
  {
    id: 'registration',
    title: 'Registration',
    body: (
      <Details
        rows={[
          ['Date of incorporation', COMPANY.incorporationDate],
          ['Registered with', COMPANY.registrationAuthority],
          ['Corporate Identity Number', <ValueOr key="cin" value={LEGAL.cin} missing="CIN" />],
          ['GST identification number', <ValueOr key="gstin" value={LEGAL.gstin} missing="GSTIN" />],
        ]}
      />
    ),
  },
  {
    id: 'content',
    title: 'Responsible for content',
    body: (
      <p>
        <ValueOr value={LEGAL.contentResponsible} missing="name of person responsible for content" />, at the
        registered office above.
      </p>
    ),
  },
  {
    id: 'notices',
    title: 'Links and copyright',
    body: (
      <>
        <p>
          We are responsible for our own content on this website. The operators of linked websites are
          responsible for theirs. If you tell us about an unlawful link, we will review and remove it.
        </p>
        <p>
          Text, design and graphics on this website are protected by copyright. See our{' '}
          <Link to="/terms-and-conditions">Terms and Conditions</Link> and{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
];

export function ImprintPage() {
  return (
    <LegalPage
      title="Imprint"
      lead="Company, registration and contact details for the operator of this website."
      description="Imprint of AZIWA INFOSYSTEMS (Aziwa Infosystems Private Limited), Chennai: company, registration and contact details."
      path="/imprint"
      updated={LEGAL_UPDATED}
      sections={SECTIONS}
    />
  );
}
