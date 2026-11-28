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
    'تغيير':'Change','جاري الحفظ...':'Saving...','تمت العملية بنجاح':'Operation completed successfully',

    /* Accounting */
    'قيود اليومية':'Journal Entries','دليل الحسابات':'Chart of Accounts','دفتر الأستاذ':'General Ledger','ميزان المراجعة':'Trial Balance',
    'قيد يدوي':'Manual Journal Entry','بحث برقم القيد أو الوصف...':'Search by journal number or description...',
    'القيود الآلية (المبيعات والمشتريات والدفعات) لا تُعدَّل ولا تُحذف؛ التصحيح يتم بالإلغاء الذي يولّد قيداً عكسياً. القيد اليدوي للتسويات فقط.':'Automatic entries (sales, purchases and payments) cannot be edited or deleted. Corrections are made through reversals. Manual entries are for adjustments only.',
    'الحساب':'Account','مدين':'Debit','دائن':'Credit','لا توجد قيود':'No journal entries','قيد يومية يدوي':'Manual Journal Entry','الوصف':'Description',
    'مجموع المدين':'Total Debit','مجموع الدائن':'Total Credit','ترحيل القيد':'Post Entry','تم ترحيل القيد':'Journal entry posted',
    'حساب جديد':'New Account','الرمز':'Code','الرمز (4 أرقام)':'Code (4 digits)','اسم الحساب':'Account Name','الرصيد الحالي':'Current Balance',
    'تعديل':'Edit','تمت الإضافة':'Added','الرصيد الافتتاحي':'Opening Balance','القيد':'Journal Entry','البيان':'Description','الرصيد':'Balance',
    'الرصيد الختامي':'Closing Balance','لا توجد حركات في الفترة':'No transactions in the period','حركة مدينة':'Debit Movement','حركة دائنة':'Credit Movement',
    'رصيد مدين':'Debit Balance','رصيد دائن':'Credit Balance','الإجمالي — مدين':'Total — Debit','الإجمالي — مدين:':'Total — Debit:',
    'ميزان المراجعة متوازن':'Trial balance is balanced','ميزان المراجعة غير متوازن — راجع القيود':'Trial balance is not balanced — review journal entries',

    /* Payments */
    'الكل':'All','سندات القبض':'Receipts','سندات الصرف':'Payments','السندات':'Vouchers','قبض':'Receipts','صرف':'Payments','مصروفات':'Expenses',
    'سند قبض':'Receipt Voucher','سند صرف لمورد':'Supplier Payment Voucher','مصروف جديد':'New Expense','الفاتورة':'Invoice','أمر الشراء':'Purchase Order',
    'الطرف':'Party','المرجع':'Reference','الطريقة':'Method','المبلغ':'Amount','مرحّل':'Posted','لا توجد سندات':'No vouchers','إلغاء السند':'Cancel Voucher',
    'إلغاء هذا السند؟ سيُعكس قيده المحاسبي ويُعاد فتح المبلغ على الفاتورة.':'Cancel this voucher? Its accounting entry will be reversed and the invoice balance reopened.',
    'تم الإلغاء':'Cancelled','لا توجد فواتير مفتوحة':'No open invoices','المبلغ (د.إ)':'Amount (AED)','المستفيد':'Payee','نوع المصروف':'Expense Type',
    'المبلغ الإجمالي شاملاً الضريبة (د.إ)':'Total Amount Including VAT (AED)','منها ضريبة القيمة المضافة (د.إ)':'Of which VAT (AED)',
    'تظهر في الفاتورة الضريبية للمورد (5%)':'Shown on the supplier tax invoice (5%)','تم تسجيل سند القبض':'Receipt voucher recorded','تم تسجيل سند الصرف':'Payment voucher recorded','تم تسجيل المصروف':'Expense recorded',
    'لا توجد مستحقات للموردين':'No supplier payables','متبقي':'Remaining',

    /* Purchases */
    'المورد':'Supplier','المخزن المستلِم':'Receiving Warehouse','تاريخ استحقاق الدفع':'Payment Due Date','رقم فاتورة المورد':'Supplier Invoice Number',
    'بدون ضريبة (0%)':'Zero Rated (0%)','مثال: استيراد خاضع لآلية الاحتساب العكسي أو مورد غير مسجل':'Example: import subject to reverse charge or an unregistered supplier',
    'البنود':'Line Items','سيارة جديدة (برقم شاسيه)':'New Vehicle (by VIN)','إكسسوار/قطعة جديدة':'New Accessory/Spare Part','إضافة كمية لمنتج موجود':'Add Quantity to Existing Product',
    'ضريبة المدخلات':'Input VAT','حفظ أمر الشراء':'Save Purchase Order','تاريخ الاستلام':'Receipt Date','رقم فاتورة المورد الضريبية':'Supplier Tax Invoice Number',
    'عند الاستلام تدخل الكميات للمخزن، وتُسجَّل ذمة المورد وضريبة المدخلات القابلة للاسترداد.':'On receipt, quantities enter inventory and the supplier liability and recoverable input VAT are recorded.',
    'تم الاستلام وتحديث المخزون والحسابات':'Receipt completed and inventory and accounts updated','سداد للمورد':'Pay Supplier','تم السداد':'Payment completed',
    'إلغاء الأمر':'Cancel Order','سيارة جديدة':'New Vehicle','إكسسوار / قطعة جديدة':'New Accessory / Spare Part','الشركة المصنعة':'Manufacturer','الطراز':'Model','سنة الصنع':'Year',
    'اللون':'Colour','رقم الشاسيه VIN (17 خانة)':'VIN Chassis Number (17 characters)','الحالة':'Status','المسافة (كم)':'Mileage (km)','المواصفات':'Specifications',
    'سعر البيع المتوقع (د.إ)':'Expected Selling Price (AED)','سعر الشراء (د.إ)':'Purchase Price (AED)','التصنيف':'Category','سعر البيع (د.إ)':'Selling Price (AED)',
    'حد إعادة الطلب':'Reorder Level','سعر الوحدة (د.إ)':'Unit Price (AED)','متوفر':'Available','سعر الشراء':'Purchase Price','استلام البضاعة':'Receive Goods','سداد':'Payment',
    'المتبقي للمورد':'Supplier Balance','ضريبة المدخلات القابلة للاسترداد':'Recoverable Input VAT','أضف مورداً أولاً':'Add a supplier first','مواصفات خليجية (GCC)':'GCC Specifications',
    'رقم الشاسيه VIN يجب أن يكون 17 خانة (أحرف وأرقام بدون I و O و Q)':'The VIN must be 17 characters (letters and digits, excluding I, O and Q)',
    'تم إنشاء':'Created',

    /* Inventory */
    'السيارات':'Vehicles','الإكسسوارات وقطع الغيار':'Accessories & Spare Parts','حركة المخزون':'Stock Movements','كل المخازن':'All Warehouses','نقل':'Transfer','جرد':'Stock Count',
    'بحث باسم السيارة أو رقم الشاسيه VIN...':'Search by vehicle name or VIN...',
    'شراء سيارة جديدة للمخزن':'Buy a New Vehicle for Inventory','الرمز':'Code','متوفرة':'Available','مباعة':'Sold','نقص':'Low Stock','متوسط التكلفة':'Average Cost',
    'لا توجد عناصر':'No items','إكسسوار / قطعة غيار جديدة':'New Accessory / Spare Part','الرمز SKU (اختياري)':'SKU Code (optional)','تبدأ الكمية من صفر؛ تدخل الكمية عبر «أمر شراء» حتى تتوافق الحسابات مع المخزون.':'Quantity starts at zero. Use a purchase order to add stock and keep accounting aligned with inventory.',
    'إلى مخزن':'Transfer To','ملاحظة':'Note','تسوية جرد':'Stock Adjustment','الكمية الفعلية':'Actual Quantity','السبب (تالف / فقد / زيادة جرد...)':'Reason (damaged / lost / stock increase...)',
    'يُرحَّل فرق القيمة تلقائياً في الحسابات (مصروفات متنوعة مقابل المخزون).':'The value difference is automatically posted to accounts (miscellaneous expense versus inventory).',
    'تمت التسوية':'Adjustment completed','تم النقل':'Transferred','مخزن جديد':'New Warehouse','الإمارة / الموقع':'Emirate / Location','المسؤول':'Manager','الإشغال':'Utilization',
    'قيمة المخزون':'Inventory Value','اسم المخزن':'Warehouse Name','الموقع':'Location','السعة (وحدات)':'Capacity (units)','كل الحركات':'All Movements','المسافة المقطوعة (كم)':'Mileage (km)',
    'إمارة الترخيص (للمستعمل)':'Registration Emirate (used vehicles)','رقم اللوحة':'Plate Number','تالف / فقد / زيادة جرد':'Damaged / lost / stock increase',

    /* Reports */
    'التقارير المالية والضريبة':'Financial & Tax Reports','قائمة الدخل':'Income Statement','المركز المالي':'Balance Sheet','أعمار الديون':'Receivables Aging','مطابقة المخزون':'Inventory Reconciliation',
    'من':'From','إلى':'To','الإيرادات':'Revenue','تكلفة المبيعات':'Cost of Sales','إجمالي الإيرادات':'Total Revenue','إجمالي تكلفة المبيعات':'Total Cost of Sales','مجمل الربح':'Gross Profit',
    'المصروفات التشغيلية':'Operating Expenses','إجمالي المصروفات':'Total Expenses','صافي الربح قبل ضريبة الشركات':'Net Profit Before Corporate Tax',
    'تقدير ضريبة الشركات (9% على ما يزيد عن 375,000 د.إ سنوياً)':'Estimated Corporate Tax (9% above AED 375,000 annually)','الربح بعد الضريبة التقديرية':'Profit After Estimated Tax',
    'تقدير ضريبة الشركات للاسترشاد فقط ويفترض أن الفترة سنة مالية كاملة؛ الاحتساب الفعلي يتم عبر محاسب قانوني وفق أحكام الهيئة الاتحادية للضرائب.':'Corporate tax estimate is for guidance only and assumes a full financial year. Actual calculation must be performed by a licensed accountant under UAE tax rules.',
    'الأصول = الخصوم + حقوق الملكية':'Assets = Liabilities + Equity','المركز المالي غير متوازن':'Balance sheet is not balanced','إجمالي الأصول':'Total Assets','إجمالي الخصوم':'Total Liabilities',
    'إجمالي حقوق الملكية':'Total Equity','الخصوم + حقوق الملكية':'Liabilities + Equity','ضريبة المخرجات (على المبيعات)':'Output Tax (Sales)','قيمة المبيعات الخاضعة (قبل الضريبة)':'Taxable Sales (Before VAT)',
    'ضريبة المخرجات المستحقة':'Output VAT Due','ضريبة المدخلات (على المشتريات والمصروفات)':'Input Tax (Purchases and Expenses)','قيمة المشتريات من المخزون (قبل الضريبة)':'Taxable Inventory Purchases (Before VAT)',
    'ضريبة المدخلات القابلة للاسترداد':'Recoverable Input VAT','صافي الضريبة المستحقة للهيئة':'Net Tax Payable to the Authority','صافي الضريبة القابلة للاسترداد':'Net Tax Recoverable',
    'غير مستحقة بعد':'Not Yet Due','متأخرة 1–30 يوماً':'Overdue 1–30 Days','31–60 يوماً':'31–60 Days','61–90 يوماً':'61–90 Days','أكثر من 90 يوماً':'Over 90 Days',
    'أيام التأخر':'Days Overdue','لا توجد مستحقات ✔':'No receivables ✔','قيمة المخزون الفعلية':'Physical Inventory Value','رصيد الحساب':'Ledger Balance','الفرق':'Difference',
    'مخزون السيارات (1200)':'Vehicles Inventory (1200)','مخزون الإكسسوارات وقطع الغيار (1210)':'Accessories and Spare Parts Inventory (1210)',
    'قيمة المخزون في المستودعات تطابق أرصدة حسابات المخزون':'Warehouse inventory value matches inventory ledger balances','يوجد فرق بين المخزون الفعلي والحسابات':'There is a difference between physical inventory and accounts',

    /* Suppliers and users */
    'اسم المورد':'Supplier Name','مثال: 04 300 1122 أو 050 123 4567':'Example: 04 300 1122 or 050 123 4567','15 رقماً — مطلوب لاسترداد ضريبة المدخلات':'15 digits — required to recover input VAT',
    'الموردون':'Suppliers','المستحق للمورد':'Supplier Balance','لا يوجد موردون':'No suppliers','تم تعطيل المورد (لديه أوامر شراء)':'Supplier deactivated (it has purchase orders)',
    'المستخدمون والصلاحيات':'Users & Permissions','الصلاحيات':'Permissions','مبيعات (العملاء والفواتير وقبض الدفعات)':'Sales (customers, invoices and receipt payments)',
    'مشتريات (الموردون وأوامر الشراء والصرف)':'Purchasing (suppliers, purchase orders and payments)','محاسب (الحسابات والتقارير وكل السندات)':'Accountant (accounts, reports and all vouchers)',
    'أمين مخزن (المخازن والجرد والنقل)':'Warehouse (inventory, stock counts and transfers)','مدير (كل شيء).':'Administrator (all access).','الدور':'Role','أُنشئ':'Created',
    'الاسم الكامل':'Full Name','اسم المستخدم (إنجليزي)':'Username (English)','8 أحرف على الأقل، حروف وأرقام':'At least 8 characters, including letters and digits',
    'كلمة مرور جديدة (اتركها فارغة بدون تغيير)':'New Password (leave blank to keep current)','تم إنشاء المستخدم':'User created',

    /* Company settings */
    'اسم الشركة (عربي)':'Company Name (Arabic)','اسم الشركة (إنجليزي)':'Company Name (English)','الهاتف':'Phone','البريد':'Email','اسم البنك':'Bank Name','رقم الآيبان IBAN':'IBAN',
    '15 رقماً صادر عن الهيئة الاتحادية للضرائب':'15 digits issued by the Federal Tax Authority','النسبة القياسية في الإمارات 0.05 (5%)':'Standard UAE VAT rate is 0.05 (5%)',
    'يبدأ بـ AE ويتكون من 23 خانة':'Starts with AE and contains 23 characters','تغيير كلمة مروري':'Change My Password','كلمة المرور الحالية':'Current Password','كلمة المرور الجديدة':'New Password'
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