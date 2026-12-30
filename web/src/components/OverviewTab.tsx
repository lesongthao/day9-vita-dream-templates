import { CheckCircle2, Download, ExternalLink, Maximize2 } from "lucide-react";

interface TemplateSummary {
  id: "topic01" | "topic35";
  badge: string;
  title: string;
  subtitle: string;
  workflowUrl: string;
  jsonPath: string;
  jsonFileName: string;
  canvasPath: string;
  brands: string[];
  runsCount: number;
  roiSummary: string;
}

interface OverviewTabProps {
  summaries: TemplateSummary[];
  totalCredits: number;
  onJumpTab: (tab: "topic01" | "topic35") => void;
  onOpenLightbox: (url: string, title: string, caption: string) => void;
}

export function OverviewTab({
  summaries,
  totalCredits,
  onJumpTab,
  onOpenLightbox,
}: OverviewTabProps) {
  return (
    <div className="space-y-6">
      <section className="pl-card p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="pl-card-subtle p-4">
            <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Số đề đã chọn
            </p>
            <p className="mt-1 text-2xl font-bold">2 / 40</p>
          </div>
          <div className="pl-card-subtle p-4">
            <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Tổng lượt chạy thật
            </p>
            <p className="mt-1 text-2xl font-bold">18 ảnh</p>
          </div>
          <div className="pl-card-subtle p-4">
            <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Chỉnh sửa nội bộ
            </p>
            <p className="mt-1 text-2xl font-bold">0 lần</p>
          </div>
          <div className="pl-card-subtle p-4">
            <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Tổng credit kiểm chứng
            </p>
            <p className="mt-1 text-2xl font-bold">{totalCredits.toLocaleString("vi-VN")} cr</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {summaries.map((item) => (
          <article key={item.id} className="pl-card flex min-w-0 flex-col p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="pl-pill bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                {item.badge}
              </span>
              <span className="pl-pill bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                {item.runsCount} lượt chạy thật
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {item.subtitle}
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  item.canvasPath,
                  `Canvas ${item.badge}`,
                  "Ảnh chụp cấu trúc luồng 3 bước thực tế trên Vita Dream."
                )
              }
              className="group relative mt-4 block w-full overflow-hidden rounded-lg border focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <img
                src={item.canvasPath}
                alt={`Cấu trúc luồng ${item.title}`}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="pl-pill absolute right-2 bottom-2 bg-white/95 text-slate-900 shadow-sm dark:bg-slate-900/95 dark:text-slate-100">
                <Maximize2 className="h-3.5 w-3.5" />
                Xem canvas
              </span>
            </button>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {item.brands.map((brand) => (
                <span
                  key={brand}
                  className="pl-pill border bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {brand}
                </span>
              ))}
            </div>

            <div className="pl-card-subtle mt-4 flex items-start gap-2 p-3 text-xs leading-relaxed">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item.roiSummary}</span>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <button
                type="button"
                onClick={() => onJumpTab(item.id)}
                className="pl-btn-primary"
              >
                Xem đủ 9 kết quả
              </button>
              <a href={item.workflowUrl} target="_blank" rel="noreferrer" className="pl-btn-outline">
                <ExternalLink className="h-4 w-4" />
                Mở trên Vita Dream
              </a>
              <a href={item.jsonPath} download={item.jsonFileName} className="pl-btn-outline">
                <Download className="h-4 w-4" />
                JSON
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="pl-card p-5 sm:p-6">
        <h2 className="text-lg font-bold">Kiến trúc chung giúp dùng lại không cần sửa nội bộ</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <th className="py-2 pr-3 font-semibold">Bước</th>
                <th className="py-2 pr-3 font-semibold">Vai trò</th>
                <th className="py-2 font-semibold">Lý do tách riêng</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <td className="py-2.5 pr-3 font-semibold">1. Hỏi (Input)</td>
                <td className="py-2.5 pr-3">Biểu mẫu tiếng Việt kèm hướng dẫn mẫu và ô tải logo</td>
                <td className="py-2.5" style={{ color: "var(--text-secondary)" }}>
                  Người mới dùng lần đầu vẫn điền đúng mã màu, giá bán hoặc lời khen gốc.
                </td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <td className="py-2.5 pr-3 font-semibold">2. Viết (Khóa luật)</td>
                <td className="py-2.5 pr-3">Khóa nguyên văn 100% tiếng Việt có dấu, con số và bảng màu HEX</td>
                <td className="py-2.5" style={{ color: "var(--text-secondary)" }}>
                  Chặn model tự làm tròn giá (Đề 1) hoặc tự viết lại lời khách (Đề 35).
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold">3. Hình ảnh (Xuất)</td>
                <td className="py-2.5 pr-3">Xuất poster dọc 4:5 (1216 x 1520 px) bám sát logo tải lên</td>
                <td className="py-2.5" style={{ color: "var(--text-secondary)" }}>
                  Đăng ngay trên Facebook, Zalo, Instagram hoặc in đứng tại showroom/sảnh.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
