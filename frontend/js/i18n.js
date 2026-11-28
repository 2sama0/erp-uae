// js/i18n.js — الترجمة وتبديل اللغة (عربي / English)
// js/i18n.js - Arabic / English interface translations
const I18N = (() => {
  const KEY = 'erp_lang';
  const dict = { ar: {}, en: {} };
  let lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ar';

  const ar = {
    'القائمة الرئيسية':'Main menu','لوحة التحكم':'Dashboard','المبيعات (الفواتير)':'Sales (Invoices)','العملاء':'Customers','المخازن والمخزون':'Inventory',
    'المشتريات':'Purchases','أوامر الشراء':'Purchase Orders','الموردون':'Suppliers','الحسابات':'Accounting','الدفعات والمصروفات':'Payments & Expenses',
    'دليل الحسابات والقيود':'Chart of Accounts & Entries','التقارير والضريبة':'Reports & Tax','النظام':'System','المستخدمون':'Users','إعدادات الشركة':'Company Settings',
    'تسجيل الخروج':'Logout','الرئيسية':'Home','ليس لديك صلاحية لهذه الصفحة':'You do not have permission to access this page','العودة للوحة التحكم':'Back to Dashboard',
    'تعذر تحميل الصفحة':'Unable to load page','مدير النظام':'Administrator','مبيعات':'Sales','مشتريات':'Purchases','محاسب':'Accountant','أمين مخزن':'Warehouse',
    'تسجيل الدخول':'Sign In','أدخل بيانات الدخول للوصول إلى النظام':'Enter your credentials to access the system','اسم المستخدم':'Username','كلمة المرور':'Password',
    'إظهار كلمة المرور':'Show password','لإنشاء حساب جديد تواصل مع مدير النظام.':'To create an account, contact the system administrator.',
    'العودة للرئيسية':'Back to Home','أدخل اسم المستخدم وكلمة المرور':'Enter your username and password',
    'نظام إدارة معرض السيارات - ERP (الإمارات)':'Car Dealership Management System - ERP (UAE)','نظام ERP متكامل لإدارة معرض سيارات في الإمارات':'A complete ERP system for managing a car showroom in the UAE',
    'يربط المبيعات والمشتريات والمخازن والحسابات في قاعدة بيانات واحدة، بالدرهم الإماراتي وضريبة القيمة المضافة 5%.':'Connect sales, purchases, inventory and accounting in one database, in UAE dirhams with 5% VAT.',
    'دخول النظام':'Enter System','المميزات':'Features','ماذا يقدّم النظام؟':'What does the system offer?','كل عملية في قسم تنعكس تلقائياً في الأقسام الأخرى':'Every transaction in one section is automatically reflected across the others',
    'المبيعات':'Sales','فاتورة ضريبية تخرج السيارة من المخزن وتسجّل القيود المحاسبية آلياً.':'A tax invoice removes the vehicle from inventory and posts accounting entries automatically.',
    'المشتريات':'Purchases','أمر شراء ثم استلام يضيف السيارة برقم الشاسيه إلى المخزن ويسجّل المورد.':'A purchase order and receipt add the vehicle by chassis number to inventory and record the supplier.',
    'المخازن':'Inventory','مخزون السيارات والإكسسوارات وقطع الغيار في عدة مخازن بالإمارات.':'Vehicle, accessory and spare-parts inventory across warehouses in the UAE.',
    'الحسابات والتقارير':'Accounting & Reports','قيد مزدوج كامل وتقارير جاهزة للمراجعة.':'Complete double-entry accounting and audit-ready reports.',
    'روابط سريعة':'Quick Links','تواصل معنا':'Contact Us','نظام ERP لإدارة معارض السيارات':'ERP system for car dealerships','جميع الحقوق محفوظة.':'All rights reserved.',
    'مبيعات الشهر (قبل الضريبة)':'Monthly Sales (Before Tax)','مشتريات الشهر المستلمة':'Purchases Received This Month','مجمل ربح الشهر':'Monthly Gross Profit',
    'صافي الربح قبل الضريبة (الشهر)':'Monthly Net Profit Before Tax','سيارات متوفرة في المخزون':'Vehicles Available in Stock','قيمة المخزون (بالتكلفة)':'Inventory Value (Cost)',
    'مستحقات على العملاء':'Customer Receivables','مستحقات للموردين':'Supplier Payables','النقد والبنك':'Cash & Bank','ضريبة القيمة المضافة المستحقة (الشهر)':'VAT Due (Monthly)',
    'قبل المصروفات':'Before expenses','مخرجات − مدخلات':'Output − Input','فاتورة':'Invoice','فواتير':'Invoices','المبيعات مقابل المشتريات (آخر 6 أشهر)':'Sales vs. Purchases (Last 6 Months)',
    'أعلى العملاء':'Top Customers','العميل':'Customer','الإجمالي':'Total','آخر الفواتير':'Recent Invoices','الرقم':'Number','التاريخ':'Date','الحالة':'Status',
    'تنبيهات نقص المخزون':'Low Stock Alerts','المنتج':'Product','المتوفر':'Available','الحد الأدنى':'Minimum','لا توجد مبيعات بعد':'No sales yet','لا يوجد نقص في المخزون ✔':'No low stock items ✔',
    'لا يوجد نقص في المخزون':'No low stock items','بحث':'Search','بحث بالاسم أو الرمز SKU...':'Search by name or SKU...','بحث برقم الفاتورة أو اسم العميل...':'Search by invoice number or customer name...',
    'بحث بالاسم أو الهاتف أو الهوية أو الكود...':'Search by name, phone, Emirates ID or code...','كل الحالات':'All statuses','كل الأنواع':'All types','من تاريخ':'From date','إلى تاريخ':'To date',
    'عرض':'View','طباعة':'Print','إلغاء':'Cancel','تأكيد':'Confirm','حفظ':'Save','تعديل':'Edit','حذف':'Delete','إضافة':'Add','إضافة بند':'Add line','جديد':'New',
    'مستخدم جديد':'New User','عميل جديد':'New Customer','مورد جديد':'New Supplier','منتج جديد':'New Product','فاتورة بيع جديدة':'New Sales Invoice','أمر شراء جديد':'New Purchase Order',
    'لا توجد بيانات':'No data available','لا توجد فواتير':'No invoices','لا يوجد عملاء':'No customers','لا توجد دفعات':'No payments','لا توجد حركات':'No movements',
    'غير مدفوعة':'Unpaid','مدفوعة جزئياً':'Partially Paid','مدفوعة':'Paid','متأخرة':'Overdue','ملغاة':'Cancelled','مطلوب (لم يُستلم)':'Ordered (Not Received)','مستلم':'Received','ملغي':'Cancelled',
    'نقداً':'Cash','تحويل بنكي':'Bank Transfer','شيك':'Cheque','بطاقة':'Card','تمويل بنكي':'Bank Financing','سند قبض':'Receipt','سند صرف':'Disbursement','مصروف':'Expense',
    'سيارة':'Vehicle','إكسسوار':'Accessory','قطعة غيار':'Spare Part','جديدة':'New','مستعملة':'Used','فرد':'Individual','شركة':'Company','نشط':'Active','معطّل':'Inactive',
    'شراء (دخول)':'Purchase (In)','بيع (خروج)':'Sale (Out)','إلغاء بيع':'Sale Cancelled','نقل بين مخازن':'Transfer','تسوية جرد':'Stock Adjustment','إلغاء شراء':'Purchase Cancelled',
    'أصول':'Assets','خصوم':'Liabilities','حقوق ملكية':'Equity','إيرادات':'Revenue','مصروفات':'Expenses','نظامي':'System','المستخدم':'User','الاسم':'Name','الدور':'Role',
    'الهاتف':'Phone','البريد الإلكتروني':'Email','العنوان':'Address','ملاحظات':'Notes','النوع':'Type','الكود':'Code','الكمية':'Quantity','السعر':'Price','الخصم':'Discount',
    'المجموع':'Subtotal','ضريبة القيمة المضافة':'VAT','الصافي':'Net','المتبقي':'Remaining','المدفوع':'Paid','الدفعات':'Payments','السند':'Voucher','طريقة الدفع':'Payment Method',
    'البند':'Item','الكمية':'Quantity','السعر (د.إ)':'Price (AED)','المتبقي للتحصيل':'Outstanding Receivable','المبيعات (قبل الضريبة)':'Sales (Before Tax)','عدد الفواتير':'Invoice Count',
    'الفواتير':'Invoices','التاريخ':'Date','البنود':'Items','الحالة':'Status','تسجيل دفعة':'Record Payment','إلغاء الفاتورة':'Cancel Invoice','تاريخ الفاتورة':'Invoice Date','تاريخ الاستحقاق':'Due Date',
    'تصدير خارج الدولة (ضريبة 0%)':'Export outside the UAE (0% VAT)','بنود الفاتورة':'Invoice Items','المنتج':'Product','المجموع قبل الضريبة':'Subtotal Before Tax','دفعة مقدمة الآن (د.إ)':'Initial Payment (AED)',
    'طريقة الدفعة المقدمة':'Initial Payment Method','إصدار الفاتورة':'Issue Invoice','أضف عميلاً أولاً من صفحة العملاء':'Add a customer first from the Customers page','أضف منتجاً واحداً على الأقل':'Add at least one product',
    '— اختر منتجاً —':'— Select a product —','تم إصدار الفاتورة':'Invoice issued','تم تسجيل الدفعة':'Payment recorded','تم إلغاء الفاتورة':'Invoice cancelled','تم الحفظ':'Saved','تم الحذف':'Deleted','تم تعطيل العميل':'Customer deactivated',
    'قائمة العملاء':'Customer List','نوع العميل':'Customer Type','الاسم / اسم الشركة':'Name / Company Name','رقم الهاتف':'Phone Number','رقم الهوية الإماراتية':'Emirates ID','رقم الرخصة التجارية':'Trade License Number',
    'الرقم الضريبي TRN':'Tax Registration Number (TRN)','الإمارة':'Emirate','الحد الائتماني (د.إ)':'Credit Limit (AED)','الهاتف':'Phone','الهوية / الرخصة / TRN':'Emirates ID / License / TRN',
    'إجمالي المشتريات':'Total Purchases','الرصيد المستحق':'Outstanding Balance','تعديل عميل':'Edit Customer','البريد':'Email','النوع':'Type','الحد الائتماني':'Credit Limit','فواتير العميل':'Customer Invoices',
    'أفراد':'Individuals','شركات':'Companies','للشركات':'For companies','مثال: 050 123 4567 أو +971 4 123 4567':'Example: 050 123 4567 or +971 4 123 4567','15 رقماً (للشركات المسجلة في ضريبة القيمة المضافة)':'15 digits (VAT-registered companies)',
    'الاسم مطلوب':'Name is required','الرقم الضريبي يجب أن يكون 15 رقماً':'The tax registration number must contain 15 digits','رقم الهوية الإماراتية غير صالح':'Invalid Emirates ID',
    'تم تغيير كلمة المرور':'Password changed','تغيير كلمة المرور':'Change Password','تغيير كلمة مروري':'Change My Password','بيانات الشركة (تظهر في الفاتورة الضريبية)':'Company Information (Shown on Tax Invoices)',
    'اسم الشركة':'Company Name','الرقم الضريبي TRN':'Tax Registration Number (TRN)','المدينة':'City','شعار الشركة':'Company Logo','رابط الشعار':'Logo URL','نسبة ضريبة القيمة المضافة':'VAT Rate',
    'تغيير':'Change','جاري الحفظ...':'Saving...','تمت العملية بنجاح':'Operation completed successfully'
  };
  Object.assign(dict.en, ar);
  // arabic keys become English values
  for (const [arText, enText] of Object.entries(ar)) dict.en[arText] = enText;

  function t(key, params) {
    let s = lang === 'en' ? (dict.en[key] ?? key) : (dict.ar[key] ?? key);
    if (params) for (const k in params) s = s.replaceAll('{' + k + '}', params[k]);
    return s;
  }

  function translateText(text) {
    if (lang !== 'en' || !text) return text;
    let out = text;
    const exact = dict.en[text];
    if (exact && exact !== text) return exact;
    const keys = Object.keys(ar).sort((a,b) => b.length - a.length);
    for (const key of keys) {
      if (out.includes(key)) out = out.replaceAll(key, ar[key]);
    }
    return out;
  }

  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const old = node.nodeValue;
      const next = translateText(old);
      if (next !== old) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    node.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    node.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    node.querySelectorAll('[title],[placeholder],[aria-label]').forEach(el => {
      ['title','placeholder','aria-label'].forEach(attr => {
        if (el.hasAttribute(attr)) el.setAttribute(attr, translateText(el.getAttribute(attr)));
      });
    });
    if (node.hasAttribute && ['TITLE','PLACEHOLDER','ARIA-LABEL'].some(attr => node.hasAttribute(attr.toLowerCase()))) {
      ['title','placeholder','aria-label'].forEach(attr => {
        if (node.hasAttribute(attr)) node.setAttribute(attr, translateText(node.getAttribute(attr)));
      });
    }
  }

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    if (lang === 'en') {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let node;
      while ((node = walker.nextNode())) translateNode(node);
    }
  }

  function setLang(l) { if (!['ar','en'].includes(l)) return; localStorage.setItem(KEY, l); location.reload(); }
  function add(l, obj) { Object.assign(dict[l], obj); }

  const observer = new MutationObserver(mutations => {
    if (lang !== 'en') return;
    mutations.forEach(m => {
      m.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) {
          translateNode(node);
          const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
          let child;
          while ((child = walker.nextNode())) translateNode(child);
        }
      });
      if (m.type === 'characterData') translateNode(m.target);
    });
  });
  if (typeof window !== 'undefined') {
    observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  }

  return { t, apply, setLang, add, translateText, get lang() { return lang; } };
})();
const T = I18N.t;