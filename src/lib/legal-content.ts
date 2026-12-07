import { sanitizeBlogHtml } from "@/lib/sanitize-html";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  bodyHtml: string;
}

export interface ParsedLegalDocument {
  introHtml: string;
  sections: LegalSection[];
  readTimeMinutes: number;
}

export const DEFAULT_PRIVACY_POLICY = {
  title: "Privacy Policy",
  subtitle:
    "How Atriowings Technologies collects, safeguards, and uses the personal and business information you share with us.",
  updatedAt: "December 2026",
  content: `<p>Atriowings Technologies ("Atriowings", "we", "our", or "us") respects your privacy and is committed to protecting the personal and business information you share with us across our website, contact enquiries, quotation requests, and career applications.</p>

<h2>Information We Collect</h2>
<p>We collect only the information reasonably necessary to respond to your requests and deliver our digital services:</p>
<ul>
  <li><strong>Contact &amp; Quote Enquiries:</strong> Full name, business email address, mobile number, company name, selected service interest, estimated budget/timeline, and project requirements you voluntarily submit.</li>
  <li><strong>Career &amp; Job Applications:</strong> Applicant name, contact details, years of experience, LinkedIn/portfolio URLs, cover letter, and uploaded resume documents.</li>
  <li><strong>Technical &amp; Usage Diagnostics:</strong> Standard server logs, browser metadata, and aggregated page interaction metrics (such as blog read views) used strictly to keep the website reliable and fast.</li>
</ul>

<h2>How We Use Your Information</h2>
<p>Submitted information is processed strictly for legitimate business and recruitment purposes:</p>
<ul>
  <li>Reviewing your project brief, preparing tailored proposals, and communicating regarding Web Development, Digital Marketing &amp; SEO, Product Development, or Video Ads services.</li>
  <li>Evaluating job applications, scheduling interviews, and coordinating with shortlisted candidates.</li>
  <li>Maintaining platform security, preventing automated spam/abuse via rate limiting, and improving website content relevance.</li>
</ul>

<h2>Data Storage, Security &amp; Resume Confidentiality</h2>
<p>We implement technical and organizational safeguards—including encrypted HTTPS transport, role-restricted administrative sessions, and isolated storage controls—to prevent unauthorized access or disclosure. Career resumes uploaded through our Careers portal are accessible only to authorized hiring administrators and are never indexed or exposed publicly.</p>

<h2>Cookies &amp; Session Preferences</h2>
<p>Atriowings Technologies uses essential HTTP-only cookies to support secure administrative authentication and protect form endpoints against cross-site abuse. We do not deploy intrusive cross-site advertising trackers on our corporate pages. You may adjust cookie preferences in your browser settings at any time.</p>

<h2>Third-Party Sharing &amp; Service Providers</h2>
<p>We <strong>never sell, rent, or trade</strong> your contact details or project documents to third-party brokers. Data may be processed strictly on our behalf by trusted cloud infrastructure, PostgreSQL hosting, and transactional email providers bound by confidentiality and security obligations, or disclosed if required by applicable Indian law.</p>

<h2>Data Retention &amp; Your Rights</h2>
<p>We retain enquiry records and candidate applications only for as long as needed to fulfill the purpose for which they were collected or to comply with statutory obligations. You may request access to, correction of, or deletion of your personal information at any time by writing to <a href="mailto:info@atriowings.in">info@atriowings.in</a>.</p>`,
};

export const DEFAULT_TERMS_CONDITIONS = {
  title: "Terms & Conditions",
  subtitle:
    "Clear guidelines governing access to the Atriowings Technologies website, intellectual property, and client service engagements.",
  updatedAt: "December 2026",
  content: `<p>Welcome to Atriowings Technologies. By accessing or browsing this website, submitting an enquiry or quotation request, or engaging our digital services, you agree to comply with these Terms &amp; Conditions and all applicable laws.</p>

<h2>Website Usage &amp; Acceptable Conduct</h2>
<p>You agree to use this website solely for lawful informational, business enquiry, or career application purposes. You must not attempt to probe, overload, scrape, or bypass security controls, authentication sessions, or rate limits protecting our platform and forms.</p>

<h2>Intellectual Property &amp; Brand Assets</h2>
<p>All visual designs, source code, case study copy, blog articles, brand logos, videos, and graphics published on this website belong to Atriowings Technologies or are displayed with permission from our respective clients and technology partners. No portion of this website may be reproduced, redistributed, or repurposed commercially without prior written consent.</p>

<h2>Service Engagements &amp; Project Scopes</h2>
<p>All client engagements—including Web Development, Digital Marketing &amp; SEO, Product Development, SaaS/Enterprise Software, and Video Ads &amp; Editing—are governed by formal written proposals, Statements of Work (SOW), and mutually approved milestone schedules. Website marketing estimates, timelines, and performance benchmarks are indicative until confirmed in a signed project scope.</p>

<h2>Client Responsibilities &amp; Approvals</h2>
<p>To keep delivery schedules on track, clients agree to provide timely content, brand assets, feedback, domain/hosting credentials, and milestone sign-offs. Delays in client inputs or third-party approvals may proportionally adjust target launch dates.</p>

<h2>Payments, Revisions &amp; Third-Party Platforms</h2>
<p>Project fees, retainer billing cycles, and included revision rounds are detailed per proposal. Unless explicitly bundled in a written agreement, direct third-party expenses—such as cloud hosting subscriptions, domain renewals, paid ad budgets (Google/Meta Ads), stock licenses, or external SaaS APIs—are billed directly by the respective providers or approved separately.</p>

<h2>Limitation of Liability &amp; Governing Law</h2>
<p>While Atriowings Technologies strives to keep all published information accurate and our digital solutions resilient, this website is provided on an "as-is" basis without implied warranties. To the fullest extent permitted by law, Atriowings Technologies shall not be liable for indirect or consequential damages arising from third-party outages or force majeure events. These Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Chennai, Tamil Nadu.</p>`,
};

function stripTags(input: string): string {
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(title: string, index: number): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `section-${index + 1}`;
}

function normalizePlainTextToHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/<\/?(p|h[1-6]|div|ul|ol|li|blockquote)\b/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith("## ")) {
        return `<h2>${block.replace(/^##\s+/, "")}</h2>`;
      }
      if (block.startsWith("- ")) {
        const items = block
          .split("\n")
          .map((line) => `<li>${line.replace(/^-\s+/, "").trim()}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${block.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");
}

export function parseLegalDocument(rawContent: string | null | undefined, fallbackHtml: string): ParsedLegalDocument {
  const source = rawContent && rawContent.trim().length > 0 ? rawContent : fallbackHtml;
  const normalized = sanitizeBlogHtml(normalizePlainTextToHtml(source));

  const plainWords = stripTags(normalized).split(/\s+/).filter(Boolean).length;
  const readTimeMinutes = Math.max(1, Math.ceil(plainWords / 190));

  const headingRegex = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  const matches = Array.from(normalized.matchAll(headingRegex));

  if (matches.length === 0) {
    return {
      introHtml: "",
      sections: [
        {
          id: "overview",
          number: "01",
          title: "Policy Overview",
          bodyHtml: normalized,
        },
      ],
      readTimeMinutes,
    };
  }

  const firstIndex = matches[0].index ?? 0;
  const introHtml = normalized.slice(0, firstIndex).trim();
  const seenIds = new Map<string, number>();

  const sections: LegalSection[] = matches.map((match, idx) => {
    const startAfterHeading = (match.index ?? 0) + match[0].length;
    const nextStart = idx + 1 < matches.length ? (matches[idx + 1].index ?? normalized.length) : normalized.length;
    const rawTitle = stripTags(match[1]) || `Section ${idx + 1}`;
    const baseId = slugifyHeading(rawTitle, idx);
    const count = seenIds.get(baseId) ?? 0;
    seenIds.set(baseId, count + 1);
    const id = count > 0 ? `${baseId}-${count + 1}` : baseId;

    return {
      id,
      number: String(idx + 1).padStart(2, "0"),
      title: rawTitle,
      bodyHtml: normalized.slice(startAfterHeading, nextStart).trim(),
    };
  });

  return {
    introHtml,
    sections,
    readTimeMinutes,
  };
}
