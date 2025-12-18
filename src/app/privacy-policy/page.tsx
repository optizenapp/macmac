import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy | MacMac Excavators",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-slate">
        <p>Last updated: December 18, 2025</p>
        <p>
          At MacMac Excavators, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and disclose your personal information.
        </p>
        
        <h3>Information We Collect</h3>
        <p>
          We collect information you provide directly to us, such as when you fill out a contact form, request a quote, or sign up for our newsletter. This may include your name, email address, phone number, and any other information you choose to provide.
        </p>

        <h3>How We Use Your Information</h3>
        <p>
          We use the information we collect to:
        </p>
        <ul>
          <li>Provide, maintain, and improve our services.</li>
          <li>Respond to your comments, questions, and requests.</li>
          <li>Communicate with you about products, services, and events.</li>
        </ul>

        <h3>Contact Us</h3>
        <p>
          If you have any questions about this Privacy Policy, please contact us at sales@macmacexcavators.com.au.
        </p>
      </div>
    </div>
  );
}

