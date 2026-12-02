import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section } from "@/components/kc/ui";
import { MailForm } from "@/components/kc/mail-form";

export const metadata: Metadata = { title: "Join the Circle" };

export default function JoinPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Join the Circle"
        title={<span className="serif italic font-normal">Welcome in.</span>}
        intro="Tell us who you are and how you want to take part. It takes two minutes, and a real person reads every answer."
      />
      <Section>
        <div className="max-w-3xl">
          <MailForm
            subject="Join the Circle"
            submitLabel="Join the Circle"
            success="You're in. We will write to you within [7 days] with the next gathering and, if you asked, a match."
            fields={[
              { name: "name", label: "Name", required: true, autoComplete: "name" },
              { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
              { name: "city", label: "City", required: true, autoComplete: "address-level2" },
              {
                name: "iam",
                label: "I am a",
                type: "select",
                required: true,
                options: ["Student", "Founder or startup", "Company", "Government or institution", "Mentor or expert", "Other"],
              },
              {
                name: "want",
                label: "I would like to",
                type: "select",
                required: true,
                options: ["Join a sprint", "Bring a problem", "Mentor a team", "Host a gathering", "Open a chapter", "Sponsor", "Just come along"],
              },
              { name: "build", label: "One line about what you build or want to build", type: "textarea" },
            ]}
          />
          <p className="mt-6 text-sm text-black/50">Free to join. We use your details only to run the Circle.</p>
        </div>
      </Section>
    </Shell>
  );
}
