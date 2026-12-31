import { Link } from 'react-router-dom';
import { LegalPage, LegalSection } from '../components/LegalPage';
import { LEGAL } from '../data/legalData';
import { COMPANY } from '../data/siteData';

const privacyAddress = LEGAL.privacyEmail || COMPANY.contact.email;
const privacyEmail = <a href={`mailto:${privacyAddress}`}>{privacyAddress}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who is responsible for your data',
    body: (
      <>
        <p>
          <strong>{COMPANY.legalName}</strong> (“AZIWA INFOSYSTEMS”, “we”, “us”) runs this website and
          decides how the personal data described here is used.
        </p>
        <p>{COMPANY.registeredAddress.full}</p>
        <p>Privacy contact: {privacyEmail}</p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    body: (
      <>
        <p>
          <strong>Details you send us.</strong> When you use the contact form we receive your name, email
          address, phone number, subject and message. Your company name is optional. The date and time of
          your enquiry are recorded as well.
        </p>
        <p>
          <strong>Technical data.</strong> Your browser sends your IP address with every request. When you
          submit the form, our form service may store your IP address, browser details and the page you came
          from, to deliver the message and stop spam.
        </p>
        <p>
          Please do not send sensitive information, such as health, financial or identity document
          details, through the contact form.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: 'How we use it',
    body: (
      <>
        <p>We use your data to:</p>
        <ul>
          <li>read, answer and follow up on your enquiry</li>
          <li>prepare a proposal or agreement when you ask for one</li>
          <li>keep the website secure and prevent misuse</li>
          <li>meet legal obligations and handle legal claims</li>
        </ul>
        <p>
          We rely on the consent you give by submitting the form, on steps you ask us to take before
          entering a contract, on our legal obligations and, where the law recognises it, on our
          legitimate interest in running a secure website. We do not sell your personal data.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: (
      <p>
        This website does not set cookies and does not use analytics or advertising trackers. If that
        changes, we will update this policy and ask for your consent where the law requires it.
      </p>
    ),
  },
  {
    id: 'third-parties',
    title: 'Services we use and who receives data',
    body: (
      <>
        <ul>
          <li>
            <strong>Hosting.</strong> The website is hosted by {LEGAL.hostingProvider}.
          </li>
          <li>
            <strong>Web3Forms.</strong> This service (Web3Creative, India, with infrastructure in the United
            States) receives what you enter in the contact form, stores it and sends it to our mailbox. See
            its <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.
          </li>
          <li>
            <strong>Google Fonts.</strong> Your browser loads our typeface from Google’s servers, which
            receive your IP address and browser details to deliver it.
          </li>
          <li>
            <strong>Google Maps.</strong> We link to Google Maps but do not embed it. Google receives data
            only if you follow the link.
          </li>
        </ul>
        <p>
          We may also share data with professional advisers, or with authorities where the law requires
          it. These services may process data outside your country. Where the law requires safeguards for
          such transfers, we apply them.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <p>
        {LEGAL.retentionPeriod
          ? `We keep enquiries for ${LEGAL.retentionPeriod} after our last contact with you`
          : 'We keep enquiries for as long as we need them to answer you and follow up'}
        , unless a contract or the law requires us to keep them longer. After that we delete them.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <p>
        We use reasonable technical and organisational measures to protect personal data and limit access
        to people who need it. No online service can be completely secure. If a breach affects your data,
        we will notify you and the authorities as the law requires.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>
          Depending on where you live, laws such as India’s Digital Personal Data Protection Act, 2023 or
          the EU General Data Protection Regulation may give you the right to:
        </p>
        <ul>
          <li>ask what personal data we hold about you and receive a copy</li>
          <li>have it corrected, completed or deleted</li>
          <li>withdraw your consent, without affecting earlier use</li>
          <li>object to or restrict certain uses, or receive your data in a portable format</li>
          <li>nominate someone to exercise your rights if you die or become incapacitated</li>
          <li>complain to the data protection authority responsible for you</li>
        </ul>
        <p>Write to {privacyEmail} to use any of these rights. We may need to confirm your identity first.</p>
      </>
    ),
  },
  {
    id: 'grievances',
    title: 'Questions and grievances',
    body: (
      <p>
        Contact {LEGAL.privacyContact ? `${LEGAL.privacyContact} at ` : 'us at '}
        {privacyEmail}, or write to our registered office.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        This website is for businesses. We do not knowingly collect data from anyone under 18. If you
        believe a child has sent us data, tell us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We update this page when our practices or the law change. The date at the top shows the latest
        version. See also our <Link to="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    ),
  },
];

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="What personal data this website collects, why we need it and the choices you have."
      description="How AZIWA INFOSYSTEMS collects, uses, stores and protects personal data on this website, and how to exercise your privacy rights."
      path="/privacy-policy"
      updated="2026-12-31"
      sections={SECTIONS}
    />
  );
}
