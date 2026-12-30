import { useState } from "react";
import { CheckCircle2, Maximize2 } from "lucide-react";
import type { RoiModel, TemplateItemResult } from "../data/day9Types";

interface TemplateGalleryTabProps {
  heading: string;
  description: string;
  workflowUrl: string;
  jsonPath: string;
  jsonFileName: string;
  canvasPath: string;
  brands: string[];
  results: TemplateItemResult[];
  roi: RoiModel;
  verbatimLabel: string;
  onOpenLightbox: (url: string, title: string, caption: string) => void;
}

export function TemplateGalleryTab({
  heading,
  description,
  workflowUrl,
  jsonPath,
  jsonFileName,
  canvasPath,
  brands,
  results,
  roi,
  verbatimLabel,
  onOpenLightbox,
}: TemplateGalleryTabProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("Tất cả");

  const visibleItems =
    selectedBrand === "Tất cả" ? results : results.filter((item) => item.brand === selectedBrand);

  return (
    <div className="space-y-6">
      <section className="pl-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-2">
            <h2 className="text-xl font-bold sm:text-2xl">{heading}</h2>
            <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href={workflowUrl} target="_blank" rel="noreferrer" className="pl-btn-primary">
                Mở template trên Vita Dream
              </a>
              <a href={jsonPath} download={jsonFileName} className="pl-btn-outline">
                Tải tệp JSON luồng
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    canvasPath,
                    `Cấu trúc canvas ${heading}`,
                    "Ảnh chụp luồng 3 bước thực tế trên Vita Dream, không chỉnh sửa khi chạy 9 brief."
                  )
                }
                className="pl-btn-outline"
              >
                Xem cấu trúc canvas
              </button>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {["Tất cả", ...brands].map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className="pl-pill border px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? "#0f4c81" : "var(--bg-subtle)",
                    color: active ? "#ffffff" : "var(--text-primary)",
                    borderColor: active ? "#0f4c81" : "var(--border-subtle)",
                  }}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map((item) => (
          <article key={item.id} className="pl-card flex min-w-0 flex-col p-4">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="pl-pill bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {item.brand}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold sm:text-base">{item.title}</h3>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {item.industry}
                </p>
              </div>
              <span className="pl-pill bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                {item.code}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  item.imagePath,
                  `${item.code}: ${item.title}`,
                  `${item.brand} | ${item.primaryFieldLabel}: ${item.primaryFieldValue}`
                )
              }
              aria-label={`Phóng to ảnh ${item.code}: ${item.title}`}
              className="block w-full cursor-zoom-in overflow-hidden rounded-lg border focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <img
                src={item.imagePath}
                alt={`${item.brand} ${item.title}`}
                className="aspect-[4/5] w-full object-cover"
              />
            </button>

            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
              {item.colors.map((hex) => (
                <span
                  key={hex}
                  className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-sm border border-black/20"
                    style={{ backgroundColor: hex }}
                  />
                  {hex}
                </span>
              ))}
            </div>

            <div className="pl-card-subtle mt-3 space-y-1.5 p-3 text-xs leading-relaxed">
              <p>
                <span className="font-semibold">{item.primaryFieldLabel}:</span> {item.primaryFieldValue}
              </p>
              <p>
                <span className="font-semibold">{item.secondaryFieldLabel}:</span> {item.secondaryFieldValue}
              </p>
              <p style={{ color: "var(--text-secondary)" }}>
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  {item.metaFieldLabel}:
                </span>{" "}
                {item.metaFieldValue}
              </p>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs font-medium">
              <div className="flex min-w-0 items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{verbatimLabel}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    item.imagePath,
                    `${item.code}: ${item.title}`,
                    `${item.brand} | ${item.primaryFieldLabel}: ${item.primaryFieldValue}`
                  )
                }
                className="pl-btn-outline shrink-0 px-2.5 py-1 text-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Phóng to
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="pl-card p-5 sm:p-6">
        <h3 className="text-lg font-bold">Vì sao thương hiệu sẵn sàng chi từ 1.000 USD mỗi năm?</h3>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {roi.headline}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <th className="py-2 pr-3 font-semibold">Tiêu chí chi phí</th>
                <th className="py-2 pr-3 font-semibold">Làm thủ công</th>
                <th className="py-2 pr-3 font-semibold">Dùng template Vita Dream</th>
                <th className="py-2 font-semibold">Mức tiết kiệm</th>
              </tr>
            </thead>
            <tbody>
              {roi.rows.map((row) => (
                <tr
                  key={row.metric}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <td className="py-2.5 pr-3 font-medium">{row.metric}</td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--text-secondary)" }}>
                    {row.manual}
                  </td>
                  <td className="py-2.5 pr-3 font-semibold">{row.template}</td>
                  <td className="py-2.5 font-semibold text-emerald-700 dark:text-emerald-400">
                    {row.saving}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {roi.footnote}
        </p>
      </section>
    </div>
  );
}
