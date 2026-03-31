import React, { useState } from 'react';
import {
  Clock, Activity, Map, Music, MessageCircle, Edit3,
  CheckCircle, XCircle, ChevronRight, BookOpen, AlertCircle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('routine');
  const [answers, setAnswers] = useState({});
  const [pageStatus, setPageStatus] = useState({});

  // 處理輸入改變
  const handleInputChange = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  // 驗證答案的通用函數
  const checkAnswers = (pageId, correctAnswersMap) => {
    let score = 0;
    const total = Object.keys(correctAnswersMap).length;

    Object.keys(correctAnswersMap).forEach(key => {
      const userAnswer = answers[key] ? answers[key].trim().toLowerCase() : '';
      const correctAnswer = correctAnswersMap[key].toLowerCase();
      if (userAnswer === correctAnswer) {
        score += 1;
      }
    });

    setPageStatus(prev => ({
      ...prev,
      [pageId]: { submitted: true, score, total }
    }));
  };

  // 重置該頁測驗
  const resetQuiz = (pageId) => {
    setPageStatus(prev => {
      const newStatus = { ...prev };
      delete newStatus[pageId];
      return newStatus;
    });
    // 可選：清空該頁的答案
    // 為了讓使用者保留他們輸入過的內容方便修改，這裡我們選擇不清空 answers
  };

  // 渲染回饋圖示 (改為普通函數避免重新渲染問題)
  const renderFeedbackItem = (itemKey, correctVal, pageId) => {
    const status = pageStatus[pageId];
    if (!status || !status.submitted) return null;

    const isCorrect = answers[itemKey] && answers[itemKey].trim().toLowerCase() === correctVal.toLowerCase();

    return isCorrect ? (
      <span className="inline-flex items-center ml-2 text-green-600 text-sm font-bold bg-green-50 px-2 py-1 rounded"><CheckCircle size={16} className="mr-1"/> 正確</span>
    ) : (
      <span className="inline-flex items-center ml-2 text-red-500 text-sm font-bold bg-red-50 px-2 py-1 rounded"><XCircle size={16} className="mr-1"/> 答錯 (解答: {correctVal})</span>
    );
  };

  // 導覽列資料
  const tabs = [
    { id: 'routine', icon: <Clock size={20} />, title: "日常與時間" },
    { id: 'verbs', icon: <Activity size={20} />, title: "關鍵動詞" },
    { id: 'city', icon: <Map size={20} />, title: "城市與介系詞" },
    { id: 'sports', icon: <Music size={20} />, title: "運動與休閒" },
    { id: 'tenses', icon: <MessageCircle size={20} />, title: "時態與疑問句" },
    { id: 'writing', icon: <Edit3 size={20} />, title: "綜合寫作" }
  ];

  // ================= 頁面內容渲染函數 =================

  const renderSubmitSection = (pageId, correctAns) => {
    const status = pageStatus[pageId];

    if (!status || !status.submitted) {
      return (
        <div className="mt-8 border-t pt-4 text-right">
          <button
            onClick={() => checkAnswers(pageId, correctAns)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded shadow transition"
          >
            送出對答案
          </button>
        </div>
      );
    }

    return (
      <div className="mt-8 border-t pt-4 flex items-center justify-between bg-indigo-50 p-4 rounded-lg">
        <div className="text-lg font-bold text-indigo-800">
          本頁得分： <span className={status.score === status.total ? "text-green-600" : "text-amber-600"}>{status.score} / {status.total}</span>
        </div>
        <button
          onClick={() => resetQuiz(pageId)}
          className="text-indigo-600 hover:text-indigo-800 underline text-sm font-semibold"
        >
          重新作答
        </button>
      </div>
    );
  };

  const renderPageRoutine = () => {
    const correctAns = { r_1: 'b', r_2: 'c', r_3: 'vrai' };

    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><Clock className="mr-3 text-indigo-600" size={32}/> 日常作息與時間 (La routine et l'heure)</h2>

        {/* 觀念解說區 */}
        <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-indigo-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 觀念解說</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-indigo-700 mb-2">1. 一天中的時刻</h4>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                <li><strong>le matin</strong> (早上)</li>
                <li><strong>l'après-midi</strong> (下午)</li>
                <li><strong>le soir</strong> (晚上)</li>
                <li><strong>la nuit</strong> (深夜)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-indigo-700 mb-2">2. 反身動詞 (Les verbes pronominaux)</h4>
              <p className="text-sm text-slate-700 mb-2">表示動作發生在自己身上，需搭配反身代名詞 (me, te, se, nous, vous, se)。</p>
              <ul className="text-slate-700 text-sm bg-white p-3 rounded border border-indigo-100">
                <li><strong>Je me lève</strong> à 7h00. (我七點起床)</li>
                <li><strong>Tu te laves</strong>. (你洗澡)</li>
                <li><strong>Il se réveille</strong>. (他醒來)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 實戰測驗區 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center"><Edit3 className="mr-2 text-orange-500"/> 實戰測驗：聽力閱讀情境題</h3>
          <div className="bg-slate-50 p-4 rounded mb-6 text-slate-700 border border-slate-200">
            <em>« Bonjour, le matin, je me réveille à 6h30, mais je me lève à 7h00. Je prends mon petit-déjeuner et je prends le bus pour aller à l'université. »</em>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-semibold mb-2">1. À quelle heure il se lève ?</p>
              <div className="space-x-4">
                <label className="cursor-pointer">
                  <input type="radio" name="r_1" value="a" checked={answers['r_1'] === 'a'} onChange={(e)=>handleInputChange('r_1', e.target.value)} disabled={pageStatus['routine']?.submitted} className="mr-1" />
                  A. 6h30
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="r_1" value="b" checked={answers['r_1'] === 'b'} onChange={(e)=>handleInputChange('r_1', e.target.value)} disabled={pageStatus['routine']?.submitted} className="mr-1" />
                  B. 7h00
                </label>
              </div>
              {renderFeedbackItem("r_1", "b", "routine")}
            </div>
            <div>
              <p className="font-semibold mb-2">2. Comment il va à l'université ?</p>
              <div className="space-x-4">
                <label className="cursor-pointer">
                  <input type="radio" name="r_2" value="a" checked={answers['r_2'] === 'a'} onChange={(e)=>handleInputChange('r_2', e.target.value)} disabled={pageStatus['routine']?.submitted} className="mr-1" />
                  A. En métro
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="r_2" value="c" checked={answers['r_2'] === 'c'} onChange={(e)=>handleInputChange('r_2', e.target.value)} disabled={pageStatus['routine']?.submitted} className="mr-1" />
                  B. En bus
                </label>
              </div>
              {renderFeedbackItem("r_2", "c", "routine")}
            </div>
            <div>
              <p className="font-semibold mb-2">3. Vrai ou Faux : Il prend son petit-déjeuner le matin. (他早上吃早餐)</p>
              <input type="text" placeholder="Vrai / Faux" value={answers['r_3'] || ''} className="border p-2 rounded outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e)=>handleInputChange('r_3', e.target.value)} disabled={pageStatus['routine']?.submitted}/>
              {renderFeedbackItem("r_3", "vrai", "routine")}
            </div>
          </div>

          {renderSubmitSection("routine", correctAns)}
        </div>
      </div>
    );
  };

  const renderPageVerbs = () => {
    const correctAns = { v_1: 'veut', v_2: 'prennent', v_3: 'pouvez', v_4: 'descendons', v_5: 'vient', v_6: 'vont' };

    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><Activity className="mr-3 text-emerald-600" size={32}/> 關鍵動詞 (Les verbes clés)</h2>

        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 觀念解說：不規則動詞變化</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white p-3 rounded shadow-sm border border-emerald-100">
              <strong className="text-emerald-700 block mb-2 text-center border-b pb-1">Vouloir (想要) / Pouvoir (能夠)</strong>
              Je veux / peux<br/>
              Tu veux / peux<br/>
              Il/Elle veut / peut<br/>
              Nous voulons / pouvons<br/>
              Vous voulez / pouvez<br/>
              Ils veulent / peuvent
            </div>
            <div className="bg-white p-3 rounded shadow-sm border border-emerald-100">
              <strong className="text-emerald-700 block mb-2 text-center border-b pb-1">Prendre (搭乘/吃/拿)</strong>
              Je prends<br/>
              Tu prends<br/>
              Il/Elle prend<br/>
              Nous prenons<br/>
              Vous prenez<br/>
              Ils <strong>prennent</strong> (兩個n)
            </div>
            <div className="bg-white p-3 rounded shadow-sm border border-emerald-100">
              <strong className="text-emerald-700 block mb-2 text-center border-b pb-1">Aller (去) / Venir (來)</strong>
              Je vais / viens<br/>
              Tu vas / viens<br/>
              Il/Elle va / vient<br/>
              Nous allons / venons<br/>
              Vous allez / venez<br/>
              Ils vont / viennent
            </div>
          </div>
          <p className="mt-4 text-emerald-800 text-sm">
            <AlertCircle size={16} className="inline mr-1"/> <strong>Descendre (下去)</strong>：Je descends, Tu descends, Il descend, Nous descendons... (規則偏向-RE結尾)
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center"><Edit3 className="mr-2 text-orange-500"/> 實戰測驗：動詞填空</h3>
          <ol className="space-y-4 list-decimal list-inside text-slate-700">
            <li>Elle <input value={answers['v_1'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_1', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (vouloir) manger un croissant. {renderFeedbackItem("v_1", "veut", "verbs")}</li>
            <li>Ils <input value={answers['v_2'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_2', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (prendre) le train pour Lyon. {renderFeedbackItem("v_2", "prennent", "verbs")}</li>
            <li>Vous <input value={answers['v_3'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_3', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (pouvoir) fermer la porte ? {renderFeedbackItem("v_3", "pouvez", "verbs")}</li>
            <li>Nous <input value={answers['v_4'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_4', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (descendre) à la prochaine station. {renderFeedbackItem("v_4", "descendons", "verbs")}</li>
            <li>Il <input value={answers['v_5'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_5', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (venir) de Paris. {renderFeedbackItem("v_5", "vient", "verbs")}</li>
            <li>Elles <input value={answers['v_6'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-emerald-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('v_6', e.target.value)} disabled={pageStatus['verbs']?.submitted}/> (aller) au cinéma. {renderFeedbackItem("v_6", "vont", "verbs")}</li>
          </ol>
          {renderSubmitSection("verbs", correctAns)}
        </div>
      </div>
    );
  };

  const renderPageCity = () => {
    const correctAns = { c_1: 'en face de', c_2: 'à côté de', c_3: 'dans', c_4: 'devant' };

    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><Map className="mr-3 text-blue-600" size={32}/> 城市與介系詞 (La ville)</h2>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 觀念解說：地方介系詞</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold text-blue-700 mb-2">單一介系詞 (後接定冠詞 le/la)</h4>
              <ul className="list-disc list-inside text-sm space-y-2 text-slate-700">
                <li><strong>devant</strong> (在...前面) : devant le cinéma</li>
                <li><strong>derrière</strong> (在...後面) : derrière la banque</li>
                <li><strong>dans</strong> (在...裡面) : dans la boîte / dans la rue</li>
                <li><strong>sur</strong> (在...上面) / <strong>sous</strong> (在...下面)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-blue-700 mb-2">複合介系詞 (需注意 de 的縮合)</h4>
              <ul className="list-disc list-inside text-sm space-y-2 text-slate-700">
                <li><strong>à côté de</strong> (在...旁邊)</li>
                <li><strong>en face de</strong> (在...正對面)</li>
                <li><strong>près de</strong> (在...附近) / <strong>loin de</strong> (離...很遠)</li>
              </ul>
              <p className="mt-2 text-xs bg-white p-2 rounded text-blue-800 border border-blue-200">
                *注意：de + le = <strong>du</strong> / de + les = <strong>des</strong><br/>
                例：à côté <strong>du</strong> musée (在博物館旁邊)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center"><Edit3 className="mr-2 text-orange-500"/> 實戰測驗：介系詞填空</h3>
          <ol className="space-y-6 list-decimal list-inside text-slate-700">
            <li>Le restaurant est <input value={answers['c_1'] || ''} className="w-32 border-b-2 border-slate-400 focus:border-blue-600 outline-none px-1 text-center font-semibold" placeholder="在...對面" onChange={(e)=>handleInputChange('c_1', e.target.value)} disabled={pageStatus['city']?.submitted}/> la poste. {renderFeedbackItem("c_1", "en face de", "city")}</li>
            <li>Ma maison est <input value={answers['c_2'] || ''} className="w-32 border-b-2 border-slate-400 focus:border-blue-600 outline-none px-1 text-center font-semibold" placeholder="在...旁邊" onChange={(e)=>handleInputChange('c_2', e.target.value)} disabled={pageStatus['city']?.submitted}/> la boulangerie. {renderFeedbackItem("c_2", "à côté de", "city")}</li>
            <li>Le chat dort <input value={answers['c_3'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-blue-600 outline-none px-1 text-center font-semibold" placeholder="在...裡面" onChange={(e)=>handleInputChange('c_3', e.target.value)} disabled={pageStatus['city']?.submitted}/> la boîte. {renderFeedbackItem("c_3", "dans", "city")}</li>
            <li>Il y a un arbre <input value={answers['c_4'] || ''} className="w-24 border-b-2 border-slate-400 focus:border-blue-600 outline-none px-1 text-center font-semibold" placeholder="在...前面" onChange={(e)=>handleInputChange('c_4', e.target.value)} disabled={pageStatus['city']?.submitted}/> l'école. {renderFeedbackItem("c_4", "devant", "city")}</li>
          </ol>
          {renderSubmitSection("city", correctAns)}
        </div>
      </div>
    );
  };

  const renderPageSports = () => {
    const correctAns = { s_1: 'au', s_2: 'de la', s_3: 'du', s_4: 'à la' };

    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><Music className="mr-3 text-pink-600" size={32}/> 運動與休閒 (Sports et Loisirs)</h2>

        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-pink-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 觀念解說：縮合冠詞與動詞搭配</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded shadow-sm border border-pink-100">
              <h4 className="font-bold text-pink-700 mb-2 border-b pb-1">Jouer (玩/打)</h4>
              <p className="text-sm text-slate-600 mb-2"><strong>Jouer à + 運動/遊戲 :</strong></p>
              <ul className="list-disc list-inside text-sm space-y-1 text-slate-700 mb-3">
                <li>à + le = <strong>au</strong> (au tennis, au basket)</li>
                <li>à + la = <strong>à la</strong> (à la pétanque)</li>
                <li>à + les = <strong>aux</strong> (aux cartes)</li>
              </ul>
              <p className="text-sm text-slate-600 mb-2"><strong>Jouer de + 樂器 :</strong></p>
              <ul className="list-disc list-inside text-sm space-y-1 text-slate-700">
                <li>de + le = <strong>du</strong> (du piano)</li>
                <li>de + la = <strong>de la</strong> (de la guitare)</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded shadow-sm border border-pink-100">
              <h4 className="font-bold text-pink-700 mb-2 border-b pb-1">Faire (做/從事)</h4>
              <p className="text-sm text-slate-600 mb-2"><strong>Faire de + 任何活動 :</strong></p>
              <ul className="list-disc list-inside text-sm space-y-1 text-slate-700">
                <li>de + le = <strong>du</strong> (du vélo, du sport)</li>
                <li>de + la = <strong>de la</strong> (de la natation)</li>
                <li>de + l' = <strong>de l'</strong> (de l'équitation)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center"><Edit3 className="mr-2 text-orange-500"/> 實戰測驗：填寫正確的縮合冠詞</h3>
          <ol className="space-y-6 list-decimal list-inside text-slate-700">
            <li>Il joue <input value={answers['s_1'] || ''} className="w-16 border-b-2 border-slate-400 focus:border-pink-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('s_1', e.target.value)} disabled={pageStatus['sports']?.submitted}/> football avec ses amis. {renderFeedbackItem("s_1", "au", "sports")}</li>
            <li>Elle fait <input value={answers['s_2'] || ''} className="w-16 border-b-2 border-slate-400 focus:border-pink-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('s_2', e.target.value)} disabled={pageStatus['sports']?.submitted}/> natation (陰性). {renderFeedbackItem("s_2", "de la", "sports")}</li>
            <li>Je joue <input value={answers['s_3'] || ''} className="w-16 border-b-2 border-slate-400 focus:border-pink-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('s_3', e.target.value)} disabled={pageStatus['sports']?.submitted}/> piano tous les soirs. {renderFeedbackItem("s_3", "du", "sports")}</li>
            <li>Nous allons <input value={answers['s_4'] || ''} className="w-16 border-b-2 border-slate-400 focus:border-pink-600 outline-none px-1 text-center font-semibold" onChange={(e)=>handleInputChange('s_4', e.target.value)} disabled={pageStatus['sports']?.submitted}/> piscine (陰性) cet après-midi. {renderFeedbackItem("s_4", "à la", "sports")}</li>
          </ol>
          {renderSubmitSection("sports", correctAns)}
        </div>
      </div>
    );
  };

  const renderPageTenses = () => {
    const correctAns = {
      t_1: 'Est-ce que tu aimes le café ?',
      t_2: 'Nous allons regarder un film.',
      t_3: "J'ai étudié le français."
    };

    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><MessageCircle className="mr-3 text-amber-500" size={32}/> 時態與疑問句 (Temps et Questions)</h2>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-amber-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 觀念解說</h3>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded shadow-sm border border-amber-100">
              <h4 className="font-bold text-amber-700 mb-1">1. 疑問句 (Les questions)</h4>
              <p className="text-sm text-slate-700">最簡單且正式的問句造法：在直述句前面加上 <strong>Est-ce que...</strong></p>
              <p className="text-sm text-slate-600 italic">例：Tu aimes Paris. ➔ <strong>Est-ce que</strong> tu aimes Paris ?</p>
            </div>
            <div className="bg-white p-4 rounded shadow-sm border border-amber-100">
              <h4 className="font-bold text-amber-700 mb-1">2. 近未來式 (Le futur proche)</h4>
              <p className="text-sm text-slate-700">表示即將發生的事：<strong>Aller 的現在式 + 動詞原形</strong></p>
              <p className="text-sm text-slate-600 italic">例：Je <strong>vais manger</strong>. (我將要吃) / Nous <strong>allons partir</strong>. (我們即將出發)</p>
            </div>
            <div className="bg-white p-4 rounded shadow-sm border border-amber-100">
              <h4 className="font-bold text-amber-700 mb-1">3. 複合過去式 (Le passé composé)</h4>
              <p className="text-sm text-slate-700">表示過去已完成的動作（規則動詞為主）：<strong>Avoir 的現在式 + 過去分詞</strong></p>
              <ul className="text-sm text-slate-600 italic list-disc list-inside mt-1">
                <li>-ER 動詞字尾變 <strong>-é</strong> (manger ➔ mangé) : J'<strong>ai mangé</strong>.</li>
                <li>-IR 動詞字尾變 <strong>-i</strong> (finir ➔ fini) : Il <strong>a fini</strong>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center"><Edit3 className="mr-2 text-orange-500"/> 實戰測驗：句子改寫</h3>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-500 mb-1">1. 請加入 Est-ce que 改寫為疑問句 (注意標點與首字母大寫)：</p>
              <p className="font-semibold mb-2">Tu aimes le café.</p>
              <input value={answers['t_1'] || ''} type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-amber-500 outline-none" onChange={(e)=>handleInputChange('t_1', e.target.value)} disabled={pageStatus['tenses']?.submitted}/>
              {renderFeedbackItem("t_1", correctAns.t_1, "tenses")}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">2. 請改為「近未來式」 (我們將要看電影)：</p>
              <p className="font-semibold mb-2">Nous regardons un film.</p>
              <input value={answers['t_2'] || ''} type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-amber-500 outline-none" onChange={(e)=>handleInputChange('t_2', e.target.value)} disabled={pageStatus['tenses']?.submitted}/>
              {renderFeedbackItem("t_2", correctAns.t_2, "tenses")}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">3. 請改為「複合過去式」 (我讀了法文 / -ER規則動詞)：</p>
              <p className="font-semibold mb-2">J'étudie le français.</p>
              <input value={answers['t_3'] || ''} type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-amber-500 outline-none" onChange={(e)=>handleInputChange('t_3', e.target.value)} disabled={pageStatus['tenses']?.submitted}/>
              {renderFeedbackItem("t_3", correctAns.t_3, "tenses")}
            </div>
          </div>
          {renderSubmitSection("tenses", correctAns)}
        </div>
      </div>
    );
  };

  const renderPageWriting = () => {
    return (
      <div className="animate-fadeIn">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center"><Edit3 className="mr-3 text-purple-600" size={32}/> 綜合寫作 (Production Écrite)</h2>

        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center"><BookOpen className="mr-2"/> 寫作大綱提示</h3>
          <p className="text-slate-700 mb-3">請寫一封信（約 60 字），融合我們剛剛學過的所有觀念，包含以下四個重點：</p>
          <ul className="list-decimal list-inside space-y-2 text-slate-700 bg-white p-4 rounded border border-purple-100">
            <li><strong>日常與時間：</strong> 描述你幾點起床、幾點出門。<span className="text-purple-600 text-sm">(提示: Je me lève à...)</span></li>
            <li><strong>運動與休閒：</strong> 你喜歡做什麼運動或彈什麼樂器。<span className="text-purple-600 text-sm">(提示: Je joue au / Je fais de...)</span></li>
            <li><strong>複合過去式：</strong> 上週末你做了什麼？<span className="text-purple-600 text-sm">(提示: Hier, j'ai regardé...)</span></li>
            <li><strong>近未來與城市：</strong> 下週末你將要去城市的哪裡？<span className="text-purple-600 text-sm">(提示: Je vais aller au cinéma, à côté de...)</span></li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4">你的作文：</h3>
          <textarea
            className="w-full h-48 p-4 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-y mb-4"
            placeholder="Salut ! ..."
            value={answers['writing'] || ''}
            onChange={(e) => handleInputChange('writing', e.target.value)}
          ></textarea>

          <button
            onClick={() => setPageStatus(prev => ({...prev, writing: { submitted: !prev.writing?.submitted }}))}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded shadow transition"
          >
            {pageStatus['writing']?.submitted ? '隱藏參考解答' : '寫好了，查看參考解答'}
          </button>

          {pageStatus['writing']?.submitted && (
            <div className="mt-6 p-4 bg-green-50 border-l-4 border-green-500 rounded text-slate-800">
              <strong className="block mb-2 text-green-700">💡 參考解答：</strong>
              Salut !<br/>
              Généralement, je me lève à 7h00. Je prends le métro pour aller à l'université.<br/>
              Pendant mon temps libre, je joue au basket et je fais de la guitare.<br/>
              Le week-end dernier, j'ai regardé un film à la maison.<br/>
              Ce week-end, je vais aller au centre-ville. Je vais visiter le musée qui est à côté de la poste !<br/>
              À bientôt !
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'routine': return renderPageRoutine();
      case 'verbs': return renderPageVerbs();
      case 'city': return renderPageCity();
      case 'sports': return renderPageSports();
      case 'tenses': return renderPageTenses();
      case 'writing': return renderPageWriting();
      default: return renderPageRoutine();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans">

      {/* 導覽列 (Mobile Top, Desktop Left) */}
      <nav className="bg-slate-900 text-white w-full md:w-64 md:min-h-screen flex-shrink-0 shadow-xl overflow-x-auto md:overflow-x-visible z-10 sticky top-0 md:fixed flex flex-col">
        <div className="p-4 md:p-6 pb-2 md:pb-6">
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-indigo-300">🇫🇷 法語特訓</h1>
          <p className="text-xs text-slate-400 mt-1 hidden md:block">Examen Blanc Interactif</p>

          {/* 新增：總體學習進度列 */}
          <div className="mt-6 hidden md:block bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-semibold text-slate-300">完美通關進度</span>
              <span className="text-xs font-bold text-indigo-400">
                {Object.keys(pageStatus).filter(k => pageStatus[k]?.submitted && pageStatus[k]?.score === pageStatus[k]?.total).length} / {tabs.length}
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5 shadow-inner">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(Object.keys(pageStatus).filter(k => pageStatus[k]?.submitted && pageStatus[k]?.score === pageStatus[k]?.total).length / tabs.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
        <ul className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 px-4 pb-4 md:px-3 md:pb-0 min-w-max md:min-w-0 flex-1">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => { setActiveTab(tab.id); window.scrollTo({top: 0, behavior: 'smooth'}); }}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors text-sm md:text-base font-medium
                  ${activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
              >
                <span className="mr-3">{tab.icon}</span>
                {tab.title}
                {activeTab === tab.id && <ChevronRight size={16} className="ml-auto hidden md:block" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* 內容區塊 (需空出左側選單的寬度) */}
      <main className="flex-1 p-4 md:p-8 md:ml-64 w-full max-w-5xl">
        {renderContent()}
      </main>

    </div>
  );
}
