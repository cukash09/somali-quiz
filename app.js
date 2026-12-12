'use strict';

const chapters = [
  {
    id: 2, title: 'Cutubka 2-aad · Habdhigaalka', questions: [
      { level:'Fudud', prompt:'Weer dhammaatay oo aan su’aal ama dareen gaar ah lahayn, calaamaddee ayaa ugu habboon in lagu soo afjaro?', options:['Hakadka (,)', 'Joogsiga (.)', 'Labada dhibic (:)', 'Joogsi dhiman (;)'], answer:1, note:'Joogsiga waxa la dhigaa marka weedh ama hawraar dhammaato.' },
      { level:'Dhexe', prompt:'Liis cuntooyin ah ayaa weedh dhexdeeda lagu taxayaa. Calaamaddee ayaa kala saarta waxyaabaha liiska ku jira?', options:['Astaanta yaabka (!)', 'Astaanta su’aasha (?)', 'Hakadka (,)', 'Kolmaha (“ ”)'], answer:2, note:'Hakadka waxaa la adeegsadaa marka magacyo ama shay la taxayo.' },
      { level:'Dhexe', prompt:'Qof ayaa weydiiyey meesha uu walaalkiis joogo, balse su’aasha si dadban ayuu u weriyey. Sidee weedha loo dhammeeyaa?', options:['Calaamad su’aal (?)', 'Joogsi (.)', 'Yaab (!)', 'Labada dhibic (:)'], answer:1, note:'Su’aasha dadban ee la soo weriyey waxay ku dhammaataa joogsiga.' },
      { level:'Adag', prompt:'Weedhu waxay leedahay laba qaybood oo isu-dheelitiran; macnuhu qaybta koowaad wuu dhammaystirmay, balse weedhu way sii socotaa. Calaamaddee ayaa ku habboon?', options:['Joogsi dhiman (;)', 'Joogsi buuxa (.)', 'Kolmo (” ”)', 'Xarriiq dadban (/)'], answer:0, note:'Joogsi dhimanku wuxuu u dhexeeyaa joogsiga iyo hakadka; qaybta hore macne ahaan way buuxsantaa, weedhuna way sii socotaa.' },
      { level:'Dhexe', prompt:'Qoraagu wuxuu dhexda weedha gelinayaa faallo gaaban oo laga tegi karo iyadoo weedha inteeda kale weli la fahmayo. Astaamahee ayaa ku habboon?', options:['Labada dhibic (:)', 'Bilaha ( )', 'Xarriiqda dadban (/)', 'Joogsiga (.)'], answer:1, note:'Bilaha waxa lagu dhex geliyaa erey ama oraah faahfaahin ah.' },
      { level:'Adag', prompt:'Midkee si sax ah u adeegsaday xaraf weyn marka su’aal toos ahi ku dhammaatay?', options:['Xaggee aadaysaa? berri ayaan kuu sheegi.', 'Xaggee aadaysaa? Berri ayaan kuu sheegi.', 'Xaggee aadaysaa, Berri ayaan kuu sheegi.', 'Xaggee aadaysaa? berri ayaan kuu sheegi!'], answer:1, note:'Ereyga ugu horreeya ee ka dambeeya calaamadda su’aasha xaraf weyn ayuu ku bilaabmaa.' },
      { level:'Dhexe', prompt:'Qofku wuxuu qorayaa magaca ururka Qaramada Midoobay isagoo adeegsanaya soo-gaabintiisa caanka ah. Qaabkee ayaa waafaqsan xeerka casharka?', options:['Un', 'un', 'UN', 'uN'], answer:2, note:'Magacyada la soo gaabiyo xarfahooda oo dhan waa waaweyn.' },
      { level:'Adag', prompt:'Arday ayaa “go’aan” ka saaray hamsada oo qoray “goaan”. Maxaa ugu badan ee khaladku keenayo?', options:['Ereygu wuxuu noqonayaa magac gaar ah', 'Macnaha ama dhawaaqa erayga ayaa isbeddeli kara', 'Weedhu su’aal ayay isu beddelaysaa', 'Ereygu wuxuu noqonayaa xaraf weyn'], answer:1, note:'Hamsadu waa shibbane cod u gaar ah leh; ka saariddeedu waxay beddeli kartaa macnaha erayga.' }
    ]
  },
  {
    id: 3, title: 'Cutubka 3-aad · Magacyada', questions: [
      { level:'Fudud', prompt:'Weedha “Muqdisho waa magaalo weyn”, kee baa ah magac gaar ah?', options:['weyn', 'magaalo', 'waa', 'Muqdisho'], answer:3, note:'Magac gaar ahi wuxuu aqoonsadaa qof ama meel cayiman; Muqdisho waa meel gaar ah.' },
      { level:'Dhexe', prompt:'“Runta ayaa muhiim ah.” Ereyga “run” noocee magac ah ayuu tusaale u yahay?', options:['Magac caadyaal ah', 'Magac cillanaad ah', 'Magac gaar ah', 'Magac urur'], answer:1, note:'Runta si toos ah looguma arko ama looma taabto; waa magac cillanaad ah.' },
      { level:'Dhexe', prompt:'Qof baa doonaya inuu sheego tiro sax ah oo sonkor ah. Qaabkee ayaa waafaqsan xeerka magacyada aan tirsamin?', options:['Saddex sonkor ayaan rabaa', 'Sonkor badan ayaan rabaa', 'Hal sonkor ayaan rabaa', 'Laba sonkor ayaan rabaa'], answer:1, note:'Sonkor waa magac aan tirsamin; waxaa la yiraahdaa “sonkor badan”, ee tiro toos ah laguma lifaaqo.' },
      { level:'Adag', prompt:'Magaca “dugsi” wuxuu ku dhammaadaa xarafka i. Qaabkee ayaa si sax ah u tusaya wadartiisa?', options:['Dugsiyo', 'Dugsiin', 'Dugsal', 'Dugsiyaal'], answer:0, note:'Magacyada qaarkood ee ku dhammaada -i waxay qaataan -yo, sida dugsi → dugsiyo.' },
      { level:'Dhexe', prompt:'Dooro labada qaybood ee magacyada guud loo sii kala saaro.', options:['Gaar iyo urur', 'Lab iyo dheddig', 'Caadyaal iyo cillanaad', 'Keli iyo wadar'], answer:2, note:'Magacyada guud waxay u kala baxaan caadyaal iyo cillanaad.' },
      { level:'Adag', prompt:'Magac lab ah oo ku dhammaada “d” ayaa samaynaya wadar. Isbeddelkee ayaa u badan sida xeerka casharku dhigayo?', options:['Dhammaadka d waa la tuuraa, -yo-na waa lagu daraa', 'Shibbane dhammaadka ah waa la laballaabaa, dabadeed -o ayaa la raaciyaa', 'Magaca oo dhan ayaa la laballaabaa', 'Shaqalka ugu horreeya ayaa la beddelaa'], answer:1, note:'Qaar ka mid ah magacyada labka ah ee ku dhammaada b, d, n, l ama r waxay laballaabaan shibbanaha ugu dambeeya oo qaataan -o.' },
      { level:'Dhexe', prompt:'Midkee ka mid ah magacyadani wuxuu tilmaamayaa koox loo arko hal urur?', options:['Qalin', 'Guri', 'Carruur', 'Saxan'], answer:2, note:'Carruur waa magac urur; wuxuu tilmaamaa koox, sidaas darteed si toos ah tiro looguma raaciyo.' },
      { level:'Adag', prompt:'Xeerkee ayaa sharxaya “middi → middiyo”?', options:['Magac dheddig oo ku dhammaada -i ayaa qaata dibkabe -yo', 'Magac lab oo hal alanle ah ayaa qaata -al', 'Magac cillanaad ayaa loo rogay wadar', 'Shibbane dhammaad ah ayaa la laballaabay oo -o lagu daray'], answer:0, note:'Magacyada dheddigga ah ee ku dhammaada -i waxay qaataan dibkabe -yo, cayntuna lab ayay isu beddeshaa.' }
    ]
  },
  {
    id: 4, title: 'Cutubka 4-aad · Magacuyaallada', questions: [
      { level:'Fudud', prompt:'Weedha “Iyada ayaa dugsiga aadday”, erayga “iyada” noocee buu yahay?', options:['Magacuyaal weyddiimeed', 'Magacuyaal qofeed ebyoon', 'Magacuyaal lahaansho', 'Magacuyaal aan cayinnayn'], answer:1, note:'Iyada waa magacuyaal qofeed ebyoon; weedhan gudaheeda waa yeele.' },
      { level:'Dhexe', prompt:'Weedha “Cali moos buu cunay”, kee baa falka sameeyey?', options:['Moos', 'Cunay', 'Cali', 'Buu'], answer:2, note:'Yeele waa qofka ama shayga falka sameeya; halkan Cali ayaa cunay.' },
      { level:'Dhexe', prompt:'Buug ayaa agtaada yaal, mid kalena meel fog. Labada tilmaame kee ayaa ugu habboon siday u kala horreeyaan?', options:['Kaas, kan', 'Kan, kaas', 'Tan, taas', 'Kuwan, kuwaas'], answer:1, note:'“Kan” wax dhow ayuu tilmaamaa; “kaas”na wax durugsan.' },
      { level:'Adag', prompt:'Weedha “Hooyaday ayaa i jecel”, “i” kaalinteedu waa tee?', options:['Magacuyaal ebyoon oo yeele ah', 'Magacuyaal dhiman oo layeele ah', 'Magacuyaal tilmaame oo fog', 'Magac guud oo caadyaal ah'], answer:1, note:'“i” wuxuu ka mid yahay magacuyaallada dhimman ee layeelaha ah.' },
      { level:'Dhexe', prompt:'Qofku wuxuu weydiinayaa magaca qof aan la aqoon. Magacuyaalkee ayaa ku habboon?', options:['Yaa', 'Kaas', 'Keenna', 'Mid'], answer:0, note:'“Yaa” waa magacuyaal weyddiimeed qof lagu ogaanayo.' },
      { level:'Adag', prompt:'Weedha “Waa la xaday”, “la” muxuu ka muujinayaa yeelaha?', options:['Wuxuu si cad u magacaabayaa qofka falka sameeyey', 'Waa yeele qoflaawe ah oo aan caddayn cidda falka samaysay', 'Wuxuu muujinayaa lahaansho', 'Wuxuu tilmaamayaa wax fog'], answer:1, note:'“La” waa magacuyaal yeele oo aan caddayn qofka loola jeedo; waa qoflaawe.' },
      { level:'Dhexe', prompt:'Arday ayaa doonaya inuu yiraahdo “buugga annaga ayaa leh.” Kee ayaa muujinaya lahaanshaha wadarta qofka koowaad?', options:['Kayga', 'Kooda', 'Keenna', 'Kiinna'], answer:2, note:'“Keenna” waa qaab lahaansho oo tilmaamaya wadarta qofka koowaad.' },
      { level:'Dhexe', prompt:'Weedha “Wuu is qabtay”, “is” maxay tilmaamaysaa?', options:['Falku wuxuu ku noqonayaa isla yeelaha', 'Falku wuxuu dhacay meel fog', 'Qofka falka sameeyey lama yaqaan', 'Weedhu waa su’aal'], answer:0, note:'“Is” waa magacuyaal layeele ah oo falka ku celiya isla yeelaha, ama muujin kara is-weydaarsi.' }
    ]
  },
  {
    id: 5, title: 'Cutubka 5-aad · Falalka', questions: [
      { level:'Fudud', prompt:'Weedh fudud oo ka kooban “Safiyo way tagtay” waxay leedahay laba xubin oo waaweyn. Waa kuwee?', options:['Lifaaq iyo calaamad', 'Yeele iyo fal', 'Magac gaar ah iyo sifo', 'Layeele iyo xiriiriye'], answer:1, note:'Weerta fududi waxay ka kooban tahay yeele (magac ama magacuyaal) iyo fal.' },
      { level:'Dhexe', prompt:'Ereyga “qor” ee amarka “Qor casharka!” muxuu u noqon karaa marka falka la falanqaynayo?', options:['Nadooc faleed', 'Sal faleed', 'Falkaaliye', 'Magac fal'], answer:1, note:'Salka falka badanaa wuxuu la muuqaal yahay qaabka amar ee qofka labaad keligiis ah: cun, qor, xir.' },
      { level:'Dhexe', prompt:'Weedha “Wiilku wuu seexday” ma leh wax falka ku dhacaya. Falka seexday waa noocee?', options:['Fal gudbe', 'Fal magudbe', 'Falkaaliye', 'Fal sifo'], answer:1, note:'Fal magudbe uma baahna layeele; qaabkiisu waa yeele iyo fal.' },
      { level:'Dhexe', prompt:'Weedha “Cumar ayaa dilay wiilka”, falka “dilay” maxaa ka dhigaya fal gudbe?', options:['Wuxuu u baahan yahay layeele uu ku dhaco', 'Wuxuu sheegaa wax la caadaystay', 'Wuxuu noqon karaa amar oo keliya', 'Ma laha yeele'], answer:0, note:'Fal gudbe wuxuu u baahan yahay layeele; halkan falka wuxuu ku dhacay wiilka.' },
      { level:'Adag', prompt:'Salka “qor” wuxuu yeeshaa “qoray”, “qortay” iyo “qoreen”. Maxaa inta badan go’aamiya isbeddelka qaybta dambe?', options:['Magaca goobta oo keliya', 'Qofka, tirada, caynta iyo amminka', 'Calaamadda qoraalka ee weedha', 'Tirada xarfaha ee magaca'], answer:1, note:'Nadooca faleedku wuu isbeddelaa iyadoo la eegayo qofka yeele ah, tirada, caynta iyo amminka.' },
      { level:'Dhexe', prompt:'Qof ayaa sharxaya fal hadda socda ama mustaqbal dhow la filayo. Ammintee ayuu adeegsanayaa?', options:['Tagto fudud', 'Joogto socota', 'Tagto caadaley', 'Timaaddo fog oo keliya'], answer:1, note:'Joogto socota waxaa loo adeegsadaa fal hawshiisa lagu jiro ama dhici raba mustaqbal dhow.' },
      { level:'Adag', prompt:'Weedhu waxay ka warramaysaa fal marar badan la samayn jiray waqti hore. Ammintee ayaa ugu habboon?', options:['Tagto fudud', 'Tagto socotay', 'Tagto caadaley', 'Joogto caadaley'], answer:2, note:'Tagto caadaley waxay tilmaantaa fal hore loo caadaystay oo dhowr jeer la sameeyey.' },
      { level:'Fudud', prompt:'Kee ka mid ah kuwan waa falkaaliye ay casharku geliyey kooxda A?', options:['Jir', 'Qor', 'Seexo', 'Cun'], answer:0, note:'Falkaaliyeyaasha kooxda A ee casharku xusay waa jir, doon iyo leh.' }
    ]
  },
  {
    id: 7, title: 'Cutubka 7-aad · Lahjadaha Af-Soomaaliga', questions: [
      { level:'Fudud', prompt:'Lahjadaha afku maxay ugu kala duwanaan karaan?', options:['Codaynta, sarfaha iyo weeraynta', 'Midabka qoraalka oo keliya', 'Tirada bogagga buugga', 'Xarfaha waaweyn oo keliya'], answer:0, note:'Lahjaduhu way ku kala duwanaan karaan codaynta, sarfiga, weeraynta iyo ereyada.' },
      { level:'Dhexe', prompt:'Sidee casharku u kala saaray labada kooxood ee waaweyn ee Maxaatiri?', options:['Bari iyo Galbeed', 'Waqooyi iyo Koonfureed', 'Magaalo iyo miyi', 'Qoran iyo hadal'], answer:1, note:'Maxaatiri waxaa guud ahaan loo kala qaybiyaa Maxaatiri Waqooyi iyo Maxaatiri Koonfureed.' },
      { level:'Dhexe', prompt:'Deegaanka u dhexeeya labada webi, gaar ahaan koonfur-galbeedka Soomaaliya, lahjadee ayaa lagu hadlaa?', options:['Maadhati', 'Maay', 'Maxaatiri Waqooyi', 'Jiiddu oo keliya'], answer:1, note:'Casharku wuxuu Maay ku xusay degaanka u dhexeeya labada webi, gaar ahaan koonfur-galbeedka.' },
      { level:'Dhexe', prompt:'Qof ayaa isbarbar dhigaya “waan qaadanayaa” iyo “qaadadoo haya”. Qaabka labaad casharku lahjadee ayuu la xiriiriyey?', options:['Maxaatiri Waqooyi', 'Maay', 'Tunni', 'Maadhati ee Marka'], answer:1, note:'Tusaalaha Maay ee falka “qaado” waa “qaadadoo haya”.' },
      { level:'Adag', prompt:'Midkee si sax ah isugu lammaaniyey lahjadaha Digil iyo tusaalooyinkooda “qaado”?', options:['Jiiddu—qaadaal hasha; Tunni—qaadad aaya', 'Jiiddu—qaadadoo haya; Tunni—waan qaadanayaa', 'Garre—qaadadoo heesha; Dabarre—qaada sheyay', 'Tunni—qaada sheyay; Garre—qaadad aaya'], answer:0, note:'Casharku wuxuu bixiyey: Jiiddu “qaadaal hasha”, Tunni “qaadad aaya”, Garre “qaada sheyay”, Dabarre “qaadadoo heesha”.' },
      { level:'Dhexe', prompt:'Laba eray oo qaab ahaan kala duwan balse isku micne ah, sida “gaari” iyo “baabuur”, maxaa lagu magacaabaa?', options:['Ereyo lid ah', 'Ereyo sammiga ah', 'Ereyo qofeed', 'Ereyo la soo gaabiyey'], answer:1, note:'Ereyada sammiga ahi qaab ahaan way kala duwan yihiin, micnahooduna waa isku mid.' },
      { level:'Dhexe', prompt:'“Xiriir” iyo “xidhiidh” waxay u kala duwan yihiin dhawaaq/qoraal, balse waxay gudbin karaan isla fikradda. Noocee tusaale ah ayay yihiin?', options:['Ereyo variant ah', 'Magacyo urur', 'Falal magudbe ah', 'Astaamo qoraal'], answer:0, note:'Variant-ku waa laba qaab oo erey ah oo micnahoodu isku mid yahay ama aad isugu dhow yahay.' },
      { level:'Dhexe', prompt:'Buugaagta manhajka iyo khudbadaha rasmiga ah badanaa waxaa lagu qoraa laguna adeegsadaa noocee af ah?', options:['Lahjad qofeed oo gaar ah', 'Afka guud', 'Ereyada aan cayinnayn', 'Hadal aan nidaam lahayn'], answer:1, note:'Afka guud waa af qaran oo qoran oo bulshadu isku fahmi karto; waxaa loo adeegsadaa manhajka iyo qoraallada rasmiga ah.' }
    ]
  }
];

const questions = chapters.flatMap(chapter => chapter.questions.map(question => ({
  ...question, chapterId: chapter.id, chapterTitle: chapter.title
})));
const form = document.getElementById('quizForm');
const questionList = document.getElementById('questionList');
const questionMap = document.getElementById('questionMap');
let currentFilter = 'all';

function renderQuestions() {
  let html = '';
  let questionNumber = 0;
  chapters.forEach(chapter => {
    html += '<section class="chapter-section" id="chapter-' + chapter.id + '"><h3 class="chapter-title"><span>' + chapter.title + '</span><small class="chapter-count">8 SU’AALOOD</small></h3>';
    chapter.questions.forEach((question, localIndex) => {
      const number = ++questionNumber;
      const levelClass = question.level === 'Fudud' ? 'fudud' : question.level === 'Adag' ? 'adag' : 'dhexe';
      html += '<article class="question-card" id="question-' + number + '" data-question="' + number + '">';
      html += '<div class="question-top"><span class="q-number">' + String(number).padStart(2, '0') + '</span><span class="difficulty ' + levelClass + '">' + question.level.toUpperCase() + '</span></div>';
      html += '<h4 class="question-prompt">' + question.prompt + '</h4><div class="options">';
      question.options.forEach((option, optionIndex) => {
        const letter = String.fromCharCode(65 + optionIndex);
        html += '<label class="option"><input type="radio" name="q' + number + '" value="' + optionIndex + '"><span><b>' + letter + '</b> ' + option + '</span></label>';
      });
      html += '</div></article>';
    });
    html += '</section>';
  });
  questionList.innerHTML = html;
  questionMap.innerHTML = questions.map((_, index) => '<button type="button" aria-label="U bood su’aasha ' + (index + 1) + '">' + String(index + 1).padStart(2, '0') + '</button>').join('');
  questionMap.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => document.getElementById('question-' + (index + 1)).scrollIntoView({behavior:'smooth', block:'center'}));
  });
  form.querySelectorAll('input[type="radio"]').forEach(input => input.addEventListener('change', updateProgress));
  updateProgress();
}

function updateProgress() {
  let answered = 0;
  questions.forEach((_, index) => {
    if (form.querySelector('input[name="q' + (index + 1) + '"]:checked')) answered++;
  });
  document.getElementById('answeredCount').textContent = answered;
  document.getElementById('percent').textContent = Math.round(answered / questions.length * 100) + '%';
  document.getElementById('progressRing').style.background = 'conic-gradient(var(--mint) ' + (answered / questions.length * 360) + 'deg, #27352e 0)';
  questionMap.querySelectorAll('button').forEach((button, index) => {
    button.classList.toggle('answered', Boolean(form.querySelector('input[name="q' + (index + 1) + '"]:checked')));
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[character]);
}

function buildReview(filter) {
  const results = document.getElementById('results');
  let correct = 0;
  const answers = questions.map((question, index) => {
    const selected = form.querySelector('input[name="q' + (index + 1) + '"]:checked');
    const selectedIndex = selected ? Number(selected.value) : -1;
    const isCorrect = selectedIndex === question.answer;
    if (isCorrect) correct++;
    return {question, index, selectedIndex, isCorrect};
  });
  const wrong = questions.length - correct;
  const percent = Math.round(correct / questions.length * 100);
  const title = percent >= 85 ? 'Aad baad u fiicnayd!' : percent >= 70 ? 'Shaqo wanaagsan!' : percent >= 50 ? 'Horumar fiican ayaad samaysay.' : 'Dib u eeg casharrada oo mar kale isku day.';
  const visible = answers.filter(item => filter === 'all' || !item.isCorrect);
  const filterButtons = '<div class="result-controls"><button class="filter-btn ' + (filter === 'all' ? 'active' : '') + '" data-filter="all">Dhammaan 40-ka</button><button class="filter-btn ' + (filter === 'wrong' ? 'active' : '') + '" data-filter="wrong">Kuwa qaldan ' + wrong + '</button><button class="restart-btn" id="restartQuiz">Mar kale bilow ↻</button></div>';
  const reviewHtml = visible.map(item => {
    const q = item.question;
    const n = item.index + 1;
    const answerLabel = item.selectedIndex < 0 ? 'Jawaab lama dooran' : 'Jawaabtaada: ' + q.options[item.selectedIndex];
    return '<article class="review-item ' + (item.isCorrect ? 'is-correct' : '') + '">' +
      '<h3>' + String(n).padStart(2, '0') + '. ' + q.prompt + '</h3>' +
      '<p class="review-status ' + (item.isCorrect ? 'yes' : 'no') + '">' + (item.isCorrect ? '✓ Waa sax' : '✕ ' + escapeHtml(answerLabel)) + '</p>' +
      (item.isCorrect ? '' : '<p><b>Jawaabta saxda ah:</b> ' + escapeHtml(q.options[q.answer]) + '</p>') +
      '<p class="review-note">' + escapeHtml(q.note) + '</p></article>';
  }).join('');
  results.innerHTML = '<div class="eyebrow"><i></i> NATIIJADA IMTIXAANKA</div>' +
    '<div class="result-top"><div class="result-ring" style="--score:' + (percent * 3.6) + 'deg"><b>' + correct + '/40</b></div>' +
    '<div class="result-copy"><h2>' + title + '</h2><p>' + percent + '% ayaad heshay. Hoos ka eeg jawaabaha iyo sababta jawaabta saxda ahi u habboon tahay.</p>' +
    '<div class="result-counts"><span><b>' + correct + '</b> sax</span><span><b>' + wrong + '</b> qaldan ama bannaan</span></div></div></div>' +
    filterButtons + '<div id="reviewList">' + reviewHtml + '</div>';
  results.hidden = false;
  results.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => buildReview(button.dataset.filter)));
  document.getElementById('restartQuiz').addEventListener('click', () => {
    results.hidden = true;
    const themeButton = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
let isDay = false;
try { isDay = localStorage.getItem('somali-language-theme') === 'day'; } catch (_) {}
if (isDay) document.body.classList.add('day-theme');
function updateThemeButton() {
  themeIcon.textContent = isDay ? '☾' : '☀';
  themeLabel.textContent = isDay ? 'Habeen' : 'Maalin';
  themeButton.setAttribute('aria-pressed', String(isDay));
}
themeButton.addEventListener('click', () => {
  isDay = !isDay;
  document.body.classList.toggle('day-theme', isDay);
  try { localStorage.setItem('somali-language-theme', isDay ? 'day' : 'night'); } catch (_) {}
  updateThemeButton();
});
updateThemeButton();
renderQuestions();
    currentFilter = 'all';
    updateProgress();
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

function showCorrectAnswers() {
  questions.forEach((question, index) => {
    const card = document.getElementById('question-' + (index + 1));
    const options = card.querySelectorAll('.option');
    options.forEach((option, optionIndex) => {
      option.classList.remove('correct', 'incorrect');
      if (optionIndex === question.answer) option.classList.add('correct');
      const input = option.querySelector('input');
      if (input.checked && optionIndex !== question.answer) option.classList.add('incorrect');
      input.disabled = true;
    });
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  showCorrectAnswers();
  buildReview('all');
  document.getElementById('results').scrollIntoView({behavior:'smooth', block:'start'});
});

const themeButton = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
let isDay = false;
try { isDay = localStorage.getItem('somali-language-theme') === 'day'; } catch (_) {}
if (isDay) document.body.classList.add('day-theme');
function updateThemeButton() {
  themeIcon.textContent = isDay ? '☾' : '☀';
  themeLabel.textContent = isDay ? 'Habeen' : 'Maalin';
  themeButton.setAttribute('aria-pressed', String(isDay));
}
themeButton.addEventListener('click', () => {
  isDay = !isDay;
  document.body.classList.toggle('day-theme', isDay);
  try { localStorage.setItem('somali-language-theme', isDay ? 'day' : 'night'); } catch (_) {}
  updateThemeButton();
});
updateThemeButton();
renderQuestions();
