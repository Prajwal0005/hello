# BillSwift POS - उपयोगकर्ता मार्गदर्शिका (हिंदी)

## 1. उद्देश्य
BillSwift POS सुपरमार्केट/किराना स्टोर के लिए डेस्कटॉप बिलिंग सॉफ्टवेयर है।
इसमें बारकोड बिलिंग, प्रोडक्ट मैनेजमेंट, रिपोर्ट्स, प्रिंट, बैकअप/रीस्टोर और यूजर लॉगिन शामिल है।

## 2. सिस्टम आवश्यकताएँ
- Windows 10/11
- कीबोर्ड + माउस
- वैकल्पिक: USB बारकोड स्कैनर
- वैकल्पिक: थर्मल प्रिंटर / A4 प्रिंटर

## 3. इंस्टॉलेशन
1. `BillSwift POS Setup <version>.exe` चलाएँ।
2. इंस्टॉलेशन स्टेप्स पूरा करें।
3. डेस्कटॉप शॉर्टकट से ऐप खोलें।

## 4. पहली बार सेटअप (First Time Setup)
1. ऐप खोलें।
2. अगर कोई user नहीं है तो Sign In स्क्रीन पर **First Time Setup** दिखाई देगा।
3. नया **Username** और **Password** डालें।
4. **Admin** role चुनें और **Create User** क्लिक करें।
5. फिर उसी username/password से login करें।

नोट:
- पहली बार login के बाद नया user सिर्फ Admin बना सकता है (Admin > User Management)।

## 5. लॉगिन (हर बार ऐप खोलने पर)
1. Username और Password डालें।
2. **Sign In** क्लिक करें।

## 6. मुख्य सेक्शन
- **Billing**: स्कैन, कार्ट, डिस्काउंट, कैश/चेंज, सेल कम्पलीट, प्रिंट
- **Products**: प्रोडक्ट जोड़ना/एडिट/डिलीट, स्टॉक, GST/HSN, ऑटो बारकोड, लेबल
- **Customers**: ग्राहक सूची, loyalty/discount (अगर enabled हो)
- **Purchases**: सप्लायर, खरीद एंट्री, स्टॉक इन
- **Reports**: सेल्स लिस्ट, रेवेन्यू सारांश, रिफंड/रिटर्न
- **Admin**: PIN, यूजर, बैकअप/रीस्टोर, लॉग्स, सेटिंग्स

## 7. प्रोडक्ट सेटअप
1. **Products** सेक्शन खोलें।
2. प्रोडक्ट डिटेल भरें:
   - Name
   - Category
   - Barcode या **Auto Barcode**
   - Price
   - Unit (pcs/kg/l/pack)
   - Pack size और pack unit (अगर लागू हो)
   - GST % (वैकल्पिक)
   - HSN (GST > 0 होने पर जरूरी)
   - Stock
3. **Add Product** क्लिक करें।

## 8. बिलिंग प्रक्रिया
1. **Billing** खोलें।
2. बारकोड बॉक्स में स्कैन करें।
3. आइटम कार्ट में जुड़ जाएगा।
4. वैकल्पिक:
   - `X` से आइटम हटाएँ
   - Discount लगाएँ
   - Cash डालकर Change निकालें
   - Payment mode चुनें
5. **Complete Sale** क्लिक करें।
6. प्रिंट:
   - **Print Thermal**
   - **Print A4**

## 9. आखिरी बिल रीप्रिंट
Billing से:
- **Reprint Thermal**
- **Reprint A4**

## 10. सेल्स रिपोर्ट्स
**Reports** में देखें:
- Today Revenue
- Today Bills
- Today Items
- Total Revenue
- Sales table और refund history

सेल डिलीट करने के लिए:
- Admin सेक्शन में PIN दर्ज करें
- Reports में **Delete** दबाएँ

## 11. बैकअप और रीस्टोर
**Admin** में:
- **Create Backup Now**: तुरंत बैकअप
- **Refresh Backup List**: लिस्ट अपडेट
- **Restore Selected Backup**: चुना हुआ बैकअप रीस्टोर (PIN जरूरी)

रीस्टोर के बाद:
- ऐप auto-restart होगा।

## 12. Admin PIN
डिफॉल्ट Admin PIN: `1234`
PIN बदलने के स्टेप:
1. Current PIN दर्ज करें
2. New PIN दर्ज करें
3. Confirm PIN दर्ज करें
4. **Change PIN** क्लिक करें

## 13. यूजर मैनेजमेंट
Admin कर सकता है:
- नया user बनाना (Admin/Cashier/Manager) + password
- user डिलीट करना

## 14. बारकोड स्कैनर सेटअप
USB स्कैनर कीबोर्ड की तरह काम करता है।

चेकलिस्ट:
1. USB से स्कैनर कनेक्ट करें
2. कर्सर बारकोड बॉक्स में रखें
3. स्कैनर में Enter suffix (CR) enable रखें
4. Notepad में एक बार टेस्ट करें

## 15. प्रिंटर मोड
- **Thermal**: रसीद फॉर्मेट
- **A4**: पूरा इनवॉइस

अगर Windows print preview नहीं दिखे, ऐप PDF preview बनाता है।

## 16. समस्या समाधान
### A) लॉगिन नहीं हो रहा
- Username और Password जांचें
- अगर पहली बार इंस्टॉल है तो **First Time Setup** से user बनाएं

### B) प्रोडक्ट add नहीं हो रहा
- बारकोड Products में है या नहीं जांचें
- स्टॉक > 0 होना चाहिए

### C) सेल डिलीट नहीं हो रहा
- Admin PIN सही डालें

### D) बैकअप रीस्टोर फेल
- सही बैकअप फाइल चुनें
- सही PIN डालकर फिर ट्राय करें

### E) स्कैनर नहीं पढ़ रहा
- Notepad में टेस्ट करें
- Scanner Enter suffix enable करें

## 17. डेली क्लोजिंग चेकलिस्ट
1. सभी pending bills पूरा करें
2. Reports चेक करें
3. **Create Backup Now** क्लिक करें
4. ऐप बंद करें

## 18. सपोर्ट के लिए
समस्या आने पर शेयर करें:
- Error screenshot
- आपने कौन-सा action किया
- दिनांक/समय
