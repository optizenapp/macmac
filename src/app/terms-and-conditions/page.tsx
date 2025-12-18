import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms and Conditions | MacMac Excavators",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Terms and Conditions</h1>
      <div className="prose prose-slate">
        <p>Last updated: December 18, 2025</p>
        <p>
          Please read these Terms and Conditions carefully before using the MacMac Excavators website.
        </p>
        
        <h3>1. Acceptance of Terms</h3>
        <p>
          By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
        </p>

        <h3>2. Product Availability</h3>
        <p>
          Our products are currently in a "Arriving Soon" state. Any specifications, delivery dates, or availability information is subject to change without notice.
        </p>

        <h3>3. Intellectual Property</h3>
        <p>
          The Service and its original content, features, and functionality are and will remain the exclusive property of MacMac Excavators and its licensors.
        </p>

        <h3>4. Limitation of Liability</h3>
        <p>
          In no event shall MacMac Excavators, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages.
        </p>

        <h3>Contact Us</h3>
        <p>
          If you have any questions about these Terms, please contact us at sales@macmacexcavators.com.au.
        </p>
      </div>
    </div>
  );
}

