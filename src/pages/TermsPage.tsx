import { Link } from 'react-router-dom';
import { LegalPage, LegalSection, ValueOr } from '../components/LegalPage';
import { LEGAL_UPDATED } from '../data/legalData';
import { COMPANY } from '../data/siteData';

const { email } = COMPANY.contact;

const SECTIONS: LegalSection[] = [
  {
    id: 'about-these-terms',
    title: 'About these terms',
    body: (
      <>
        <p>
          These terms apply to your use of {COMPANY.domainLabel}, operated by{' '}
          <strong>{COMPANY.legalName}</strong> (“AZIWA INFOSYSTEMS”, “we”, “us”). By using the website you
          accept them. If you do not agree, please do not use the website.
        </p>
        <p>
          If you use the website for an organisation, you confirm that you may accept these terms on its
          behalf.
        </p>
      </>
    ),
  },
  {
    id: 'products-and-services',
    title: 'Our products and services',
    body: (
      <>
        <p>
          The website gives general information about our products and services. Product screens are
          illustrations with sample data. Features and availability may change.
        </p>
        <p>
          Nothing on the website is a binding offer. Software licences, development work and support are
          covered by a separate written agreement, which takes priority over these terms.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    body: (
      <>
        <p>When you use the website, you must not:</p>
        <ul>
          <li>break any law or infringe anyone’s rights</li>
          <li>try to gain unauthorised access to the website, its server or its data</li>
          <li>send malware, spam or automated form submissions</li>
          <li>disrupt the website or place an unreasonable load on it</li>
          <li>impersonate another person or submit false information</li>
        </ul>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    body: (
      <p>
        We or our licensors own the website’s text, design, graphics, logos and software. You may view and
        print pages for your own business use. Any other copying, publication or commercial use needs our
        written permission.
      </p>
    ),
  },
  {
    id: 'your-enquiries',
    title: 'Information you send us',
    body: (
      <p>
        Please make sure the information you send is accurate and that you are allowed to share it. Do not
        send confidential material through the contact form before we have agreed confidentiality in
        writing. Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle personal data.
      </p>
    ),
  },
  {
    id: 'external-links',
    title: 'Links to other websites',
    body: (
      <p>
        We may link to websites run by others. We do not control them and are not responsible for their
        content or privacy practices.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Accuracy and availability',
    body: (
      <p>
        We take care to keep the website accurate and available, but provide it “as is” and cannot promise
        that it will always be complete, up to date or free from interruption. Please confirm important
        details with us before relying on them.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Liability',
    body: (
      <>
        <p>
          To the extent the law allows, we are not liable for indirect or consequential loss, or for loss of
          profit, business or data, arising from use of this website.
        </p>
        <p>
          Nothing in these terms excludes liability that cannot be excluded by law, including liability for
          fraud or wilful misconduct.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of India, and the courts in Chennai, Tamil Nadu have
        jurisdiction. Mandatory consumer protection rights in your country of residence are not affected.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these terms. The version published here applies each time you use the website. If one
        provision is found to be invalid, the rest remain in force.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Questions about these terms? Email{' '}
        <ValueOr value={email} missing="official company email" href={`mailto:${email}`} /> or use our{' '}
        <Link to="/contact?subject=Terms%20and%20Conditions">contact form</Link>.
      </p>
    ),
  },
];

export function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      lead="The rules for using this website and the information we publish on it."
      description="Terms and Conditions for using the AZIWA INFOSYSTEMS website, including acceptable use, intellectual property, liability and governing law."
      path="/terms-and-conditions"
      updated={LEGAL_UPDATED}
      sections={SECTIONS}
    />
  );
}
