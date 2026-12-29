import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LegalPage, LegalSection } from '../components/LegalPage';
import { LEGAL, LEGAL_UPDATED } from '../data/legalData';
import { COMPANY } from '../data/siteData';

const { registeredAddress: address } = COMPANY;
const { email, phone } = COMPANY.contact as Record<'email' | 'phone', string>;

function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mt-5 max-w-[68ch]">
      {rows.filter(([, value]) => value).map(([term, value]) => (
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
          ['Represented by', LEGAL.directors],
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
          ['Email', email && <a key="email" href={`mailto:${email}`}>{email}</a>],
          [
            'Phone',
            phone && <a key="phone" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>,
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
          ['Corporate Identity Number', LEGAL.cin],
          ['GST identification number', LEGAL.gstin],
        ]}
      />
    ),
  },
  {
    id: 'content',
    title: 'Responsible for content',
    body: (
      <p>
        {LEGAL.contentResponsible || COMPANY.legalName}, at the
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
