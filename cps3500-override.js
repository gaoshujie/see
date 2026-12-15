/* ============================================================================
   3500 字倍率口径改正（v1.1）
   ----------------------------------------------------------------------------
   背景：旧 hanzi-data.js 的 detail[字重][字][4] 是「墨迹外接框 max 边 ÷ 最细笔/隙」
         的自渲染估计值，存在两处系统性偏差：
           1) 分子用墨迹外接框（<1000，随字变化），而非字号 em 全宽 1000；
           2) 未做「最细重要细节」判定——白缝/不重要细节处理不到位（如「二」旧值 4.14）。
   新口径（用户 v1.1 表，cps3500.json）：
           θ_完全看清 = em 全宽 ÷ 最细重要细节 f* = 1000 ÷ (f*×1000) = 1/f*
         分子固定为 em=1000，分母是笔画或白缝中「重要」的最细者，便于按字号直接调节。

   本脚本只覆盖「通用规范汉字一级 3500 字」范围（新表实测）；
   3500 字以外的字沿用 hanzi-data.js 旧估计值，并在 HANZI_DATA.est 标记来源，界面据此标注「估计」。
   ============================================================================ */
(function(){
  const D=window.HANZI_DATA;
  if(!D||!D.detail||!Array.isArray(window.CPS3500))return;

  const T=window.CPS3500;
  const byChar={};
  for(const t of T)byChar[t.ch]=t;

  // 覆盖三个字重的最终倍率索引[4]为新表 θ_完全看清。
  // 用户表基于 Noto Sans SC Regular(1000 网格)实测；Medium/Bold 无独立精测，
  // 暂用同一套物理倍率（旧数据三字重只差笔画粗细缩放，此处以权威实测为准）。
  const W=['Regular','Medium','Bold'];
  for(const w of W){
    const det=D.detail[w];if(!det)continue;
    for(const t of T){
      const row=det[t.ch];
      if(row&&row.length>=5){
        row[4]=t.theta;         // 最终倍率 = 1000 ÷ f*（v1.1 实测）
        row[5]=row[5]||1;       // 结构块数保留
      }else{
        // 新表有、旧 detail 无：补一条，前四字段用 em 尺寸/细节信息占位
        det[t.ch]=[Math.round(t.w*1000), Math.round(t.f*1000), t.theta, t.theta, t.theta, 1];
      }
    }
  }

  // 来源标记：实测 3500 字 vs 旧估计字
  D.est={measured:byChar, count:T.length};
  D.thetaSource={
    measured:Object.keys(byChar).length,
    note:'3500字=1000÷f*(v1.1实测)；其余=旧渲染估计'
  };
})();
