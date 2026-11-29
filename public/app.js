const $=id=>document.getElementById(id);
const LANGS=[["hi","हिन्दी","Hindi","hi-IN"],["mr","मराठी","Marathi","mr-IN"],["bn","বাংলা","Bengali","bn-IN"],["ta","தமிழ்","Tamil","ta-IN"],["te","తెలుగు","Telugu","te-IN"],["kn","ಕನ್ನಡ","Kannada","kn-IN"],["gu","ગુજરાતી","Gujarati","gu-IN"],["pa","ਪੰਜਾਬੀ","Punjabi","pa-IN"],["or","ଓଡ଼ିଆ","Odia","or-IN"],["en","English","English","en-IN"]];
const T={
en:{speak:"Tap & Speak",sub:"Ask about wages, hours, rights or schemes",listen:"Listening…",think:"Finding your answer…",topics:"Quick topics",ex:"Try asking",home:"Ask",wage:"Wage",scheme:"Schemes",help:"Complain",ph:"Or type your question",wt:"Wage Checker",wgo:"Check my pay",st:"Scheme Finder",ht:"Complaint Guide",replay:"🔊 Replay",slow:"🐢 Slow",share:"WhatsApp",next:"What you can do next",nomic:"Voice not supported on this browser. Please type.",deny:"Microphone blocked. Allow it in browser settings, or type your question.",off:"No internet. Showing saved answers.",under:"Your pay is BELOW the sample minimum. Ask for the full legal wage and note it down.",okpay:"Your pay meets the sample minimum. Still, ask for overtime pay if you work extra hours.",yes:"Yes",no:"No",
 ob:[["🎙","Ask in your language","Just speak. No typing, no reading."],["⚖","Know your rights","Wages, hours, overtime, safety."],["🪪","Get your benefits","Find schemes you can claim today."]],obn:"Next",obg:"Start",
 steps:["Talk to your employer or contractor first and ask for your due wages in writing.","Collect proof: payslips, bank messages, photos, names of co-workers.","Call helpline 14434 (e-Shram / labour help) or your state labour helpline.","Visit the Labour Commissioner or Labour Office of your district and file a written complaint.","You can also ask your BOCW welfare board or a trade union to help."],
 tiles:[["₹","Minimum Wage","What is the minimum wage I should get?"],["⏰","Working Hours","How many hours can I be made to work in a day?"],["➕","Overtime","How much extra pay for overtime?"],["💸","Unpaid Wages","My contractor has not paid my wages. What can I do?"],["🪪","Govt Schemes","Which government schemes can I get?"],["⛑","Safety at Work","What safety rights do I have at work?"],["👩","Women Workers","What are rights of women workers?"],["📞","Complaint Help","Where do I complain about my employer?"]],
 exs:["Mujhe roz 8 ghante se zyada kaam karna padta hai, kya yeh sahi hai?","What is e-Shram card?","Thekedar paisa nahi de raha, kya karun?"],
 q:["Are you between 18 and 40 years old?","Do you work in construction?","Are you a member of EPF or ESI (company PF / insurance)?"]},
hi:{speak:"दबाएँ और बोलिए",sub:"मज़दूरी, घंटे, अधिकार या योजनाओं के बारे में पूछें",listen:"सुन रहा हूँ…",think:"जवाब ढूँढ रहा हूँ…",topics:"जल्दी विषय",ex:"ऐसे पूछिए",home:"पूछें",wage:"मज़दूरी",scheme:"योजनाएँ",help:"शिकायत",ph:"या यहाँ लिखें",wt:"मज़दूरी जाँचें",wgo:"मेरी मज़दूरी जाँचें",st:"योजना खोजें",ht:"शिकायत गाइड",replay:"🔊 फिर सुनें",slow:"🐢 धीरे",share:"WhatsApp",next:"आप आगे क्या कर सकते हैं",nomic:"इस ब्राउज़र में आवाज़ नहीं चलती। कृपया लिखें।",deny:"माइक बंद है। ब्राउज़र सेटिंग में अनुमति दें या लिखकर पूछें।",off:"इंटरनेट नहीं है। सहेजे जवाब दिखा रहा हूँ।",under:"आपकी मज़दूरी नमूना न्यूनतम से कम है। पूरी कानूनी मज़दूरी माँगें और लिखकर रखें।",okpay:"आपकी मज़दूरी नमूना न्यूनतम के बराबर है। ओवरटाइम हो तो उसका दोगुना पैसा माँगें।",yes:"हाँ",no:"नहीं",
 ob:[["🎙","अपनी भाषा में पूछें","बस बोलिए। लिखना-पढ़ना ज़रूरी नहीं।"],["⚖","अपने अधिकार जानें","मज़दूरी, घंटे, ओवरटाइम, सुरक्षा।"],["🪪","अपने लाभ पाएँ","आज ही योजनाएँ खोजें।"]],obn:"आगे",obg:"शुरू करें",
 steps:["पहले ठेकेदार या मालिक से अपनी बकाया मज़दूरी लिखित में माँगें।","सबूत रखें: पर्ची, बैंक मैसेज, फोटो, साथियों के नाम।","हेल्पलाइन 14434 या अपने राज्य की श्रम हेल्पलाइन पर फोन करें।","अपने ज़िले के श्रम आयुक्त / श्रम कार्यालय में लिखित शिकायत दें।","आप BOCW कल्याण बोर्ड या मज़दूर यूनियन से भी मदद ले सकते हैं।"],
 tiles:[["₹","न्यूनतम मज़दूरी","मुझे कम से कम कितनी मज़दूरी मिलनी चाहिए?"],["⏰","काम के घंटे","एक दिन में कितने घंटे काम करवा सकते हैं?"],["➕","ओवरटाइम","ओवरटाइम का कितना पैसा मिलता है?"],["💸","बकाया मज़दूरी","ठेकेदार ने मज़दूरी नहीं दी, क्या करूँ?"],["🪪","सरकारी योजनाएँ","मुझे कौन सी सरकारी योजनाएँ मिल सकती हैं?"],["⛑","काम पर सुरक्षा","काम पर मेरे सुरक्षा अधिकार क्या हैं?"],["👩","महिला मज़दूर","महिला मज़दूरों के अधिकार क्या हैं?"],["📞","शिकायत मदद","मालिक की शिकायत कहाँ करूँ?"]],
 exs:["मुझे रोज़ 8 घंटे से ज़्यादा काम करना पड़ता है, क्या यह सही है?","ई-श्रम कार्ड क्या है?","ठेकेदार पैसा नहीं दे रहा, क्या करूँ?"],
 q:["क्या आपकी उम्र 18 से 40 साल के बीच है?","क्या आप निर्माण (बिल्डिंग) कार्य में काम करते हैं?","क्या आप EPF या ESI के सदस्य हैं?"]}};
const KB={
hours:{k:/hour|ghante|घंटे|ओवरटाइम|overtime|extra/i,en:{v:"Yes, there is a legal limit.",ok:1,p:["Normal work is 8 hours a day and 48 hours a week.","Extra hours are overtime and must be paid at double the normal rate.","You must get at least one paid day off every week."],n:"Note your hours daily. If unpaid, call 14434."},hi:{v:"हाँ, कानून में सीमा है।",ok:1,p:["सामान्य काम 8 घंटे रोज़ और 48 घंटे हफ़्ते का है।","ज़्यादा घंटे ओवरटाइम हैं और इनका पैसा दोगुना मिलना चाहिए।","हर हफ़्ते कम से कम एक दिन की छुट्टी मिलनी चाहिए।"],n:"रोज़ अपने घंटे लिखें। पैसा न मिले तो 14434 पर फोन करें।"}},
wage:{k:/minimum|न्यूनतम|kitni mazdoori|मज़दूरी मिलनी|wage/i,en:{v:"You cannot be paid below your state’s minimum wage.",ok:1,p:["Minimum wage differs by state, area and skill (unskilled, skilled).","The employer must pay at least that rate. Paying less is illegal.","Use the Wage tab to compare your pay with a sample rate."],n:"Tell me your state and job to compare. Confirm the rate with your state labour department."},hi:{v:"आपको राज्य की न्यूनतम मज़दूरी से कम नहीं दिया जा सकता।",ok:1,p:["न्यूनतम मज़दूरी राज्य, क्षेत्र और कुशलता के हिसाब से अलग होती है।","मालिक को कम से कम वही दर देनी होगी। कम देना ग़ैरक़ानूनी है।","'मज़दूरी' टैब में अपनी मज़दूरी की तुलना करें।"],n:"अपना राज्य और काम बताएँ। दर श्रम विभाग से पक्की करें।"}},
unpaid:{k:/unpaid|nahi de|नहीं दे|बकाया|paisa|पैसा|contractor|thekedar|ठेकेदार/i,en:{v:"Your wages are your right. You can claim them.",ok:1,p:["Wages must be paid on time, usually within 7 to 10 days after the wage period.","Wrongful deductions are not allowed.","You can complain to the Labour Commissioner."],n:"Ask in writing, keep proof, then call helpline 14434 or visit the labour office."},hi:{v:"आपकी मज़दूरी आपका हक़ है। आप इसे माँग सकते हैं।",ok:1,p:["मज़दूरी समय पर मिलनी चाहिए, आमतौर पर वेतन अवधि के 7 से 10 दिन के भीतर।","मनमाना पैसा काटना मना है।","आप श्रम आयुक्त से शिकायत कर सकते हैं।"],n:"लिखित में माँगें, सबूत रखें, फिर 14434 पर फोन करें या श्रम कार्यालय जाएँ।"}},
scheme:{k:/scheme|योजना|e-?shram|ई-?श्रम|ayushman|ration|card|कार्ड/i,en:{v:"You may be able to claim several benefits.",ok:1,p:["e-Shram card: free registration for unorganised workers, with accident insurance cover.","Ayushman Bharat PM-JAY: health cover for eligible families.","One Nation One Ration Card: use your ration card in any state.","Construction workers can register with their state BOCW welfare board."],n:"Keep Aadhaar, a mobile number linked to it, and a bank account ready. Try the Schemes tab."},hi:{v:"आप कई लाभ ले सकते हैं।",ok:1,p:["ई-श्रम कार्ड: असंगठित मज़दूरों के लिए मुफ़्त पंजीकरण, दुर्घटना बीमा सहित।","आयुष्मान भारत PM-JAY: पात्र परिवारों के लिए स्वास्थ्य बीमा।","एक देश एक राशन कार्ड: किसी भी राज्य में राशन लें।","निर्माण मज़दूर राज्य BOCW कल्याण बोर्ड में पंजीकरण करें।"],n:"आधार, उससे जुड़ा मोबाइल और बैंक खाता तैयार रखें। 'योजनाएँ' टैब आज़माएँ।"}},
safety:{k:/safety|सुरक्षा|helmet|accident|दुर्घटना/i,en:{v:"Your employer must keep your workplace safe.",ok:1,p:["Safety gear such as helmets and harnesses should be provided.","Clean drinking water and toilets are required at worksites.","If you are injured at work, you can claim compensation."],n:"Report unsafe conditions to the labour office."},hi:{v:"मालिक को काम की जगह सुरक्षित रखनी होगी।",ok:1,p:["हेलमेट, हार्नेस जैसे सुरक्षा साधन मिलने चाहिए।","पीने का साफ़ पानी और शौचालय ज़रूरी हैं।","काम पर चोट लगे तो मुआवज़ा माँग सकते हैं।"],n:"असुरक्षित हालात की शिकायत श्रम कार्यालय में करें।"}},
women:{k:/women|woman|महिला|maternity|pregnan|गर्भ/i,en:{v:"Women workers have equal and extra rights.",ok:1,p:["Equal pay for equal work, no gender discrimination.","Maternity leave is 26 weeks for the first two children, in covered establishments.","Women have protections around night shifts and workplace harassment."],n:"Talk to the labour office or call 14434 if your rights are denied."},hi:{v:"महिला मज़दूरों को बराबर और अतिरिक्त अधिकार हैं।",ok:1,p:["समान काम का समान वेतन, लिंग के आधार पर भेदभाव नहीं।","पहले दो बच्चों के लिए 26 सप्ताह का मातृत्व अवकाश, लागू प्रतिष्ठानों में।","रात की शिफ़्ट और उत्पीड़न से सुरक्षा के प्रावधान हैं।"],n:"अधिकार न मिलें तो श्रम कार्यालय या 14434 पर संपर्क करें।"}},
help:{k:/complain|शिकायत|where/i,en:{v:"You can complain. You are not alone.",ok:1,p:["Call helpline 14434 or your state labour helpline.","Go to the district Labour Commissioner’s office.","Keep proof of work and pay."],n:"Open the Complain tab for steps."},hi:{v:"आप शिकायत कर सकते हैं। आप अकेले नहीं हैं।",ok:1,p:["हेल्पलाइन 14434 या राज्य की श्रम हेल्पलाइन पर फोन करें।","ज़िले के श्रम आयुक्त कार्यालय जाएँ।","काम और मज़दूरी का सबूत रखें।"],n:"क़दम देखने के लिए 'शिकायत' टैब खोलें।"}}};
const SAMPLE={Maharashtra:[600,680,760],Delhi:[700,770,850],Karnataka:[560,620,700],"Uttar Pradesh":[420,470,520],"Tamil Nadu":[540,600,680]};
let lang=load("mm_lang"),view="home",rec=null,lastAns=null,utter=null;
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
const ui=()=>T[lang==="en"?"en":"hi"];
const lcode=()=>(LANGS.find(l=>l[0]===lang)||LANGS[9])[3];
const lname=()=>(LANGS.find(l=>l[0]===lang)||LANGS[9])[2];
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
/* spoken labels, order: hi,mr,bn,ta,te,kn,gu,pa,or,en */
const VL={
mw:["न्यूनतम मज़दूरी","किमान वेतन","ন্যূনতম মজুরি","குறைந்தபட்ச ஊதியம்","కనీస వేతనం","ಕನಿಷ್ಠ ವೇತನ","લઘુત્તમ વેતન","ਘੱਟੋ-ਘੱਟ ਮਜ਼ਦੂਰੀ","ସର୍ବନିମ୍ନ ମଜୁରି","Minimum wage"],
hr:["काम के घंटे","कामाचे तास","কাজের ঘণ্টা","வேலை நேரம்","పని గంటలు","ಕೆಲಸದ ಗಂಟೆಗಳು","કામના કલાકો","ਕੰਮ ਦੇ ਘੰਟੇ","କାମ ଘଣ୍ଟା","Working hours"],
ot:["ओवरटाइम","ओव्हरटाइम","ওভারটাইম","ஓவர் டைம்","ఓవర్ టైమ్","ಓವರ್‌ಟೈಮ್","ઓવરટાઇમ","ਓਵਰਟਾਈਮ","ଓଭରଟାଇମ୍","Overtime"],
up:["बकाया मज़दूरी","बाकी मजुरी","বকেয়া মজুরি","நிலுவை ஊதியம்","బకాయి వేతనం","ಬಾಕಿ ವೇತನ","બાકી મજૂરી","ਬਕਾਇਆ ਮਜ਼ਦੂਰੀ","ବକେୟା ମଜୁରି","Unpaid wages"],
sc:["सरकारी योजनाएँ","सरकारी योजना","সরকারি প্রকল্প","அரசு திட்டங்கள்","ప్రభుత్వ పథకాలు","ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು","સરકારી યોજનાઓ","ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ","ସରକାରୀ ଯୋଜନା","Government schemes"],
sa:["काम पर सुरक्षा","कामावर सुरक्षा","কাজের নিরাপত্তা","வேலையில் பாதுகாப்பு","పనిలో భద్రత","ಕೆಲಸದಲ್ಲಿ ಸುರಕ್ಷತೆ","કામ પર સલામતી","ਕੰਮ ਤੇ ਸੁਰੱਖਿਆ","କାମରେ ସୁରକ୍ଷା","Safety at work"],
wm:["महिला मज़दूर","महिला कामगार","মহিলা শ্রমিক","பெண் தொழிலாளர்கள்","మహిళా కార్మికులు","ಮಹಿಳಾ ಕಾರ್ಮಿಕರು","મહિલા મજૂરો","ਮਹਿਲਾ ਮਜ਼ਦੂਰ","ମହିଳା ଶ୍ରମିକ","Women workers"],
cm:["शिकायत मदद","तक्रार मदत","অভিযোগ সহায়তা","புகார் உதவி","ఫిర్యాదు సహాయం","ದೂರು ಸಹಾಯ","ફરિયાદ મદદ","ਸ਼ਿਕਾਇਤ ਮਦਦ","ଅଭିଯୋଗ ସହାୟତା","Complaint help"],
ak:["पूछें","विचारा","জিজ্ঞাসা করুন","கேளுங்கள்","అడగండి","ಕೇಳಿ","પૂછો","ਪੁੱਛੋ","ପଚାରନ୍ତୁ","Ask"],
wc:["मज़दूरी जाँच","मजुरी तपासा","মজুরি যাচাই","ஊதிய சரிபார்ப்பு","వేతన తనిఖీ","ವೇತನ ಪರಿಶೀಲನೆ","મજૂરી તપાસ","ਮਜ਼ਦੂਰੀ ਜਾਂਚ","ମଜୁରି ଯାଞ୍ଚ","Wage checker"],
sfd:["योजना खोजें","योजना शोधा","প্রকল্প খুঁজুন","திட்டம் தேடுங்கள்","పథకం వెతకండి","ಯೋಜನೆ ಹುಡುಕಿ","યોજના શોધો","ਯੋਜਨਾ ਲੱਭੋ","ଯୋଜନା ଖୋଜନ୍ତୁ","Scheme finder"],
cg:["शिकायत गाइड","तक्रार मार्गदर्शक","অভিযোগ নির্দেশিকা","புகார் வழிகாட்டி","ఫిర్యాదు గైడ్","ದೂರು ಮಾರ್ಗದರ್ಶಿ","ફરિયાદ માર્ગદર્શિકા","ਸ਼ਿਕਾਇਤ ਗਾਈਡ","ଅଭିଯୋଗ ଗାଇଡ୍","Complaint guide"],
lg:["भाषा बदलें","भाषा बदला","ভাষা বদলান","மொழி மாற்று","భాష మార్చండి","ಭಾಷೆ ಬದಲಿಸಿ","ભાષા બદલો","ਭਾਸ਼ਾ ਬਦਲੋ","ଭାଷା ବଦଳାନ୍ତୁ","Change language"],
bt:["बड़े अक्षर","मोठी अक्षरे","বড় অক্ষর","பெரிய எழுத்து","పెద్ద అక్షరాలు","ದೊಡ್ಡ ಅಕ್ಷರ","મોટા અક્ષર","ਵੱਡੇ ਅੱਖਰ","ବଡ଼ ଅକ୍ଷର","Large text"],
dm:["डार्क मोड","डार्क मोड","ডার্ক মোড","டார்க் மோடு","డార్క్ మోడ్","ಡಾರ್ಕ್ ಮೋಡ್","ડાર્ક મોડ","ਡਾਰਕ ਮੋਡ","ଡାର୍କ ମୋଡ୍","Dark mode"],
rp:["फिर सुनें","पुन्हा ऐका","আবার শুনুন","மீண்டும் கேளுங்கள்","మళ్ళీ వినండి","ಮತ್ತೆ ಕೇಳಿ","ફરી સાંભળો","ਦੁਬਾਰਾ ਸੁਣੋ","ପୁଣି ଶୁଣନ୍ତୁ","Replay"],
sl:["धीरे सुनें","हळू ऐका","ধীরে শুনুন","மெதுவாக கேளுங்கள்","నెమ్మదిగా వినండి","ನಿಧಾನವಾಗಿ ಕೇಳಿ","ધીમે સાંભળો","ਹੌਲੀ ਸੁਣੋ","ଧୀରେ ଶୁଣନ୍ତୁ","Slow replay"],
sh:["व्हाट्सऐप पर भेजें","व्हॉट्सॲपवर पाठवा","হোয়াটসঅ্যাপে পাঠান","வாட்ஸ்அப்பில் அனுப்பு","వాట్సాప్‌లో పంపండి","ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ","વોટ્સએપ પર મોકલો","ਵਟਸਐਪ ਤੇ ਭੇਜੋ","ହ୍ୱାଟସଆପରେ ପଠାନ୍ତୁ","Send on WhatsApp"],
cl:["हेल्पलाइन पर फोन करें","हेल्पलाइनला फोन करा","হেল্পলাইনে ফোন করুন","உதவி எண்ணை அழைக்கவும்","హెల్ప్‌లైన్‌కు కాల్ చేయండి","ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ","હેલ્પલાઇન પર ફોન કરો","ਹੈਲਪਲਾਈਨ ਤੇ ਫ਼ੋਨ ਕਰੋ","ହେଲ୍ପଲାଇନକୁ ଫୋନ୍ କରନ୍ତୁ","Call helpline"],
ra:["पढ़कर सुनाएँ","वाचून दाखवा","পড়ে শোনান","படித்துக் காட்டு","చదివి వినిపించు","ಓದಿ ಹೇಳಿ","વાંચી સંભળાવો","ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ","ପଢ଼ି ଶୁଣାନ୍ତୁ","Read aloud"],
cp:["मज़दूरी जाँचें","मजुरी तपासा","মজুরি যাচাই করুন","ஊதியத்தைச் சரிபார்","వేతనం తనిఖీ చేయండి","ವೇತನ ಪರಿಶೀಲಿಸಿ","મજૂરી તપાસો","ਮਜ਼ਦੂਰੀ ਜਾਂਚੋ","ମଜୁରି ଯାଞ୍ଚ କରନ୍ତୁ","Check my pay"],
sp:["बोलिए","बोला","বলুন","பேசுங்கள்","మాట్లాడండి","ಮಾತನಾಡಿ","બોલો","ਬੋਲੋ","କୁହନ୍ତୁ","Speak"],
gr:["मज़दूर मित्र में आपका स्वागत है","मजूर मित्रमध्ये आपले स्वागत आहे","মজদুর মিত্রে আপনাকে স্বাগতম","மஸ்தூர் மித்ராவுக்கு வரவேற்கிறோம்","మజ్దూర్ మిత్రకు స్వాగతం","ಮಜ್ದೂರ್ ಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ","મજદૂર મિત્રમાં આપનું સ્વાગત છે","ਮਜ਼ਦੂਰ ਮਿੱਤਰ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ","ମଜଦୁର ମିତ୍ରକୁ ସ୍ୱାଗତ","Welcome to MazdoorMitra"]};
const TK=["mw","hr","ot","up","sc","sa","wm","cm"];
const lab=k=>VL[k][Math.max(0,LANGS.findIndex(l=>l[0]===lang))];
const uc=()=>lang==="en"?"en-IN":"hi-IN";
function speak(t,rate,cb,code){let done=0;const fin=()=>{if(!done){done=1;if(cb)cb()}};try{speechSynthesis.cancel();const m=$("mic"),me=new SpeechSynthesisUtterance(t);utter=me;me.lang=code||lcode();me.rate=rate||1;m.classList.add("talk");const end=()=>{if(utter===me){m.classList.remove("talk");fin()}};me.onend=end;me.onerror=end;speechSynthesis.speak(me);if(cb)setTimeout(end,4500)}catch(e){fin()}}
function paint(){const u=ui();
 $("cap").textContent=u.speak;$("sub").textContent=u.sub;$("ti").placeholder=u.ph;
 $("htopics").textContent=u.topics;$("hex").textContent=u.ex;
 $("n1").textContent=u.home;$("n2").textContent=u.wage;$("n3").textContent=u.scheme;$("n4").textContent=u.help;
 $("wt").textContent=u.wt;$("wgo").textContent=u.wgo;$("st").textContent=u.st;$("ht").textContent=u.ht;
 $("tiles").innerHTML="";u.tiles.forEach((t,i)=>{const b=document.createElement("button");b.className="tile";const s=document.createElement("span");s.textContent=t[0];b.append(s,lab(TK[i]));b.onclick=()=>speak(lab(TK[i]),1,()=>ask(t[2]),lcode());$("tiles").appendChild(b)});
 $("chips").innerHTML="";u.exs.forEach(q=>{const b=document.createElement("button");b.className="chip";b.textContent=q;b.onclick=()=>ask(q);$("chips").appendChild(b)});
 $("hsteps").innerHTML="";u.steps.forEach(s=>{const li=document.createElement("li");li.textContent=s;$("hsteps").appendChild(li)});
 $("hread").textContent=u.replay;scheme(0,[]);
}
function show(v){view=v;["home","wage","scheme","help"].forEach(x=>$("v-"+x).classList.toggle("hide",x!==v));document.querySelectorAll(".bar button").forEach(b=>b.classList.toggle("a",b.dataset.v===v));scrollTo(0,0)}
const NK={home:"ak",wage:"wc",scheme:"sfd",help:"cg"};
document.querySelectorAll(".bar button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;show(v);speak(lab(NK[v]),1,()=>{if(v==="scheme"&&view==="scheme")scheme(0,[])},lcode())});
function match(q){for(const k in KB)if(KB[k].k.test(q))return KB[k];return KB.help}
async function ask(q){q=(q||"").trim();if(!q)return;$("ti").value="";$("live").textContent=q;show("home");
 const u=ui();$("ans").innerHTML="";const l=document.createElement("p");l.className="sub";l.textContent=u.think;$("ans").appendChild(l);
 let a=null;
 try{if(!navigator.onLine)throw 0;const r=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,language:lname()})});if(!r.ok)throw 0;a=await r.json();if(!a||!a.p)throw 0;try{save("mm_c_"+lang+q.slice(0,40),JSON.stringify(a))}catch(e){}}
 catch(e){const c=load("mm_c_"+lang+q.slice(0,40));if(c){a=JSON.parse(c)}else{a=match(q)[lang==="en"?"en":"hi"];if(!navigator.onLine)toast(u.off)}}
 render(a,q)}
function render(a,q){const u=ui();lastAns=a;const c=document.createElement("div");c.className="card";
 const v=document.createElement("div");v.className="verdict "+(a.ok===false?"no":"ok");v.textContent=(a.ok===false?"⛔ ":"✅ ")+a.v;c.appendChild(v);
 const ul=document.createElement("ul");(a.p||[]).forEach(p=>{const li=document.createElement("li");li.textContent=p;ul.appendChild(li)});c.appendChild(ul);
 const n=document.createElement("div");n.className="next";const b=document.createElement("b");b.textContent="➡ "+u.next+": ";n.append(b,a.n||"");c.appendChild(n);
 const r=document.createElement("div");r.className="row";
 const mk=(t,f,cl)=>{const x=document.createElement("button");x.className="btn "+(cl||"");x.textContent=t;x.onclick=f;r.appendChild(x)};
 const txt=()=>[a.v].concat(a.p||[],[a.n||""]).join(". ");
 mk(u.replay,()=>speak(lab("rp"),1,()=>speak(txt(),1),lcode()),"alt");mk(u.slow,()=>speak(lab("sl"),1,()=>speak(txt(),.65),lcode()),"alt");
 mk("📲 "+u.share,()=>speak(lab("sh"),1,null,lcode())||window.open("https://wa.me/?text="+encodeURIComponent("MazdoorMitra\n"+q+"\n\n"+txt()),"_blank"),"acc");
 c.appendChild(r);const d=document.createElement("div");d.className="disc";d.textContent="General information, not legal advice. / सामान्य जानकारी, क़ानूनी सलाह नहीं।";c.appendChild(d);
 $("ans").innerHTML="";$("ans").appendChild(c);speak(txt(),1);c.scrollIntoView({behavior:"smooth",block:"start"})}
$("go").onclick=()=>ask($("ti").value);$("ti").onkeydown=e=>{if(e.key==="Enter")ask($("ti").value)};
function startMic(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const u=ui();
 if(rec){rec.stop();return}
 if(!SR){toast(u.nomic);$("ti").focus();return}
 try{speechSynthesis.cancel()}catch(e){}
 rec=new SR();rec.lang=lcode();rec.interimResults=true;let fin="";
 rec.onstart=()=>{$("mic").classList.add("on");$("wave").classList.add("on");$("cap").textContent=u.listen;$("live").textContent=""};
 rec.onresult=e=>{let t="";for(const r of e.results){t+=r[0].transcript;if(r.isFinal)fin=t}$("live").textContent=t;fin=t};
 rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")toast(u.deny)};
 rec.onend=()=>{$("mic").classList.remove("on");$("wave").classList.remove("on");$("cap").textContent=u.speak;rec=null;if(fin)ask(fin)};
 try{rec.start()}catch(e){rec=null}}
$("mic").onclick=()=>{if(rec){rec.stop();return}speak(lab("sp"),1,startMic,lcode())};
/* wage checker */
$("wgo").onclick=()=>speak(lab("cp"),1,wageCheck,lcode());function wageCheck(){const u=ui(),s=$("wst").value,k=+$("wsk").value,p=+$("wpay").value;if(!p){$("wpay").focus();return}
 const min=SAMPLE[s][k],ok=p>=min,d=document.createElement("div");d.className="res "+(ok?"ok":"no");
 d.textContent=(ok?"✅ ":"⚠ ")+(ok?u.okpay:u.under)+" (₹"+p+" vs sample ₹"+min+")";$("wres").innerHTML="";$("wres").appendChild(d);speak((ok?u.okpay:u.under),1,null,uc())}
/* scheme finder */
function scheme(i,a){const u=ui(),box=$("sbox");box.innerHTML="";
 if(i<3){const q=document.createElement("div");q.className="q";q.textContent=(i+1)+"/3  "+u.q[i];box.appendChild(q);if(view==="scheme")speak(u.q[i],1,null,uc());
  const r=document.createElement("div");r.className="row";[[u.yes,1],[u.no,0]].forEach(x=>{const b=document.createElement("button");b.className="btn "+(x[1]?"":"alt");b.textContent=x[0];b.onclick=()=>scheme(i+1,a.concat([x[1]]));r.appendChild(b)});box.appendChild(r);
  if(i===0||a.length===i){const h=document.createElement("button");h.className="btn alt";h.style.marginTop="10px";h.textContent="🔊";h.onclick=()=>speak(u.q[i],1,null,uc());box.appendChild(h)}return}
 const R=[["e-Shram Card","Free · accident insurance"]];if(a[0]&&!a[2])R.push(["PM Shram Yogi Maan-Dhan","Pension · ages 18-40, low income"]);if(a[1])R.push(["BOCW Welfare Board","Construction worker benefits"]);R.push(["Ayushman Bharat PM-JAY","Health cover · if family eligible"],["One Nation One Ration Card","Ration anywhere in India"]);
 const h=document.createElement("div");h.className="q";h.textContent="✅ "+(lang==="en"?"You may be eligible for:":"आप इनके पात्र हो सकते हैं:");box.appendChild(h);
 R.forEach(x=>{const d=document.createElement("div");d.className="res ok";const b=document.createElement("b");b.textContent=x[0];d.append(b,document.createElement("br"),x[1]);box.appendChild(d)});
 const dc=document.createElement("p");dc.className="disc";dc.textContent=(lang==="en"?"Documents: Aadhaar, Aadhaar-linked mobile, bank account passbook, passport photo. Final eligibility is decided by the scheme authority.":"दस्तावेज़: आधार, आधार से जुड़ा मोबाइल, बैंक पासबुक, फोटो। अंतिम पात्रता योजना प्राधिकरण तय करता है।");box.appendChild(dc);
 speak(R.map(x=>x[0]).join(", "),1,null,"en-IN");
 const rb=document.createElement("button");rb.className="btn alt";rb.textContent="↺";rb.onclick=()=>scheme(0,[]);box.appendChild(rb)}
$("hcall").onclick=()=>{speak(lab("cl"),1,null,lcode());location.href="tel:14434"};$("hread").onclick=()=>speak(lab("ra"),1,()=>speak(ui().steps.join(". "),.9,null,uc()),lcode());
/* prefs */
$("bBig").onclick=()=>{speak(lab("bt"),1,null,lcode());document.documentElement.classList.toggle("big")};
$("bTheme").onclick=()=>{speak(lab("dm"),1,null,lcode());const r=document.documentElement,d=r.dataset.theme==="dark"||(!r.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches);r.dataset.theme=d?"light":"dark"};
$("bLang").onclick=()=>{speak(lab("lg"),1,null,lcode());$("langov").classList.remove("hide")};
LANGS.forEach(l=>{const b=document.createElement("button");b.append(l[1]);const s=document.createElement("small");s.textContent=l[2];b.appendChild(s);b.onclick=()=>{lang=l[0];save("mm_lang",lang);$("langov").classList.add("hide");paint();speak(lab("gr"),1);if(!load("mm_ob"))onb(0)};$("langs").appendChild(b)});
/* onboarding */
function onb(i){const u=ui(),o=$("onb");o.classList.remove("hide");const s=u.ob[i];$("oart").textContent=s[0];$("oh").textContent=s[1];$("op").textContent=s[2];if(i>0)speak(s[1]+". "+s[2],1,null,uc());
 $("odots").innerHTML="";u.ob.forEach((_,j)=>{const d=document.createElement("i");if(j===i)d.className="a";$("odots").appendChild(d)});
 $("onext").textContent=i<2?u.obn:u.obg;$("onext").onclick=()=>{if(i<2)onb(i+1);else{save("mm_ob","1");o.classList.add("hide")}}}
window.addEventListener("offline",()=>toast(ui().off));
if(!lang){$("langov").classList.remove("hide");lang="hi"}else if(!load("mm_ob")){}
paint();