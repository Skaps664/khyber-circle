import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section } from "@/components/kc/ui";
import { FaqList } from "@/components/kc/faq";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <Shell>
      <PageHead eyebrow="FAQ" title={<>Frequently asked <span className="serif italic font-normal">questions</span></>} />
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm text-black/60">
              Something else?{" "}
              <a href="mailto:contact@khybercircle.com" className="underline underline-offset-4 hover:text-black">
                contact@khybercircle.com
              </a>
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </Section>
    </Shell>
  );
}
