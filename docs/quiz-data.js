export const knowledgeMap = [
  {
    subject: "科目一",
    chapters: [
      { chapter: "AI基礎", topics: ["AI定義與類型", "監督式學習", "非監督式學習", "強化學習"] },
      { chapter: "資料科學", topics: ["資料蒐集", "資料清理", "資料標註"] },
      { chapter: "機器學習", topics: ["訓練集與測試集", "分類與回歸", "偏差與變異"] },
      { chapter: "深度學習", topics: ["神經網路", "卷積神經網路", "遞迴神經網路"] },
      { chapter: "模型評估", topics: ["準確率", "精確率與召回率", "混淆矩陣"] },
      { chapter: "過擬合與欠擬合", topics: ["過擬合", "欠擬合", "交叉驗證", "正則化"] },
      { chapter: "特徵工程", topics: ["特徵選擇", "特徵縮放", "類別編碼"] },
      { chapter: "AI倫理", topics: ["偏見與公平性", "可解釋性", "透明性"] },
      { chapter: "AI應用", topics: ["醫療AI", "金融AI", "零售AI"] },
    ],
  },
  {
    subject: "科目二",
    chapters: [
      { chapter: "生成式AI概論", topics: ["生成式AI定義", "生成式AI應用場景", "生成式AI限制"] },
      { chapter: "LLM", topics: ["Token", "上下文視窗", "幻覺"] },
      { chapter: "Prompt Engineering", topics: ["角色設定", "Few-shot prompting", "Chain-of-thought"] },
      { chapter: "ChatGPT", topics: ["ChatGPT能力邊界", "ChatGPT工作流程", "ChatGPT風險"] },
      { chapter: "RAG", topics: ["檢索增強生成", "文件切塊", "重排序"] },
      { chapter: "Agent", topics: ["工具呼叫", "多步驟規劃", "代理風險"] },
      { chapter: "向量資料庫", topics: ["Embedding", "相似度搜尋", "索引更新"] },
      { chapter: "AI專案規劃", topics: ["需求盤點", "KPI設計", "PoC規劃"] },
      { chapter: "AI治理", topics: ["模型監控", "權限控管", "稽核留痕"] },
      { chapter: "著作權", topics: ["訓練資料來源", "輸出內容侵權", "授權條款"] },
      { chapter: "個資法", topics: ["個人資料定義", "蒐集目的", "資料最小化"] },
      { chapter: "AI風險管理", topics: ["模型漂移", "錯誤回應應變", "高風險應用管控"] },
    ],
  },
];

export const topicDefinitions = {
  "AI定義與類型": {
    correct: "AI 是讓系統具備感知、推論或決策能力的技術總稱",
    action: "先區分規則式系統、機器學習與生成式 AI 的差異",
    risk: "錯把所有自動化都當成 AI，導致規劃失焦",
    compareTopic: "監督式學習",
    comparison: "AI 是大範圍概念；監督式學習是其中一種建模方法",
    firstStep: "先確認需求是判斷、預測還是內容生成",
    memoryTip: "用『看、想、做』記憶：看資料、想規律、做決策。",
  },
  "監督式學習": {
    correct: "使用已標註資料學習輸入與輸出對應關係",
    action: "先確認是否有標註資料與明確目標欄位",
    risk: "沒有標註資料卻硬做監督式學習，造成專案卡死",
    compareTopic: "非監督式學習",
    comparison: "監督式學習有標籤；非監督式學習沒有標籤，重點在分群或結構發現",
    firstStep: "先盤點標籤品質與資料量",
    memoryTip: "把『監督』想成老師批改答案，資料裡一定先有正解。",
  },
  "非監督式學習": {
    correct: "在沒有標註答案的資料中找出結構或群組",
    action: "先定義要找的是分群、降維或異常偵測",
    risk: "輸出群組沒有商業意義，最後無法落地",
    compareTopic: "監督式學習",
    comparison: "非監督式學習無標籤；監督式學習依賴標註資料做預測",
    firstStep: "先確認分群結果是否能對應到實際決策",
    memoryTip: "記成『沒答案先分堆』。",
  },
  "強化學習": {
    correct: "透過與環境互動並依獎勵訊號持續優化行為策略",
    action: "先定義獎勵函數與可允許的試錯成本",
    risk: "獎勵設計錯誤會讓模型學到錯的行為",
    compareTopic: "監督式學習",
    comparison: "強化學習靠回饋試錯；監督式學習靠既有標註答案",
    firstStep: "先確認是否真的存在可迭代試錯環境",
    memoryTip: "把它記成『做對有糖吃，越做越會』。",
  },
  "資料蒐集": {
    correct: "有目的地取得可支援模型訓練與驗證的原始資料",
    action: "先確認資料來源合法、完整且與任務相關",
    risk: "資料來源偏差會直接把偏差帶進模型",
    compareTopic: "資料清理",
    comparison: "資料蒐集是把資料找齊；資料清理是把資料整理乾淨",
    firstStep: "先建立資料來源清單與欄位用途",
    memoryTip: "先找資料，再談模型；沒有食材就無法下鍋。",
  },
  "資料清理": {
    correct: "處理缺漏、重複與異常資料，提升資料可用性",
    action: "先盤點缺值、錯值與格式不一致欄位",
    risk: "髒資料會讓模型學到錯誤規律",
    compareTopic: "資料標註",
    comparison: "清理是修正資料品質；標註是補上任務所需答案",
    firstStep: "先建立欄位品質規則與檢查報表",
    memoryTip: "把清理想成洗菜，髒的沒洗乾淨，後面都白做。",
  },
  "資料標註": {
    correct: "為資料補上任務需要的答案或分類標記",
    action: "先定義一致的標註規則與驗收標準",
    risk: "標註不一致會讓模型訊號混亂",
    compareTopic: "監督式學習",
    comparison: "標註是準備答案；監督式學習是利用答案訓練模型",
    firstStep: "先做小樣本標註測試與一致性檢查",
    memoryTip: "記成『先有答案鑰匙，模型才知道哪扇門能開』。",
  },
  "訓練集與測試集": {
    correct: "訓練集用來學習，測試集用來檢驗泛化能力",
    action: "先切分資料再開始建模，避免資料洩漏",
    risk: "若先看完整資料再切分，評估結果會失真",
    compareTopic: "交叉驗證",
    comparison: "切訓練測試是基本分工；交叉驗證是更穩定的多輪驗證方法",
    firstStep: "先依時間或樣本策略做合理切分",
    memoryTip: "把它記成『練習卷』和『正式考卷』。",
  },
  "分類與回歸": {
    correct: "分類預測類別；回歸預測連續數值",
    action: "先確認目標是類別還是數值，再選模型",
    risk: "任務型態判錯，後面整條建模流程都會偏掉",
    compareTopic: "準確率",
    comparison: "分類與回歸是任務型態；準確率是其中部分分類任務的評估指標",
    firstStep: "先看輸出欄位的資料型態與決策需求",
    memoryTip: "分類是選盒子，回歸是猜數字。",
  },
  "偏差與變異": {
    correct: "偏差是系統性誤差，變異是對資料波動過度敏感",
    action: "先判斷是模型太簡單還是太複雜",
    risk: "只一味追求高分，容易忽略泛化穩定性",
    compareTopic: "過擬合",
    comparison: "高偏差常對應欠擬合；高變異常對應過擬合",
    firstStep: "先比較訓練與驗證表現差距",
    memoryTip: "偏差像射靶整體偏掉，變異像子彈散很開。",
  },
  "神經網路": {
    correct: "以多層節點模擬非線性關係的模型架構",
    action: "先確認資料量與問題複雜度是否值得使用",
    risk: "資料太少卻用太深模型，容易過擬合",
    compareTopic: "深度學習",
    comparison: "神經網路是基本架構；深度學習通常指多層神經網路方法",
    firstStep: "先建立簡單基準模型，再決定是否加深",
    memoryTip: "把神經網路想成一層層判斷關卡。",
  },
  "卷積神經網路": {
    correct: "適合擷取影像局部特徵的深度學習架構",
    action: "先確認任務是否以影像或空間結構為主",
    risk: "把不適合的表格資料硬套 CNN，效果通常不佳",
    compareTopic: "遞迴神經網路",
    comparison: "CNN 擅長空間特徵；RNN 擅長序列資訊",
    firstStep: "先檢查輸入是否具有局部鄰近結構",
    memoryTip: "記成『看局部紋理抓圖像』。",
  },
  "遞迴神經網路": {
    correct: "用來處理時間序列或文字序列的神經網路架構",
    action: "先確認資料是否有先後順序關係",
    risk: "忽略序列依賴會讓預測上下文斷裂",
    compareTopic: "卷積神經網路",
    comparison: "RNN 看先後順序；CNN 看局部空間特徵",
    firstStep: "先定義序列長度與上下文窗口",
    memoryTip: "把它想成一邊看一邊記前文。",
  },
  "準確率": {
    correct: "所有預測中，判斷正確的比例",
    action: "先確認資料是否類別平衡，再解讀準確率",
    risk: "在類別嚴重不平衡時，高準確率可能是假象",
    compareTopic: "精確率與召回率",
    comparison: "準確率看整體答對比例；精確率與召回率更關注正類判斷品質",
    firstStep: "先檢查正負樣本比例與業務成本",
    memoryTip: "把它記成『總分』，但總分不一定代表關鍵題有答對。",
  },
  "精確率與召回率": {
    correct: "精確率重視判為正的正確性，召回率重視抓出正類的完整性",
    action: "先釐清誤報與漏報哪一個成本更高",
    risk: "只追求單一指標會犧牲另一邊的業務風險",
    compareTopic: "準確率",
    comparison: "準確率看整體；精確率與召回率專注高風險正類任務",
    firstStep: "先對業務方確認最怕誤抓還是漏抓",
    memoryTip: "精確率是『抓到的有多準』，召回率是『該抓的抓到多少』。",
  },
  "混淆矩陣": {
    correct: "用 TP、FP、FN、TN 呈現分類結果分布的評估表",
    action: "先拆開看哪一類錯誤最常發生",
    risk: "只看總分會看不見錯誤型態",
    compareTopic: "準確率",
    comparison: "混淆矩陣提供錯誤結構；準確率只是其中一個衍生指標",
    firstStep: "先定位錯誤是誤判還是漏判",
    memoryTip: "它像成績單明細，不只告訴你幾分，還告訴你錯在哪。",
  },
  "過擬合": {
    correct: "模型過度記住訓練資料特徵，導致新資料表現下降",
    action: "增加驗證機制並簡化模型複雜度",
    risk: "模型上線後表現不穩，實際決策品質下滑",
    compareTopic: "欠擬合",
    comparison: "過擬合訓練高、泛化低；欠擬合連訓練資料都學不好",
    firstStep: "先用驗證集或交叉驗證確認泛化落差",
    memoryTip: "把它記成『死背考古題，換題就失常』。",
  },
  "欠擬合": {
    correct: "模型太簡單，連資料中的基本規律都沒學到",
    action: "增加有效特徵或提升模型表達能力",
    risk: "模型長期低準確，連基本判斷都撐不起來",
    compareTopic: "過擬合",
    comparison: "欠擬合在訓練和測試都差；過擬合主要在測試崩落",
    firstStep: "先檢查特徵不足或模型是否過於簡單",
    memoryTip: "把它記成『連課本重點都沒讀懂』。",
  },
  "交叉驗證": {
    correct: "將資料多次輪流切分訓練與驗證，以更穩定評估模型",
    action: "在資料量有限時優先採用交叉驗證",
    risk: "單次切分可能讓評估結果過度偶然",
    compareTopic: "訓練集與測試集",
    comparison: "交叉驗證比單次切分更穩健，但成本也較高",
    firstStep: "先選定合適的折數與切分策略",
    memoryTip: "像多次模擬考，不靠一次成績定生死。",
  },
  "正則化": {
    correct: "透過限制模型複雜度降低過擬合風險",
    action: "先從簡單正則化策略與參數搜尋開始",
    risk: "若限制太強，可能反而造成欠擬合",
    compareTopic: "過擬合",
    comparison: "正則化是控制過擬合的方法，不是過擬合本身",
    firstStep: "先觀察模型複雜度與驗證落差",
    memoryTip: "想成替模型綁安全帶，不讓它飆太過。",
  },
  "特徵選擇": {
    correct: "挑出與任務最有關聯的輸入特徵",
    action: "先移除噪音欄位與重複訊號",
    risk: "特徵太雜會讓模型學到錯誤模式",
    compareTopic: "特徵縮放",
    comparison: "特徵選擇是決定用哪些欄位；特徵縮放是調整數值尺度",
    firstStep: "先理解欄位商業意義與資料品質",
    memoryTip: "記成『題目不是越多越好，重點題才要留下』。",
  },
  "特徵縮放": {
    correct: "把不同量級的數值特徵轉成可比較尺度",
    action: "在依賴距離或梯度的模型前先做縮放",
    risk: "尺度差太大會讓模型偏向某些欄位",
    compareTopic: "類別編碼",
    comparison: "縮放處理數值尺度；編碼處理類別欄位表示法",
    firstStep: "先辨識哪些欄位是連續數值",
    memoryTip: "像把不同單位的尺都先換成公分再比較。",
  },
  "類別編碼": {
    correct: "把文字或類別欄位轉成模型可讀的數值表示",
    action: "先選擇 one-hot 或目標編碼等合適方式",
    risk: "錯誤編碼會引入假排序或資訊洩漏",
    compareTopic: "特徵縮放",
    comparison: "編碼處理類別資料；縮放處理連續數值資料",
    firstStep: "先看類別數量與是否存在高基數",
    memoryTip: "把它記成『翻譯給模型看得懂的格式』。",
  },
  "偏見與公平性": {
    correct: "模型對不同族群產生系統性不公平結果",
    action: "檢查資料代表性並分群評估模型指標",
    risk: "造成歧視、法遵問題與品牌傷害",
    compareTopic: "可解釋性",
    comparison: "公平性關注結果是否不公；可解釋性關注能否說明原因",
    firstStep: "先辨識敏感屬性與受影響族群",
    memoryTip: "記成『會不會對不同人有不同標準』。",
  },
  "可解釋性": {
    correct: "能說明模型為何做出某個判斷",
    action: "優先為高風險應用建立可解釋輸出",
    risk: "無法說明決策原因，使用者難以信任",
    compareTopic: "透明性",
    comparison: "可解釋性重點在單一決策原因；透明性偏向整體流程與治理資訊",
    firstStep: "先決定需要對誰解釋與解釋到什麼程度",
    memoryTip: "把它想成『不只給答案，還要會講解』。",
  },
  "透明性": {
    correct: "讓模型來源、限制與治理方式對利害關係人清楚可見",
    action: "建立模型卡與資料來源說明",
    risk: "黑箱感太重，導入阻力會變高",
    compareTopic: "可解釋性",
    comparison: "透明性看整體制度；可解釋性看單次判斷理由",
    firstStep: "先列出資料來源、使用目的與已知限制",
    memoryTip: "透明不是全公開，而是該知道的人看得到關鍵資訊。",
  },
  "醫療AI": {
    correct: "將 AI 用於診斷、風險預測、流程優化等醫療場景",
    action: "先釐清法規、責任邊界與臨床驗證方式",
    risk: "錯誤建議可能直接影響病患安全",
    compareTopic: "金融AI",
    comparison: "醫療 AI 更強調病患安全與臨床風險；金融 AI 更重視財務損失與合規",
    firstStep: "先確認是否屬高風險輔助決策",
    memoryTip: "醫療場景先想安全，再想效率。",
  },
  "金融AI": {
    correct: "將 AI 用於風控、信用評分、客服與投資分析等金融場景",
    action: "先確定模型監控、法遵與覆核流程",
    risk: "誤判可能造成損失與監管問題",
    compareTopic: "零售AI",
    comparison: "金融 AI 更偏風險控管；零售 AI 更偏營收與體驗優化",
    firstStep: "先界定自動化範圍與人工覆核點",
    memoryTip: "金融 AI 核心是『風險和錢』。",
  },
  "零售AI": {
    correct: "將 AI 用於推薦、需求預測、會員分群與營運優化",
    action: "先對齊營收、轉換率或留存等業務 KPI",
    risk: "做出高技術低價值的模型，無法反映在營運成果",
    compareTopic: "AI專案規劃",
    comparison: "零售 AI 是場景；專案規劃是推進任何場景的執行方法",
    firstStep: "先選可量化回報的高頻流程",
    memoryTip: "零售 AI 要記得最後一定要回到轉換、客單或留存。",
  },
  "生成式AI定義": {
    correct: "能依提示生成文字、圖片、程式碼等內容的 AI",
    action: "先分清生成任務與預測任務的差異",
    risk: "把生成式 AI 當成永遠正確的知識庫",
    compareTopic: "ChatGPT能力邊界",
    comparison: "生成式 AI 是技術類型；能力邊界描述它能做與不能做什麼",
    firstStep: "先定義要生成什麼內容與如何驗收",
    memoryTip: "生成式 AI 的關鍵詞就是『生內容』。",
  },
  "生成式AI應用場景": {
    correct: "包含內容生成、摘要、客服、知識問答與輔助開發等",
    action: "先從高頻且可驗收的場景開始",
    risk: "場景太空泛會讓 PoC 無法收斂",
    compareTopic: "PoC規劃",
    comparison: "應用場景說明可做什麼；PoC 規劃決定先做哪一小塊驗證",
    firstStep: "先用流程地圖找重複性高的文字工作",
    memoryTip: "找『重複、耗時、可驗收』三件事重疊的工作。",
  },
  "生成式AI限制": {
    correct: "可能產生幻覺、時效落差、偏見與不穩定輸出",
    action: "先建立人工覆核與知識來源限制",
    risk: "直接信任輸出，容易造成錯誤決策",
    compareTopic: "幻覺",
    comparison: "限制是總體風險集合；幻覺是其中一種典型風險",
    firstStep: "先列出哪些輸出一定要查核",
    memoryTip: "越像人說話，越不能忘記它可能會編。",
  },
  Token: {
    correct: "模型處理文字時使用的基本切分單位",
    action: "估算提示與文件長度，控制上下文成本",
    risk: "超出上下文限制會截斷訊息或增加成本",
    compareTopic: "上下文視窗",
    comparison: "Token 是計量單位；上下文視窗是模型一次能看的 token 上限",
    firstStep: "先估算平均輸入輸出長度",
    memoryTip: "把 token 想成模型的字數計費單位。",
  },
  "上下文視窗": {
    correct: "模型在單次互動中可同時參考的內容容量上限",
    action: "先做摘要、切塊或檢索，避免塞滿上下文",
    risk: "資訊太長導致前文被截掉或遺忘",
    compareTopic: "檢索增強生成",
    comparison: "上下文視窗是容量限制；RAG 是解決長知識輸入的方法之一",
    firstStep: "先界定每次任務必須看到哪些資訊",
    memoryTip: "它像書桌大小，桌面不夠大就要分批放資料。",
  },
  "幻覺": {
    correct: "模型生成看似合理但實際錯誤或無根據的內容",
    action: "用引用來源、檢索與人工覆核降低幻覺風險",
    risk: "使用者誤信錯誤答案，造成營運或法遵問題",
    compareTopic: "檢索增強生成",
    comparison: "幻覺是風險；RAG 是降低幻覺的常見做法",
    firstStep: "先標記哪些問題一定要附來源",
    memoryTip: "記成『講得像真的，不代表是真的』。",
  },
  "角色設定": {
    correct: "在 prompt 中明確指定模型扮演的角色與任務邊界",
    action: "先定義身份、目標、輸出格式與限制",
    risk: "任務邊界不清，回應容易飄散",
    compareTopic: "Few-shot prompting",
    comparison: "角色設定是定方向；few-shot 是給示例",
    firstStep: "先把成功輸出長相寫清楚",
    memoryTip: "像在交代助理：你是誰、要做什麼、不要做什麼。",
  },
  "Few-shot prompting": {
    correct: "提供少量範例引導模型模仿輸出模式",
    action: "先提供高品質且一致的範例",
    risk: "示例品質差會把錯誤模式一併教給模型",
    compareTopic: "Chain-of-thought",
    comparison: "Few-shot 用例子示範；CoT 引導推理步驟",
    firstStep: "先找 2 到 5 個代表性樣本",
    memoryTip: "把它記成『先做幾題範例給它照著寫』。",
  },
  "Chain-of-thought": {
    correct: "透過步驟化推理提示提升複雜任務表現",
    action: "在需要多步思考時要求模型拆解步驟",
    risk: "對簡單任務過度展開，反而增加成本與噪音",
    compareTopic: "角色設定",
    comparison: "角色設定定身份；CoT 定思考過程",
    firstStep: "先辨識任務是否需要多步推理",
    memoryTip: "把它想成叫模型把草稿過程攤開來。",
  },
  "ChatGPT能力邊界": {
    correct: "擅長生成、整理、改寫與輔助思考，但不保證事實永遠正確",
    action: "把它放在『先產生、再驗證』的位置",
    risk: "錯把 ChatGPT 當成最終決策者",
    compareTopic: "生成式AI限制",
    comparison: "能力邊界描述適用範圍；限制提醒風險來源",
    firstStep: "先標出哪些任務需要人審核",
    memoryTip: "它是很強的助理，不是免責的專家。",
  },
  "ChatGPT工作流程": {
    correct: "以提示輸入、生成回應、人工檢查與迭代優化組成的工作方式",
    action: "先把提示模板與驗收標準固定下來",
    risk: "每次都臨場亂問，輸出品質很難穩定",
    compareTopic: "Prompt Engineering",
    comparison: "工作流程偏整體使用方式；Prompt Engineering 偏設計提示技巧",
    firstStep: "先建立常用任務的標準 prompt",
    memoryTip: "記成『問法標準化，結果才穩定』。",
  },
  "ChatGPT風險": {
    correct: "包含幻覺、資料外洩、不一致與過度依賴等風險",
    action: "先訂出哪些資料不可輸入以及覆核規則",
    risk: "把敏感資料直接貼入外部工具會造成合規風險",
    compareTopic: "個人資料定義",
    comparison: "ChatGPT 風險描述工具使用風險；個資定義決定哪些資料本身受保護",
    firstStep: "先區分公開資料與敏感資料",
    memoryTip: "不要把『方便』誤當成『安全』。",
  },
  "檢索增強生成": {
    correct: "先檢索外部知識，再依檢索內容生成回答",
    action: "改善文件切塊與檢索品質",
    risk: "引用錯誤文件，回答會跟著偏掉",
    compareTopic: "微調",
    comparison: "RAG 用外部知識補充；微調改變模型參數",
    firstStep: "先定義知識來源與檢索範圍",
    memoryTip: "記成『先查書，再作答』。",
  },
  "文件切塊": {
    correct: "把長文件拆成較小片段以利檢索與引用",
    action: "依語意段落切塊，不要只用固定字數亂切",
    risk: "切太碎失去上下文，切太大又塞不進檢索結果",
    compareTopic: "重排序",
    comparison: "切塊影響候選內容品質；重排序影響候選內容排序",
    firstStep: "先用實際問答測試切塊粒度",
    memoryTip: "像把書拆成好翻的章節，不是隨便撕頁。",
  },
  "重排序": {
    correct: "對初步檢索結果再次排序，提高最相關內容排名",
    action: "在重要問答場景加入 reranker",
    risk: "最相關的內容排不到前面，生成品質會掉",
    compareTopic: "檢索增強生成",
    comparison: "RAG 是整體流程；重排序是提升檢索品質的其中一步",
    firstStep: "先比較檢索前幾名是否真的最相關",
    memoryTip: "像二次篩選，把真正該看的資料拉到最前面。",
  },
  "工具呼叫": {
    correct: "讓模型依任務需求呼叫外部系統或函式完成動作",
    action: "限制工具權限並加入執行確認機制",
    risk: "錯誤操作外部系統或觸發未授權動作",
    compareTopic: "多步驟規劃",
    comparison: "工具呼叫重點在執行外部動作；多步驟規劃重點在拆解流程",
    firstStep: "先界定可用工具、輸入格式與安全邊界",
    memoryTip: "記成『不只會說，還會去做』。",
  },
  "多步驟規劃": {
    correct: "把複雜任務拆成多個順序步驟再逐步執行",
    action: "先把任務拆到每步都有明確輸入與輸出",
    risk: "規劃太鬆散會導致中途偏題或重工",
    compareTopic: "工具呼叫",
    comparison: "規劃是排步驟；工具呼叫是執行其中某些步驟",
    firstStep: "先寫出任務拆解清單",
    memoryTip: "把大題拆成小題，就比較不會亂。",
  },
  "代理風險": {
    correct: "Agent 在自動執行中可能出現誤判、越權或失控行為",
    action: "加入權限限制、確認點與觀測紀錄",
    risk: "自動化越多，錯誤放大的速度也越快",
    compareTopic: "工具呼叫",
    comparison: "工具呼叫描述能力；代理風險描述能力帶來的控制問題",
    firstStep: "先定義哪些動作必須人工批准",
    memoryTip: "會自己做事很強，但也更需要剎車。",
  },
  Embedding: {
    correct: "把文字或物件轉成可比較語意相似度的向量表示",
    action: "先確定嵌入模型與檢索任務一致",
    risk: "嵌入品質不對，後面向量搜尋再快也找不準",
    compareTopic: "相似度搜尋",
    comparison: "Embedding 產生表示；相似度搜尋拿表示去比對",
    firstStep: "先建立測試查詢驗證語意貼近度",
    memoryTip: "把 embedding 想成把意思壓成座標。",
  },
  "相似度搜尋": {
    correct: "依向量距離找出語意最接近的內容",
    action: "先決定 top-k 與距離度量方式",
    risk: "參數不當會讓結果不準或噪音太多",
    compareTopic: "Embedding",
    comparison: "Embedding 先把內容編成座標；搜尋再找最近鄰",
    firstStep: "先用代表性問題測 top-k 命中率",
    memoryTip: "像在地圖上找最近的點。",
  },
  "索引更新": {
    correct: "當知識內容變動時，持續更新向量索引",
    action: "建立增量更新與版本管理流程",
    risk: "知識已更新，索引沒更新，回答就會過時",
    compareTopic: "模型監控",
    comparison: "索引更新重點在知識新鮮度；模型監控重點在整體表現與風險",
    firstStep: "先定義多久更新一次與誰負責",
    memoryTip: "資料庫換新書了，索引卡也要跟著重做。",
  },
  "需求盤點": {
    correct: "系統化釐清痛點、流程、資料與利害關係人需求",
    action: "先訪談使用者與流程負責人",
    risk: "沒搞懂問題就做模型，最後常是高分低用",
    compareTopic: "KPI設計",
    comparison: "需求盤點定問題；KPI 設計定成功標準",
    firstStep: "先畫現況流程與痛點地圖",
    memoryTip: "先問對問題，才值得解題。",
  },
  "KPI設計": {
    correct: "定義專案成效的量化指標與驗收標準",
    action: "把模型指標和業務指標一起定義",
    risk: "只追模型分數，不追業務價值",
    compareTopic: "PoC規劃",
    comparison: "KPI 定成功標準；PoC 定驗證範圍與步驟",
    firstStep: "先確認要改善時間、成本、轉換還是風險",
    memoryTip: "沒有 KPI，就很難知道是做完還是做好。",
  },
  "PoC規劃": {
    correct: "用小範圍驗證 AI 可行性與價值的試點設計",
    action: "先縮小範圍到可在短期內驗證",
    risk: "PoC 做太大，時間拖長且難以收斂",
    compareTopic: "需求盤點",
    comparison: "需求盤點找問題；PoC 規劃決定先驗哪一小塊",
    firstStep: "先選一個資料可得且痛點明確的場景",
    memoryTip: "先做小實驗，不要一開始就蓋整座工廠。",
  },
  "模型監控": {
    correct: "持續追蹤模型表現、漂移與異常情況",
    action: "上線前就設好監控指標與警示門檻",
    risk: "模型變差卻沒人發現，會持續輸出錯誤決策",
    compareTopic: "模型漂移",
    comparison: "漂移是風險現象；監控是發現與管理風險的方法",
    firstStep: "先定義要看哪些線上指標",
    memoryTip: "模型上線不是結束，而是要開始盯儀表板。",
  },
  "權限控管": {
    correct: "限制不同角色可查看、修改或執行的資料與功能",
    action: "依角色最小權限原則設計存取規則",
    risk: "權限過大會放大資料外洩與誤操作風險",
    compareTopic: "稽核留痕",
    comparison: "權限控管管能不能做；稽核留痕管做了什麼",
    firstStep: "先盤點角色與敏感操作",
    memoryTip: "不是誰都能碰所有資料，先分鑰匙。",
  },
  "稽核留痕": {
    correct: "保留模型與使用者操作紀錄供追查與稽核",
    action: "記錄關鍵輸入、輸出、版本與操作人",
    risk: "事後出問題卻無法追蹤責任與原因",
    compareTopic: "權限控管",
    comparison: "留痕是追蹤；權限是預防",
    firstStep: "先定義哪些事件一定要記錄",
    memoryTip: "就像飛機黑盒子，平常不看，出事一定要有。",
  },
  "訓練資料來源": {
    correct: "生成式 AI 或模型訓練所使用資料的合法與授權來源",
    action: "先確認資料授權、用途與再利用限制",
    risk: "來源不清會引發侵權或合規爭議",
    compareTopic: "授權條款",
    comparison: "資料來源是內容從哪來；授權條款是能怎麼用",
    firstStep: "先建立資料來源與授權清冊",
    memoryTip: "資料不是撿到就能用，先看來源與授權。",
  },
  "輸出內容侵權": {
    correct: "模型生成內容可能侵犯他人著作權或近似受保護作品",
    action: "建立輸出審核與高風險內容比對機制",
    risk: "直接商用生成內容可能引發法律爭議",
    compareTopic: "訓練資料來源",
    comparison: "來源看訓練端；輸出侵權看產出端",
    firstStep: "先界定哪些內容類型風險最高",
    memoryTip: "生成不代表原創，商用前要多看一眼。",
  },
  "授權條款": {
    correct: "規範資料、模型或軟體可被如何使用的法律條件",
    action: "導入前先逐項比對使用情境與條款",
    risk: "條款看錯，合法工具也可能被違規使用",
    compareTopic: "訓練資料來源",
    comparison: "來源回答從哪來；授權回答可怎麼用",
    firstStep: "先確認商用、再散布與修改權限",
    memoryTip: "記成『能不能用、怎麼用、用到哪裡』。",
  },
  "個人資料定義": {
    correct: "可直接或間接識別特定自然人的資料",
    action: "盤點資料欄位並移除非必要個資",
    risk: "違反法遵要求並提高外洩衝擊",
    compareTopic: "資料最小化",
    comparison: "個資定義在辨識受保護資料；資料最小化在限制蒐集範圍",
    firstStep: "先做資料盤點與用途分類",
    memoryTip: "只要能對回一個人，就要先提高警覺。",
  },
  "蒐集目的": {
    correct: "收集個資前必須有明確、特定且合法的用途",
    action: "先把資料用途寫清楚再收集",
    risk: "用途不明確會導致超範圍使用風險",
    compareTopic: "資料最小化",
    comparison: "蒐集目的回答為何收；資料最小化回答收多少",
    firstStep: "先定義每個欄位的用途",
    memoryTip: "先說明為什麼要拿資料，不能先拿再想。",
  },
  "資料最小化": {
    correct: "只蒐集完成目的所必須的最少資料",
    action: "刪除與任務無關的敏感欄位",
    risk: "資料收太多會放大合規與外洩風險",
    compareTopic: "個人資料定義",
    comparison: "先判斷是不是個資，再決定能不能少收",
    firstStep: "先逐欄檢查是否真的必要",
    memoryTip: "不是拿得到就該拿，只拿夠用的。",
  },
  "模型漂移": {
    correct: "資料或環境改變，讓模型表現逐漸變差",
    action: "定期監測輸入分布與輸出品質",
    risk: "模型曾經準，不代表現在還準",
    compareTopic: "模型監控",
    comparison: "漂移是問題；監控是偵測問題的手段",
    firstStep: "先定義漂移判定指標",
    memoryTip: "市場變了，老模型也會跟著老。",
  },
  "錯誤回應應變": {
    correct: "當 AI 產生錯誤輸出時的通報、修正與回收機制",
    action: "預先設計停用、覆核與回報流程",
    risk: "錯誤回應若無應變，會持續擴大損失",
    compareTopic: "高風險應用管控",
    comparison: "應變處理出事後；高風險管控是事前預防",
    firstStep: "先明訂誰有權停用或升級處理",
    memoryTip: "不是只求不出錯，而是出錯時要收得住。",
  },
  "高風險應用管控": {
    correct: "對高影響 AI 場景建立更嚴格的審查、監控與人工介入機制",
    action: "先辨識是否涉及安全、財務或個資重大影響",
    risk: "把高風險系統當一般工具管理，代價很高",
    compareTopic: "AI治理",
    comparison: "高風險管控是治理中的高強度子集合",
    firstStep: "先做風險分級與控制要求",
    memoryTip: "影響越大，護欄就要越厚。",
  },
};

export const scenarioMap = {
  "AI定義與類型": {
    製造: ["產線排程", "品質檢測"],
    零售: ["門市營運分析", "客服分類"],
  },
  "監督式學習": {
    金融: ["信用評分", "詐欺偵測"],
    零售: ["顧客流失預測", "商品退貨預測"],
  },
  "非監督式學習": {
    零售: ["會員分群", "商品分群"],
    製造: ["異常樣態探索", "設備行為分群"],
  },
  "強化學習": {
    物流: ["配送路徑優化", "倉儲調度"],
    遊戲: ["策略優化", "NPC 行為調整"],
  },
  "資料蒐集": {
    醫療: ["門診資料整併", "病患問卷蒐集"],
    金融: ["KYC 資料收集", "交易資料匯整"],
  },
  "資料清理": {
    零售: ["會員資料清整", "商品檔案整理"],
    醫療: ["病歷缺值處理", "檢驗資料整併"],
  },
  "資料標註": {
    醫療: ["X 光影像標註", "病理報告標註"],
    客服: ["意圖分類標註", "情緒標註"],
  },
  "訓練集與測試集": {
    房地產: ["房價預測", "租金預測"],
    製造: ["設備故障預測", "良率預測"],
  },
  "分類與回歸": {
    零售: ["購買意圖分類", "銷量預測"],
    金融: ["違約分類", "投資報酬預測"],
  },
  "偏差與變異": {
    醫療: ["癌症預測", "住院風險預測"],
    零售: ["促銷反應預測", "銷量預測"],
  },
  "神經網路": {
    金融: ["詐欺偵測", "市場訊號辨識"],
    製造: ["影像瑕疵檢測", "感測器預測"],
  },
  "卷積神經網路": {
    醫療: ["X 光判讀", "腫瘤影像分類"],
    製造: ["瑕疵檢測", "零件辨識"],
  },
  "遞迴神經網路": {
    金融: ["股價序列預測", "交易序列偵測"],
    客服: ["對話序列分析", "回覆建議"],
  },
  "準確率": {
    醫療: ["疾病分類", "病灶辨識"],
    零售: ["商品分類", "客服意圖分類"],
  },
  "精確率與召回率": {
    金融: ["詐欺偵測", "洗錢監控"],
    醫療: ["癌症篩檢", "異常影像警示"],
  },
  "混淆矩陣": {
    零售: ["退貨預測", "會員流失判斷"],
    製造: ["異常告警", "良率判定"],
  },
  "過擬合": {
    醫療: ["癌症預測", "X 光判讀"],
    金融: ["股票預測", "信用評分"],
    零售: ["顧客流失", "商品推薦"],
    房地產: ["房價預測", "租金預測"],
  },
  "欠擬合": {
    醫療: ["慢性病風險分群", "門診量預測"],
    金融: ["貸款違約預測", "保險理賠預測"],
    製造: ["設備故障預測", "良率預測"],
  },
  "交叉驗證": {
    醫療: ["基因分析", "疾病分類"],
    金融: ["信用評分", "詐欺偵測"],
  },
  "正則化": {
    金融: ["信用評分", "違約預測"],
    零售: ["流失預測", "需求預測"],
  },
  "特徵選擇": {
    零售: ["商品推薦", "會員分群"],
    醫療: ["癌症預測", "病患風險評分"],
  },
  "特徵縮放": {
    金融: ["客戶風險分群", "投資報酬預測"],
    製造: ["感測器分析", "故障預測"],
  },
  "類別編碼": {
    零售: ["會員輪廓建模", "促銷效果分析"],
    客服: ["工單分類", "意圖辨識"],
  },
  "偏見與公平性": {
    金融: ["貸款審核", "保費定價"],
    人資: ["履歷篩選", "績效評估"],
    公部門: ["補助資格審核", "風險分級"],
  },
  "可解釋性": {
    醫療: ["診斷輔助", "風險評估"],
    金融: ["信用評分", "保險核保"],
  },
  "透明性": {
    公部門: ["補助審核", "案件分流"],
    金融: ["信貸推薦", "客服自動回覆"],
  },
  "醫療AI": {
    醫療: ["急診分流", "癌症預測"],
    保健: ["慢病追蹤", "衛教推薦"],
  },
  "金融AI": {
    金融: ["詐欺偵測", "理財推薦"],
    保險: ["理賠預測", "核保輔助"],
  },
  "零售AI": {
    零售: ["推薦系統", "庫存預測"],
    電商: ["客服摘要", "促銷分析"],
  },
  "生成式AI定義": {
    行銷: ["文案生成", "活動腳本"],
    客服: ["回覆草稿", "摘要生成"],
  },
  "生成式AI應用場景": {
    法務: ["合約摘要", "條款比對"],
    企業內部: ["知識問答", "會議摘要"],
  },
  "生成式AI限制": {
    客服: ["商品問答", "政策解釋"],
    法務: ["法規查詢", "合約建議"],
  },
  Token: {
    企業內部: ["長文件摘要", "FAQ 產生"],
    客服: ["多輪對話", "工單摘要"],
  },
  "上下文視窗": {
    法務: ["合約問答", "條款比較"],
    企業內部: ["SOP 查詢", "專案知識問答"],
  },
  "幻覺": {
    法務: ["法規問答", "合約解讀"],
    客服: ["產品 FAQ", "售後支援"],
  },
  "角色設定": {
    行銷: ["品牌文案生成", "腳本改寫"],
    顧問: ["提案摘要", "會議準備"],
  },
  "Few-shot prompting": {
    客服: ["工單回覆", "分類標註"],
    行銷: ["EDM 文案", "社群貼文"],
  },
  "Chain-of-thought": {
    顧問: ["提案拆解", "問題分析"],
    資料分析: ["報表解讀", "異常原因推理"],
  },
  "ChatGPT能力邊界": {
    客服: ["問答輔助", "回覆草稿"],
    內訓: ["教材摘要", "測驗題生成"],
  },
  "ChatGPT工作流程": {
    行銷: ["內容產製", "活動規劃"],
    顧問: ["訪談整理", "提案草稿"],
  },
  "ChatGPT風險": {
    法務: ["合約摘要", "政策建議"],
    醫療: ["衛教回覆", "病患問答"],
  },
  "檢索增強生成": {
    法務: ["合約問答", "法規查詢"],
    企業知識庫: ["SOP 查詢", "內規問答"],
    客服: ["產品 FAQ", "售後支援"],
  },
  "文件切塊": {
    企業知識庫: ["員工手冊查詢", "SOP 問答"],
    法務: ["合約條文檢索", "規範摘要"],
  },
  "重排序": {
    企業知識庫: ["政策查詢", "專案文件查詢"],
    客服: ["產品問答", "維修手冊查詢"],
  },
  "工具呼叫": {
    客服: ["查訂單", "改配送時間"],
    營運: ["查庫存", "建立工單"],
  },
  "多步驟規劃": {
    顧問: ["產出提案", "需求盤點"],
    營運: ["異常排查", "週報整理"],
  },
  "代理風險": {
    財務: ["自動報表寄送", "付款審核建議"],
    營運: ["工單派發", "庫存調度"],
  },
  Embedding: {
    企業知識庫: ["文件檢索", "FAQ 比對"],
    客服: ["相似工單搜尋", "回覆建議"],
  },
  "相似度搜尋": {
    客服: ["相似案件查詢", "FAQ 匹配"],
    法務: ["相似條款搜尋", "案例比對"],
  },
  "索引更新": {
    企業知識庫: ["政策更新", "產品文件更新"],
    客服: ["FAQ 更新", "工單知識庫更新"],
  },
  "需求盤點": {
    企業內部: ["客服自動化", "知識問答"],
    零售: ["推薦系統", "會員分群"],
  },
  "KPI設計": {
    客服: ["回覆時間縮短", "滿意度提升"],
    零售: ["轉換率提升", "流失率下降"],
  },
  "PoC規劃": {
    法務: ["合約摘要試點", "法規查詢試點"],
    客服: ["FAQ 助理試點", "工單分類試點"],
  },
  "模型監控": {
    金融: ["詐欺偵測", "信用評分"],
    企業知識庫: ["RAG 問答", "摘要品質"],
  },
  "權限控管": {
    企業內部: ["知識問答系統", "內部客服機器人"],
    醫療: ["病歷摘要", "醫囑建議"],
  },
  "稽核留痕": {
    金融: ["信貸建議", "法遵問答"],
    公部門: ["案件分流", "補助審核"],
  },
  "訓練資料來源": {
    行銷: ["圖片生成", "文案生成"],
    企業內部: ["文件訓練", "語音轉文字"],
  },
  "輸出內容侵權": {
    行銷: ["廣告文案", "圖片素材"],
    出版: ["文章改寫", "封面設計"],
  },
  "授權條款": {
    SaaS: ["模型 API 使用", "向量資料庫導入"],
    企業內部: ["套件整合", "素材使用"],
  },
  "個人資料定義": {
    醫療: ["病歷摘要", "掛號資料"],
    金融: ["KYC 資料", "交易明細"],
    零售: ["會員輪廓", "購買紀錄"],
  },
  "蒐集目的": {
    零售: ["會員推薦", "行銷活動"],
    金融: ["KYC 驗證", "信用風控"],
  },
  "資料最小化": {
    企業內部: ["客服分析", "員工助理"],
    醫療: ["衛教推薦", "病患追蹤"],
  },
  "模型漂移": {
    零售: ["需求預測", "推薦系統"],
    金融: ["詐欺偵測", "違約預測"],
  },
  "錯誤回應應變": {
    客服: ["錯誤回覆修正", "投訴處理"],
    法務: ["法規誤答", "合約摘要錯誤"],
  },
  "高風險應用管控": {
    醫療: ["診斷輔助", "治療建議"],
    金融: ["信用核准", "理賠判定"],
  },
};

export const questionTemplates = [
  {
    id: "concept_definition",
    questionType: "概念題",
    cognitiveLevel: "理解",
    stem: ({ topic }) => `以下何者最符合「${topic}」的描述？`,
    answerField: "correct",
  },
  {
    id: "case_judgment",
    questionType: "案例判斷",
    cognitiveLevel: "理解",
    stem: ({ domain, scenario, topic }) => `某${domain}單位使用 AI 處理「${scenario}」，最需要理解哪一個核心概念才能正確判斷風險？`,
    answerField: "correct",
  },
  {
    id: "best_action",
    questionType: "最佳作法",
    cognitiveLevel: "應用",
    stem: ({ scenario, topic }) => `若某「${scenario}」專案碰到和${topic}相關的問題，下列何者最適合作法？`,
    answerField: "action",
  },
  {
    id: "difference_compare",
    questionType: "差異比較",
    cognitiveLevel: "分析",
    stem: ({ topic, compareTopic }) => `${topic}與${compareTopic}的主要差異為何？`,
    answerField: "comparison",
  },
  {
    id: "risk_identification",
    questionType: "風險辨識",
    cognitiveLevel: "分析",
    stem: ({ domain, scenario, topic }) => `某${domain}團隊在「${scenario}」情境中忽略${topic}，最可能造成什麼風險？`,
    answerField: "risk",
  },
  {
    id: "project_planning",
    questionType: "專案規劃",
    cognitiveLevel: "應用",
    stem: ({ scenario, topic }) => `規劃「${scenario}」AI 專案時，若想控制${topic}風險，第一步較合理的是什麼？`,
    answerField: "firstStep",
  },
];

const genericWrongOptions = {
  初級: [
    "只要模型分數高，就可以直接上線，不需要再檢查",
    "只要把資料量再放大，就不必處理流程與治理問題",
    "只要改用雲端服務，原本的判斷風險就會自然消失",
  ],
  中級: [
    "先跳過資料與流程檢查，等上線後再用使用者回饋補救",
    "只看單一指標就足以判斷專案是否適合所有情境",
    "先讓系統全面自動化，再視情況補上人工覆核與管控",
  ],
};

function fallbackDefinition(topic) {
  return {
    correct: `${topic}的正確概念描述`,
    action: `針對${topic}採取較合理的改善作法`,
    risk: `忽略${topic}可能造成的業務風險`,
    compareTopic: "相關概念",
    comparison: `${topic}與相關概念的主要差異`,
    firstStep: `先盤點${topic}的需求與邊界`,
    memoryTip: `請把${topic}連到真實業務情境去記憶。`,
  };
}

function flattenKnowledgeMap() {
  return knowledgeMap.flatMap(({ subject, chapters }) =>
    chapters.flatMap(({ chapter, topics }) =>
      topics.map((topic) => ({ subject, chapter, topic })),
    ),
  );
}

function buildScenarioEntries(topic) {
  const topicScenarios = scenarioMap[topic];
  if (!topicScenarios) return [];
  return Object.entries(topicScenarios).flatMap(([domain, scenarios]) =>
    scenarios.map((scenario) => ({ domain, scenario })),
  );
}

function buildQuestionOptions(definition, answerField, difficulty) {
  const correctText = definition[answerField];
  const options = [correctText, ...genericWrongOptions[difficulty]].slice(0, 4);
  return options.map((text, index) => ({
    key: String.fromCharCode(65 + index),
    text,
    isCorrect: index === 0,
  }));
}

function buildQuestion(topicEntry, scenarioEntry, template, difficulty) {
  const definition = topicDefinitions[topicEntry.topic] || fallbackDefinition(topicEntry.topic);
  const options = buildQuestionOptions(definition, template.answerField, difficulty);

  return {
    id: [
      topicEntry.subject,
      topicEntry.chapter,
      topicEntry.topic,
      scenarioEntry.domain,
      scenarioEntry.scenario,
      template.id,
      difficulty,
    ].join("__"),
    subject: topicEntry.subject,
    chapter: topicEntry.chapter,
    topic: topicEntry.topic,
    domain: scenarioEntry.domain,
    scenario: scenarioEntry.scenario,
    difficulty,
    questionType: template.questionType,
    cognitiveLevel: template.cognitiveLevel,
    stem: template.stem({
      ...topicEntry,
      ...scenarioEntry,
      compareTopic: definition.compareTopic,
    }),
    options,
    answer: "A",
    answerText: options[0].text,
    explanation: definition[template.answerField],
    memoryTip: definition.memoryTip,
  };
}

export function buildCatalog() {
  const topics = flattenKnowledgeMap();
  const catalog = [];
  const difficulties = ["初級", "中級"];

  for (const topicEntry of topics) {
    const scenarios = buildScenarioEntries(topicEntry.topic);
    if (!scenarios.length) continue;
    for (const scenarioEntry of scenarios) {
      for (const template of questionTemplates) {
        for (const difficulty of difficulties) {
          catalog.push(buildQuestion(topicEntry, scenarioEntry, template, difficulty));
        }
      }
    }
  }

  return catalog;
}

export function getKnowledgeTopics() {
  return flattenKnowledgeMap();
}

export function getTopicDefinition(topic) {
  return topicDefinitions[topic] || fallbackDefinition(topic);
}

