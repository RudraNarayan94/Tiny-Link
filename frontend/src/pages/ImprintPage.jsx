import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/Button";

const ImprintPage = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <Link to="/" className="inline-block mb-6">
            <Button variant="ghost" size="md">
              <ArrowLeft size={18} className="mr-2" />
              Back
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">Imprint</h1>
          <p className="text-gray-600 mt-2">Legal information and contact details</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-sm max-w-none space-y-12">
          {/* Provider Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Provider Information
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 space-y-3">
              <p>
                <span className="font-semibold text-gray-900">Company Name:</span>
                <br />
                TinyLink Inc.
              </p>
              <p>
                <span className="font-semibold text-gray-900">Address:</span>
                <br />
                123 Tech Street
                <br />
                San Francisco, CA 94105
                <br />
                United States
              </p>
              <p>
                <span className="font-semibold text-gray-900">Contact:</span>
                <br />
                Email:{" "}
                <a
                  href="mailto:legal@tinylink.co"
                  className="text-primary-600 hover:text-primary-700"
                >
                  legal@tinylink.co
                </a>
                <br />
                Phone:{" "}
                <a
                  href="tel:+14155551234"
                  className="text-primary-600 hover:text-primary-700"
                >
                  +1 (415) 555-1234
                </a>
              </p>
            </div>
          </section>

          {/* Management & Representation */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Management & Representation
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 space-y-3">
              <p>
                <span className="font-semibold text-gray-900">Managing Director:</span>
                <br />
                John Doe
              </p>
              <p>
                <span className="font-semibold text-gray-900">Commercial Register:</span>
                <br />
                Registered at San Francisco Business Registry
                <br />
                Registration Number: TL-2024-001234
              </p>
            </div>
          </section>

          {/* Business Details */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Business Details
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 space-y-3">
              <p>
                <span className="font-semibold text-gray-900">Business Activity:</span>
                <br />
                Software as a Service (SaaS) - URL Shortening and Analytics Platform
              </p>
              <p>
                <span className="font-semibold text-gray-900">VAT ID:</span>
                <br />
                US 12-3456789
              </p>
            </div>
          </section>

          {/* Liability Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Liability & Disclaimer
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Despite careful content control, we assume no liability for the content of external
                links. Solely the operators of the linked pages are responsible for their content.
              </p>
              <p>
                When the links were first published, we checked the external content for any
                violations of law. However, a permanent control of the linked external pages is not
                reasonable without concrete evidence of a violation. If we discover or receive
                notification that a site linked from our website violates the law, we will remove
                the link immediately.
              </p>
            </div>
          </section>

          {/* Copyright & Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Copyright & Intellectual Property
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                The content and works created by site operators on these pages are subject to
                German copyright law. Duplication, processing, distribution, or any form of
                utilization beyond the scope of copyright law shall require the prior written
                consent of the author or authors.
              </p>
              <p>
                Downloads and copies of this page are only permitted for private, non-commercial
                use. If content on this website is not created by the operator, the copyrights of
                third parties are respected. In particular, third-party content is marked as such.
                Should you become aware of a copyright infringement, please inform us accordingly.
                If we become aware of any infringements, we will remove such content immediately.
              </p>
            </div>
          </section>

          {/* Data Protection */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Data Protection & Privacy
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                For information regarding data protection and privacy practices, please refer to our{" "}
                <Link
                  to="#privacy"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <p>
                We process personal data in accordance with applicable data protection regulations,
                including the General Data Protection Regulation (GDPR).
              </p>
            </div>
          </section>

          {/* Dispute Resolution */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Dispute Resolution
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                We are willing to participate in dispute settlement procedures before a consumer
                arbitration board. The competent consumer arbitration board is:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p>
                  <span className="font-semibold">American Arbitration Association (AAA)</span>
                  <br />
                  Phone: 1-800-778-7879
                  <br />
                  Web: www.adr.org
                </p>
              </div>
            </div>
          </section>

          {/* Contact for Legal Issues */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Contact for Legal Inquiries
            </h2>
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 space-y-3">
              <p className="text-sm text-primary-700">
                For any legal inquiries, questions about terms of service, or compliance issues,
                please contact:
              </p>
              <p>
                <span className="font-semibold text-gray-900">Legal Department</span>
                <br />
                Email:{" "}
                <a
                  href="mailto:legal@tinylink.co"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  legal@tinylink.co
                </a>
              </p>
            </div>
          </section>

          {/* Last Updated */}
          <section className="border-t border-gray-200 pt-8">
            <p className="text-sm text-gray-600">
              Last Updated: {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ImprintPage;
