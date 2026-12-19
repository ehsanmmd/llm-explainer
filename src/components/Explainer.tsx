import type { Lang } from "@/lib/format";
import { ExplainerEn } from "./ExplainerEn";
import { ExplainerFa } from "./ExplainerFa";
import { SidebarToc } from "./SidebarToc";

export function Explainer({ lang }: { lang: Lang }) {
  return (
    <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-10 px-4 pb-24 sm:px-6 lg:px-8 xl:grid-cols-[minmax(0,1fr)_250px]">
      <main className="mx-auto w-full min-w-0 max-w-[780px]">
        {lang === "fa" ? <ExplainerFa /> : <ExplainerEn />}
      </main>
      <SidebarToc lang={lang} />
    </div>
  );
}
