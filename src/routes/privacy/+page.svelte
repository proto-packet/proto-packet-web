<script lang="ts">
  import { resolve } from '$app/paths';
  import { contact_email } from '#lib/page/contact.ts';
  import PageContent from '#lib/page/PageContent.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
</script>

<Seo
  title="Privacy Policy"
  description="How ProtoPacket collects, uses and shares information when you use the site, and the choices and rights you have."
/>

<PageContent>
  <PageHeader title="Privacy Policy" subtitle="Last updated December 1, 2026" />

  <Prose>
    <p>
      This Privacy Policy explains how Nik Deapen ("we", "us" or "our") collects, uses and shares information about you
      when you use the ProtoPacket website at protopacket.com and its related services (the "Site").
    </p>
    <p>
      By using the Site, you agree to the collection and use of information as described in this policy. This policy is
      part of our <a href={resolve('/terms')}>Terms of Service</a>.
    </p>

    <h2>Information We Collect</h2>
    <h3>Information You Give Us</h3>
    <p>
      We collect the information you give us, such as when you create an account, use the Site's features or contact us.
      This can include your name, your email address, your account details, the content you submit and your messages.
    </p>

    <h3>Information Collected Automatically</h3>
    <p>
      When you use the Site, we and our service providers collect some information automatically. This can include the
      following.
    </p>
    <ul>
      <li>
        Log data, such as your IP address, browser type, operating system, the pages you visit, the referring page and
        the date and time of each request.
      </li>
      <li>Device information, such as your device type, screen size and language settings.</li>
      <li>Usage information, such as the pages you view, the searches you run and the features you use.</li>
      <li>Your approximate location, based on your IP address.</li>
    </ul>

    <h3>Cookies and Similar Technologies</h3>
    <p>
      We and our partners may use cookies, local storage, pixels and similar technologies. They help the Site work,
      remember your preferences, measure the Site's use and show ads.
    </p>
    <p>
      Most browsers let you block or delete cookies and local storage in their settings. Some parts of the Site may not
      work properly without them.
    </p>

    <h2>How We Use Information</h2>
    <p>We use the information we collect to do the following.</p>
    <ul>
      <li>Provide, run and maintain the Site and your account.</li>
      <li>Understand how the Site is used.</li>
      <li>Personalize and improve the Site, and develop new features.</li>
      <li>Communicate with you, and respond to your messages and requests.</li>
      <li>Detect, prevent and address errors, fraud, abuse and security issues.</li>
      <li>Show and measure ads and affiliate links, where the Site has them.</li>
      <li>Comply with the law and enforce our terms.</li>
    </ul>

    <h2>How We Share Information</h2>
    <p>We share information only as described in this policy.</p>
    <ul>
      <li>
        <strong>Service providers.</strong> Companies that help us run the Site, such as hosting, data storage, analytics,
        email and other technology providers. They may use the information only to provide their services to us.
      </li>
      <li>
        <strong>Advertising and analytics partners.</strong> Partners that show ads or measure the Site's use may collect
        information through cookies and similar technologies.
      </li>
      <li>
        <strong>Legal reasons.</strong> When we believe it's needed to comply with the law or legal process, or to protect
        the rights, property and safety of Nik Deapen, our users or others.
      </li>
      <li>
        <strong>Business transfers.</strong> As part of a merger, acquisition, sale of assets or similar event.
      </li>
      <li><strong>With your consent.</strong> In any other case where you allow it.</li>
    </ul>
    <p>We may also share information that is aggregated or de-identified, so it can't reasonably identify you.</p>

    <h2>Third-Party Links and Services</h2>
    <p>
      The Site may link to other websites and services, including stores through affiliate links. We don't control them,
      and this policy doesn't cover them. Please read their privacy policies.
    </p>

    <h2>Data Retention</h2>
    <p>
      We keep personal information only as long as we need it for the purposes in this policy, or as long as the law
      requires. We then delete or de-identify it.
    </p>

    <h2>Security</h2>
    <p>
      We use reasonable measures to protect the information we collect. No way of sending or storing data over the
      internet is fully secure, so we can't guarantee its security.
    </p>

    <h2>Your Choices and Rights</h2>
    <p>Depending on where you live, you may have the right to do the following.</p>
    <ul>
      <li>Access the personal information we hold about you.</li>
      <li>Correct information that is wrong.</li>
      <li>Delete your information.</li>
      <li>Object to or limit how we use it.</li>
      <li>Opt out of the sale or sharing of your information, or of targeted advertising.</li>
      <li>Get a copy of your information in a portable format.</li>
    </ul>
    <p>
      To make a request, email us at <a href="mailto:{contact_email}">{contact_email}</a>. We may need to confirm your
      identity first. We won't treat you differently for using these rights.
    </p>
    <p>
      Some browsers send Do Not Track signals. There is no common standard for them, so the Site doesn't currently
      respond to them.
    </p>

    <h2>Visitors in the EEA and UK</h2>
    <p>
      If you're in the European Economic Area or the United Kingdom, we process your personal information on the
      following legal bases.
    </p>
    <ul>
      <li>To provide the Site and its features.</li>
      <li>For our legitimate interests in running, securing and improving the Site.</li>
      <li>With your consent, such as for some cookies. You can withdraw it at any time.</li>
      <li>To comply with our legal obligations.</li>
    </ul>
    <p>You also have the right to complain to your local data protection authority.</p>

    <h2>International Transfers</h2>
    <p>
      We and our service providers may process information in the United States and other countries. Their data
      protection laws may differ from those where you live.
    </p>

    <h2>Children's Privacy</h2>
    <p>
      The Site isn't meant for children under 13. We don't knowingly collect personal information from children under
      13. If you believe a child under 13 has given us personal information, contact us and we'll delete it.
    </p>

    <h2>Changes to This Policy</h2>
    <p>
      We may update this policy from time to time. When we do, we'll change the date at the top of this page. If the
      changes are significant, we may also notify you, such as by email or a notice on the Site. Using the Site after a
      change means you accept the updated policy.
    </p>

    <h2>Contact Us</h2>
    <p>
      If you have questions about this policy or your information, email us at
      <a href="mailto:{contact_email}">{contact_email}</a>.
    </p>
  </Prose>
</PageContent>
