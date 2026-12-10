
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Living In West',
  description:
    'Learn how Living In West collects, uses, and protects visitor information, including the use of Google Analytics 4 (GA4) and cookies.',
  alternates: {
    canonical: 'https://livinginwest.com/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-white dark:bg-gray-950 py-20 md:py-32 transition-colors">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-tight mb-8 border-b border-gray-200 dark:border-gray-800 pb-4 text-gray-900 dark:text-gray-100">
          Privacy Policy
        </h1>

        <div className="prose prose-lg prose-gray max-w-none space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            <em>Last updated: December 9, 2026</em>
          </p>

          <p>
            This Privacy Policy explains how <strong>Living In West</strong>
            (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles
            information when you visit{' '}
            <strong>livinginwest.com</strong> (the &quot;Site&quot;).
            Living In West is an independent digital publication that
            provides articles, research, and practical information about
            life in the United States, including housing, real estate,
            cost of living, education, immigration, cities, and the economy.
          </p>

          <p>
            This policy applies to information collected through our
            website and the services we use to operate it. It does not
            cover third-party websites that may be linked from our
            articles. Those websites have their own privacy policies
            and data practices.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            1. Information We Collect
          </h2>

          <p>
            We may collect limited information in the following ways:
          </p>

          <p>
            <strong>Information you provide:</strong> If you contact us
            through our contact page or by email, we may receive your
            name, email address, and the information included in your
            message. We use this information only to respond to your
            inquiry and communicate with you.
          </p>

          <p>
            <strong>Information collected automatically:</strong> When
            you visit the Site, certain technical information may be
            collected by our hosting infrastructure and analytics
            services. This may include your IP address, browser type,
            device information, operating system, referring page,
            pages visited, and general usage information.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            2. How We Use Information
          </h2>

          <p>Information may be used to:</p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Operate and maintain the website.</li>
            <li>Respond to messages and questions sent to us.</li>
            <li>Understand how visitors use our website.</li>
            <li>Identify popular articles and improve our content.</li>
            <li>Monitor website performance and security.</li>
            <li>Detect and prevent spam, abuse, or unauthorized activity.</li>
            <li>Meet applicable legal obligations.</li>
          </ul>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            3. Cookies and Similar Technologies
          </h2>

          <p>
            Cookies are small text files that websites may store on
            your device. They can help websites remember settings,
            understand visitor activity, and improve website
            functionality.
          </p>

          <p>
            Living In West uses Google Analytics 4 (GA4), which may
            use cookies and similar technologies to collect information
            about how visitors interact with the Site.
          </p>

          <p>
            You can manage or delete cookies through your browser
            settings. Blocking cookies may affect certain website
            features or analytics measurements.
          </p>

          <p>
            Where applicable law requires consent for non-essential
            cookies or similar technologies, we will provide the
            appropriate consent mechanism.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            4. Google Analytics 4
          </h2>

          <p>
            We use <strong>Google Analytics 4 (GA4)</strong>, a web
            analytics service provided by Google, to understand how
            visitors use Living In West.
          </p>

          <p>
            GA4 may collect information such as:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Pages and articles viewed on our website.</li>
            <li>How visitors navigate between pages.</li>
            <li>Approximate geographic information.</li>
            <li>Browser, device, and operating system information.</li>
            <li>Referral sources and general website interactions.</li>
          </ul>

          <p>
            We use this information to measure website traffic,
            understand readership patterns, and improve the visitor
            experience. Google processes analytics information
            according to its own privacy policies and terms.
          </p>

          <p>
            To learn more about how Google handles data, visit{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google&apos;s Privacy Policy
            </a>.
          </p>

          <p>
            You can also use the{' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics Opt-out Browser Add-on
            </a>{' '}
            to opt out of Google Analytics tracking in supported
            browsers.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            5. Third-Party Links and Sources
          </h2>

          <p>
            Our articles may contain links to external websites,
            including government websites, official statistics,
            educational institutions, research publications, and
            other information sources.
          </p>

          <p>
            These links are provided to help readers access additional
            information and verify relevant details. We do not control
            external websites and are not responsible for their content,
            security, or privacy practices.
          </p>

          <p>
            If you visit an external website through a link on our Site,
            that website&apos;s own privacy policy and terms will apply.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            6. How We Share Information
          </h2>

          <p>
            We do not sell visitors&apos; personal information.
            Information may be shared in limited circumstances:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Service providers:</strong> Companies that help
              operate, host, maintain, or measure the performance of
              our website, including analytics providers such as Google.
            </li>
            <li>
              <strong>Legal requirements:</strong> When disclosure is
              required by applicable law, legal process, or a valid
              government request.
            </li>
            <li>
              <strong>Security and protection:</strong> When reasonably
              necessary to protect our website, visitors, rights, or
              property.
            </li>
          </ul>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            7. Data Retention
          </h2>

          <p>
            We retain personal information only for as long as
            reasonably necessary for the purpose for which it was
            collected, unless a longer retention period is required
            or permitted by law.
          </p>

          <p>
            Messages sent to us may be retained for as long as needed
            to respond to inquiries and maintain relevant correspondence.
            Analytics information is retained according to the
            applicable settings and retention policies of Google
            Analytics.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            8. Data Security
          </h2>

          <p>
            We take reasonable steps to protect information handled
            through our website against unauthorized access, misuse,
            loss, or disclosure.
          </p>

          <p>
            However, no method of transmitting or storing information
            electronically is completely secure. We cannot guarantee
            absolute security.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            9. Your Privacy Rights
          </h2>

          <p>
            Depending on your location and applicable privacy laws,
            you may have rights regarding your personal information,
            including the right to:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Request access to personal information we hold about you.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of personal information where applicable.</li>
            <li>Object to or restrict certain types of processing.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>

          <p>
            Visitors in the European Economic Area (EEA) and United
            Kingdom may have additional rights under applicable data
            protection laws, including the right to lodge a complaint
            with their relevant supervisory authority.
          </p>

          <p>
            California residents may have additional rights under
            applicable California privacy laws, including rights to
            know, access, correct, or request deletion of certain
            personal information.
          </p>

          <p>
            To make a privacy-related request, contact us at{' '}
            <a href="mailto:contact@livinginwest.com">
              contact@livinginwest.com
            </a>{' '}
            or use our{' '}
            <Link href="/contact-us">contact page</Link>.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            10. Children&apos;s Privacy
          </h2>

          <p>
            Living In West is not intended for children under the age
            of 13. We do not knowingly collect personal information
            from children under 13. If you believe a child has
            submitted personal information to us, please contact us
            so we can review the matter and take appropriate action.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            11. International Visitors
          </h2>

          <p>
            Living In West may be accessed by visitors from different
            countries. Information processed through our website or
            service providers may be transferred to and processed in
            countries other than the country where you live.
          </p>

          <p>
            Where required by applicable law, appropriate safeguards
            will be used for international transfers of personal data.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            12. Changes to This Privacy Policy
          </h2>

          <p>
            We may update this Privacy Policy when our website,
            services, or legal requirements change. Any updates will
            be published on this page along with a revised
            &quot;Last updated&quot; date.
          </p>

          <p>
            We encourage visitors to review this page periodically
            to stay informed about how information is handled.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
            13. Contact Us
          </h2>

          <p>
            If you have questions or concerns about this Privacy
            Policy or how information is handled, you can contact us:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>
              Email:{' '}
              <a href="mailto:contact@livinginwest.com">
                contact@livinginwest.com
              </a>
            </li>
            <li>
              Contact page:{' '}
              <Link href="/contact-us">
                livinginwest.com/contact-us
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
