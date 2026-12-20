const today = new Date();
const isoToday = dayString(today);
let currentLanguage = "en";
try { currentLanguage = localStorage.getItem("kirana-language") === "mr" ? "mr" : "en"; }
catch (error) { console.error("Could not read the saved language:", error); }
const locale = () => currentLanguage === "mr" ? "mr-IN" : "en-IN";
const marathi = {
  "STORE MANAGER": "दुकान व्यवस्थापन",
  "Set up your store": "तुमचे दुकान सेट करा",
  "Store details not set": "दुकानाची माहिती सेट केलेली नाही",
  "Store details": "दुकानाची माहिती",
  "WORKSPACE": "कार्यस्थळ",
  "Workspace": "कार्यस्थळ",
  "Overview": "आढावा",
  "Billing": "बिलिंग",
  "Products": "सामान",
  "Product list": "सामान यादी",
  "Stock management": "साठा व्यवस्थापन",
  "Customers & udhar": "ग्राहक आणि उधारी",
  "Sales reports": "विक्री अहवाल",
  "Your store, in control.": "तुमच्या दुकानाचा हिशोब तुमच्या हातात.",
  "Keep track of every sale, stock update and customer credit.": "प्रत्येक विक्री, साठ्यातील बदल आणि ग्राहकाची उधारी नोंदवा.",
  "Owner name not set": "मालकाचे नाव सेट केलेले नाही",
  "Store profile": "दुकान प्रोफाइल",
  "Set up store details": "दुकानाची माहिती सेट करा",
  "Edit store details": "दुकानाची माहिती बदला",
  "Language": "भाषा",
  "About this app": "या ॲपबद्दल",
  "Good day,": "नमस्कार,",
  "Welcome to your store": "तुमच्या दुकानात स्वागत आहे",
  "Here’s what’s happening at your store today.": "आज तुमच्या दुकानातील घडामोडींचा आढावा.",
  "Create new bill": "नवीन बिल तयार करा",
  "Today's total sales": "आजची एकूण विक्री",
  "Today's profit": "आजचा नफा",
  "Total products": "एकूण सामान",
  "In your inventory": "तुमच्या साठ्यात",
  "Low stock products": "कमी साठा असलेले सामान",
  "Needs attention": "लक्ष देणे आवश्यक",
  "Stock levels look good": "साठा योग्य आहे",
  "Today's expenses": "आजचा खर्च",
  "Pending payments": "येणे बाकी",
  "customers": "ग्राहक",
  "with udhar": "उधारी असलेले",
  "bills": "बिले",
  "recorded today": "आज नोंदवली",
  "From today's completed sales": "आजच्या पूर्ण झालेल्या विक्रीतून",
  "expense entries": "खर्चाच्या नोंदी",
  "Sales overview": "विक्रीचा आढावा",
  "Your sales over the last 7 days": "गेल्या ७ दिवसांतील विक्री",
  "Sales over the last seven days": "गेल्या ७ दिवसांतील विक्री",
  "Sales": "विक्री",
  "Stock alerts": "साठ्याबाबत सूचना",
  "Products running low or out": "कमी किंवा संपलेला साठा",
  "View all →": "सर्व पहा →",
  "Out of stock": "साठा संपला",
  "left": "शिल्लक",
  "All products are well stocked": "सर्व सामानाचा साठा पुरेसा आहे",
  "Recent bills": "अलीकडील बिले",
  "Your latest transactions": "तुमचे अलीकडील व्यवहार",
  "View reports →": "अहवाल पहा →",
  "BILL NO.": "बिल क्रमांक",
  "CUSTOMER": "ग्राहक",
  "DATE & TIME": "दिनांक आणि वेळ",
  "PAYMENT": "पेमेंट",
  "AMOUNT": "रक्कम",
  "Paid": "भरले",
  "Cash": "रोख",
  "Online": "ऑनलाइन",
  "Udhar": "उधारी",
  "Customer for udhar": "उधारीसाठी ग्राहक",
  "Select a customer": "ग्राहक निवडा",
  "＋ Add new customer": "＋ नवीन ग्राहक जोडा",
  "Customer name": "ग्राहकाचे नाव",
  "New customer": "नवीन ग्राहक",
  "Payment type not recorded": "पेमेंटचा प्रकार नोंदवलेला नाही",
  "No sales yet today": "आज अजून विक्री नाही",
  "Create your first bill and your sales will show up here.": "पहिले बिल तयार करा; विक्रीची नोंद येथे दिसेल.",
  "Create a bill": "बिल तयार करा",
  "INVENTORY": "साठा",
  "Products": "सामान",
  "Manage your products, prices and available stock.": "सामान, किंमती आणि उपलब्ध साठा व्यवस्थापित करा.",
  "Add new product": "नवीन सामान जोडा",
  "Search products by name, category or barcode...": "नाव, प्रकार किंवा बारकोडने शोधा...",
  "products": "सामान",
  "PRODUCT": "सामान",
  "CATEGORY": "प्रकार",
  "PURCHASE": "खरेदी",
  "SELLING": "विक्री",
  "STOCK": "साठा",
  "STATUS": "स्थिती",
  "LAST UPDATED": "शेवटचा बदल",
  "Purchase price (₹)": "खरेदी किंमत (₹)",
  "Selling price (₹)": "विक्री किंमत (₹)",
  "Available stock": "उपलब्ध साठा",
  "Low stock alert at": "कमी साठ्याची सूचना",
  "In stock": "साठा उपलब्ध",
  "Low stock": "कमी साठा",
  "No matching products": "जुळणारे सामान नाही",
  "Try another search term.": "दुसरा शोध शब्द वापरा.",
  "Your inventory is waiting": "तुमच्या सामानाची वाट पाहत आहे",
  "Add your products to start managing stock and creating bills.": "साठा व्यवस्थापन आणि बिलांसाठी सामान जोडा.",
  "Add your first product": "पहिले सामान जोडा",
  "Add stock": "साठा जोडा",
  "Stock management": "साठा व्यवस्थापन",
  "Track stock levels, receive new stock and review stock movements.": "साठा तपासा, नवीन माल नोंदवा आणि साठ्यातील बदल पहा.",
  "Products tracked": "नोंदवलेले सामान",
  "Across all categories": "सर्व प्रकारांमधून",
  "At or below your alert level": "सूचना मर्यादेइतका किंवा त्यापेक्षा कमी",
  "Products to replenish": "पुन्हा साठा भरायचे सामान",
  "Stock movements": "साठ्यातील बदल",
  "Receipts and sales recorded": "मालाची आवक आणि विक्री नोंदवली",
  "Current stock": "सध्याचा साठा",
  "Stock level and reorder thresholds": "साठा आणि पुन्हा मागवण्याची मर्यादा",
  "AVAILABLE": "उपलब्ध",
  "ALERT AT": "सूचना मर्यादा",
  "No stock to track yet": "नोंदवण्यासाठी साठा नाही",
  "Add products first, then keep your stock levels up to date.": "आधी सामान जोडा, नंतर साठ्याची नोंद अद्ययावत ठेवा.",
  "Go to products": "सामानाकडे जा",
  "Stock history": "साठ्याचा इतिहास",
  "Recent stock receipts and sales": "अलीकडील मालाची आवक आणि विक्री",
  "MOVEMENT": "बदल",
  "QUANTITY": "प्रमाण",
  "NOTE": "टीप",
  "Sale": "विक्री",
  "Stock added": "साठा जोडला",
  "Stock movements will appear here.": "साठ्यातील बदल येथे दिसतील.",
  "POINT OF SALE": "विक्री कक्ष",
  "Create a bill": "बिल तयार करा",
  "Add products to the cart and check out your customer.": "सामान जोडा आणि बिल पूर्ण करा.",
  "Clear bill": "बिल रिकामे करा",
  "Search products...": "सामान शोधा...",
  "available": "उपलब्ध",
  "each": "प्रति",
  "Current bill": "सध्याचे बिल",
  "line item": "सामान",
  "line items": "सामान",
  "New": "नवीन",
  "Customer": "ग्राहक",
  "(optional)": "(ऐच्छिक)",
  "Walk-in customer": "थेट आलेला ग्राहक",
  "Your bill is empty.": "तुमचे बिल रिकामे आहे.",
  "Choose products to add them here.": "येथे जोडण्यासाठी सामान निवडा.",
  "Discount": "सवलत",
  "Subtotal": "एकूण बेरीज",
  "Total payable": "देय एकूण",
  "Complete sale": "विक्री पूर्ण करा",
  "Add products to your inventory before creating a bill.": "बिल करण्यापूर्वी साठ्यात सामान जोडा.",
  "No available products match your search.": "शोधाशी जुळणारे उपलब्ध सामान नाही.",
  "Only": "फक्त",
  "available.": "उपलब्ध.",
  "Add customer": "ग्राहक जोडा",
  "CUSTOMER LEDGER": "ग्राहक खातेवही",
  "Know your customers and keep every pending payment in view.": "ग्राहकांची माहिती आणि बाकी पेमेंटचा मागोवा ठेवा.",
  "Udhar is tracked as a customer balance. Create a bill for a saved customer and choose": "उधारी ग्राहकाच्या बाकी रकमेत नोंदवली जाते. जतन केलेल्या ग्राहकाचे बिल करताना",
  "Record as udhar": "उधारी म्हणून नोंदवा",
  "at checkout.": "हा पर्याय निवडा.",
  "Total pending udhar": "एकूण बाकी उधारी",
  "Customers with balance": "बाकी असलेले ग्राहक",
  "Credit sales recorded": "उधारीवरील विक्री",
  "Search customers by name or mobile...": "नाव किंवा मोबाईलने ग्राहक शोधा...",
  "MOBILE": "मोबाईल",
  "ADDED": "जोडले",
  "PURCHASES": "खरेदी",
  "PENDING UDHAR": "बाकी उधारी",
  "History": "इतिहास",
  "Receive payment": "पेमेंट स्वीकारा",
  "Draft WhatsApp reminder": "WhatsApp उधारी संदेशाचा मसुदा",
  "Customer needs a mobile number before a WhatsApp reminder.": "WhatsApp आठवण पाठवण्यापूर्वी ग्राहकाचा मोबाईल क्रमांक आवश्यक आहे.",
  "No matching customers": "जुळणारे ग्राहक नाहीत",
  "Try another name or mobile number.": "दुसरे नाव किंवा मोबाईल क्रमांक वापरा.",
  "No customers yet": "अजून ग्राहक नाहीत",
  "Add a customer to keep purchase history and udhar in one place.": "खरेदीचा इतिहास आणि उधारी एकत्र ठेवण्यासाठी ग्राहक जोडा.",
  "Add your first customer": "पहिला ग्राहक जोडा",
  "YOUR BUSINESS AT A GLANCE": "तुमच्या व्यवसायाचा आढावा",
  "Sales reports": "विक्री अहवाल",
  "Understand sales, profit and customer credit over time.": "विक्री, नफा आणि ग्राहकांची उधारी समजून घ्या.",
  "Today": "आज",
  "Last 7 days": "मागील ७ दिवस",
  "This month": "हा महिना",
  "This year": "हे वर्ष",
  "Total sales": "एकूण विक्री",
  "Gross profit": "एकूण नफा",
  "Expenses": "खर्च",
  "Best selling products": "सर्वाधिक विकले गेलेले सामान",
  "Ranked by quantity sold ·": "विक्रीच्या प्रमाणानुसार ·",
  "UNITS SOLD": "विकलेले नग",
  "REVENUE": "उत्पन्न",
  "Sales will reveal your best sellers.": "विक्रीनंतर सर्वाधिक विकले गेलेले सामान येथे दिसेल.",
  "Udhar summary": "उधारीचा आढावा",
  "Outstanding customer balances": "ग्राहकांकडून येणे बाकी",
  "Customers owing": "बाकी असलेले ग्राहक",
  "View customer ledger →": "ग्राहक खातेवही पहा →",
  "Sales history": "विक्रीचा इतिहास",
  "BILL": "बिल",
  "PROFIT": "नफा",
  "No sales in this period": "या कालावधीत विक्री नाही",
  "Completed bills will appear here.": "पूर्ण झालेली बिले येथे दिसतील.",
  "EXPENSE DATE": "खर्चाचा दिनांक",
  "RECORDED AT": "नोंदवण्याची वेळ",
  "DESCRIPTION": "तपशील",
  "No expenses recorded in this period.": "या कालावधीत खर्चाची नोंद नाही.",
  "Add an expense": "खर्च जोडा",
  "Add expense": "खर्च जोडा",
  "Customer name": "ग्राहकाचे नाव",
  "Mobile number": "मोबाईल क्रमांक",
  "Product name": "सामानाचे नाव",
  "Category": "प्रकार",
  "Unit": "एकक",
  "Enter product name": "सामानाचे नाव लिहा",
  "Enter category": "प्रकार लिहा",
  "Opening stock": "प्रारंभिक साठा",
  "Barcode (optional)": "बारकोड (ऐच्छिक)",
  "Scan or enter barcode": "बारकोड स्कॅन करा किंवा लिहा",
  "Low stock alert at": "कमी साठ्याची सूचना",
  "Save": "जतन करा",
  "Save details": "माहिती जतन करा",
  "Save changes": "बदल जतन करा",
  "Add product": "सामान जोडा",
  "Cancel": "रद्द करा",
  "Done": "पूर्ण",
  "Edit product": "सामान बदला",
  "Delete": "हटवा",
  "Edit": "बदला",
  "Enter a product name.": "सामानाचे नाव लिहा.",
  "Prices and stock must be zero or more.": "किंमत आणि साठा शून्य किंवा त्यापेक्षा जास्त असावा.",
  "This barcode is already assigned to another product.": "हा बारकोड दुसऱ्या सामानासाठी वापरला आहे.",
  "Product updated.": "सामान अद्ययावत केले.",
  "Product added.": "सामान जोडले.",
  "Delete": "हटवा",
  "Choose a product.": "सामान निवडा.",
  "Enter a whole quantity greater than zero.": "शून्यापेक्षा मोठे पूर्ण प्रमाण लिहा.",
  "Opening stock": "प्रारंभिक साठा",
  "Add a note": "टीप लिहा",
  "Enter the customer's name.": "ग्राहकाचे नाव लिहा.",
  "Enter a valid mobile number.": "योग्य मोबाईल क्रमांक लिहा.",
  "Customer added.": "ग्राहक जोडला.",
  "No mobile number": "मोबाईल क्रमांक दिलेला नाही",
  "Added": "जोडले",
  "Pending balance": "बाकी रक्कम",
  "Total purchases": "एकूण खरेदी",
  "Purchase history": "खरेदीचा इतिहास",
  "No purchases recorded.": "खरेदीची नोंद नाही.",
  "Payments received": "मिळालेली पेमेंट",
  "Payment received": "पेमेंट मिळाले",
  "Udhar payment": "उधारीचे पेमेंट",
  "has a pending balance of": "यांच्याकडे बाकी रक्कम आहे",
  "Amount received (₹)": "मिळालेली रक्कम (₹)",
  "Payment note": "पेमेंटची टीप",
  "Enter an amount greater than zero.": "शून्यापेक्षा जास्त रक्कम लिहा.",
  "Amount cannot exceed the pending balance of": "रक्कम बाकी रकमेपेक्षा जास्त असू शकत नाही:",
  "Payment of": "पेमेंट",
  "received.": "मिळाले.",
  "Record payment": "पेमेंट नोंदवा",
  "Record an expense": "खर्च नोंदवा",
  "Expense description": "खर्चाचा तपशील",
  "Enter expense description": "खर्चाचा तपशील लिहा",
  "Rent": "भाडे",
  "Utilities": "वीज-पाणी",
  "Transport": "वाहतूक",
  "Supplies": "सामान",
  "Staff": "कर्मचारी",
  "Other": "इतर",
  "Amount (₹)": "रक्कम (₹)",
  "Date": "दिनांक",
  "Enter an expense description.": "खर्चाचा तपशील लिहा.",
  "Enter an amount greater than zero.": "शून्यापेक्षा जास्त रक्कम लिहा.",
  "Choose an expense date.": "खर्चाचा दिनांक निवडा.",
  "Expense recorded.": "खर्च नोंदवला.",
  "Record expense": "खर्च नोंदवा",
  "Sale complete": "विक्री पूर्ण",
  "Bill total": "बिलाची एकूण रक्कम",
  "Payment": "पेमेंट",
  "Print bill": "बिल छापा",
  "Share on WhatsApp": "WhatsApp वर शेअर करा",
  "Bill:": "बिल:",
  "Date & time:": "दिनांक आणि वेळ:",
  "Subtotal:": "एकूण बेरीज:",
  "Discount:": "सवलत:",
  "Total:": "एकूण:",
  "Time not recorded": "वेळ नोंदवलेली नाही",
  "Could not read saved store data:": "दुकानाची जतन केलेली माहिती वाचता आली नाही:",
  "Could not save changes. Check browser storage.": "बदल जतन करता आले नाहीत. ब्राउझर स्टोरेज तपासा.",
  "Your store data is saved securely in your account.": "तुमच्या दुकानाची माहिती तुमच्या खात्यात सुरक्षित जतन केली आहे.",
  "Could not save changes. Check your internet connection.": "बदल जतन करता आले नाहीत. इंटरनेट तपासा.",
  "Your store data is saved on this device. Use Products to get started.": "तुमच्या दुकानाची माहिती या उपकरणावर जतन केली आहे. सुरुवात करण्यासाठी सामान उघडा.",
  "＋ Create new bill": "＋ नवीन बिल तयार करा",
  "＋ Add new product": "＋ नवीन सामान जोडा",
  "＋ Add customer": "＋ ग्राहक जोडा",
  "＋ Add stock": "＋ साठा जोडा",
  "＋ Add expense": "＋ खर्च जोडा",
  "＋ Create a bill": "＋ बिल तयार करा",
  "Open navigation": "नेव्हिगेशन उघडा",
  "Full name": "पूर्ण नाव",
  "10-digit mobile number": "१० अंकी मोबाईल क्रमांक",
  "Store name": "दुकानाचे नाव",
  "Owner name (optional)": "मालकाचे नाव (ऐच्छिक)",
  "Product": "सामान",
  "Quantity to add": "जोडायचे प्रमाण",
  "Note (optional)": "टीप (ऐच्छिक)",
  "Payment status": "पेमेंटची स्थिती",
  "Payment method": "पेमेंट पद्धत",
  "Paid now": "आत्ता भरले",
  "Current credit": "सध्याची उधारी",
  "This bill": "हे बिल",
  "Credit after this bill": "या बिलानंतरची एकूण उधारी",
  "Customer mobile": "ग्राहकाचा मोबाईल",
  "Choose a customer before recording udhar.": "उधारी नोंदवण्यापूर्वी ग्राहक निवडा.",
  "A valid mobile number is required to record an udhar bill.": "उधारीचे बिल नोंदवण्यासाठी योग्य मोबाईल क्रमांक आवश्यक आहे.",
  "recorded today": "आज नोंदवली",
  "expense entries": "खर्चाच्या नोंदी",
  "About this app": "या ॲपबद्दल",
  "Amount (₹)": "रक्कम (₹)",
  "No available products match your search.": "शोधाशी जुळणारे उपलब्ध सामान नाही.",
  "Walk-in bills are recorded as paid. Select a saved customer to record udhar.": "थेट आलेल्या ग्राहकाचे बिल भरलेले म्हणून नोंदवले जाते. उधारीसाठी जतन केलेला ग्राहक निवडा.",
  "Store owner": "दुकान मालक",
  "NOTE": "टीप",
  "CURRENT BILL": "सध्याचे बिल",
  "Opening stock": "प्रारंभिक साठा",
  "Add a note": "टीप लिहा",
  "SAVING": "जतन करत आहे",
  "Thank you for shopping with us!": "खरेदी केल्याबद्दल धन्यवाद!",
  "Payment:": "पेमेंट:",
  "Amount": "रक्कम",
  "BILL": "बिल",
  "Bill number": "बिल क्रमांक",
  "Receipt": "पावती",
  "pcs": "नग",
  "pcs, kg, L": "नग, किलो, लिटर"
};
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
function localizeText(value) {
  if (currentLanguage !== "mr") return value;
  const message = String(value);
  if (message === "Language") return "भाषा";
  const count = message.match(/^(\d+) (bills|customers|expense entries|line items?|products|purchases?)$/);
  if (count) {
    const number = new Intl.NumberFormat("mr-IN").format(Number(count[1]));
    const noun = { bills: "बिले", customers: "ग्राहक", "expense entries": "खर्चाच्या नोंदी", "line item": "सामान", "line items": "सामान", products: "सामान", purchase: "खरेदी", purchases: "खरेदी" }[count[2]];
    return `${number} ${noun}`;
  }
  const paymentMatch = message.match(/^Payment of (.+) received\.$/);
  if (paymentMatch) return `${paymentMatch[1]} चे पेमेंट मिळाले.`;
  const completedBillMatch = message.match(/^Bill (.+) completed\.$/);
  if (completedBillMatch) return `बिल ${completedBillMatch[1]} पूर्ण झाले.`;
  const stockMatch = message.match(/^Only (\d+) (.+) available\.$/);
  if (stockMatch) return `फक्त ${new Intl.NumberFormat("mr-IN").format(Number(stockMatch[1]))} ${stockMatch[2]} उपलब्ध.`;
  const addedStockMatch = message.match(/^(\d+) (.+) added to (.+)\.$/);
  if (addedStockMatch) return `${new Intl.NumberFormat("mr-IN").format(Number(addedStockMatch[1]))} ${addedStockMatch[2]} ${addedStockMatch[3]} मध्ये जोडले.`;
  const deleteMatch = message.match(/^Delete (.+)\? This product will be removed from inventory\. Past bills remain unchanged\.$/);
  if (deleteMatch) return `${deleteMatch[1]} सामान हटवायचे? जुनी बिले तशीच राहतील.`;
  return marathi[message] || message;
}
function formatNumber(value) { return new Intl.NumberFormat(locale()).format(Number(value) || 0); }
function applyTranslations(root = document) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('[translate="no"]')) continue;
    if (currentLanguage === "mr") {
      const original = originalTextNodes.get(node) || node.nodeValue;
      const translated = marathi[node.parentElement?.dataset.translationKey || original.trim()];
      if (translated) {
        originalTextNodes.set(node, original);
        const start = original.match(/^\s*/)[0];
        const end = original.match(/\s*$/)[0];
        node.nodeValue = `${start}${translated}${end}`;
      }
    } else {
      const original = originalTextNodes.get(node);
      if (original !== undefined) node.nodeValue = original;
    }
  }
  root.querySelectorAll?.("[placeholder], [title], [aria-label]").forEach(element => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }
    for (const attribute of ["placeholder", "title", "aria-label"]) {
      const value = element.getAttribute(attribute);
      if (currentLanguage === "mr" && value && marathi[value]) {
        if (!originals.has(attribute)) originals.set(attribute, value);
        element.setAttribute(attribute, marathi[originals.get(attribute)]);
      } else if (currentLanguage === "en" && originals.has(attribute)) {
        element.setAttribute(attribute, originals.get(attribute));
      }
    }
  });
  document.documentElement.lang = currentLanguage === "mr" ? "mr" : "en";
}
const icons = { rice: "🌾", dairy: "🥛", snack: "🍪", oil: "🫙", spice: "🌶️", soap: "🧼", fruit: "🍎", default: "📦" };
const initialState = { store: { name: "", owner: "" }, products: [], customers: [], bills: [], expenses: [], stockHistory: [] };
let state = structuredClone(initialState);
let activePage = "dashboard";
let billCart = [];
let currentBillCustomer = "";
let billDiscount = 0;
let productQuery = "";
let customerQuery = "";
let reportPeriod = "month";

function mergeSaved(saved) {
  if (!saved || typeof saved !== "object") return structuredClone(initialState);
  return { ...structuredClone(initialState), ...saved, store: { ...initialState.store, ...(saved.store || {}) } };
}

// Called by auth.js after login, with this user's data from the cloud
window.kiranaStart = function (cloudData) {
  state = mergeSaved(cloudData);
  billCart = [];
  currentBillCustomer = "";
  billDiscount = 0;

  updateStoreIdentity();
  renderPage();
};

let saveTimer;
function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (!window.kiranaCloud) return;
    window.kiranaCloud.save(state).catch(error => {
      console.error("Could not save:", error);
      toast("Could not save changes. Check your internet connection.");
    });
  }, 500);
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function money(value) { return new Intl.NumberFormat(locale(), { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value) || 0); }
function dayString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function nextBillId(date = isoToday) {
  const [, month, day] = date.split("-");
  const sequence = state.bills.filter(bill => bill.date === date).length + 1;
  return `${month}${day}t-${String(sequence).padStart(2, "0")}`;
}
function shortDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
}
function timeString(value) { return new Date(value).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }); }
function dateTimeString(value, fallbackDate = "") {
  if (value) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleString(locale(), { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
    }
  }
  return fallbackDate ? `${shortDate(fallbackDate)} · ${localizeText("Time not recorded")}` : localizeText("Time not recorded");
}
function timestampValue(record) {
  const value = record.createdAt || record.updatedAt;
  const parsed = value ? new Date(value).getTime() : 0;
  return Number.isNaN(parsed) ? 0 : parsed;
}
function productIcon(category = "") {
  const key = category.toLowerCase();
  if (/rice|grain|atta|flour|pulse/.test(key)) return icons.rice;
  if (/dairy|milk|curd/.test(key)) return icons.dairy;
  if (/snack|biscuit|food/.test(key)) return icons.snack;
  if (/oil|ghee/.test(key)) return icons.oil;
  if (/spice|masala/.test(key)) return icons.spice;
  if (/soap|personal|clean/.test(key)) return icons.soap;
  if (/fruit|vegetable/.test(key)) return icons.fruit;
  return icons.default;
}
function toast(message) {
  const root = document.getElementById("toast-root");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = localizeText(message);
  root.appendChild(item);
  setTimeout(() => item.remove(), 3000);
}
function soldBills(from, to) {
  return state.bills.filter(bill => bill.date >= from && bill.date <= to);
}
function billProfit(bill) {
  return bill.items.reduce((sum, item) => sum + (item.price - item.cost) * item.qty, 0) - (bill.discount || 0);
}
function expensesBetween(from, to) {
  return state.expenses.filter(expense => expense.date >= from && expense.date <= to);
}
function todayTotals() {
  const bills = soldBills(isoToday, isoToday);
  const expenses = expensesBetween(isoToday, isoToday);
  return {
    sales: bills.reduce((sum, bill) => sum + bill.total, 0),
    profit: bills.reduce((sum, bill) => sum + billProfit(bill), 0),
    expenses: expenses.reduce((sum, expense) => sum + expense.amount, 0),
    pending: state.customers.reduce((sum, customer) => sum + customer.balance, 0)
  };
}
function pageTitle(page) {
  return ({ dashboard: "Overview", billing: "Billing", products: "Products", stock: "Stock management", customers: "Customers & udhar", reports: "Sales reports" })[page] || "Overview";
}
function setPage(page) {
  activePage = page;
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  document.getElementById("breadcrumb-current").textContent = localizeText(pageTitle(page));
  document.getElementById("sidebar").classList.remove("open");
  renderPage();
}
function renderPage() {
  const root = document.getElementById("page-content");
  const renderers = { dashboard: renderDashboard, billing: renderBilling, products: renderProducts, stock: renderStock, customers: renderCustomers, reports: renderReports };
  root.innerHTML = (renderers[activePage] || renderDashboard)();
  bindPageEvents();
  applyTranslations(root);
}
function storeInitials(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  return words.length ? words.slice(0, 2).map(word => word[0].toUpperCase()).join("") : "+";
}
function updateStoreIdentity() {
  const name = state.store.name.trim();
  const owner = state.store.owner.trim();
  document.getElementById("store-name").textContent = name || "Set up your store";
  document.getElementById("store-subtitle").textContent = name ? "Store details" : "Store details not set";
  document.getElementById("store-avatar").textContent = storeInitials(name);
  document.getElementById("owner-name").textContent = owner || "Owner name not set";
  document.getElementById("owner-avatar").textContent = storeInitials(owner);
  document.getElementById("top-avatar").textContent = storeInitials(owner || name);
}
function promptStoreSetup() {
  openModal(
    "Welcome! Set up your store",
    `<div class="form-grid">
      ${field("Shop name", "storeName", {
        required: true,
        span: true,
        placeholder: "Enter your shop name"
      })}
      ${field("Owner name", "ownerName", {
        required: true,
        span: true,
        placeholder: "Enter owner's name"
      })}
    </div>`,
    data => {
      const name = String(data.get("storeName") || "").trim();
      const owner = String(data.get("ownerName") || "").trim();

      if (!name) return "Please enter your shop name.";
      if (!owner) return "Please enter the owner's name.";

      state.store = { ...state.store, name, owner };

      saveState();
      updateStoreIdentity();
      renderPage();
      toast("Store details saved.");

      return null;
    },
    "Save and continue"
  );
}
function editStoreDetails() {
  openModal("Store details", `<div class="form-grid">${field("Store name","storeName",{value:state.store.name,span:true,placeholder:"Enter your store name"})}${field("Owner name (optional)","ownerName",{value:state.store.owner,span:true,placeholder:"Enter the owner's name"})}</div>`, data => {
    state.store = {
      name: String(data.get("storeName") || "").trim(),
      owner: String(data.get("ownerName") || "").trim()
    };
    saveState();
    updateStoreIdentity();
    renderPage();
    toast("Store details saved.");
    return null;
  }, "Save details");
}
function heading(kicker, title, subtitle, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${action}</div>`;
}
function stat(label, value, foot, icon, tone = "") {
  const displayValue = typeof value === "number" ? formatNumber(value) : value;
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${tone}">${icon}</span></div><div class="stat-value">${displayValue}</div><div class="stat-foot">${foot}</div></article>`;
}
function emptyState(icon, title, message, button = "") {
  return `<div class="empty-state"><div class="empty-art">${icon}</div><h3>${title}</h3><p>${message}</p>${button}</div>`;
}
function dashboardChart() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const iso = dayString(date);
    const value = soldBills(iso, iso).reduce((sum, bill) => sum + bill.total, 0);
    days.push({ label: date.toLocaleDateString(locale(), { weekday: "short" }), value });
  }
  const max = Math.max(...days.map(day => day.value), 1);
  const points = days.map((day, index) => `${12 + index * 16},${135 - (day.value / max) * 112}`).join(" ");
  const areaPoints = `12,140 ${points} 108,140`;
  return `<div class="chart-area"><svg viewBox="0 0 120 150" preserveAspectRatio="none" role="img" aria-label="Sales over the last seven days"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#269461" stop-opacity=".2"/><stop offset="100%" stop-color="#269461" stop-opacity="0"/></linearGradient></defs><line class="chart-grid" x1="0" y1="24" x2="120" y2="24"/><line class="chart-grid" x1="0" y1="62" x2="120" y2="62"/><line class="chart-grid" x1="0" y1="100" x2="120" y2="100"/><polygon class="chart-fill" points="${areaPoints}"/><polyline class="chart-line" points="${points}"/></svg></div><div class="chart-labels">${days.map(day => `<span>${day.label}</span>`).join("")}</div>`;
}
function renderDashboard() {
  const totals = todayTotals();
  const lowStock = state.products.filter(product => product.stock <= product.lowStock).sort((a, b) => a.stock - b.stock).slice(0, 4);
  const bills = [...state.bills].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const action = `<button class="button primary" data-action="go-billing">＋ Create new bill</button>`;
  const productCount = state.products.length;
  const lowCount = state.products.filter(product => product.stock <= product.lowStock).length;
  const pendingCount = state.customers.filter(customer => customer.balance > 0).length;
  const greeting = state.store.owner
    ? currentLanguage === "mr" ? `नमस्कार, ${esc(state.store.owner)} 👋` : `Good day, ${esc(state.store.owner)} 👋`
    : "Welcome to your store";
  return `${heading(today.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" }).toUpperCase(), greeting, "Here’s what’s happening at your store today.", action)}
    <section class="stats-grid">
      ${stat("Today's total sales", money(totals.sales), `<span class="positive">${localizeText(`${soldBills(isoToday, isoToday).length} bills`)}</span> ${currentLanguage==="mr"?"आज नोंदवली":"recorded today"}`, "₹")}
      ${stat("Today's profit", money(totals.profit), "From today's completed sales", "↗")}
      ${stat("Total products", productCount, `<span class="positive">In your inventory</span>`, "▦")}
      ${stat("Low stock products", lowCount, lowCount ? `<span class="warning">Needs attention</span>` : "Stock levels look good", "!", lowCount ? "orange" : "")}
      ${stat("Today's expenses", money(totals.expenses), localizeText(`${expensesBetween(isoToday, isoToday).length} expense entries`), "−", "orange")}
      ${stat("Pending payments", money(totals.pending), `<span class="warning">${localizeText(`${pendingCount} customers`)}</span> ${currentLanguage==="mr"?"उधारी असलेले":"with udhar"}`, "◷", "red")}
    </section>
    <section class="content-grid">
      <article class="panel"><div class="panel-header"><div><h2>Sales overview</h2><p>Your sales over the last 7 days</p></div><span class="legend"><i class="legend-dot"></i>Sales</span></div><div class="panel-body">${dashboardChart()}</div></article>
      <article class="panel"><div class="panel-header"><div><h2>Stock alerts</h2><p>Products running low or out</p></div><button class="button ghost small" data-page="stock">View all →</button></div><div class="panel-body"><div class="stock-list">${lowStock.length ? lowStock.map(product => `<div class="stock-row"><span class="product-thumb">${productIcon(product.category)}</span><span class="stock-product"><strong>${esc(product.name)}</strong><small>${esc(product.category || "Uncategorised")}</small></span><span class="stock-count ${product.stock === 0 ? "out" : ""}">${product.stock === 0 ? "Out of stock" : currentLanguage==="mr"?`${formatNumber(product.stock)} शिल्लक`:`${formatNumber(product.stock)} left`}</span></div>`).join("") : `<div class="empty-mini">All products are well stocked</div>`}</div></div></article>
    </section>
    <section class="panel table-panel"><div class="panel-header"><div><h2>Recent bills</h2><p>Your latest transactions</p></div><button class="button ghost small" data-page="reports">View reports →</button></div>
      ${bills.length ? `<div class="table-wrap"><table><thead><tr><th>BILL NO.</th><th>CUSTOMER</th><th>DATE &amp; TIME</th><th>PAYMENT</th><th>AMOUNT</th></tr></thead><tbody>${bills.map(bill => `<tr><td><strong>${esc(bill.id)}</strong></td><td>${esc(customerName(bill.customerId))}</td><td>${dateTimeString(bill.createdAt,bill.date)}</td><td>${paymentPill(bill)}</td><td><strong>${money(bill.total)}</strong></td></tr>`).join("")}</tbody></table></div>` : emptyState("▤", "No sales yet today", "Create your first bill and your sales will show up here.", `<button class="button primary" data-action="go-billing">Create a bill</button>`)}
    </section>`;
}
function customerName(id) {
  if (!id) return "Walk-in customer";
  return state.customers.find(customer => customer.id === id)?.name || "Walk-in customer";
}
function paymentPill(bill) {
  const paymentType=paymentTypeLabel(bill);
  return `<span class="pill ${paymentType==="Udhar"?"warning":""}">${paymentType}</span>`;
}
function paymentTypeLabel(bill) {
  if(bill.credit||bill.paymentMethod==="udhar")return "Udhar";
  if(bill.paymentMethod==="cash")return "Cash";
  if(bill.paymentMethod==="online")return "Online";
  return "Payment type not recorded";
}
function renderProducts() {
  const query = productQuery.trim().toLowerCase();
  const products = state.products.filter(product => `${product.name} ${product.category} ${product.barcode || ""}`.toLowerCase().includes(query));
  const action = `<button class="button primary" data-action="add-product">＋ Add new product</button>`;
  return `${heading("INVENTORY", "Products", "Manage your products, prices and available stock.", action)}
    <div class="toolbar"><div class="search-box"><input id="product-search" placeholder="Search products by name, category or barcode..." value="${esc(productQuery)}" /></div><span class="toolbar-spacer"></span><span class="muted" style="font-size:10px">${localizeText(`${products.length} products`)}</span></div>
    <section class="panel table-panel">${products.length ? `<div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PURCHASE</th><th>SELLING</th><th>STOCK</th><th>STATUS</th><th>LAST UPDATED</th><th></th></tr></thead><tbody>${products.map(product => `<tr><td><span class="table-primary"><span class="table-thumb">${productIcon(product.category)}</span><strong>${esc(product.name)}</strong></span></td><td>${esc(product.category || "—")}</td><td>${money(product.purchasePrice)}</td><td><strong>${money(product.sellingPrice)}</strong></td><td>${formatNumber(product.stock)} ${esc(product.unit || "pcs")}</td><td>${stockPill(product)}</td><td>${dateTimeString(product.updatedAt||product.createdAt)}</td><td><div class="row-actions"><button class="action-link" data-action="edit-product" data-id="${product.id}">Edit</button><button class="action-link danger-zone" data-action="delete-product" data-id="${product.id}">Delete</button></div></td></tr>`).join("")}</tbody></table></div>` : emptyState("▦", query ? "No matching products" : "Your inventory is waiting", query ? "Try another search term." : "Add your products to start managing stock and creating bills.", query ? "" : `<button class="button primary" data-action="add-product">Add your first product</button>`)}</section>`;
}
function stockPill(product) {
  if (product.stock === 0) return `<span class="pill danger">Out of stock</span>`;
  if (product.stock <= product.lowStock) return `<span class="pill warning">Low stock</span>`;
  return `<span class="pill">In stock</span>`;
}
function renderStock() {
  const products = [...state.products].sort((a, b) => a.stock - b.stock);
  const low = products.filter(product => product.stock <= product.lowStock).length;
  return `${heading("INVENTORY", "Stock management", "Track stock levels, receive new stock and review stock movements.", `<button class="button primary" data-action="add-stock">＋ Add stock</button>`)}
    <div class="stats-grid">${stat("Products tracked", products.length, "Across all categories", "▦")}${stat("Low stock", low, "At or below your alert level", "!", low ? "orange" : "")}${stat("Out of stock", products.filter(product => product.stock === 0).length, "Products to replenish", "×", "red")}${stat("Stock movements", state.stockHistory.length, "Receipts and sales recorded", "↗")}</div>
    <section class="panel table-panel"><div class="panel-header"><div><h2>Current stock</h2><p>Stock level and reorder thresholds</p></div><span class="muted" style="font-size:10px">${localizeText(`${products.length} products`)}</span></div>${products.length ? `<div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>AVAILABLE</th><th>ALERT AT</th><th>STATUS</th><th></th></tr></thead><tbody>${products.map(product => `<tr><td><span class="table-primary"><span class="table-thumb">${productIcon(product.category)}</span><strong>${esc(product.name)}</strong></span></td><td>${esc(product.category || "—")}</td><td><strong>${formatNumber(product.stock)}</strong> ${esc(product.unit || "pcs")}</td><td>${formatNumber(product.lowStock)}</td><td>${stockPill(product)}</td><td><button class="action-link" data-action="add-stock" data-id="${product.id}">＋ Add stock</button></td></tr>`).join("")}</tbody></table></div>` : emptyState("↗", "No stock to track yet", "Add products first, then keep your stock levels up to date.", `<button class="button primary" data-page="products">Go to products</button>`)}</section>
    <section class="panel table-panel" style="margin-top:15px"><div class="panel-header"><div><h2>Stock history</h2><p>Recent stock receipts and sales</p></div></div>${state.stockHistory.length ? `<div class="table-wrap"><table><thead><tr><th>DATE &amp; TIME</th><th>PRODUCT</th><th>MOVEMENT</th><th>QUANTITY</th><th>NOTE</th></tr></thead><tbody>${[...state.stockHistory].sort((a,b)=>timestampValue(b)-timestampValue(a)).slice(0,12).map(move=>`<tr><td>${dateTimeString(move.createdAt,move.date)}</td><td><strong>${esc(productName(move.productId))}</strong></td><td>${move.type === "sale" ? `<span class="pill warning">Sale</span>` : `<span class="pill">Stock added</span>`}</td><td class="${move.type === "sale" ? "text-red" : "text-green"}">${move.type === "sale" ? "−" : "+"}${formatNumber(move.quantity)}</td><td>${esc(move.note || "—")}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-mini">Stock movements will appear here.</div>`}</section>`;
}
function productName(id) { return state.products.find(product => product.id === id)?.name || "Deleted product"; }
function renderBilling() {
  const products = state.products.filter(product => product.stock > 0 && product.name.toLowerCase().includes((document.getElementById("bill-product-search")?.value || "").toLowerCase()));
  const subtotal = billCart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const total = Math.max(0, subtotal - Math.max(0, Number(billDiscount) || 0));
  return `${heading("POINT OF SALE", "Create a bill", "Add products to the cart and check out your customer.", `<button class="button" data-action="clear-cart">Clear bill</button>`)}
    <div class="billing-layout">
      <section class="panel page-card bill-products"><div class="toolbar" style="margin-bottom:0"><div class="search-box bill-search"><input id="bill-product-search" placeholder="Search products..." /></div></div>
        <div class="bill-product-list">${products.length ? products.map(product => `<button class="bill-product" data-action="cart-add" data-id="${product.id}"><span class="table-thumb">${productIcon(product.category)}</span><span class="bill-product-info"><strong>${esc(product.name)}</strong><small>${formatNumber(product.stock)} ${esc(product.unit || "pcs")} ${localizeText("available")}</small></span><span class="bill-product-price">${money(product.sellingPrice)}</span></button>`).join("") : `<div class="empty-mini" style="grid-column:1/-1">${state.products.length ? "No available products match your search." : "Add products to your inventory before creating a bill."}</div>`}</div>
      </section>
      <aside class="panel bill-side"><div class="panel-header"><div><h2>Current bill</h2><p>${localizeText(`${billCart.length} ${billCart.length === 1 ? "line item" : "line items"}`)}</p></div><span class="pill">New</span></div><div class="panel-body">
        <div class="field bill-customer"><label for="bill-customer">Customer <span class="muted">(optional)</span></label><select class="form-control" id="bill-customer"><option value="">Walk-in customer</option>${state.customers.map(customer => `<option value="${customer.id}" ${currentBillCustomer === customer.id ? "selected" : ""}>${esc(customer.name)}${customer.balance > 0 ? ` · owes ${money(customer.balance)}` : ""}</option>`).join("")}</select></div>
        <div>${billCart.length ? billCart.map(line => `<div class="bill-line"><div><div class="bill-line-name">${esc(line.name)}</div><div class="bill-line-meta">${money(line.price)} ${localizeText("each")} · ${money(line.price * line.qty)}</div></div><div class="qty-control"><button data-action="cart-qty" data-id="${line.productId}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${formatNumber(line.qty)}</span><button data-action="cart-qty" data-id="${line.productId}" data-delta="1" aria-label="Increase quantity">＋</button></div></div>`).join("") : `<div class="bill-empty">Your bill is empty.<br/>Choose products to add them here.</div>`}</div>
        <div class="discount-row"><span class="muted" style="font-size:10px">Discount</span><label class="discount-input">₹<input type="number" min="0" max="${subtotal}" id="bill-discount" value="${esc(billDiscount)}" aria-label="Discount amount" /></label></div>
        <div class="bill-summary"><div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="summary-row"><span>Discount</span><span>− ${money(billDiscount)}</span></div><div class="summary-row total"><span>Total payable</span><span>${money(total)}</span></div></div>
        <button class="button primary full-width" data-action="checkout" ${billCart.length ? "" : "disabled"}>${localizeText("Complete sale")} · ${money(total)}</button>
      </div></aside>
    </div>`;
}
function renderCustomers() {
  const query = customerQuery.toLowerCase().trim();
  const customers = state.customers.filter(customer => `${customer.name} ${customer.phone}`.toLowerCase().includes(query));
  const pending = state.customers.reduce((sum, customer) => sum + customer.balance, 0);
  const creditSales = state.bills.filter(bill => bill.credit).reduce((sum, bill) => sum + bill.total, 0);
  return `${heading("CUSTOMER LEDGER", "Customers & udhar", "Know your customers and keep every pending payment in view.", `<button class="button primary" data-action="add-customer">＋ Add customer</button>`)}
    <div class="notice">Udhar is tracked as a customer balance. Create a bill for a saved customer and choose <strong>Record as udhar</strong> at checkout.</div>
    <div class="report-summary"><div class="report-card"><span>Total pending udhar</span><strong>${money(pending)}</strong></div><div class="report-card"><span>Customers with balance</span><strong>${formatNumber(state.customers.filter(customer => customer.balance > 0).length)}</strong></div><div class="report-card"><span>Credit sales recorded</span><strong>${money(creditSales)}</strong></div></div>
    <div class="toolbar"><div class="search-box"><input id="customer-search" placeholder="Search customers by name or mobile..." value="${esc(customerQuery)}" /></div><span class="toolbar-spacer"></span><span class="muted" style="font-size:10px">${localizeText(`${customers.length} customers`)}</span></div>
    <section class="panel table-panel">${customers.length ? `<div class="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>MOBILE</th><th>ADDED</th><th>PURCHASES</th><th>PENDING UDHAR</th><th></th></tr></thead><tbody>${customers.map(customer=>{const purchases=state.bills.filter(bill=>bill.customerId===customer.id);return `<tr><td><span class="customer-card"><span class="customer-avatar">${esc(customer.name.slice(0,1).toUpperCase())}</span><span class="customer-info"><strong>${esc(customer.name)}</strong><small>${localizeText(`${purchases.length} ${purchases.length===1?"purchase":"purchases"}`)}</small></span></span></td><td>${esc(customer.phone || "—")}</td><td>${dateTimeString(customer.createdAt)}</td><td>${money(purchases.reduce((sum,bill)=>sum+bill.total,0))}</td><td class="${customer.balance>0?"text-amber":"muted"}"><strong>${money(customer.balance)}</strong></td><td><div class="row-actions"><button class="action-link" data-action="customer-detail" data-id="${customer.id}">History</button>${customer.balance>0?`<button class="action-link" data-action="receive-payment" data-id="${customer.id}">Receive payment</button><button class="action-link" title="Draft WhatsApp reminder" aria-label="Draft WhatsApp reminder" data-action="whatsapp-reminder" data-id="${customer.id}">WhatsApp</button>`:""}</div></td></tr>`;}).join("")}</tbody></table></div>`:emptyState("♙",query?"No matching customers":"No customers yet",query?"Try another name or mobile number.":"Add a customer to keep purchase history and udhar in one place.",query?"":`<button class="button primary" data-action="add-customer">Add your first customer</button>`)}</section>`;
}
function periodRange(period) {
  const end = new Date();
  const start = new Date(end);
  if (period === "day") start.setHours(0,0,0,0);
  if (period === "week") start.setDate(start.getDate()-6);
  if (period === "month") start.setDate(1);
  if (period === "year") start.setMonth(0,1);
  return [dayString(start), dayString(end)];
}
function renderReports() {
  const [from,to] = periodRange(reportPeriod);
  const bills = soldBills(from,to);
  const expenses = expensesBetween(from,to);
  const sales = bills.reduce((sum,bill)=>sum+bill.total,0);
  const profit = bills.reduce((sum,bill)=>sum+billProfit(bill),0);
  const expenseTotal = expenses.reduce((sum,expense)=>sum+expense.amount,0);
  const best = {};
  bills.forEach(bill=>bill.items.forEach(item=>{best[item.name]=(best[item.name]||0)+item.qty;}));
  const topProducts = Object.entries(best).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const selectedLabel = localizeText(reportPeriod === "day" ? "Today" : reportPeriod === "week" ? "Last 7 days" : reportPeriod === "month" ? "This month" : "This year");
  return `${heading("YOUR BUSINESS AT A GLANCE", "Sales reports", "Understand sales, profit and customer credit over time.", `<div class="report-filter"><select class="select-control" id="report-period"><option value="day" ${reportPeriod==="day"?"selected":""}>Today</option><option value="week" ${reportPeriod==="week"?"selected":""}>Last 7 days</option><option value="month" ${reportPeriod==="month"?"selected":""}>This month</option><option value="year" ${reportPeriod==="year"?"selected":""}>This year</option></select></div>`)}
    <div class="report-summary"><div class="report-card"><span>${localizeText("Total sales")} · ${selectedLabel}</span><strong>${money(sales)}</strong></div><div class="report-card"><span>${localizeText("Gross profit")} · ${selectedLabel}</span><strong>${money(profit)}</strong></div><div class="report-card"><span>${localizeText("Expenses")} · ${selectedLabel}</span><strong>${money(expenseTotal)}</strong></div></div>
    <section class="content-grid">
      <article class="panel table-panel"><div class="panel-header"><div><h2>Best selling products</h2><p>${localizeText("Ranked by quantity sold ·")} ${selectedLabel.toLowerCase()}</p></div></div>${topProducts.length?`<div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>UNITS SOLD</th><th>REVENUE</th></tr></thead><tbody>${topProducts.map(([name,qty])=>{const revenue=bills.reduce((sum,bill)=>sum+bill.items.filter(item=>item.name===name).reduce((sub,item)=>sub+item.price*item.qty,0),0);return `<tr><td><strong>${esc(name)}</strong></td><td>${formatNumber(qty)}</td><td>${money(revenue)}</td></tr>`;}).join("")}</tbody></table></div>`:`<div class="empty-mini">Sales will reveal your best sellers.</div>`}</article>
      <article class="panel table-panel"><div class="panel-header"><div><h2>Udhar summary</h2><p>Outstanding customer balances</p></div></div><div class="panel-body"><div class="detail-kpis"><div class="detail-kpi"><small>Pending payments</small><strong>${money(state.customers.reduce((sum,c)=>sum+c.balance,0))}</strong></div><div class="detail-kpi"><small>Customers owing</small><strong>${formatNumber(state.customers.filter(customer=>customer.balance>0).length)}</strong></div></div><button class="button small" data-page="customers">View customer ledger →</button></div></article>
    </section>
    <section class="panel table-panel"><div class="panel-header"><div><h2>Sales history</h2><p>${shortDate(from)} – ${shortDate(to)}</p></div><button class="button small" data-action="add-expense">＋ Add expense</button></div>${bills.length?`<div class="table-wrap"><table><thead><tr><th>DATE &amp; TIME</th><th>BILL</th><th>CUSTOMER</th><th>PAYMENT</th><th>SALES</th><th>PROFIT</th></tr></thead><tbody>${[...bills].sort((a,b)=>timestampValue(b)-timestampValue(a)).map(bill=>`<tr><td>${dateTimeString(bill.createdAt,bill.date)}</td><td><strong>${esc(bill.id)}</strong></td><td>${esc(customerName(bill.customerId))}</td><td>${paymentPill(bill)}</td><td>${money(bill.total)}</td><td class="text-green">${money(billProfit(bill))}</td></tr>`).join("")}</tbody></table></div>`:emptyState("▥","No sales in this period","Completed bills will appear here.")}</section>
    <section class="panel table-panel" style="margin-top:15px"><div class="panel-header"><div><h2>Expenses</h2><p>${shortDate(from)} – ${shortDate(to)}</p></div></div>${expenses.length?`<div class="table-wrap"><table><thead><tr><th>EXPENSE DATE</th><th>RECORDED AT</th><th>DESCRIPTION</th><th>CATEGORY</th><th>AMOUNT</th></tr></thead><tbody>${expenses.map(expense=>`<tr><td>${shortDate(expense.date)}</td><td>${dateTimeString(expense.createdAt)}</td><td><strong>${esc(expense.description)}</strong></td><td>${esc(expense.category)}</td><td>${money(expense.amount)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty-mini">No expenses recorded in this period. <button class="action-link" data-action="add-expense">Add an expense</button></div>`}</section>`;
}
function bindPageEvents() {
  const productSearch = document.getElementById("product-search");
  if (productSearch) productSearch.addEventListener("input", event => { productQuery = event.target.value; renderPage(); document.getElementById("product-search")?.focus(); const input=document.getElementById("product-search"); input?.setSelectionRange(input.value.length,input.value.length); });
  const customerSearch = document.getElementById("customer-search");
  if (customerSearch) customerSearch.addEventListener("input", event => { customerQuery = event.target.value; const pos=event.target.selectionStart; renderPage(); const input=document.getElementById("customer-search"); input?.focus(); input?.setSelectionRange(pos,pos); });
  const billSearch = document.getElementById("bill-product-search");
  if (billSearch) billSearch.addEventListener("input", () => { const query=billSearch.value; renderPage(); const input=document.getElementById("bill-product-search"); input.value=query; input.focus(); input.setSelectionRange(query.length,query.length); });
  const customerSelect = document.getElementById("bill-customer");
  if (customerSelect) customerSelect.addEventListener("change", event => { currentBillCustomer=event.target.value; });
  const discountInput = document.getElementById("bill-discount");
  if (discountInput) discountInput.addEventListener("change", event => { billDiscount=Math.max(0,Number(event.target.value)||0); renderPage(); });
  const periodSelect = document.getElementById("report-period");
  if (periodSelect) periodSelect.addEventListener("change", event => { reportPeriod=event.target.value; renderPage(); });
}
function openModal(title, body, onSubmit, submitLabel = "Save") {
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><form id="modal-form"><div class="modal-head"><h2>${esc(title)}</h2><button class="modal-close" type="button" aria-label="Close">×</button></div><div class="modal-body">${body}<div class="form-error" id="form-error"></div></div><div class="modal-foot"><button class="button" type="button" data-modal-cancel>Cancel</button><button class="button primary" type="submit">${esc(submitLabel)}</button></div></form></section></div>`;
  applyTranslations(root);
  const close = () => { root.innerHTML = ""; };
  root.querySelector(".modal-close").addEventListener("click", close);
  root.querySelector("[data-modal-cancel]").addEventListener("click", close);
  root.querySelector(".modal-backdrop").addEventListener("click", event => { if (event.target.classList.contains("modal-backdrop")) close(); });
  root.querySelector("#modal-form").addEventListener("submit", event => {
    event.preventDefault();
    const error = onSubmit(new FormData(event.currentTarget));
    if (error) { const field=document.getElementById("form-error");field.textContent=localizeText(error);field.classList.add("show");return; }
    close();
  });
  root.querySelector("input,select,textarea")?.focus();
}
function field(label, name, options = {}) {
  const type=options.type||"text", value=options.value??"", required=options.required?"required":"";
  const control=options.select?`<select class="form-control" name="${name}" ${required}>${options.select.map(item=>{const optionValue=typeof item==="object"?item.value:item,optionLabel=typeof item==="object"?item.label:item;return `<option value="${esc(optionValue)}" ${String(optionValue)===String(value)?"selected":""}>${esc(optionLabel)}</option>`;}).join("")}</select>`:type==="textarea"?`<textarea class="form-control" name="${name}" placeholder="${esc(options.placeholder||"")}" ${required}>${esc(value)}</textarea>`:`<input class="form-control" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(options.placeholder||"")}" ${required} ${options.min!==undefined?`min="${options.min}"`:""} ${options.step?`step="${options.step}"`:""} />`;
  return `<div class="field ${options.span?"span-2":""}"><label>${label}${options.required?' <span class="text-red">*</span>':""}</label>${control}${options.hint?`<small>${options.hint}</small>`:""}</div>`;
}
function addProduct(existing = null) {
  const product=existing||{name:"",category:"",purchasePrice:"",sellingPrice:"",stock:"",unit:"pcs",barcode:"",lowStock:5};
  openModal(existing?"Edit product":"Add new product",`<div class="form-grid">${field("Product name","name",{value:product.name,required:true,span:true,placeholder:"Enter product name"})}${field("Category","category",{value:product.category,placeholder:"Enter category"})}${field("Unit","unit",{value:product.unit||"pcs",placeholder:"pcs, kg, L"})}${field("Purchase price (₹)","purchasePrice",{type:"number",value:product.purchasePrice,required:true,min:"0",step:"0.01"})}${field("Selling price (₹)","sellingPrice",{type:"number",value:product.sellingPrice,required:true,min:"0",step:"0.01"})}${field(existing?"Available stock":"Opening stock","stock",{type:"number",value:product.stock,required:true,min:"0"})}${field("Low stock alert at","lowStock",{type:"number",value:product.lowStock,min:"0"})}${field("Barcode (optional)","barcode",{value:product.barcode,span:true,placeholder:"Scan or enter barcode"})}</div>`, data=>{
    const name=String(data.get("name")||"").trim(), purchasePrice=Number(data.get("purchasePrice")), sellingPrice=Number(data.get("sellingPrice")), stock=Number(data.get("stock")), lowStock=Number(data.get("lowStock")||0);
    if(!name)return "Enter a product name.";
    if([purchasePrice,sellingPrice,stock,lowStock].some(value=>!Number.isFinite(value)||value<0))return "Prices and stock must be zero or more.";
    const barcode=String(data.get("barcode")||"").trim();
    if(barcode&&state.products.some(item=>item.barcode===barcode&&item.id!==product.id))return "This barcode is already assigned to another product.";
    const now=new Date().toISOString();
    const updated={...product,name,category:String(data.get("category")||"").trim(),unit:String(data.get("unit")||"pcs").trim()||"pcs",purchasePrice,sellingPrice,stock,lowStock,barcode,updatedAt:now};
    if(existing){state.products=state.products.map(item=>item.id===existing.id?updated:item);toast("Product updated.");}
    else {updated.id=crypto.randomUUID();updated.createdAt=now;state.products.push(updated);if(stock>0)state.stockHistory.push({id:crypto.randomUUID(),productId:updated.id,type:"add",quantity:stock,note:"Opening stock",date:isoToday,createdAt:now});toast("Product added.");}
    saveState();renderPage();return null;
  },existing?"Save changes":"Add product");
}
function deleteProduct(id) {
  const product=state.products.find(item=>item.id===id);
  if(!product)return;
  if(!confirm(localizeText(`Delete ${product.name}? This product will be removed from inventory. Past bills remain unchanged.`)))return;
  state.products=state.products.filter(item=>item.id!==id);
  state.stockHistory=state.stockHistory.filter(move=>move.productId!==id);
  billCart=billCart.filter(line=>line.productId!==id);
  saveState();renderPage();toast("Product deleted.");
}
function addStock(id = "") {
  const selected=state.products.find(product=>product.id===id);
  if(!state.products.length){toast("Add a product before recording stock.");return;}
  openModal("Add stock",`<div class="form-grid">${field("Product","productId",{required:true,select:state.products.map(product=>({value:product.id,label:`${product.name} · ${product.stock} ${product.unit||"pcs"}`})),value:selected?.id||state.products[0].id})}${field("Quantity to add","quantity",{type:"number",required:true,min:"1"})}${field("Note (optional)","note",{span:true,placeholder:"Add a note"})}</div>`,data=>{
    const product=state.products.find(item=>item.id===data.get("productId")), quantity=Number(data.get("quantity"));
    if(!product)return "Choose a product.";
    if(!Number.isInteger(quantity)||quantity<1)return "Enter a whole quantity greater than zero.";
    product.stock+=quantity;state.stockHistory.push({id:crypto.randomUUID(),productId:product.id,type:"add",quantity,note:String(data.get("note")||"").trim(),date:isoToday,createdAt:new Date().toISOString()});
    saveState();renderPage();toast(`${quantity} ${product.unit} added to ${product.name}.`);return null;
  });
}
function addCustomer() {
  openModal("Add customer",`<div class="form-grid">${field("Customer name","name",{required:true,span:true,placeholder:"Full name"})}${field("Mobile number","phone",{type:"tel",placeholder:"10-digit mobile number",span:true})}</div>`,data=>{
    const name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim();
    if(!name)return "Enter the customer's name.";
    if(phone&&!/^[+()\d\s-]{7,18}$/.test(phone))return "Enter a valid mobile number.";
    state.customers.push({id:crypto.randomUUID(),name,phone,balance:0,payments:[],createdAt:new Date().toISOString()});saveState();renderPage();toast("Customer added.");return null;
  });
}
function customerDetail(id) {
  const customer=state.customers.find(item=>item.id===id);
  if(!customer)return;
  const purchases=state.bills.filter(bill=>bill.customerId===id).sort((a,b)=>timestampValue(b)-timestampValue(a));
  const history=purchases.map(bill=>`<tr><td>${dateTimeString(bill.createdAt,bill.date)}</td><td><strong>${esc(bill.id)}</strong></td><td>${paymentPill(bill)}</td><td>${money(bill.total)}</td></tr>`).join("");
  const payments=(customer.payments||[]).map(payment=>`<tr><td>${dateTimeString(payment.createdAt,payment.date)}</td><td><strong>Payment received</strong></td><td>${esc(payment.note||"Udhar payment")}</td><td class="text-green">+ ${money(payment.amount)}</td></tr>`).join("");
  openModal(customer.name,`<p class="muted" style="font-size:10px;margin-bottom:14px">${esc(customer.phone||"No mobile number")} · ${localizeText("Added")} ${dateTimeString(customer.createdAt)}</p><div class="detail-kpis"><div class="detail-kpi"><small>Pending balance</small><strong class="${customer.balance?"text-amber":""}">${money(customer.balance)}</strong></div><div class="detail-kpi"><small>Total purchases</small><strong>${formatNumber(purchases.length)}</strong></div></div><h3 style="font:700 11px Manrope,sans-serif;margin:16px 0 7px">Purchase history</h3>${purchases.length?`<div class="table-wrap"><table><thead><tr><th>DATE &amp; TIME</th><th>BILL</th><th>STATUS</th><th>AMOUNT</th></tr></thead><tbody>${history}</tbody></table></div>`:`<div class="empty-mini">No purchases recorded.</div>`}${payments?`<h3 style="font:700 11px Manrope,sans-serif;margin:16px 0 7px">Payments received</h3><div class="table-wrap"><table><thead><tr><th>DATE &amp; TIME</th><th>TYPE</th><th>NOTE</th><th>AMOUNT</th></tr></thead><tbody>${payments}</tbody></table></div>`:""}`,()=>null,"Done");
}
function receivePayment(id) {
  const customer=state.customers.find(item=>item.id===id);
  if(!customer||customer.balance<=0)return;
  openModal("Receive payment",`<div class="notice">${esc(customer.name)} has a pending balance of <strong>${money(customer.balance)}</strong>.</div><div class="form-grid">${field("Amount received (₹)","amount",{type:"number",required:true,min:"0.01",step:"0.01"})}${field("Note (optional)","note",{placeholder:"Payment note"})}</div>`,data=>{
    const amount=Number(data.get("amount"));
    if(!Number.isFinite(amount)||amount<=0)return "Enter an amount greater than zero.";
    if(amount>customer.balance)return `Amount cannot exceed the pending balance of ${money(customer.balance)}.`;
    customer.balance=Math.max(0,customer.balance-amount);customer.payments=customer.payments||[];customer.payments.push({amount,date:isoToday,createdAt:new Date().toISOString(),note:String(data.get("note")||"").trim()});
    saveState();renderPage();toast(`Payment of ${money(amount)} received.`);return null;
  },"Record payment");
}
function addExpense() {
  openModal("Record an expense",`<div class="form-grid">${field("Description","description",{required:true,span:true,placeholder:"Enter expense description"})}${field("Category","category",{required:true,select:["Rent","Utilities","Transport","Supplies","Staff","Other"]})}${field("Amount (₹)","amount",{type:"number",required:true,min:"0.01",step:"0.01"})}${field("Date","date",{type:"date",value:isoToday,required:true})}</div>`,data=>{
    const description=String(data.get("description")||"").trim(),amount=Number(data.get("amount")),date=String(data.get("date")||"");
    if(!description)return "Enter an expense description.";
    if(!Number.isFinite(amount)||amount<=0)return "Enter an amount greater than zero.";
    if(!date)return "Choose an expense date.";
    state.expenses.push({id:crypto.randomUUID(),description,category:String(data.get("category")),amount,date,createdAt:new Date().toISOString()});saveState();renderPage();toast("Expense recorded.");return null;
  },"Record expense");
}
function cartAdd(id) {
  const product=state.products.find(item=>item.id===id);
  if(!product)return;
  const line=billCart.find(item=>item.productId===id);
  if(line){if(line.qty>=product.stock){toast(`Only ${product.stock} ${product.unit} available.`);return;}line.qty++;}
  else billCart.push({productId:id,name:product.name,price:product.sellingPrice,cost:product.purchasePrice,qty:1});
  renderPage();
}
function cartQty(id, delta) {
  const line=billCart.find(item=>item.productId===id),product=state.products.find(item=>item.id===id);
  if(!line)return;
  line.qty+=delta;
  if(line.qty<=0)billCart=billCart.filter(item=>item.productId!==id);
  else if(product&&line.qty>product.stock){line.qty=product.stock;toast(`Only ${product.stock} ${product.unit} available.`);}
  renderPage();
}
function checkout() {
  if(!billCart.length)return;
  const customerId=currentBillCustomer;
  let customer=state.customers.find(item=>item.id===customerId);
  const subtotal=billCart.reduce((sum,line)=>sum+line.price*line.qty,0);
  const discount=Math.min(Math.max(0,Number(billDiscount)||0),subtotal);
  const total=subtotal-discount;
  for(const item of billCart){
    const product=state.products.find(entry=>entry.id===item.productId);
    if(!product||product.stock<item.qty){toast(`${item.name} no longer has enough stock.`);return;}
  }
  const savedPhone=String(customer?.phone||"").trim();
  const hasValidPhone=/^[+()\d\s-]{7,18}$/.test(savedPhone);
  openModal("Complete sale",`<div class="detail-kpis"><div class="detail-kpi"><small>Customer</small><strong id="checkout-customer-name">${esc(customer?.name||"Walk-in customer")}</strong></div><div class="detail-kpi"><small>Total payable</small><strong>${money(total)}</strong></div></div>
    ${state.customers.length?`<div class="field" id="credit-customer-field" hidden><label for="checkout-customer">Customer for udhar</label><select class="form-control" id="checkout-customer" name="customerId"><option value="">Select a customer</option>${state.customers.map(item=>`<option value="${esc(item.id)}" ${item.id===customer?.id?"selected":""}>${esc(item.name)}</option>`).join("")}<option value="__new__">＋ Add new customer</option></select></div>`:""}
    <div class="field" id="credit-new-customer-field" hidden><label for="credit-customer-name">Customer name <span class="text-red">*</span></label><input class="form-control" id="credit-customer-name" name="creditCustomerName" type="text" /></div>
    <div class="field"><label for="checkout-payment">Payment method</label><select class="form-control" id="checkout-payment" name="payment"><option value="cash">Cash</option><option value="online">Online</option><option value="udhar">Udhar</option></select></div>
    <div class="notice" id="credit-details" hidden><div class="detail-kpis" style="margin:0"><div class="detail-kpi"><small>Current credit</small><strong id="credit-current"></strong></div><div class="detail-kpi"><small>This bill</small><strong>${money(total)}</strong></div><div class="detail-kpi"><small>Credit after this bill</small><strong id="credit-after"></strong></div></div></div>
    <div class="notice" id="credit-phone-summary" hidden><span>Customer mobile</span>: <strong id="credit-phone-number"></strong></div>
    <div class="field" id="credit-phone-field" hidden><label for="credit-phone">Mobile number <span class="text-red">*</span></label><input class="form-control" id="credit-phone" name="creditPhone" type="tel" inputmode="tel" value="${esc(hasValidPhone?"":savedPhone)}" placeholder="10-digit mobile number" /></div>`,data=>{
    const paymentMethod=String(data.get("payment")||"cash");
    const credit=paymentMethod==="udhar";
    const selectedCustomerId=String(data.get("customerId")||"");
    const newCustomer=credit&&(selectedCustomerId==="__new__"||!state.customers.length);
    const checkoutCustomer=selectedCustomerId&&selectedCustomerId!=="__new__"?state.customers.find(item=>item.id===selectedCustomerId):(!customerSelect?customer:null);
    const newCustomerName=String(data.get("creditCustomerName")||"").trim();
    if(credit&&!checkoutCustomer&&!newCustomer)return "Choose a customer before recording udhar.";
    if(newCustomer&&!newCustomerName)return "Enter the customer's name to record udhar.";
    const creditPhone=String(data.get("creditPhone")||checkoutCustomer?.phone||"").trim();
    if(credit&&!/^[+()\d\s-]{7,18}$/.test(creditPhone))return "A valid mobile number is required to record an udhar bill.";
    const bill={id:nextBillId(),customerId:checkoutCustomer?.id||"",items:billCart.map(line=>({...line})),subtotal,discount,total,date:isoToday,createdAt:new Date().toISOString(),credit,paymentMethod};
    for(const item of bill.items){const product=state.products.find(entry=>entry.id===item.productId);if(!product||product.stock<item.qty){toast(`${item.name} no longer has enough stock.`);return "Stock changed. Please review the bill and try again.";}}
    if(credit){
      if(newCustomer){const createdCustomer={id:crypto.randomUUID(),name:newCustomerName,phone:creditPhone,balance:0,payments:[],createdAt:new Date().toISOString()};state.customers.push(createdCustomer);bill.customerId=createdCustomer.id;createdCustomer.balance+=total;}
      else {checkoutCustomer.phone=creditPhone;checkoutCustomer.balance=(Number(checkoutCustomer.balance)||0)+total;}
    }
    for(const item of bill.items){const product=state.products.find(entry=>entry.id===item.productId);product.stock-=item.qty;state.stockHistory.push({id:crypto.randomUUID(),productId:product.id,type:"sale",quantity:item.qty,note:`Bill ${bill.id}`,date:isoToday,createdAt:bill.createdAt});}
    state.bills.push(bill);saveState();billCart=[];currentBillCustomer="";billDiscount=0;renderPage();toast(`Bill ${bill.id} completed.`);
    setTimeout(()=>showBillActions(bill),0);
    return null;
  },"Complete sale");
  const paymentSelect=document.getElementById("checkout-payment");
  if(paymentSelect){
    const customerSelect=document.getElementById("checkout-customer");
    const customerNameInput=document.getElementById("credit-customer-name");
    const customerField=document.getElementById("credit-customer-field");
    const newCustomerField=document.getElementById("credit-new-customer-field");
    const creditDetails=document.getElementById("credit-details");
    const phoneSummary=document.getElementById("credit-phone-summary");
    const phoneField=document.getElementById("credit-phone-field");
    const phoneInput=document.getElementById("credit-phone");
    const phoneNumber=document.getElementById("credit-phone-number");
    const updateCreditDetails=()=>{
      const isCredit=paymentSelect.value==="udhar";
      const selectedNewCustomer=!customerSelect||customerSelect.value==="__new__";
      const selectedCustomer=customerSelect?state.customers.find(item=>item.id===customerSelect.value):null;
      document.getElementById("checkout-customer-name").textContent=selectedNewCustomer?(customerNameInput?.value||"New customer"):(selectedCustomer?.name||"Walk-in customer");
      const currentCredit=Number(selectedCustomer?.balance)||0;
      const customerPhone=String(selectedCustomer?.phone||"").trim();
      const hasPhone=/^[+()\d\s-]{7,18}$/.test(customerPhone);
      if(customerField)customerField.hidden=!isCredit;
      newCustomerField.hidden=!isCredit||!selectedNewCustomer;
      creditDetails.hidden=!isCredit;
      document.getElementById("credit-current").textContent=money(currentCredit);
      document.getElementById("credit-after").textContent=money(currentCredit+total);
      phoneNumber.textContent=customerPhone;
      phoneSummary.hidden=!isCredit||selectedNewCustomer||!hasPhone;
      phoneField.hidden=!isCredit||(!selectedNewCustomer&&hasPhone);
      phoneInput.required=isCredit&&(selectedNewCustomer||!hasPhone);
    };
    paymentSelect.addEventListener("change",updateCreditDetails);
    customerSelect?.addEventListener("change",()=>{
      const selectedCustomer=state.customers.find(item=>item.id===customerSelect.value);
      phoneInput.value=selectedCustomer?.phone||"";
      updateCreditDetails();
    });
    customerNameInput?.addEventListener("input",updateCreditDetails);
    updateCreditDetails();
  }
}
function showBillActions(bill) {
  const customer=state.customers.find(item=>item.id===bill.customerId);
  const body=`<div class="detail-kpis"><div class="detail-kpi"><small>Bill total</small><strong>${money(bill.total)}</strong></div><div class="detail-kpi"><small>Payment</small><strong>${localizeText(paymentTypeLabel(bill))}</strong></div></div>${bill.credit&&customer?`<div class="notice"><span>Customer mobile</span>: <strong>${esc(customer.phone)}</strong><br/><span>Credit after this bill</span>: <strong>${money(customer.balance)}</strong></div>`:""}<p class="muted" style="font-size:10px">Bill ${esc(bill.id)} · ${dateTimeString(bill.createdAt,bill.date)} · ${esc(customer?.name||"Walk-in customer")}</p><div class="inline-form"><button type="button" class="button" data-print-bill>Print bill</button><button type="button" class="button" data-share-bill>Share on WhatsApp</button></div>`;
  openModal("Sale complete",body,()=>null,"Done");
  document.querySelector("[data-print-bill]").addEventListener("click",()=>printBill(bill));
  document.querySelector("[data-share-bill]").addEventListener("click",()=>shareBill(bill));
}
function billText(bill) {
  return [...(state.store.name ? [`*${state.store.name}*`] : []),`${localizeText("Bill:")} ${bill.id}`,`${localizeText("Date & time:")} ${dateTimeString(bill.createdAt,bill.date)}`,"",...bill.items.map(item=>`${item.name} x ${formatNumber(item.qty)} — ${money(item.price*item.qty)}`),"",`${localizeText("Subtotal:")} ${money(bill.subtotal)}`,...(bill.discount?[`${localizeText("Discount:")} -${money(bill.discount)}`]:[]),`*${localizeText("Total:")} ${money(bill.total)}*`,`${localizeText("Payment:")} ${localizeText(paymentTypeLabel(bill))}`].join("\n");
}
function shareBill(bill) {
  const customer=state.customers.find(item=>item.id===bill.customerId);
  const phone=(customer?.phone||"").replace(/\D/g,"");
  const url=`https://wa.me/${phone}?text=${encodeURIComponent(billText(bill))}`;
  window.open(url,"_blank","noopener,noreferrer");
}
function draftCreditReminder(id) {
  const customer=state.customers.find(item=>item.id===id);
  if(!customer||customer.balance<=0)return;
  const digits=String(customer.phone||"").replace(/\D/g,"");
  const phone=digits.length===10?`91${digits}`:digits.length===11&&digits.startsWith("0")?`91${digits.slice(1)}`:digits;
  if(phone.length<11||phone.length>15){toast("Customer needs a mobile number before a WhatsApp reminder.");return;}
  const storeLine=state.store.name?`\n— ${state.store.name}`:"";
  const message=currentLanguage==="mr"
    ? `नमस्कार ${customer.name}, तुमची उधारी ${money(customer.balance)} बाकी आहे. कृपया सोयीने भरणा करा. पेमेंट आधीच केले असल्यास हा संदेश दुर्लक्ष करा.${storeLine}`
    : `Hello ${customer.name}, your outstanding udhar balance is ${money(customer.balance)}. Please pay when convenient. If you have already paid, please ignore this message.${storeLine}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
}
function printBill(bill) {
  let printable=document.getElementById("print-bill");
  if(!printable){printable=document.createElement("div");printable.id="print-bill";printable.className="print-only";document.body.appendChild(printable);}
  printable.innerHTML=`${state.store.name?`<h1>${esc(state.store.name)}</h1>`:""}<p>${localizeText("Bill:")} ${esc(bill.id)} · ${dateTimeString(bill.createdAt,bill.date)} · ${esc(customerName(bill.customerId))}</p><table><thead><tr><th>${localizeText("Item")}</th><th>${localizeText("Qty")}</th><th>${localizeText("Price")}</th><th>${localizeText("Amount")}</th></tr></thead><tbody>${bill.items.map(item=>`<tr><td>${esc(item.name)}</td><td>${formatNumber(item.qty)}</td><td>${money(item.price)}</td><td>${money(item.price*item.qty)}</td></tr>`).join("")}</tbody></table><p>${localizeText("Subtotal:")} ${money(bill.subtotal)}</p><p>${localizeText("Discount:")} ${money(bill.discount)}</p><h2>${localizeText("Total:")} ${money(bill.total)}</h2><p>${localizeText("Payment:")} ${localizeText(paymentTypeLabel(bill))}</p>`;
  window.print();
}
document.getElementById("main-nav").addEventListener("click",event=>{const button=event.target.closest("[data-page]");if(button)setPage(button.dataset.page);});
document.getElementById("page-content").addEventListener("click",event=>{
  const pageButton=event.target.closest("[data-page]");
  if(pageButton){setPage(pageButton.dataset.page);return;}
  const button=event.target.closest("[data-action]");
  if(!button)return;
  const {action,id}=button.dataset;
  if(action==="go-billing")setPage("billing");
  if(action==="add-product")addProduct();
  if(action==="edit-product")addProduct(state.products.find(item=>item.id===id));
  if(action==="delete-product")deleteProduct(id);
  if(action==="add-stock")addStock(id||"");
  if(action==="cart-add")cartAdd(id);
  if(action==="cart-qty")cartQty(id,Number(button.dataset.delta));
  if(action==="clear-cart"){billCart=[];billDiscount=0;currentBillCustomer="";renderPage();}
  if(action==="checkout")checkout();
  if(action==="add-customer")addCustomer();
  if(action==="customer-detail")customerDetail(id);
  if(action==="receive-payment")receivePayment(id);
  if(action==="whatsapp-reminder")draftCreditReminder(id);
  if(action==="add-expense")addExpense();
});
document.getElementById("mobile-menu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("store-settings").addEventListener("click",editStoreDetails);
document.getElementById("profile-settings").addEventListener("click",editStoreDetails);
document.getElementById("top-avatar").addEventListener("click",editStoreDetails);
document.getElementById("quick-help").addEventListener("click",()=>toast("Your store data is saved securely in your account."));
document.getElementById("language-select").value=currentLanguage;
document.getElementById("language-select").addEventListener("change",event=>{
  currentLanguage=event.target.value==="mr"?"mr":"en";
  try { localStorage.setItem("kirana-language",currentLanguage); }
  catch (error) { console.error("Could not save the language preference:",error); }
  document.getElementById("today-label").textContent=today.toLocaleDateString(locale(),{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  renderPage();
  applyTranslations(document);
});
document.getElementById("today-label").textContent=today.toLocaleDateString(locale(),{weekday:"short",day:"numeric",month:"short",year:"numeric"});
updateStoreIdentity();
renderPage();
applyTranslations(document);