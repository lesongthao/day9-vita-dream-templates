import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import {
  DAY9_META,
  TOPIC01_META,
  TOPIC01_RESULTS,
  TOPIC01_ROI,
  TOPIC35_META,
  TOPIC35_RESULTS,
  TOPIC35_ROI,
} from "./data/day9Data";
import { LightboxModal } from "./components/LightboxModal";
import { OverviewTab } from "./components/OverviewTab";
import { TemplateGalleryTab } from "./components/TemplateGalleryTab";

type ActiveTab = "overview" | "topic01" | "topic35";

const TABS: { id: ActiveTab; label: string }[] = [
  { id: "overview", label: "Tổng quan 2 Template" },
  { id: "topic01", label: "Đề 1: Bảng giá ưu đãi" },
  { id: "topic35", label: "Đề 35: Lời khen nguyên văn" },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [isDark, setIsDark] = useState(false);
  const [lightbox, setLightbox] = useState<{ url: string; title: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    window.HSStaticMethods?.autoInit();
  }, [activeTab]);

  const openLightbox = (url: string, title: string, caption: string) => {
    setLightbox({ url, title, caption });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg-surface) 92%, transparent)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pl-pill bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                Day 9
              </span>
              <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                Chọn đề 1 và đề 35 trên 40 đề
              </span>
            </div>
            <h1 className="mt-0.5 truncate text-base font-bold sm:text-xl">
              {DAY9_META.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="pl-btn-outline shrink-0 px-3 py-2 text-xs sm:text-sm"
            aria-label={isDark ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{isDark ? "Nền sáng" : "Nền tối"}</span>
          </button>
        </div>

        <nav
          aria-label="Điều hướng chính"
          className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
                style={{
                  backgroundColor: active ? "#0f4c81" : "var(--bg-subtle)",
                  color: active ? "#ffffff" : "var(--text-primary)",
                  borderColor: active ? "#0f4c81" : "var(--border-subtle)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === "overview" && (
          <OverviewTab
            totalCredits={DAY9_META.totalCredits}
            onJumpTab={(tab) => setActiveTab(tab)}
            onOpenLightbox={openLightbox}
            summaries={[
              {
                id: "topic01",
                badge: "Đề 1",
                title: TOPIC01_META.heading,
                subtitle: TOPIC01_META.description,
                workflowUrl: TOPIC01_META.workflowUrl,
                jsonPath: TOPIC01_META.jsonPath,
                jsonFileName: "day9-topic01-price-promo-template.json",
                canvasPath: TOPIC01_META.canvasPath,
                brands: TOPIC01_META.brands,
                runsCount: TOPIC01_RESULTS.length,
                roiSummary: "Giá trị ước tính tiết kiệm hơn 2.400 USD/năm khi thay bảng giá hằng tháng cho chuỗi đại lý.",
              },
              {
                id: "topic35",
                badge: "Đề 35",
                title: TOPIC35_META.heading,
                subtitle: TOPIC35_META.description,
                workflowUrl: TOPIC35_META.workflowUrl,
                jsonPath: TOPIC35_META.jsonPath,
                jsonFileName: "day9-topic35-review-card-template.json",
                canvasPath: TOPIC35_META.canvasPath,
                brands: TOPIC35_META.brands,
                runsCount: TOPIC35_RESULTS.length,
                roiSummary: "Giá trị ước tính tiết kiệm hơn 1.800 USD/năm khi sản xuất ảnh lời khen thật định kỳ mỗi tuần.",
              },
            ]}
          />
        )}

        {activeTab === "topic01" && (
          <TemplateGalleryTab
            heading={TOPIC01_META.heading}
            description={TOPIC01_META.description}
            workflowUrl={TOPIC01_META.workflowUrl}
            jsonPath={TOPIC01_META.jsonPath}
            jsonFileName="day9-topic01-price-promo-template.json"
            canvasPath={TOPIC01_META.canvasPath}
            brands={TOPIC01_META.brands}
            results={TOPIC01_RESULTS}
            roi={TOPIC01_ROI}
            verbatimLabel="Đúng giá, đúng ưu đãi và màu nhận diện"
            onOpenLightbox={openLightbox}
          />
        )}

        {activeTab === "topic35" && (
          <TemplateGalleryTab
            heading={TOPIC35_META.heading}
            description={TOPIC35_META.description}
            workflowUrl={TOPIC35_META.workflowUrl}
            jsonPath={TOPIC35_META.jsonPath}
            jsonFileName="day9-topic35-review-card-template.json"
            canvasPath={TOPIC35_META.canvasPath}
            brands={TOPIC35_META.brands}
            results={TOPIC35_RESULTS}
            roi={TOPIC35_ROI}
            verbatimLabel="Giữ nguyên văn 100% lời khen thật"
            onOpenLightbox={openLightbox}
          />
        )}
      </main>

      <footer
        className="border-t"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div
          className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs sm:px-6"
          style={{ color: "var(--text-secondary)" }}
        >
          <span>Tác giả: Lê Sông Thao (Mã HV: 2A202603534)</span>
          <span>2 template, 3 thương hiệu mỗi đề, 18 ảnh chạy thật không sửa nội bộ</span>
        </div>
      </footer>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title ?? ""}
        caption={lightbox?.caption ?? ""}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
