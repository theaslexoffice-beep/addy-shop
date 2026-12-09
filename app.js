/* Addy by Adwait Farms — vanilla JS shop. No build step, no dependencies. */
(function () {
  'use strict';

  /* ---------- copy (English is warm Hinglish; Hindi is Devanagari) ---------- */
  var T = {
    en: {
      hero_h: 'Taazi sabzi & fruits, ghar tak',
      hero_s: 'Seedha Adwait Farms store se · Bilaspur only',
      prices_today: 'Today\u2019s prices',
      prices_asof: 'Prices as of {d}',
      search_ph: 'Search aloo, seb, palak…',
      all: 'All', items: '{n} items', item1: '1 item',
      add: 'ADD', sold_out: 'Sold out today', so_note: 'Not on today’s list. Back soon.', so_office: 'Sold out for today. Back soon.',
      ask: 'Ask for tomorrow', per_kg: '₹{p}/kg', only: 'Pack: {l}',
      view_cart: 'View cart', in_cart: '{n} in cart',
      nudge_more: 'Add ₹{x} more for FREE delivery', nudge_free: '🎉 Yay! FREE delivery unlocked',
      f_slot_open: 'Delivery today', f_slot_open_s: 'usually in 1–2 hours',
      f_slot_early: 'Delivery today', f_slot_early_s: 'between 12–1 PM',
      f_slot_late: 'Delivery tomorrow', f_slot_late_s: 'between 12–1 PM',
      f_free: 'FREE delivery', f_free_s: 'on ₹1000+ · else ₹50',
      f_pay: 'Pay by UPI', f_pay_s: 'prepaid · no COD',
      f_area: 'Within 5 km', f_area_s: 'of Vidya Nagar store',
      no_res: 'Nothing found for “{q}”', no_res_s: 'Try another spelling, or ask Addy — we may have it in the store.',
      ask_addy: 'Ask Addy on WhatsApp',
      cart: 'Your cart', cart_empty: 'Your cart is empty', cart_empty_s: 'Add fresh sabzi and fruits — today’s prices are live.',
      shop_now: 'Start shopping', items_total: 'Items total', delivery: 'Delivery', free: 'FREE', grand: 'To pay',
      checkout: 'Checkout', proceed: 'Proceed to checkout', clear: 'Clear cart', clear_q: 'Remove all items from your cart?',
      slot_open: 'Order now — delivery today, usually within 1–2 hours.',
      slot_early: 'Order now — delivery today between 12 and 1 PM.',
      slot_late: 'Order now — delivery tomorrow between 12 and 1 PM.',
      slot_closed: 'Our riders go out 11 AM – 10 PM. You can order any time.',
      name: 'Your name', phone: 'Mobile number', phone_s: '10 digits, on WhatsApp',
      area: 'Delivery area', area_ph: 'Type your area — Vinoba Nagar, Nehru Nagar…',
      addr: 'House no., street, landmark', addr_ph: 'e.g. 12, Shanti Kunj, near Hanuman Mandir',
      e_name: 'Please enter your name', e_phone: 'Enter a valid 10-digit mobile number',
      e_area: 'Please choose your delivery area', e_addr: 'Please add house no. and a landmark',
      e_other: 'Please type your area name',
      change: 'Change', km: '{k} km', far: 'outside 5 km',
      other: '➕ My area isn’t listed', other_ph: 'Type your area / colony name',
      other_note: 'We deliver within 5 km of our Vidya Nagar store. Send your order — Addy will confirm on WhatsApp if we can reach you.',
      back_list: 'Choose from the list',
      unserv: 'Sorry, we don’t deliver to {a} yet ({k} km away). Right now we deliver only within 5 km of our Vidya Nagar store.',
      unserv_btn: 'Tell us you want delivery here', unserv_pick: 'Choose another area',
      geo: 'Use my location', geo_opt: 'optional — helps the rider find you',
      geo_wait: 'Finding you…', geo_ok: 'Location added — about {k} km from the store.',
      geo_far: 'You seem to be about {k} km from the store, outside our 5 km delivery area. You can still send the order — Addy will confirm on WhatsApp.',
      geo_err: 'Couldn’t get your location. No problem — your address is enough.',
      geo_rm: 'Remove', geo_near: 'Nearest area: {a}', geo_change: 'Change on map',
      geo_map: 'Pick on map', geo_link: 'Paste Google Maps link',
      map_t: 'Pick your delivery spot', map_hint: 'Move the map so the pin sits on your home', map_ok: 'Confirm this location',
      map_d: 'About {k} km from the store', map_far: 'About {k} km from the store — outside our 5 km area',
      map_load: 'Loading map…', map_fail: 'Couldn’t load the map. Use your location or paste a Google Maps link instead.',
      link_ph: 'Paste link, or coordinates like 22.0871, 82.1392', link_go: 'Use this',
      link_bad: 'Couldn’t read a location from this. Paste the Google Maps share link, or coordinates like 22.0871, 82.1392.',
      link_short: 'Got your Google Maps link — we’ll open your link to find the address.',
      link_how: 'How to copy your location from Google Maps',
      link_steps: ['Open Google Maps → long-press your home (a red pin drops) → Share → Copy link, then paste it here.', 'Google Maps kholiye → ghar par long-press → Share → Copy link → yahan paste kijiye.'],
      again_h: 'Order again', again_s: 'Your last order · {d} · {n} items', again_btn: 'Order again',
      again_skip: 'Not available today, skipped: {list}', again_none: 'None of these items are available today.',
      again_done: 'Added to cart at today’s prices.',
      order_wa: 'Order on WhatsApp', place: 'Order here on website', placing: 'Placing your order…',
      web_fail: 'Couldn’t place the order online. Please send it on WhatsApp instead — nothing is lost.',
      placed_t: 'Order placed!', placed_h: 'Thank you! Your order is placed', placed_p: 'Addy will message you on WhatsApp to confirm. Keep your order code handy.',
      your_order: 'Your order', deliver_to: 'Deliver to', ask_wa: 'Questions? WhatsApp Addy', shop_more: 'Continue shopping',
      fine: 'Pay by UPI after placing the order — QR and UPI ID on the next screen. No cash on delivery. Once confirmed, an order can’t be changed.',
      sent_t: 'Almost done!', sent_h: 'Tap “Send” in WhatsApp', sent_p: 'Your order is ready in the WhatsApp chat with Addy. It’s placed only after you send that message.',
      pay_h: 'How to pay', pay_amt: 'Amount', pay_upi: 'UPI ID', copy: 'Copy', copied: 'UPI ID copied',
      pay_app: 'Pay ₹{x} with a UPI app', pay_qr_alt: 'Adwait Farms UPI QR code',
      pay_steps: ['Open any UPI app — GPay, PhonePe, Paytm or BHIM. / Koi bhi UPI app kholiye — GPay, PhonePe, Paytm ya BHIM.',
        'Scan the QR or enter the UPI ID. / QR scan kijiye ya UPI ID daaliye.',
        'Pay ₹{x} and note your order code #{c}. / ₹{x} pay kijiye aur apna order code #{c} note kar lijiye.'],
      pay_note: 'Your order will be dispatched after payment confirmation. You will get a call from our team.',
      sent_again: 'Open WhatsApp again', sent_done: 'I’ve sent it — clear my cart', sent_edit: 'Go back and edit',
      price_chg: 'Prices updated for today — your cart has been refreshed.',
      removed: '{n} item(s) not available today were removed from your cart.',
      added: 'Added', share_t: 'Share',
      foot_h: 'Good to know',
      foot: ['Home delivery in Bilaspur only — within 5 km of our store.',
        'Delivery is FREE on ₹1000 or more, otherwise ₹50.',
        'Riders go out 11 AM – 10 PM. Order 11 AM – 10 PM: same day, usually in 1–2 hours. Order after 10 PM: delivered 12–1 PM.',
        'Payment is by UPI only (prepaid). No cash on delivery. Orders are dispatched after payment is confirmed.',
        'Once an order is confirmed it can’t be changed.',
        'Not happy with the quality? Send a photo on WhatsApp — our office will sort it out.'],
      foot_store: 'Store', foot_wa: 'WhatsApp', foot_hours: 'Hours',
      hours: 'Orders 24 hours on WhatsApp · Deliveries 11 AM – 10 PM, every day',
      foot_pol: 'Delivery & refunds',
      pol: 'Delivery within 5 km of the store: FREE on ₹1000+, else ₹50. Quality problem? Send a photo on WhatsApp with your order number — our office decides on a replacement or refund.',
      fssai: 'FSSAI Lic. No.', fssai_todo: 'TODO — licence number to be added',
      prices_note: 'Prices on this site are our current price list and are final. They stay valid until the next list is published.',
      store: 'Adwait Farms, Shree Tower, Srikant Verma Marg, Vidya Nagar, Bilaspur (C.G.) 495001',
      credits: 'Photo credits',
      chat: 'Chat with Addy on WhatsApp'
    },
    hi: {
      hero_h: 'ताज़ी सब्ज़ी और फल, घर तक',
      hero_s: 'सीधे अद्वैत फ़ार्म्स स्टोर से · सिर्फ़ बिलासपुर',
      prices_today: 'आज के दाम',
      prices_asof: '{d} से लागू दाम',
      search_ph: 'खोजें — आलू, सेब, पालक…',
      all: 'सभी', items: '{n} आइटम', item1: '1 आइटम',
      add: 'जोड़ें', sold_out: 'आज उपलब्ध नहीं', so_note: 'आज की लिस्ट में नहीं है। जल्द आएगा।', so_office: 'आज के लिए ख़त्म हो गया। जल्द आएगा।',
      ask: 'कल के लिए पूछें', per_kg: '₹{p}/किलो', only: 'पैक: {l}',
      view_cart: 'कार्ट देखें', in_cart: 'कार्ट में {n}',
      nudge_more: 'फ़्री डिलीवरी के लिए ₹{x} और जोड़ें', nudge_free: '🎉 बधाई! डिलीवरी फ़्री हो गई',
      f_slot_open: 'आज ही डिलीवरी', f_slot_open_s: 'आमतौर पर 1–2 घंटे में',
      f_slot_early: 'आज डिलीवरी', f_slot_early_s: 'दोपहर 12–1 बजे',
      f_slot_late: 'कल डिलीवरी', f_slot_late_s: 'दोपहर 12–1 बजे',
      f_free: 'फ़्री डिलीवरी', f_free_s: '₹1000+ पर · वरना ₹50',
      f_pay: 'UPI से भुगतान', f_pay_s: 'प्रीपेड · COD नहीं',
      f_area: '5 किमी के अंदर', f_area_s: 'विद्या नगर स्टोर से',
      no_res: '“{q}” नहीं मिला', no_res_s: 'दूसरी स्पेलिंग आज़माएँ, या Addy से पूछें — हो सकता है स्टोर में हो।',
      ask_addy: 'Addy से WhatsApp पर पूछें',
      cart: 'आपका कार्ट', cart_empty: 'कार्ट खाली है', cart_empty_s: 'ताज़ी सब्ज़ी और फल जोड़ें — आज के दाम लाइव हैं।',
      shop_now: 'ख़रीदारी शुरू करें', items_total: 'सामान का कुल', delivery: 'डिलीवरी', free: 'फ़्री', grand: 'कुल भुगतान',
      checkout: 'चेकआउट', proceed: 'आगे बढ़ें', clear: 'कार्ट खाली करें', clear_q: 'कार्ट से सारा सामान हटाएँ?',
      slot_open: 'अभी ऑर्डर करें — आज ही डिलीवरी, आमतौर पर 1–2 घंटे में।',
      slot_early: 'अभी ऑर्डर करें — आज दोपहर 12 से 1 बजे के बीच डिलीवरी।',
      slot_late: 'अभी ऑर्डर करें — कल दोपहर 12 से 1 बजे के बीच डिलीवरी।',
      slot_closed: 'राइडर सुबह 11 से रात 10 बजे तक निकलते हैं। ऑर्डर कभी भी कर सकते हैं।',
      name: 'आपका नाम', phone: 'मोबाइल नंबर', phone_s: '10 अंक, WhatsApp वाला',
      area: 'डिलीवरी एरिया', area_ph: 'अपना एरिया लिखें — विनोबा नगर, नेहरू नगर…',
      addr: 'मकान नं., गली, लैंडमार्क', addr_ph: 'जैसे 12, शांति कुंज, हनुमान मंदिर के पास',
      e_name: 'कृपया अपना नाम लिखें', e_phone: 'सही 10 अंकों का मोबाइल नंबर लिखें',
      e_area: 'कृपया डिलीवरी एरिया चुनें', e_addr: 'कृपया मकान नं. और लैंडमार्क लिखें',
      e_other: 'कृपया अपने एरिया का नाम लिखें',
      change: 'बदलें', km: '{k} किमी', far: '5 किमी से बाहर',
      other: '➕ मेरा एरिया लिस्ट में नहीं है', other_ph: 'अपने एरिया / कॉलोनी का नाम लिखें',
      other_note: 'हम विद्या नगर स्टोर से 5 किमी के अंदर डिलीवरी करते हैं। ऑर्डर भेजें — Addy WhatsApp पर बताएगा कि हम पहुँच सकते हैं या नहीं।',
      back_list: 'लिस्ट से चुनें',
      unserv: 'माफ़ कीजिए, अभी हम {a} ({k} किमी दूर) तक डिलीवरी नहीं करते। फ़िलहाल सिर्फ़ विद्या नगर स्टोर से 5 किमी के अंदर डिलीवरी है।',
      unserv_btn: 'बताएँ कि यहाँ डिलीवरी चाहिए', unserv_pick: 'दूसरा एरिया चुनें',
      geo: 'मेरी लोकेशन इस्तेमाल करें', geo_opt: 'वैकल्पिक — राइडर को घर ढूँढने में मदद',
      geo_wait: 'लोकेशन ढूँढ रहे हैं…', geo_ok: 'लोकेशन जुड़ गई — स्टोर से लगभग {k} किमी।',
      geo_far: 'आप स्टोर से लगभग {k} किमी दूर लग रहे हैं, हमारे 5 किमी एरिया से बाहर। फिर भी ऑर्डर भेज सकते हैं — Addy WhatsApp पर कन्फ़र्म करेगा।',
      geo_err: 'लोकेशन नहीं मिल पाई। कोई बात नहीं — पता काफ़ी है।',
      geo_rm: 'हटाएँ', geo_near: 'सबसे पास का एरिया: {a}', geo_change: 'मैप पर बदलें',
      geo_map: 'मैप पर चुनें', geo_link: 'Google Maps लिंक पेस्ट करें',
      map_t: 'डिलीवरी की जगह चुनें', map_hint: 'मैप को खिसकाएँ ताकि पिन आपके घर पर हो', map_ok: 'यही लोकेशन सही है',
      map_d: 'स्टोर से लगभग {k} किमी', map_far: 'स्टोर से लगभग {k} किमी — हमारे 5 किमी एरिया से बाहर',
      map_load: 'मैप खुल रहा है…', map_fail: 'मैप नहीं खुल पाया। अपनी लोकेशन इस्तेमाल करें या Google Maps लिंक पेस्ट करें।',
      link_ph: 'लिंक पेस्ट करें, या 22.0871, 82.1392 जैसे कोऑर्डिनेट', link_go: 'इस्तेमाल करें',
      link_bad: 'इससे लोकेशन नहीं मिल पाई। Google Maps का शेयर लिंक या 22.0871, 82.1392 जैसे कोऑर्डिनेट पेस्ट करें।',
      link_short: 'आपका Google Maps लिंक मिल गया — हम लिंक खोलकर पता देख लेंगे।',
      link_how: 'Google Maps से अपनी लोकेशन कैसे कॉपी करें',
      link_steps: ['Google Maps खोलें → अपने घर पर देर तक दबाएँ (लाल पिन लगेगा) → Share → Copy link → यहाँ पेस्ट करें।'],
      again_h: 'फिर से ऑर्डर करें', again_s: 'आपका पिछला ऑर्डर · {d} · {n} आइटम', again_btn: 'फिर से ऑर्डर करें',
      again_skip: 'आज उपलब्ध नहीं, छोड़ दिए: {list}', again_none: 'इनमें से कोई भी आइटम आज उपलब्ध नहीं है।',
      again_done: 'आज के दाम पर कार्ट में जोड़ दिया।',
      order_wa: 'WhatsApp पर ऑर्डर करें', place: 'यहीं वेबसाइट पर ऑर्डर करें', placing: 'ऑर्डर भेजा जा रहा है…',
      web_fail: 'ऑनलाइन ऑर्डर नहीं हो पाया। कृपया WhatsApp पर भेजें — आपका कार्ट सुरक्षित है।',
      placed_t: 'ऑर्डर हो गया!', placed_h: 'धन्यवाद! आपका ऑर्डर हो गया', placed_p: 'Addy WhatsApp पर कन्फ़र्म करेगा। अपना ऑर्डर कोड संभाल कर रखें।',
      your_order: 'आपका ऑर्डर', deliver_to: 'डिलीवरी पता', ask_wa: 'कोई सवाल? Addy को WhatsApp करें', shop_more: 'और ख़रीदारी करें',
      fine: 'ऑर्डर के बाद UPI से भुगतान करें — QR और UPI ID अगली स्क्रीन पर। कैश ऑन डिलीवरी नहीं। कन्फ़र्म होने के बाद ऑर्डर बदला नहीं जा सकता।',
      sent_t: 'बस एक कदम!', sent_h: 'WhatsApp में “Send” दबाएँ', sent_p: 'आपका ऑर्डर Addy की WhatsApp चैट में तैयार है। मैसेज भेजने के बाद ही ऑर्डर लगेगा।',
      pay_h: 'भुगतान कैसे करें', pay_amt: 'राशि', pay_upi: 'UPI ID', copy: 'कॉपी', copied: 'UPI ID कॉपी हो गई',
      pay_app: 'UPI ऐप से ₹{x} भुगतान करें', pay_qr_alt: 'अद्वैत फ़ार्म्स UPI QR कोड',
      pay_steps: ['कोई भी UPI ऐप खोलें — GPay, PhonePe, Paytm या BHIM।',
        'QR स्कैन करें या UPI ID डालें।',
        '₹{x} भुगतान करें और अपना ऑर्डर कोड #{c} नोट कर लें।'],
      pay_note: 'भुगतान कन्फ़र्म होते ही ऑर्डर भेजा जाएगा। हमारी टीम आपको कॉल करेगी।',
      sent_again: 'WhatsApp फिर खोलें', sent_done: 'भेज दिया — कार्ट खाली करें', sent_edit: 'वापस जाकर बदलें',
      price_chg: 'आज के दाम अपडेट हुए — आपका कार्ट रीफ़्रेश कर दिया गया है।',
      removed: '{n} आइटम आज उपलब्ध नहीं, कार्ट से हटा दिए गए।',
      added: 'जुड़ गया', share_t: 'शेयर',
      foot_h: 'जानने योग्य बातें',
      foot: ['होम डिलीवरी सिर्फ़ बिलासपुर में — स्टोर से 5 किमी के अंदर।',
        '₹1000 या ज़्यादा पर डिलीवरी फ़्री, वरना ₹50।',
        'राइडर सुबह 11 से रात 10 बजे तक। 11 से 10 के बीच ऑर्डर: उसी दिन, आमतौर पर 1–2 घंटे में। रात 10 के बाद: दोपहर 12–1 बजे डिलीवरी।',
        'भुगतान सिर्फ़ UPI से (प्रीपेड)। कैश ऑन डिलीवरी नहीं। भुगतान कन्फ़र्म होने के बाद ऑर्डर भेजा जाता है।',
        'कन्फ़र्म होने के बाद ऑर्डर बदला नहीं जा सकता।',
        'क्वालिटी से ख़ुश नहीं? WhatsApp पर फ़ोटो भेजें — हमारा ऑफ़िस देख लेगा।'],
      foot_store: 'स्टोर', foot_wa: 'WhatsApp', foot_hours: 'समय',
      hours: 'WhatsApp पर ऑर्डर 24 घंटे · डिलीवरी रोज़ सुबह 11 से रात 10 बजे',
      foot_pol: 'डिलीवरी और रिफ़ंड',
      pol: 'स्टोर से 5 किमी के अंदर डिलीवरी: ₹1000+ पर फ़्री, वरना ₹50। क्वालिटी में दिक्कत? ऑर्डर नंबर के साथ WhatsApp पर फ़ोटो भेजें — बदलना या रिफ़ंड हमारा ऑफ़िस तय करेगा।',
      fssai: 'FSSAI लाइसेंस नं.', fssai_todo: 'TODO — लाइसेंस नंबर जोड़ना बाकी',
      prices_note: 'इस साइट के दाम हमारी मौजूदा रेट लिस्ट हैं और फ़ाइनल हैं। अगली लिस्ट आने तक यही लागू रहेंगे।',
      store: 'अद्वैत फ़ार्म्स, श्री टावर, श्रीकांत वर्मा मार्ग, विद्या नगर, बिलासपुर (छ.ग.) 495001',
      credits: 'फ़ोटो क्रेडिट',
      chat: 'Addy से WhatsApp पर बात करें'
    }
  };

  /* ---------- state ---------- */
  var LS = { cart: 'addy.cart.v1', cust: 'addy.cust.v1', lang: 'addy.lang', snap: 'addy.snap.v1', order: 'addy.order.v1', last: 'addy.last.v1' };
  var D = null, P = {}, lang = 'en', cart = {}, sel = {}, view = null, order = null;
  var cust = { name: '', phone: '', loc: null, other: null, addr: '', geo: null, mapLink: null };
  var $ = function (id) { return document.getElementById(id); };

  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function t(k, o) { var s = (T[lang][k] != null ? T[lang][k] : T.en[k]) || k; if (o) for (var x in o) s = s.replace('{' + x + '}', o[x]); return s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rs(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
  function ic(n, s) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  /* ---------- time (always IST, whatever the phone is set to) ---------- */
  function ist(now) { var d = now || new Date(Addy.now ? Addy.now : Date.now()); return new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000); }
  function istYmd() { var d = ist(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function slot() { var h = ist().getHours(), r = D.rules; return h >= r.open_h && h < r.close_h ? 'open' : (h >= r.close_h ? 'late' : 'early'); }
  var SLOT_MSG = { open: 'Today, usually within 1-2 hours', early: 'Today, 12-1 PM', late: 'Tomorrow, 12-1 PM' };
  /* The latest published price list stays valid until a new one arrives: no warning, just the date. */
  function priceLabel() { return D.date >= istYmd() ? t('prices_today') : t('prices_asof', { d: fmtDate(D.date) }); }
  function fmtDate(ymd) {
    var p = ymd.split('-'), d = new Date(+p[0], p[1] - 1, +p[2]);
    try { return d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' }); } catch (e) { return p[2] + '/' + p[1]; }
  }

  /* ---------- product helpers ---------- */
  function pname(p) { return lang === 'hi' && p.hi ? p.hi : p.name; }
  function psub(p) {
    var a = [];
    if (lang === 'hi') { a.push(p.name); if (p.alt) a.push(p.alt); }
    else { if (p.alt) a.push(p.alt); if (p.hi) a.push(p.hi); }
    return a.join(' · ');
  }
  function perKg(v, p) {
    var m = /^([\d.]+)\s*(kg|g)$/i.exec(v.l); if (!m) return '';
    var g = parseFloat(m[1]) * (m[2].toLowerCase() === 'kg' ? 1000 : 1);
    if (g < 200 || g >= 1000) return '';
    var u = Math.round(v.p * 1000 / g), kg = p && p.v.filter(function (x) { return /^1\s*kg$/i.test(x.l); })[0];
    return kg && Math.abs(kg.p - u) <= 2 ? '' : t('per_kg', { p: u });
  }
  function key(id, l) { return id + '|' + l; }
  function qty(id, l) { return cart[key(id, l)] || 0; }
  function pqty(p) { var n = 0; p.v.forEach(function (v) { n += qty(p.id, v.l); }); return n; }
  function lines() {
    var out = [];
    D.products.forEach(function (p) { p.v.forEach(function (v) { var q = qty(p.id, v.l); if (q) out.push({ p: p, v: v, q: q, t: q * v.p }); }); });
    return out;
  }
  function totals() {
    var L = lines(), items = 0, n = 0;
    L.forEach(function (l) { items += l.t; n += l.q; });
    var fee = !n || items >= D.rules.free_above ? 0 : D.rules.fee;
    return { lines: L, n: n, items: items, fee: fee, grand: items + fee, more: Math.max(0, D.rules.free_above - items) };
  }
  function catEmoji(p) { if (p.em) return p.em; var c = D.categories.filter(function (c) { return c.id === p.cat; })[0]; return c ? c.emoji : '🧺'; }
  function baseUrl() { return location.origin + location.pathname; }
  function wa(text) { return 'https://wa.me/' + D.store.wa + '?text=' + encodeURIComponent(text); }

  /* ---------- rendering: catalogue ---------- */
  function control(p, v, big) {
    var q = qty(p.id, v.l);
    if (!q) return '<button type="button" class="add" data-act="inc" data-id="' + p.id + '" data-l="' + esc(v.l) + '" aria-label="' + esc(t('add') + ' ' + p.name + ' ' + v.l) + '">' + t('add') + '</button>';
    return '<div class="stp" role="group" aria-label="' + esc(p.name + ' ' + v.l) + '">' +
      '<button type="button" data-act="dec" data-id="' + p.id + '" data-l="' + esc(v.l) + '" aria-label="−1">' + ic('minus', 16) + '</button>' +
      '<output aria-live="polite">' + q + '</output>' +
      '<button type="button" data-act="inc" data-id="' + p.id + '" data-l="' + esc(v.l) + '" aria-label="+1">' + ic('plus', 16) + '</button></div>';
  }
  function photo(p, eager) {
    return p.img ? '<img src="' + p.img + '" width="400" height="400" alt="' + esc(p.name) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">'
      : '<span class="noimg" aria-hidden="true">' + catEmoji(p) + '</span>';
  }
  function cardInner(p, eager) {
    var h = '<button type="button" class="ph" data-act="open" data-id="' + p.id + '" style="background:' + (p.bg || '') + '" aria-label="' + esc(p.name) + '">' + photo(p, eager) + '</button>';
    if (p.out) {
      return h + '<span class="so">' + t('sold_out') + '</span><div class="cb"><div class="nm">' + esc(pname(p)) + '</div><div class="sub">' + esc(psub(p)) + '</div>' +
        '<div class="so-note">' + t(p.so === 'office' ? 'so_office' : 'so_note') + '</div><a class="ask" target="_blank" rel="noopener" href="' + wa('Hi Addy, is ' + p.name + ' available tomorrow?') + '">' + ic('wa', 16) + t('ask') + '</a></div>';
    }
    var i = sel[p.id] || 0, v = p.v[i], n = pqty(p);
    if (n) h += '<span class="badge" aria-label="' + esc(t('in_cart', { n: n })) + '">' + n + '</span>';
    h += '<button type="button" class="share" data-act="share" data-id="' + p.id + '" aria-label="' + esc(t('share_t') + ' ' + p.name) + '">' + ic('share', 17) + '</button>';
    h += '<div class="cb"><button type="button" class="nm" data-act="open" data-id="' + p.id + '">' + esc(pname(p)) + '</button><div class="sub">' + esc(psub(p)) + '</div>';
    if (p.v.length > 1) {
      h += '<div class="packs" role="group">';
      p.v.forEach(function (x, j) {
        var q = qty(p.id, x.l);
        h += '<button type="button" class="pk" data-act="pack" data-id="' + p.id + '" data-i="' + j + '" aria-pressed="' + (j === i) + '">' + esc(x.l) + (q ? '<i>' + q + '</i>' : '') + '</button>';
      });
      h += '</div>';
    } else h += '<div class="one">' + esc(v.l) + '</div>';
    var pk = perKg(v, p);
    h += '<div class="row"><div class="pr"><b>' + rs(v.p) + '</b>' + (pk ? '<small>' + pk + '</small>' : '') + '</div>' + control(p, v) + '</div></div>';
    return h;
  }
  function cardCls(p) { return 'card' + (p.out ? ' out' : '') + (!p.out && pqty(p) ? ' in' : ''); }
  function updCard(id) {
    var el = document.querySelector('.card[data-id="' + id + '"]'), p = P[id];
    if (el && p) { el.className = cardCls(p); el.innerHTML = cardInner(p, true); }
  }
  function matches(p, q) {
    if (!q) return true;
    var hay = (p.name + ' ' + (p.alt || '') + ' ' + (p.hi || '') + ' ' + (p.kw || '')).toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function renderList() {
    var q = $('q').value.trim().toLowerCase(), html = '', total = 0, first = true;
    D.categories.forEach(function (c) {
      var ps = D.products.filter(function (p) { return p.cat === c.id && matches(p, q); });
      if (!ps.length) return;
      total += ps.length;
      html += '<section class="sec" id="' + c.id + '" data-cat="' + c.id + '"><div class="sec-h"><h2>' + c.emoji + ' ' + esc(lang === 'hi' && c.hi ? c.hi : c.name) + '</h2><span>' + (ps.length === 1 ? t('item1') : t('items', { n: ps.length })) + '</span></div><div class="grid">';
      ps.forEach(function (p, i) { html += '<article class="' + cardCls(p) + '" data-id="' + p.id + '">' + cardInner(p, first && i < 4) + '</article>'; });
      html += '</div></section>'; first = false;
    });
    if (!total) {
      html = '<div class="empty"><div class="e">🔎</div><h3>' + esc(t('no_res', { q: $('q').value.trim() })) + '</h3><p>' + t('no_res_s') + '</p>' +
        '<a class="btn" target="_blank" rel="noopener" href="' + wa('Hi Addy, do you have ' + $('q').value.trim() + ' today?') + '">' + ic('wa', 20) + t('ask_addy') + '</a></div>';
    }
    $('list').innerHTML = html;
    document.querySelector('.q-x').hidden = !q;
    document.body.classList.toggle('searching', !!q);
    spy();
  }
  function renderChips() {
    var h = '<a class="chip" href="#top" data-cat="" aria-current="true">' + t('all') + '</a>';
    D.categories.forEach(function (c) {
      h += '<a class="chip" href="#' + c.id + '" data-cat="' + c.id + '"><span aria-hidden="true">' + c.emoji + '</span>' + esc(lang === 'hi' && c.hi ? c.hi : c.name) + '</a>';
    });
    $('chips').innerHTML = h;
  }
  function setChip(id) {
    [].forEach.call(document.querySelectorAll('.chip'), function (c) {
      var on = c.getAttribute('data-cat') === (id || '');
      c.setAttribute('aria-current', on);
      if (on && c.scrollIntoView) { var r = c.getBoundingClientRect(); if (r.left < 8 || r.right > innerWidth - 8) $('chips').scrollLeft += r.left - 60; }
    });
  }
  var io = null;
  function spy() {
    if (!('IntersectionObserver' in window)) return;
    if (io) io.disconnect();
    var vis = {};
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      var cur = ''; D.categories.forEach(function (c) { if (!cur && vis[c.id]) cur = c.id; });
      setChip(window.scrollY < 200 ? '' : cur);
    }, { rootMargin: '-130px 0px -55% 0px' });
    [].forEach.call(document.querySelectorAll('.sec'), function (s) { io.observe(s); });
  }

  function renderStatic() {
    document.documentElement.lang = lang;
    [].forEach.call(document.querySelectorAll('[data-t]'), function (e) { e.textContent = t(e.getAttribute('data-t')); });
    $('q').placeholder = t('search_ph'); $('q').setAttribute('aria-label', t('search_ph'));
    $('priceDate').textContent = priceLabel();
    var s = slot(), em = { open: '🛵', early: '🕛', late: '🌙' }[s];
    $('facts').innerHTML = [[em, t('f_slot_' + s), t('f_slot_' + s + '_s')], ['🎁', t('f_free'), t('f_free_s')], ['📍', t('f_area'), t('f_area_s')], ['📲', t('f_pay'), t('f_pay_s')]]
      .map(function (f) { return '<li><span class="e" aria-hidden="true">' + f[0] + '</span><span><b>' + f[1] + '</b>' + f[2] + '</span></li>'; }).join('');
    $('helpLink').href = wa('Hi Addy!');
    var fs = (D.site && D.site.fssai) || '';
    $('foot').innerHTML = '<img src="img/logo.webp" width="164" height="60" alt="Adwait Farms" loading="lazy"><h3>' + t('foot_h') + '</h3><ul>' +
      t('foot').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<dl class="fi">' +
      '<dt>' + t('foot_store') + '</dt><dd>' + esc(t('store')) + '</dd>' +
      '<dt>' + t('foot_wa') + '</dt><dd><a class="link" target="_blank" rel="noopener" href="' + wa('Hi Addy!') + '">+91 88202 08406</a></dd>' +
      '<dt>' + t('foot_hours') + '</dt><dd>' + t('hours') + '</dd>' +
      '<dt>' + t('foot_pol') + '</dt><dd>' + esc(t('pol')) + '</dd>' +
      '<dt>' + t('fssai') + '</dt><dd' + (fs ? '>' + esc(fs) + (D.site.fssai_holder ? '<small class="lic">' + esc(D.site.fssai_holder) + '</small>' : '') : ' class="todo">' + t('fssai_todo')) + '</dd>' +
      '</dl><p class="pn">' + t('prices_note') + '</p>' +
      '<p><a href="credits.html" style="color:inherit">' + t('credits') + '</a></p>';
  }

  /* ---------- cart ---------- */
  function setQty(id, l, q) {
    var k = key(id, l); if (q > 0) cart[k] = Math.min(q, 99); else delete cart[k];
    save(LS.cart, cart); snap();
    updCard(id); renderBar();
    if (view === 'product') renderProduct(id, true);
    if (view === 'cart') renderCart(true);
  }
  function snap() { var s = {}; lines().forEach(function (l) { s[key(l.p.id, l.v.l)] = l.v.p; }); save(LS.snap, s); }
  function reconcile() {
    var removed = 0, changed = false, old = load(LS.snap, {});
    Object.keys(cart).forEach(function (k) {
      var a = k.split('|'), p = P[a[0]], v = p && !p.out && p.v.filter(function (x) { return x.l === a[1]; })[0];
      if (!v) { delete cart[k]; removed++; } else if (old[k] != null && old[k] !== v.p) changed = true;
    });
    save(LS.cart, cart); snap();
    if (removed) toast(t('removed', { n: removed })); else if (changed) toast(t('price_chg'));
  }
  function renderBar() {
    var T0 = totals(), bar = $('cartbar');
    bar.hidden = !T0.n || !!view;
    document.body.classList.toggle('has-cart', !!T0.n);
    if (!T0.n) return;
    $('cbTotal').textContent = rs(T0.items);
    $('cbCount').textContent = (T0.n === 1 ? t('item1') : t('items', { n: T0.n })) + (T0.fee ? ' · + ' + rs(T0.fee) + ' ' + t('delivery').toLowerCase() : ' · ' + t('free') + ' ' + t('delivery').toLowerCase());
    $('nudge').className = 'nudge' + (T0.more ? '' : ' free');
    $('nudgeTxt').textContent = T0.more ? t('nudge_more', { x: T0.more.toLocaleString('en-IN') }) : t('nudge_free');
    $('nudgeBar').style.width = Math.min(100, T0.items / D.rules.free_above * 100) + '%';
  }
  function bump() { var b = $('cartbar'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }

  /* ---------- sheets ---------- */
  function openSheet(v, title, back) {
    var was = view; view = v;
    if (v !== 'map') closeMap();
    $('sheet').classList.toggle('full', v === 'map');
    $('shTitle').textContent = title; $('shBack').hidden = !back;
    $('ov').hidden = false; document.body.classList.add('lock'); $('cartbar').hidden = true;
    if (!was) { try { history.pushState({ sheet: 1 }, ''); } catch (e) { } $('sheet').focus(); }
    $('shBody').scrollTop = 0;
  }
  function closeSheet(fromPop) {
    if (!view) return;
    view = null; closeMap(); $('sheet').classList.remove('full'); $('ov').hidden = true; document.body.classList.remove('lock');
    if (!fromPop && history.state && history.state.sheet) { try { history.back(); } catch (e) { } }
    var u = new URL(location.href);
    if (u.searchParams.has('p')) { u.searchParams.delete('p'); try { history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) { } }
    renderBar();
  }

  function renderProduct(id, keep) {
    var p = P[id]; if (!p) return;
    if (!keep) openSheet('product', pname(p));
    var h = '<div class="pd-img" style="background:' + (p.bg || '') + '">' + (p.img ? '<img src="' + p.img + '" width="400" height="400" alt="' + esc(p.name) + '">' : '<span class="noimg" style="position:absolute;inset:0;display:grid;place-items:center;font-size:72px">' + catEmoji(p) + '</span>') + '</div>' +
      '<div class="pd-h"><div><h3>' + esc(pname(p)) + '</h3><p>' + esc(psub(p)) + '</p></div>' +
      '<button type="button" class="btn ghost sm" data-act="share" data-id="' + p.id + '">' + ic('wa', 18) + t('share_t') + '</button></div>';
    if (p.out) {
      h += '<div class="note warn"><span class="e">🌱</span><span><b>' + t('sold_out') + '.</b> ' + t(p.so === 'office' ? 'so_office' : 'so_note') + '</span></div>';
    } else {
      p.v.forEach(function (v) {
        var pk = perKg(v, p);
        h += '<div class="vr"><div class="vl"><b>' + esc(v.l) + '</b>' + (pk ? '<small>' + pk + '</small>' : '') + '</div><span class="vp">' + rs(v.p) + '</span>' + control(p, v) + '</div>';
      });
      h += '<div class="note"><span class="e">🛵</span><span>' + t('slot_' + slot()) + '</span></div>';
    }
    $('shBody').innerHTML = h;
    var T0 = totals();
    $('shFoot').innerHTML = p.out
      ? '<a class="btn" target="_blank" rel="noopener" href="' + wa('Hi Addy, is ' + p.name + ' available tomorrow?') + '">' + ic('wa', 20) + t('ask') + '</a>'
      : (T0.n ? '<button type="button" class="btn" data-act="cart">' + t('view_cart') + ' · ' + rs(T0.items) + '</button>' : '');
  }

  function billHtml(T0) {
    return '<div class="bill"><div><span>' + t('items_total') + '</span><span>' + rs(T0.items) + '</span></div>' +
      '<div><span>' + t('delivery') + '</span>' + (T0.fee ? '<span>' + rs(T0.fee) + '</span>' : '<span class="free"><s>' + rs(D.rules.fee) + '</s>' + t('free') + '</span>') + '</div>' +
      '<div class="g"><span>' + t('grand') + '</span><span>' + rs(T0.grand) + '</span></div></div>';
  }
  function renderCart(keep) {
    var T0 = totals();
    if (!keep) openSheet('cart', t('cart'));
    if (!T0.n) {
      $('shBody').innerHTML = '<div class="empty"><div class="e">🧺</div><h3>' + t('cart_empty') + '</h3><p>' + t('cart_empty_s') + '</p></div>';
      $('shFoot').innerHTML = '<button type="button" class="btn" data-act="close">' + t('shop_now') + '</button>';
      return;
    }
    var h = '';
    if (againNote) { h += '<div class="note' + (againNote === t('again_done') ? '' : ' warn') + '" role="status"><span class="e">↻</span><span>' + esc(againNote) + '</span></div>'; againNote = ''; }
    if (T0.more) h += '<div class="note warn"><span class="e">🎁</span><span>' + t('nudge_more', { x: T0.more.toLocaleString('en-IN') }) + '</span></div>';
    else h += '<div class="note"><span class="e">🎉</span><span>' + t('nudge_free').replace('🎉 ', '') + '</span></div>';
    T0.lines.forEach(function (l) {
      h += '<div class="ci">' + (l.p.img ? '<img src="' + l.p.img + '" width="52" height="52" alt="" loading="lazy">' : '<span class="th">' + catEmoji(l.p) + '</span>') +
        '<div class="ct"><b>' + esc(pname(l.p)) + '</b><small>' + esc(l.v.l) + ' · ' + rs(l.v.p) + '</small></div>' + control(l.p, l.v) + '<span class="lt">' + rs(l.t) + '</span></div>';
    });
    h += billHtml(T0) + '<div class="note"><span class="e">🛵</span><span>' + t('slot_' + slot()) + (slot() !== 'open' ? ' ' + t('slot_closed') : '') + '</span></div>' +
      '<button type="button" class="clear" data-act="clear">' + t('clear') + '</button>';
    $('shBody').innerHTML = h;
    $('shFoot').innerHTML = '<button type="button" class="btn" data-act="checkout">' + t('proceed') + ' · ' + rs(T0.grand) + '</button>';
  }

  /* ---------- checkout ---------- */
  function hav(a, b, c, d) {
    var R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2);
    return 2 * R * Math.asin(Math.sqrt(x * x + Math.cos(a * r) * Math.cos(c * r) * y * y));
  }
  function locHtml() {
    var L = cust.loc;
    if (cust.other != null) {
      return '<input class="inp" id="cOther" maxlength="60" autocomplete="address-level2" placeholder="' + esc(t('other_ph')) + '" value="' + esc(cust.other) + '">' +
        '<div class="em">' + t('e_other') + '</div><div class="note warn"><span class="e">📍</span><span>' + t('other_note') + '</span></div>' +
        '<button type="button" class="link" data-act="loc-reset">' + t('back_list') + '</button>';
    }
    if (L && L.ok) {
      return '<div class="picked">' + ic('check', 22) + '<div>' + esc(L.n) + (L.hi ? ' · ' + esc(L.hi) : '') + '<small>' + t('km', { k: L.km }) + ' · ' + (totals().fee ? t('delivery') + ' ' + rs(totals().fee) : t('free') + ' ' + t('delivery').toLowerCase()) + '</small></div>' +
        '<button type="button" class="btn ghost sm" data-act="loc-reset">' + t('change') + '</button></div>';
    }
    if (L && !L.ok) {
      return '<div class="note bad"><span class="e">🙏</span><span>' + esc(t('unserv', { a: L.n, k: L.km })) + '</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn ghost sm" data-act="loc-reset">' + t('unserv_pick') + '</button>' +
        '<a class="btn ghost sm" target="_blank" rel="noopener" href="' + wa('Hi Addy, please start delivery in ' + L.n + ' (' + L.km + ' km).') + '">' + ic('wa', 18) + t('unserv_btn') + '</a></div>';
    }
    return '<input class="inp" id="cLocQ" type="search" autocomplete="off" placeholder="' + esc(t('area_ph')) + '" aria-controls="locList">' +
      '<div class="em">' + t('e_area') + '</div><div class="loc-list" id="locList" role="listbox">' + locList('') + '</div>';
  }
  function locList(q) {
    q = q.trim().toLowerCase();
    var h = '', arr = D.localities.filter(function (l) { return !q || (l.n + ' ' + l.al + ' ' + l.hi).toLowerCase().indexOf(q) >= 0; });
    arr.sort(function (a, b) { return (b.ok - a.ok) || a.n.localeCompare(b.n); });
    arr.forEach(function (l) {
      h += '<button type="button" role="option" class="' + (l.ok ? '' : 'no') + '" data-act="loc" data-n="' + esc(l.n) + '"><span>' + esc(l.n) + (l.hi ? '<small>' + esc(l.hi) + '</small>' : '') + '</span><small>' + (l.ok ? t('km', { k: l.km }) : t('far')) + '</small></button>';
    });
    return h + '<button type="button" class="other" data-act="loc-other">' + t('other') + '</button>';
  }
  /* ---------- delivery pin: GPS, map, or a pasted Google Maps link / "lat, lng" ---------- */
  var linkOpen = false, linkErr = false;
  function geoHtml() {
    var g = cust.geo, rm = ' <button type="button" class="link geo-x" data-act="geo-rm">' + t('geo_rm') + '</button>';
    if (g && g.wait) return '<div class="note"><span class="e">📡</span><span>' + t('geo_wait') + '</span></div>';
    if (g && g.lat) {
      var k = g.d.toFixed(1);
      return '<div class="note' + (g.d > D.store.radius_km ? ' warn' : '') + '"><span class="e">📍</span><span>' + t(g.d > D.store.radius_km ? 'geo_far' : 'geo_ok', { k: k }) +
        ' <button type="button" class="link geo-x" data-act="map">' + t('geo_change') + '</button>' + rm + '</span></div>';
    }
    if (cust.mapLink) return '<div class="note"><span class="e">🔗</span><span>' + t('link_short') + '<small class="geo-l">' + esc(cust.mapLink) + '</small>' + rm + '</span></div>';
    var h = g && g.err ? '<div class="note warn"><span class="e">📍</span><span>' + t('geo_err') + '</span></div>' : '';
    h += '<div class="geo-3"><button type="button" class="geo" data-act="geo">' + ic('pin', 20) + t('geo') + '</button>' +
      '<button type="button" class="geo" data-act="map">🗺️ ' + t('geo_map') + '</button>' +
      '<button type="button" class="geo" data-act="link-open" aria-expanded="' + linkOpen + '">🔗 ' + t('geo_link') + '</button></div>';
    if (linkOpen) {
      h += '<div class="geo-link' + (linkErr ? ' err' : '') + '"><input class="inp" id="cLink" type="url" inputmode="url" autocomplete="off" maxlength="2000" placeholder="' + esc(t('link_ph')) + '">' +
        '<button type="button" class="btn sm" data-act="link-use">' + t('link_go') + '</button></div>' +
        (linkErr ? '<div class="em" style="display:block">' + t('link_bad') + '</div>' : '') +
        '<details class="how"><summary>' + t('link_how') + '</summary><ol>' + t('link_steps').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></details>';
    }
    return h + '<p class="fine" style="margin-top:6px">' + t('geo_opt') + '</p>';
  }
  /* "lat, lng" text or a full Google Maps URL -> {lat, lon}; short share links -> {link}; else null. */
  function parseMapInput(raw) {
    var s = String(raw || '').trim(); if (!s) return null;
    var u = s; try { u = decodeURIComponent(s); } catch (e) { }
    var m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(u) ||
      /!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/.exec(u) ||
      /[?&](?:q|query|ll|sll|center|destination|daddr)=(?:loc:)?\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/.exec(u) ||
      /@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/.exec(u);
    if (m) { var la = +m[1], lo = +m[2]; if (Math.abs(la) <= 90 && Math.abs(lo) <= 180 && (la || lo)) return { lat: la, lon: lo }; }
    var l = /^(?:https?:\/\/)?((?:maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs|share\.google)\/[A-Za-z0-9_\-\/?=&.]+)$/i.exec(s);
    if (l && s.length <= 100) return { link: 'https://' + l[1] };
    return null;
  }
  var map = null, mapLib = null;
  function loadLeaflet() {
    if (mapLib) return mapLib;
    mapLib = new Promise(function (ok, bad) {
      var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(c);
      var j = document.createElement('script'); j.src = 'vendor/leaflet/leaflet.js'; j.async = true;
      j.onload = function () { window.L ? ok(window.L) : bad(); }; j.onerror = function () { mapLib = null; bad(); };
      document.head.appendChild(j);
    });
    return mapLib;
  }
  function mapDist() {
    if (!map) return;
    var c = map.getCenter(), d = hav(D.store.lat, D.store.lon, c.lat, c.lng), far = d > D.store.radius_km;
    var el = $('mapD'); if (el) { el.textContent = t(far ? 'map_far' : 'map_d', { k: d.toFixed(1) }); el.className = 'map-d' + (far ? ' far' : ''); }
  }
  function openMap() {
    readForm();
    openSheet('map', t('map_t'), true);
    $('shBody').innerHTML = '<div class="mapw"><div id="map" role="application" aria-label="' + esc(t('map_t')) + '"></div>' +
      '<div class="map-pin" aria-hidden="true"><svg width="36" height="48" viewBox="0 0 24 32"><path fill="#B3261E" stroke="#fff" stroke-width="1.5" d="M12 1C6 1 1.5 5.4 1.5 11.2 1.5 19 12 31 12 31s10.5-12 10.5-19.8C22.5 5.4 18 1 12 1Z"/><circle cx="12" cy="11" r="4" fill="#fff"/></svg></div>' +
      '<div class="map-hint">' + t('map_hint') + '</div><div class="map-msg" id="mapMsg">' + t('map_load') + '</div></div>';
    $('shFoot').innerHTML = '<p class="map-d" id="mapD">&nbsp;</p><button type="button" class="btn" data-act="map-ok" disabled>' + t('map_ok') + '</button>';
    var g = cust.geo && cust.geo.lat ? [cust.geo.lat, cust.geo.lon, 17] : cust.loc ? [cust.loc.lat, cust.loc.lon, 16] : [D.store.lat, D.store.lon, 14];
    loadLeaflet().then(function (L) {
      if (view !== 'map') return;
      $('mapMsg').hidden = true;
      map = L.map('map', { zoomControl: true, attributionControl: true }).setView([g[0], g[1]], g[2]);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(map);
      L.circle([D.store.lat, D.store.lon], { radius: D.store.radius_km * 1000, color: '#1F7A3D', weight: 2, fillColor: '#2E9A50', fillOpacity: .06, interactive: false }).addTo(map);
      L.circleMarker([D.store.lat, D.store.lon], { radius: 7, color: '#fff', weight: 2, fillColor: '#2F422E', fillOpacity: 1 }).bindTooltip('Adwait Farms').addTo(map);
      map.on('move', mapDist); mapDist();
      var b = document.querySelector('[data-act="map-ok"]'); if (b) b.disabled = false;
      if (!(cust.geo && cust.geo.lat) && navigator.permissions && navigator.geolocation) {   // start at the GPS fix only if already allowed
        navigator.permissions.query({ name: 'geolocation' }).then(function (p) {
          if (p.state === 'granted') navigator.geolocation.getCurrentPosition(function (pos) { if (map) map.setView([pos.coords.latitude, pos.coords.longitude], 17); }, function () { }, { timeout: 8000, maximumAge: 60000 });
        }).catch(function () { });
      }
    }).catch(function () { var m = $('mapMsg'); if (m) m.textContent = t('map_fail'); });
  }
  function closeMap() { if (map) { try { map.remove(); } catch (e) { } map = null; } }
  function renderCheckout() {
    var T0 = totals(); if (!T0.n) return renderCart();
    openSheet('checkout', t('checkout'), true);
    $('shBody').innerHTML =
      '<div class="note"><span class="e">🛵</span><span>' + t('slot_' + slot()) + '</span></div>' +
      '<div class="f" id="fName"><label for="cName">' + t('name') + '</label><input class="inp" id="cName" autocomplete="name" maxlength="50" value="' + esc(cust.name) + '"><div class="em">' + t('e_name') + '</div></div>' +
      '<div class="f" id="fPhone"><label for="cPhone">' + t('phone') + ' <small>· ' + t('phone_s') + '</small></label><div class="ph-in"><span>+91</span><input class="inp" id="cPhone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" value="' + esc(cust.phone) + '"></div><div class="em">' + t('e_phone') + '</div></div>' +
      '<div class="f" id="fLoc"><div class="lb">' + t('area') + '</div><div id="locBox">' + locHtml() + '</div></div>' +
      '<div class="f" id="fAddr"><label for="cAddr">' + t('addr') + '</label><textarea class="inp" id="cAddr" rows="2" maxlength="160" autocomplete="street-address" placeholder="' + esc(t('addr_ph')) + '">' + esc(cust.addr) + '</textarea><div class="em">' + t('e_addr') + '</div></div>' +
      '<div class="f" id="geoBox">' + geoHtml() + '</div>' +
      '<div class="hp" aria-hidden="true"><label for="cWebsite">Website</label><input id="cWebsite" name="website" tabindex="-1" autocomplete="off"></div>' +
      '<div class="sum"><div><span>' + t('items_total') + ' (' + T0.n + ')</span><span>' + rs(T0.items) + '</span></div><div><span>' + t('delivery') + '</span><span>' + (T0.fee ? rs(T0.fee) : t('free')) + '</span></div><div class="g"><span>' + t('grand') + '</span><span>' + rs(T0.grand) + '</span></div></div>';
    footCheckout();
  }
  function footCheckout() {
    var blocked = cust.other == null && cust.loc && !cust.loc.ok;
    var web = !!endpoint() && !webFailed, h = '';
    if (webFailed) h += '<div class="note warn" role="alert"><span class="e">📲</span><span>' + t('web_fail') + '</span></div>';
    if (web) h += '<button type="button" class="btn" data-act="place" aria-disabled="' + blocked + '">' + t('place') + ' · ' + rs(totals().grand) + '</button>' +
      '<button type="button" class="btn ghost wa-alt" data-act="order" aria-disabled="' + blocked + '">' + ic('wa', 20) + t('order_wa') + '</button>';
    else h += '<button type="button" class="btn wa-btn" data-act="order" aria-disabled="' + blocked + '">' + ic('wa', 22) + t('order_wa') + '</button>';
    $('shFoot').innerHTML = h + '<p class="fine">' + t('fine') + '</p>';
  }
  function readForm() {
    if ($('cName')) cust.name = $('cName').value.trim().replace(/\s+/g, ' ');
    if ($('cPhone')) cust.phone = $('cPhone').value;
    if ($('cAddr')) cust.addr = $('cAddr').value.trim().replace(/\s+/g, ' ');
    if ($('cOther')) cust.other = $('cOther').value.trim();
    save(LS.cust, { name: cust.name, phone: cust.phone, loc: cust.loc && cust.loc.n, other: cust.other, addr: cust.addr });
  }
  function normPhone(s) { var d = String(s).replace(/\D/g, ''); if (d.length > 10) d = d.replace(/^(91|0)/, ''); return /^[6-9]\d{9}$/.test(d) ? d : ''; }
  function validate() {
    readForm();
    var bad = [];
    function chk(id, ok) { $(id).classList.toggle('err', !ok); if (!ok) bad.push(id); }
    chk('fName', cust.name.length >= 2);
    chk('fPhone', !!normPhone(cust.phone));
    chk('fLoc', cust.other != null ? cust.other.length >= 2 : !!(cust.loc && cust.loc.ok));
    chk('fAddr', cust.addr.length >= 5);
    if (bad.length) { var el = $(bad[0]); el.scrollIntoView({ block: 'center' }); var i = el.querySelector('input,textarea'); if (i) i.focus(); }
    return !bad.length;
  }
  function orderCode() {
    var d = ist(), a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)];
    return 'A' + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + s;
  }
  /* The message is always in English/Latin labels so the WhatsApp agent can parse it. */
  function buildMessage(code) {
    var T0 = totals(), m = ['🛒 ADDY WEB ORDER #' + code];
    T0.lines.forEach(function (l) { m.push('• ' + l.q + ' × ' + l.p.name + ' (' + l.v.l + ') — ₹' + l.t + ' [sku:' + l.v.sku + ']'); });
    m.push('Items total: ₹' + T0.items);
    m.push('Delivery: ' + (T0.fee ? '₹' + T0.fee : 'FREE (₹0)'));
    m.push('Grand total: ₹' + T0.grand);
    m.push('Name: ' + cust.name);
    m.push('Phone: ' + normPhone(cust.phone));
    m.push('Locality: ' + (cust.other != null ? cust.other + ' (NOT IN LIST — please confirm we deliver here)' : cust.loc.n + ' (' + cust.loc.km + ' km)'));
    m.push('Address: ' + cust.addr);
    if (cust.mapLink && !(cust.geo && cust.geo.lat)) m.push('Map link: ' + cust.mapLink + ' (customer shared; please open)');
    if (cust.geo && cust.geo.lat) {
      m.push('Map: https://maps.google.com/?q=' + cust.geo.lat.toFixed(6) + ',' + cust.geo.lon.toFixed(6) +
        ' (~' + cust.geo.d.toFixed(1) + ' km from store' + (cust.geo.d > D.store.radius_km ? ', OUTSIDE 5 km — please confirm' : '') + ')');
    }
    m.push('Slot: ' + SLOT_MSG[slot()]);
    m.push('Payment: UPI (prepaid)');
    m.push('Prices: ' + D.date);
    return m.join('\n');
  }
  /* ---------- place the order on the site (Google Apps Script endpoint; WhatsApp is the fallback) ---------- */
  var webFailed = false, placing = false;
  function endpoint() { return Addy.endpoint || (D.site && D.site.order_endpoint) || ''; }
  function payload(code) {
    var T0 = totals();
    return {
      code: code, name: cust.name, phone: normPhone(cust.phone),
      locality: cust.other != null ? cust.other : cust.loc.n, locality_km: cust.other != null ? '' : cust.loc.km, not_listed: cust.other != null,
      address: addrWithLink(), lat: cust.geo && cust.geo.lat ? +cust.geo.lat.toFixed(6) : '', lon: cust.geo && cust.geo.lon ? +cust.geo.lon.toFixed(6) : '',
      items: T0.lines.map(function (l) { return { sku: l.v.sku, name: l.p.name, pack: l.v.l, qty: l.q, price: l.v.p }; }),
      items_total: T0.items, delivery: T0.fee, grand_total: T0.grand, slot: SLOT_MSG[slot()], prices_date: D.date,
      lang: lang, client_ts: new Date().toISOString(), ua: (navigator.userAgent || '').slice(0, 160),
      website: ($('cWebsite') && $('cWebsite').value) || ''
    };
  }
  /* The backend has no map_link field: a short share link travels at the end of the address (≤200 chars). */
  function addrWithLink() {
    if (!cust.mapLink || (cust.geo && cust.geo.lat)) return cust.addr;
    var suf = ' · Map link: ' + cust.mapLink;
    return cust.addr.slice(0, Math.max(5, 200 - suf.length)) + suf;
  }
  function placeWeb() {
    if (placing || (cust.other == null && cust.loc && !cust.loc.ok)) return;
    if (!validate()) return;
    var url = endpoint(); if (!url) return placeOrder();
    var T0 = totals(), code = orderCode(), body = JSON.stringify(payload(code));
    var snapLines = T0.lines.map(function (l) { return { n: pname(l.p), l: l.v.l, q: l.q, t: l.t }; });
    placing = true;
    var b = document.querySelector('[data-act="place"]'); if (b) { b.disabled = true; b.textContent = t('placing'); }
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, redirect: 'follow', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        clearTimeout(tm); placing = false;
        if (!j || !j.ok || !j.code) throw 0;
        order = { code: j.code, total: T0.grand, items: T0.items, fee: T0.fee, lines: snapLines, web: true,
          addr: cust.addr + ', ' + (cust.other != null ? cust.other : cust.loc.n), slot: slot() };
        rememberOrder(j.code, 'web');
        var ids = lines().map(function (l) { return l.p.id; }); cart = {}; save(LS.cart, cart); snap(); ids.forEach(updCard);
        renderPlaced();
      })
      .catch(function () { clearTimeout(tm); placing = false; webFailed = true; footCheckout(); toast(t('web_fail')); });
  }
  function renderPlaced() {
    openSheet('placed', t('placed_t'), false);
    var h = '<div class="done"><div class="e">✅</div><h3>' + t('placed_h') + '</h3><p>' + t('placed_p') + '</p><code>#' + order.code + '</code></div>' +
      '<h4 class="sum-h">' + t('your_order') + '</h4><div class="sum">';
    order.lines.forEach(function (l) { h += '<div><span>' + l.q + ' × ' + esc(l.n) + ' (' + esc(l.l) + ')</span><span>' + rs(l.t) + '</span></div>'; });
    h += '<div><span>' + t('delivery') + '</span><span>' + (order.fee ? rs(order.fee) : t('free')) + '</span></div><div class="g"><span>' + t('grand') + '</span><span>' + rs(order.total) + '</span></div></div>' +
      '<div class="note"><span class="e">📍</span><span><b>' + t('deliver_to') + ':</b> ' + esc(order.addr) + '</span></div>' +
      '<div class="note"><span class="e">🛵</span><span>' + t('slot_' + order.slot) + '</span></div>' + payHtml();
    $('shBody').innerHTML = h;
    $('shFoot').innerHTML = '<button type="button" class="btn" data-act="placed-done">' + t('shop_more') + '</button>' +
      '<a class="btn ghost wa-alt" target="_blank" rel="noopener" href="' + wa('Hi Addy, about my web order #' + order.code) + '">' + ic('wa', 20) + t('ask_wa') + '</a>';
  }
  /* ---------- "Order again": the last order placed on this phone (website or WhatsApp path) ---------- */
  function rememberOrder(code, via) {
    var T0 = totals();
    save(LS.last, { code: code, via: via, at: new Date().toISOString(), total: T0.grand,
      items: T0.lines.map(function (l) { return { id: l.p.id, l: l.v.l, q: l.q, n: l.p.name }; }),
      cust: { name: cust.name, phone: cust.phone, loc: cust.loc && cust.loc.n, other: cust.other, addr: cust.addr } });
    renderAgain();
  }
  var againNote = '';
  function renderAgain() {
    var el = $('again'), L = load(LS.last, null);
    if (!el) return;
    if (!L || !L.items || !L.items.length) { el.hidden = true; el.innerHTML = ''; return; }
    var n = 0, th = '';
    L.items.forEach(function (it) { n += it.q; });
    L.items.slice(0, 5).forEach(function (it) {
      var p = P[it.id];
      th += p && p.img ? '<img src="' + p.img + '" width="40" height="40" alt="" loading="lazy">' : '<span class="th">' + (p ? catEmoji(p) : '🧺') + '</span>';
    });
    var names = L.items.map(function (it) { var p = P[it.id]; return p ? pname(p) : it.n; }).join(', ');
    el.hidden = false;
    el.innerHTML = '<div class="again-t"><b>↻ ' + t('again_h') + '</b><small>' + esc(t('again_s', { d: fmtDate(L.at.slice(0, 10)), n: n })) + '</small></div>' +
      '<div class="again-th">' + th + '</div><p class="again-n">' + esc(names) + '</p>' +
      '<button type="button" class="btn sm" data-act="again">' + t('again_btn') + '</button>';
  }
  function orderAgain() {
    var L = load(LS.last, null); if (!L) return;
    var added = 0, skipped = [];
    L.items.forEach(function (it) {
      var p = P[it.id], v = p && !p.out && p.v.filter(function (x) { return x.l === it.l; })[0];
      if (v) { cart[key(p.id, v.l)] = Math.min(99, Math.max(qty(p.id, v.l), it.q)); added++; updCard(p.id); }
      else skipped.push(p ? pname(p) + (p.out ? '' : ' ' + it.l) : it.n);
    });
    save(LS.cart, cart); snap(); renderBar();
    var c = L.cust || {};   // refill saved details where the form is empty
    if (!cust.name && c.name) cust.name = c.name;
    if (!cust.phone && c.phone) cust.phone = c.phone;
    if (!cust.addr && c.addr) cust.addr = c.addr;
    if (!cust.loc && cust.other == null) {
      if (c.loc) cust.loc = D.localities.filter(function (l) { return l.n === c.loc; })[0] || null;
      else if (c.other != null) cust.other = c.other;
    }
    save(LS.cust, { name: cust.name, phone: cust.phone, loc: cust.loc && cust.loc.n, other: cust.other, addr: cust.addr });
    if (!added) { toast(t('again_none') + (skipped.length ? ' (' + skipped.join(', ') + ')' : '')); return; }
    againNote = skipped.length ? t('again_skip', { list: skipped.join(', ') }) : t('again_done');
    renderCart();
  }
  function placeOrder() {
    if (cust.other == null && cust.loc && !cust.loc.ok) return;
    if (!validate()) return;
    /* Re-tapping "Order on WhatsApp" (e.g. after Back) must not mint a new code for the same order:
       reuse the last code while the order body is unchanged; it survives reloads until "sent-done". */
    var last = load(LS.order, null), code = last && last.code && buildMessage(last.code) === last.msg ? last.code : orderCode(),
      msg = buildMessage(code);
    save(LS.order, { code: code, msg: msg });
    rememberOrder(code, 'whatsapp');
    order = { code: code, url: wa(msg), msg: msg, total: totals().grand };
    renderSent();
    if (!Addy.dry) { var w = null; try { w = window.open(order.url, '_blank'); } catch (e) { } if (!w) location.href = order.url; }
  }
  /* How to pay (owner decision 2026-12-09): QR + UPI ID + steps on the "sent" screen. Never asks for a screenshot. */
  function payHtml() {
    var P0 = D.pay; if (!P0 || !P0.upi) return '';
    var x = Number(order.total).toLocaleString('en-IN'), link = 'upi://pay?pa=' + encodeURIComponent(P0.upi) + '&pn=' + encodeURIComponent(P0.pn) +
      '&am=' + order.total + '&cu=INR&tn=' + encodeURIComponent('Order ' + order.code);
    return '<section class="pay" aria-labelledby="payH"><h3 id="payH">' + t('pay_h') + '</h3>' +
      '<div class="pay-amt"><span>' + t('pay_amt') + '</span><b>' + rs(order.total) + '</b></div>' +
      (P0.qr ? '<img class="pay-qr" src="' + P0.qr + '" width="280" height="303" alt="' + esc(t('pay_qr_alt')) + '">' : '') +
      '<div class="pay-id"><span><small>' + t('pay_upi') + '</small><b id="upiId">' + esc(P0.upi) + '</b></span>' +
      '<button type="button" class="btn ghost sm" data-act="copy-upi">' + t('copy') + '</button></div>' +
      '<a class="btn pay-app" href="' + esc(link) + '">' + t('pay_app', { x: x }) + '</a>' +
      '<ol class="pay-steps">' + t('pay_steps').map(function (s) { return '<li>' + esc(s.replace(/\{x\}/g, x).replace(/\{c\}/g, order.code)) + '</li>'; }).join('') + '</ol>' +
      '<div class="note"><span class="e">🛵</span><span>' + t('pay_note') + '</span></div></section>';
  }
  function renderSent() {
    openSheet('sent', t('sent_t'), true);
    $('shBody').innerHTML = '<div class="done"><div class="e">📲</div><h3>' + t('sent_h') + '</h3><p>' + t('sent_p') + '</p><code>#' + order.code + '</code>' +
      '<a class="btn" href="' + esc(order.url) + '" target="_blank" rel="noopener">' + ic('wa', 22) + t('sent_again') + '</a></div>' + payHtml() +
      '<div class="done"><button type="button" class="btn ghost" data-act="sent-done">' + t('sent_done') + '</button></div>';
    $('shFoot').innerHTML = '';
  }

  /* ---------- share / toast ---------- */
  function share(id) {
    var p = P[id], v = p.v[0], url = baseUrl() + '?p=' + p.id;
    var txt = p.name + (p.hi ? ' (' + p.hi + ')' : '') + (v && !p.out ? ' — ₹' + v.p + ' / ' + v.l : '') + '\nAddy by Adwait Farms · fresh, home delivery in Bilaspur\n' + url;
    window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  }
  var tt;
  function toast(s) { var e = $('toast'); e.textContent = s; e.hidden = false; clearTimeout(tt); tt = setTimeout(function () { e.hidden = true; }, 3200); }

  /* ---------- events ---------- */
  var ACT = {
    inc: function (b) { var id = b.dataset.id, l = b.dataset.l, q = qty(id, l); setQty(id, l, q + 1); if (!q) bump(); if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) { } },
    dec: function (b) { setQty(b.dataset.id, b.dataset.l, qty(b.dataset.id, b.dataset.l) - 1); },
    pack: function (b) { sel[b.dataset.id] = +b.dataset.i; updCard(b.dataset.id); },
    open: function (b) { renderProduct(b.dataset.id); },
    share: function (b) { share(b.dataset.id); },
    cart: function () { renderCart(view === 'cart'); },
    checkout: function () { renderCheckout(); },
    back: function () { if (view === 'sent' || view === 'map') renderCheckout(); else { readForm(); renderCart(); } },
    close: function () { if (view === 'checkout') readForm(); closeSheet(); },
    clear: function () { if (confirm(t('clear_q'))) { var ids = lines().map(function (l) { return l.p.id; }); cart = {}; save(LS.cart, cart); snap(); ids.forEach(updCard); renderCart(true); } },
    clearq: function () { $('q').value = ''; renderList(); $('q').focus(); },
    lang: function () { lang = lang === 'en' ? 'hi' : 'en'; save(LS.lang, lang); var y = scrollY; renderStatic(); renderChips(); renderList(); renderAgain(); renderBar(); scrollTo(0, y); },
    loc: function (b) { readForm(); cust.loc = D.localities.filter(function (l) { return l.n === b.dataset.n; })[0]; cust.other = null; refreshLoc(); if (cust.loc.ok && $('cAddr') && !cust.addr) $('cAddr').focus(); },
    'loc-other': function () { readForm(); cust.loc = null; cust.other = ($('cLocQ') && $('cLocQ').value.trim()) || ''; refreshLoc(); $('cOther').focus(); },
    'loc-reset': function () { readForm(); cust.loc = null; cust.other = null; refreshLoc(); $('cLocQ').focus(); },
    geo: function () {
      if (!navigator.geolocation) { cust.geo = { err: 1 }; return refreshGeo(); }
      cust.geo = { wait: 1 }; refreshGeo();
      navigator.geolocation.getCurrentPosition(function (pos) { setGeo(pos.coords.latitude, pos.coords.longitude, 'gps'); },
        function () { cust.geo = { err: 1 }; refreshGeo(); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    },
    'geo-rm': function () { cust.geo = null; cust.mapLink = null; linkOpen = false; linkErr = false; refreshGeo(); },
    map: function () { openMap(); },
    'map-ok': function () { if (!map) return; var c = map.getCenter(); renderCheckout(); setGeo(c.lat, c.lng, 'map'); var gb = $('geoBox'); if (gb) gb.scrollIntoView({ block: 'center' }); },
    'link-open': function () { linkOpen = !linkOpen; linkErr = false; refreshGeo(); if (linkOpen && $('cLink')) $('cLink').focus(); },
    'link-use': function () {
      var r = parseMapInput($('cLink') && $('cLink').value);
      if (!r) { linkErr = true; var v = $('cLink').value; refreshGeo(); $('cLink').value = v; $('cLink').focus(); return; }
      linkOpen = false; linkErr = false;
      if (r.link) { cust.geo = null; cust.mapLink = r.link; refreshGeo(); } else setGeo(r.lat, r.lon, 'link');
    },
    order: function () { placeOrder(); },
    again: function () { orderAgain(); },
    place: function () { placeWeb(); },
    'placed-done': function () { order = null; closeSheet(); scrollTo(0, 0); },
    'copy-upi': function () {
      var v = D.pay && D.pay.upi; if (!v) return;
      function ok() { toast(t('copied')); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(ok, fallback); else fallback();
      function fallback() { var a = document.createElement('textarea'); a.value = v; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { } document.body.removeChild(a); }
    },
    'sent-done': function () { var ids = lines().map(function (l) { return l.p.id; }); cart = {}; save(LS.cart, cart); snap(); ids.forEach(updCard); order = null; save(LS.order, null); closeSheet(); scrollTo(0, 0); }
  };
  function setGeo(lat, lon, src) {
    var d = hav(D.store.lat, D.store.lon, lat, lon);
    cust.geo = { lat: lat, lon: lon, d: d, src: src || 'gps' }; cust.mapLink = null;
    if (!cust.loc && cust.other == null && d <= D.store.radius_km) {  // suggest the nearest serviceable area
      var best = null, bd = 1e9;
      D.localities.forEach(function (l) { var x = hav(lat, lon, l.lat, l.lon); if (l.ok && x < bd) { bd = x; best = l; } });
      if (best && bd < 1.2) { readForm(); cust.loc = best; refreshLoc(); toast(t('geo_near', { a: best.n })); }
    }
    refreshGeo();
  }
  function refreshLoc() { $('locBox').innerHTML = locHtml(); $('fLoc').classList.remove('err'); footCheckout(); save(LS.cust, { name: cust.name, phone: cust.phone, loc: cust.loc && cust.loc.n, other: cust.other, addr: cust.addr }); }
  function refreshGeo() { if ($('geoBox')) $('geoBox').innerHTML = geoHtml(); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (b && ACT[b.dataset.act]) { e.preventDefault(); ACT[b.dataset.act](b); return; }
    var c = e.target.closest('.chip');
    if (c) {
      e.preventDefault();
      var id = c.getAttribute('data-cat');
      if ($('q').value) { $('q').value = ''; renderList(); }
      try { history.replaceState(history.state, '', id ? '#' + id : location.pathname + location.search); } catch (x) { }
      if (id && $(id)) $(id).scrollIntoView(); else scrollTo(0, 0);
      setChip(id);
      return;
    }
    if (e.target === $('ov')) ACT.close();
  });
  document.addEventListener('input', function (e) {
    var id = e.target.id;
    if (id === 'q') { clearTimeout(renderList.t); renderList.t = setTimeout(function () { renderList(); if (scrollY > $('bar').offsetTop) scrollTo(0, $('bar').offsetTop); }, 90); }
    else if (id === 'cLocQ') $('locList').innerHTML = locList(e.target.value);
    else if (id === 'cPhone') e.target.value = e.target.value.replace(/[^\d+ ]/g, '');
    var f = e.target.closest && e.target.closest('.f.err'); if (f) f.classList.remove('err');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && view) ACT.close(); });
  window.addEventListener('popstate', function () { if (view) closeSheet(true); });
  $('q').addEventListener('keydown', function (e) { if (e.key === 'Enter') e.target.blur(); });
  if ('IntersectionObserver' in window) {
    var sen = document.createElement('i'); $('bar').parentNode.insertBefore(sen, $('bar'));
    new IntersectionObserver(function (es) { $('bar').classList.toggle('stuck', !es[0].isIntersecting); }).observe(sen);
  }

  /* ---------- boot ---------- */
  var Addy = window.Addy = { dry: false, now: 0 };
  function boot(data) {
    D = data; D.products.forEach(function (p) { P[p.id] = p; });
    var qs = new URLSearchParams(location.search);
    lang = qs.get('lang') || load(LS.lang, null) || 'en'; if (!T[lang]) lang = 'en';
    cart = load(LS.cart, {}) || {};
    var c = load(LS.cust, null);
    if (c) { cust.name = c.name || ''; cust.phone = c.phone || ''; cust.addr = c.addr || ''; cust.other = c.other == null ? null : c.other; cust.loc = D.localities.filter(function (l) { return l.n === c.loc; })[0] || null; }
    reconcile();
    renderStatic(); renderChips(); renderList(); renderBar(); renderAgain();
    var pid = qs.get('p'), h = location.hash.slice(1);
    if (pid && P[pid]) { var el = document.querySelector('.card[data-id="' + pid + '"]'); if (el) el.scrollIntoView({ block: 'center' }); renderProduct(pid); }
    else if (h && $(h)) { setTimeout(function () { $(h).scrollIntoView(); setChip(h); }, 0); }
    setInterval(function () { if (!view) renderStatic(); }, 5 * 60000);  // keep the delivery message honest across 11 AM / 10 PM
    Addy.api = { totals: totals, buildMessage: buildMessage, setQty: setQty, cust: cust, act: ACT, setGeo: setGeo, renderCart: renderCart, renderCheckout: renderCheckout, renderProduct: renderProduct, slot: slot, placeWeb: placeWeb, parseMapInput: parseMapInput, payload: function () { return payload('A0000-TEST'); }, renderAgain: renderAgain, refresh: function () { renderStatic(); renderList(); renderBar(); } };
    document.dispatchEvent(new Event('addy:ready'));
  }
  fetch('data/catalog.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(boot).catch(function (e) {
    $('list').innerHTML = '<div class="empty"><div class="e">🌧️</div><h3>Couldn’t load today’s prices</h3><p>Check your internet and try again, or order directly on WhatsApp.</p><a class="btn" href="https://wa.me/918820208406">WhatsApp +91 88202 08406</a><button type="button" class="btn ghost" style="margin-top:10px" onclick="location.reload()">Try again</button></div>';
    if (e && e.stack) console.error(e);
  });
})();
