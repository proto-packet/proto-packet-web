<script lang="ts">
  import { resolve } from '$app/paths';
  import { contact_email } from '#lib/page/contact.ts';
  import PageContent from '#lib/page/PageContent.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
</script>

<Seo
  title="Terms of Service"
  description="The terms for using the ProtoPacket website, with the copyright and trademark notice for the content on the site."
/>

<PageContent>
  <PageHeader title="Terms of Service" subtitle="Last updated December 1, 2026" />

  <Prose>
    <p>
      These Terms of Service ("Terms") govern your use of the ProtoPacket website at protopacket.com and its related
      services (the "Site"), operated by Nik Deapen ("we", "us" or "our"). Please read them carefully.
    </p>

    <h2>Acceptance of Terms</h2>
    <p>
      By accessing or using the Site, you agree to these Terms and our <a href={resolve('/privacy')}>Privacy Policy</a>.
      If you don't agree, you may not use the Site.
    </p>

    <h2>Changes to These Terms</h2>
    <p>
      We may change these Terms at any time. When we do, we'll update the date at the top of this page. Your continued
      use of the Site after a change means you accept the updated Terms.
    </p>

    <h2>Changes to the Site</h2>
    <p>
      We may add, change, suspend or remove any part of the Site at any time, with or without notice. Some features may
      come with additional terms, which we'll show you when you use them. Those terms become part of these Terms.
    </p>

    <h2>Use of the Site</h2>
    <p>
      We grant you a limited, non-exclusive, non-transferable and revocable license to use the Site for any lawful
      purpose, including in your work. You agree not to do any of the following.
    </p>
    <ul>
      <li>Use the Site in any way that breaks a law or regulation.</li>
      <li>Access the Site by automated means in a way that ignores the Site's robots.txt file.</li>
      <li>Interfere with or disrupt the Site or its servers, or put an unreasonable load on them.</li>
      <li>Try to gain unauthorized access to any part of the Site, its systems or other users' accounts.</li>
      <li>
        Copy, republish or sell any part of the Site without our written permission, apart from using its code examples
        in your own work.
      </li>
      <li>Use the Site to send spam, malware or other harmful material.</li>
    </ul>
    <p>You must be at least 13 years old to use the Site.</p>

    <h2>Accounts</h2>
    <p>
      Some features may require an account. If you're under the age of majority where you live, you need your parent or
      guardian's permission to create one.
    </p>
    <p>
      You must give accurate information and keep it up to date. You're responsible for keeping your login details
      secure and for all activity under your account. Tell us right away if you think someone else has used it. We may
      suspend or close accounts that break these Terms.
    </p>

    <h2>Content You Submit</h2>
    <p>
      You keep ownership of the content you post or submit to the Site. You grant us a worldwide, non-exclusive,
      royalty-free license to host, store, reproduce, modify, analyze, display and distribute that content. We use this
      license to run, develop, improve and promote the Site and its features.
    </p>
    <p>
      You're responsible for your content, and you promise you have the rights to share it. We may remove any content at
      any time. If you send us feedback or ideas, we may use them without any obligation to you.
    </p>

    <h2>Intellectual Property</h2>
    <p>
      The Site's original content, design, code, text and graphics, and the ProtoPacket name and logo, are owned by Nik
      Deapen and protected by copyright and other laws. Except as these Terms allow, you may not use them without our
      written permission.
    </p>

    <!-- A site that shows others' content says who owns it here, and that the site isn't affiliated with them. -->
    <h2 id="copyright">Trademarks and Copyrights</h2>
    <p>
      All other trademarks, names and content on the Site belong to their respective owners. Their use on the Site
      doesn't mean that they endorse it.
    </p>

    <h2>Copyright Complaints</h2>
    <p>
      We respect the rights of copyright and trademark owners. If you believe content on the Site infringes your rights,
      email us at <a href="mailto:{contact_email}">{contact_email}</a> with the following.
    </p>
    <ul>
      <li>A description of the work or mark you believe is infringed.</li>
      <li>The address of the page where it appears.</li>
      <li>Your name and contact information.</li>
      <li>A statement that you believe in good faith the use isn't authorized by the owner, its agent or the law.</li>
      <li>
        A statement that the information in your notice is accurate, and that you're the owner or authorized to act for
        the owner.
      </li>
    </ul>
    <p>We'll review each notice and remove or change content where appropriate.</p>

    <h2>Third-Party Links and Services</h2>
    <p>
      The Site may contain links to third-party websites, services and ads, including affiliate links that may earn us a
      commission. We don't control them and aren't responsible for their content, policies or practices. Your use of
      them is at your own risk and under their terms.
    </p>

    <h2>Disclaimer of Warranties</h2>
    <p>
      THE SITE AND ALL CONTENT ON IT, INCLUDING ANY AUTOMATED OR GENERATED CONTENT, ARE PROVIDED "AS IS" AND "AS
      AVAILABLE", WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. TO THE FULLEST EXTENT ALLOWED BY LAW, WE DISCLAIM
      ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND
      NON-INFRINGEMENT. WE DON'T WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE OR SECURE, OR THAT ITS CONTENT
      IS COMPLETE OR CORRECT.
    </p>

    <h2>Limitation of Liability</h2>
    <p>
      TO THE FULLEST EXTENT ALLOWED BY LAW, NIK DEAPEN WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
      CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, DATA OR GOODWILL, ARISING FROM YOUR USE OF OR
      INABILITY TO USE THE SITE. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE SITE WILL NOT EXCEED ONE HUNDRED U.S.
      DOLLARS ($100).
    </p>

    <h2>Indemnification</h2>
    <p>
      You agree to defend, indemnify and hold harmless Nik Deapen from any claims, damages, losses and expenses,
      including reasonable legal fees, arising from your use of the Site, your content or your breach of these Terms.
    </p>

    <h2>Termination</h2>
    <p>
      We may suspend or end your access to the Site, or close your account, at any time and for any reason, without
      notice. You may stop using the Site or ask us to delete your account at any time. The parts of these Terms that by
      their nature should survive will survive.
    </p>

    <h2>Governing Law</h2>
    <p>
      These Terms are governed by the laws of the State of California, without regard to its conflict of law rules. Any
      dispute about these Terms or the Site will be resolved in the state or federal courts located in California, and
      you agree to their jurisdiction. This doesn't take away any rights you have under the consumer laws where you
      live.
    </p>

    <h2>General</h2>
    <p>
      These Terms and our Privacy Policy are the entire agreement between you and Nik Deapen about the Site. If any part
      of these Terms is found unenforceable, the rest stays in effect. Our failure to enforce any part isn't a waiver of
      it. You may not transfer your rights under these Terms. We may transfer ours.
    </p>

    <h2>Contact Us</h2>
    <p>Questions about these Terms can be sent to <a href="mailto:{contact_email}">{contact_email}</a>.</p>
  </Prose>
</PageContent>
