import { Shell } from "@/components/kc/shell";
import { Hero } from "@/components/kc/hero";
import { Glance } from "@/components/kc/glance";
import { Gap } from "@/components/kc/gap";
import { How } from "@/components/kc/how";
import { Who } from "@/components/kc/who";
import { Platform } from "@/components/kc/platform";
import { GatheringsTeaser } from "@/components/kc/gatherings";
import { PartnersStrip } from "@/components/kc/partners-strip";
import { Principles } from "@/components/kc/principles";
import { Cta } from "@/components/kc/cta";

export default function Home() {
  return (
    <Shell>
      <Hero />
      <Glance />
      <Gap />
      <How />
      <Who />
      <Platform />
      <GatheringsTeaser />
      <PartnersStrip />
      <Principles />
      <Cta />
    </Shell>
  );
}
