import { Eyebrow } from "../components/Eyebrow";
import { CheckDraw } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { comparison } from "../content";
import { delay } from "../lib/motion";
import { cn } from "../utils/cn";

export function Comparison() {
  const [featuresLabel, changesLabel, typicalLabel] = comparison.columns;
  const lastRow = comparison.rows.length - 1;

  return (
    <section aria-labelledby="compare-title" className="bg-mist py-20 md:py-24">
      <div className="wrap grid gap-y-10 sm:gap-y-12 lg:grid-cols-12 lg:gap-x-14">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow>{comparison.eyebrow}</Eyebrow>
          <Reveal as="h2" id="compare-title" delay={100} className="t-h2 mt-8 text-balance">
            {comparison.title}
          </Reveal>
          <Reveal as="p" delay={200} className="mt-8 max-w-[34rem]">
            {comparison.body}
          </Reveal>
        </div>

        <Reveal className="-mx-2 rounded-[12px] border border-brown/15 bg-cream px-3.5 py-5 min-[390px]:mx-0 min-[390px]:p-5 sm:rounded-none sm:border-0 sm:p-8 lg:col-span-8 lg:p-10">
          <table
            role="table"
            aria-labelledby="compare-title"
            className="block w-full text-left sm:table sm:table-fixed sm:border-separate sm:border-spacing-0"
          >
            <colgroup className="hidden sm:table-column-group">
              <col className="w-[34%]" />
              <col className="w-[33%]" />
              <col className="w-[33%]" />
            </colgroup>
            <thead role="rowgroup" className="block sm:table-header-group">
              <tr role="row" className="grid grid-cols-2 sm:table-row">
                <th
                  scope="col"
                  role="columnheader"
                  className="t-eyebrow col-span-2 row-start-2 flex items-center gap-3 pb-1 pt-5 font-normal text-amber after:h-px after:flex-1 after:bg-brown/25 sm:table-cell sm:pb-5 sm:pr-2 sm:pt-0 sm:align-bottom sm:text-brown sm:after:hidden"
                >
                  {featuresLabel}
                </th>
                <th
                  scope="col"
                  role="columnheader"
                  className="row-start-1 flex items-center rounded-l-[10px] bg-brown px-3.5 py-3 font-display text-[22px] font-normal leading-none tracking-[0.02em] text-white sm:table-cell sm:rounded-b-none sm:rounded-t-[12px] sm:px-6 sm:pb-5 sm:pt-7 sm:align-bottom sm:text-[28px]"
                >
                  {changesLabel}
                </th>
                <th
                  scope="col"
                  role="columnheader"
                  className="row-start-1 flex items-center rounded-r-[10px] border-y border-r border-brown/25 bg-sand px-3.5 py-3 font-display text-[17px] font-normal leading-[1.15] tracking-[0.02em] min-[380px]:text-[18px] sm:table-cell sm:rounded-none sm:border-0 sm:bg-transparent sm:px-6 sm:pb-5 sm:pt-0 sm:align-bottom sm:text-[24px]"
                >
                  {typicalLabel}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block sm:table-row-group">
              {comparison.rows.map(([feature, changes, typical], index) => (
                <tr key={feature} role="row" className="grid grid-cols-2 pt-4 first:pt-3 sm:table-row sm:pt-0">
                  <th
                    scope="row"
                    role="rowheader"
                    className="col-span-2 pb-2 font-display text-[20px] font-normal leading-[1.2] tracking-[0.01em] min-[380px]:text-[21px] sm:table-cell sm:border-t sm:border-brown/40 sm:py-5 sm:pr-4 sm:align-top sm:text-[22px] sm:leading-[1.25]"
                  >
                    {feature}
                  </th>
                  <td
                    role="cell"
                    className={cn(
                      "rounded-l-[10px] bg-brown px-3 py-3 text-[14px] leading-[1.45] text-white min-[390px]:px-3.5 sm:table-cell sm:border-t sm:border-white/20 sm:px-6 sm:py-5 sm:align-top sm:text-[16px] sm:leading-[1.5]",
                      index === lastRow ? "sm:rounded-b-[12px] sm:rounded-t-none sm:pb-7" : "sm:rounded-none",
                    )}
                  >
                    <span className="flex items-start gap-2 sm:gap-3">
                      <CheckDraw className="mt-[2px] size-4 sm:mt-[3px] sm:size-[18px]" style={delay(500 + index * 220)} />
                      <span>{changes}</span>
                    </span>
                  </td>
                  <td
                    role="cell"
                    className="rounded-r-[10px] border-y border-r border-brown/25 bg-sand px-3 py-3 text-[14px] leading-[1.45] min-[390px]:px-3.5 sm:table-cell sm:rounded-none sm:border-x-0 sm:border-b-0 sm:border-t sm:border-brown/40 sm:bg-transparent sm:px-6 sm:py-5 sm:align-top sm:text-[16px] sm:leading-[1.5]"
                  >
                    {typical}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
