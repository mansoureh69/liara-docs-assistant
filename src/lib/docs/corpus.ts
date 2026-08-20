export interface DocumentationChunk {
  id: string;
  title: string;
  section: string;
  url: string;
  product: "apps" | "platform" | "databases";
  content: string;
}

// Seed corpus for local development. Replace this module with the output of the
// ingestion job (GitHub docs -> chunks -> database) in production.
export const documentationCorpus: DocumentationChunk[] = [
  {
    id: "nodejs-deploy",
    title: "استقرار برنامه Node.js",
    section: "استقرار برنامه",
    url: "https://docs.liara.ir/paas/nodejs/",
    product: "apps",
    content: "برای استقرار برنامه Node.js ابتدا پروژه را در پنل لیارا ایجاد کنید. فرمان اجرای برنامه باید در package.json تعریف شده باشد و برنامه باید روی پورتی که متغیر محیطی PORT مشخص می‌کند گوش کند. برای بررسی خطاهای استقرار از لاگ‌های برنامه استفاده کنید.",
  },
  {
    id: "app-logs",
    title: "لاگ‌های برنامه",
    section: "عیب‌یابی",
    url: "https://docs.liara.ir/paas/apps/logs/",
    product: "apps",
    content: "لاگ‌های Build و Runtime برای عیب‌یابی استقرار در دسترس هستند. هنگام خطای Build failed یا اجرا نشدن برنامه، ابتدا آخرین لاگ Build و سپس لاگ Runtime را بررسی کنید. متن کامل خطا را بدون اطلاعات حساس با پشتیبانی به اشتراک بگذارید.",
  },
  {
    id: "env-vars",
    title: "متغیرهای محیطی",
    section: "پیکربندی برنامه",
    url: "https://docs.liara.ir/paas/apps/envs/",
    product: "apps",
    content: "متغیرهای محیطی را از تنظیمات برنامه در پنل لیارا تعریف کنید و کلیدهای محرمانه را در کد یا مخزن Git قرار ندهید. برنامه باید مقدار PORT را از محیط بخواند و نباید یک پورت ثابت را فرض کند.",
  },
  {
    id: "custom-domain",
    title: "اتصال دامنه به برنامه",
    section: "دامنه‌ها",
    url: "https://docs.liara.ir/paas/apps/domains/",
    product: "apps",
    content: "برای اتصال دامنه، دامنه را به برنامه اضافه کنید و رکورد DNS خواسته‌شده در مستندات یا پنل را تنظیم کنید. تا انتشار تغییرات DNS ممکن است زمان لازم باشد. وضعیت تأیید دامنه را در پنل بررسی کنید.",
  },
  {
    id: "postgresql-connect",
    title: "اتصال برنامه به پایگاه داده",
    section: "پایگاه داده",
    url: "https://docs.liara.ir/paas/databases/postgresql/",
    product: "databases",
    content: "اطلاعات اتصال پایگاه داده را با متغیرهای محیطی به برنامه بدهید. رشته اتصال و گذرواژه را محرمانه نگه دارید. پیش از اتصال از شبکه یا تنظیمات دسترسی صحیح برنامه و پایگاه داده مطمئن شوید.",
  },
];
