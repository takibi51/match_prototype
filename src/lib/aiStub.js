/**
 * Match App - AI Stub
 * Provides high-quality simulated AI responses for Phase1 demo
 * All responses follow UX rules: 200+ characters, include reasons and scores
 */

/**
 * Delay execution to simulate AI thinking
 * @param {number} ms
 * @returns {Promise}
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate scout/outreach message for a candidate
 * @param {Object} candidate
 * @returns {Promise<string>}
 */
export async function generateScoutMessage(candidate) {
    await delay(800 + Math.random() * 500);

    const name = candidate.name || '候補者様';
    const job = candidate.jobType || 'ご専門の分野';
    const skills = candidate.hardSkills?.slice(0, 2).join('・') || '豊富なスキル';

    return `【${name}様へのスカウトメッセージ案】

${name}様のプロフィールを拝見し、ぜひお話を伺いたくご連絡いたしました。

■ ご経歴への注目ポイント
${job}領域での実績、特に${skills}のご経験は、現在弊社がご紹介している複数の求人において非常にマッチ度が高いと考えております。市場決まりやすさスコアが${candidate.marketScore || 75}%と高く、複数企業から好条件でのオファーが期待できる状況です。

■ ご提案内容
現在、年収${candidate.preferences?.salary || '〜800万円'}、${candidate.preferences?.remote ? 'リモート勤務可能' : '通勤圏内'}という条件で、${candidate.matchLabel || '相性が良い'}求人を複数確保しております。

■ 次のステップ
まずは15分程度のオンライン面談で、ご希望やキャリアの方向性をお伺いできればと存じます。ご都合の良い日時を2〜3候補いただけますと幸いです。

何卒よろしくお願いいたします。`;
}

/**
 * Generate concerns and verification questions for a candidate
 * @param {Object} candidate
 * @returns {Promise<string>}
 */
export async function generateConcernsAndQuestions(candidate) {
    await delay(700 + Math.random() * 400);

    const negatives = candidate.negativeChecks || [];
    const softSkills = candidate.softSkills || [];

    return `【${candidate.name || '候補者'}様の懸念点と確認質問】

■ 懸念点（根拠付き）

1. ${negatives[0] || '転職回数'}について
   → ご経歴を拝見すると、${negatives[0] ? 'この点が見られます' : '短期間での転職が複数回あります'}。長期就業への意向を確認する必要があります。

2. ${negatives[1] || 'コミュニケーションスタイル'}の確認
   → ${negatives[1] ? 'この傾向がマッチングに影響する可能性があります' : '面談時の印象と実務でのスタイルに差がないか確認が必要です'}。

3. 希望条件の柔軟性
   → ${candidate.preferences?.salary || '年収'}や${candidate.preferences?.remote ? 'リモート' : '勤務地'}の条件が固定的な場合、マッチする求人が限定される可能性があります。

■ 確認質問（5つ）

1. 「これまでの転職理由について、改めてお聞かせいただけますか？」
2. 「チームで仕事をする際、どのような役割を担うことが多いですか？」
3. 「希望年収・勤務条件について、優先順位をつけるとしたら？」
4. 「5年後のキャリアイメージを教えてください」
5. 「弊社から紹介した求人で、特に気になる点はありますか？」

これらの質問を通じて、より精度の高いマッチングが可能になります。`;
}

/**
 * Generate "why this candidate is likely to get hired" analysis
 * @param {Object} candidate
 * @returns {Promise<string>}
 */
export async function generateHireabilityReason(candidate) {
    await delay(600 + Math.random() * 400);

    const marketScore = candidate.marketScore || 75;
    const skills = candidate.hardSkills?.join('、') || 'マルチスキル';

    return `【${candidate.name || '候補者'}様の決まりやすさ分析】

■ 市場評価サマリ
市場決まりやすさスコア：${marketScore}%
（${marketScore >= 70 ? '⭐ 高評価' : '標準的な評価'}）

■ 決まりやすい理由

【市場要因】
・${candidate.jobType || '専門領域'}の人材需要は現在高い状態が続いています
・${skills}のスキルセットは、複数業界で求められる汎用性があります
・希望年収帯が市場相場と合致しており、条件面でのミスマッチが起きにくいです

【候補者の強み】
・ソフトスキル面で「${candidate.softSkills?.[0] || '協調性'}」「${candidate.softSkills?.[1] || '論理性'}」が評価されやすい
・${candidate.preferences?.remote ? 'リモート対応可能な柔軟性' : '出社可能エリアの広さ'}がプラス材料
・書類・面談での印象が良好であると推測される経歴構成

■ リスク要因
・${candidate.negativeChecks?.[0] || '特になし'}（軽微：対策可能）

■ 推奨シナリオ
1. まず2〜3社への同時応募で市場反応を確認
2. 1次面接後に希望条件の微調整を提案
3. 内定獲得後、条件交渉で上積みを狙う

平均的な決定期間：2〜4週間と予測`;
}

/**
 * Generate resume for proposal
 * @param {Object} candidate
 * @param {Object} job
 * @returns {Promise<string>}
 */
export async function generateProposalResume(candidate, job) {
    await delay(900 + Math.random() * 600);

    return `【提案用レジュメ】${candidate.name || '候補者'} → ${job?.title || '求人'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 推薦理由サマリ（マッチ度：${candidate.matchScore || 85}%）
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${candidate.matchReasons?.map((r, i) => `${i + 1}. ${r}`).join('\n') ||
        '1. 職種経験が豊富で即戦力として期待できます\n2. 希望条件と求人条件の一致度が高いです\n3. ソフトスキル面での評価が高く、チームへの適応が期待できます'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 経歴概要
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${candidate.resume?.summary ||
        `${candidate.jobType || '専門領域'}において${candidate.experience || '5年以上'}の経験を持つ。
${candidate.hardSkills?.join('、') || '複数のスキル'}を活かし、チームの成果に貢献してきた。
直近では${job?.company || '成長企業'}のような環境でのキャリアアップを希望している。`}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 本求人との適合ポイント
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

【ハードスキル面】
・求人の必須条件をクリアしている項目が多い
・特に${candidate.hardSkills?.[0] || '専門スキル'}が強み

【ソフトスキル面】
・${candidate.softSkills?.slice(0, 2).join('、') || '協調性・論理性'}が評価ポイント
・${job?.title || '本ポジション'}で求められる人物像に合致

【条件面】
・希望年収：${candidate.preferences?.salary || '相談可'}
・リモート：${candidate.preferences?.remote ? '希望あり（求人条件と一致）' : '出社可能'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 懸念点と対策
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${candidate.negativeChecks?.[0] ?
            `・${candidate.negativeChecks[0]}については、面談で丁寧に確認予定` :
            '・特筆すべき懸念点なし'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 次のアクション推奨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

書類選考通過後、1週間以内に1次面接を設定することを推奨します。
他社選考も並行して進んでいる可能性があるため、スピード感を持った対応が内定獲得のカギとなります。`;
}

/**
 * Generate job improvement suggestions
 * @param {Object} job
 * @returns {Promise<string>}
 */
export async function generateJobImprovements(job) {
    await delay(800 + Math.random() * 500);

    const hasStar = job.hasStar;
    const title = job.title || '求人';

    return `【${title}の改善提案】

■ 現在の評価
${hasStar ? '⭐ 注目が集まりやすい求人です' : '改善により応募増加が期待できます'}

■ 改善ポイント（優先度順）

${!hasStar ? `
1. 【年収表記の見直し】
   現在の表記が「〜」で曖昧な場合、下限・上限を明記することで応募者の不安を軽減できます。
   例：「400万〜600万円」→「400万〜600万円（経験・能力により決定）」

2. 【リモートワーク対応の明記】
   週何日リモート可能か、フルリモート対応可か等、具体的に記載することで応募増が期待できます。
   
3. 【必須要件と歓迎要件の整理】
   現在混在している場合、明確に分けることでミスマッチ応募を減らし、質の高い応募が増えます。
` : `
1. 【魅力ポイントの強化】
   現在の強み（リモート可、年収水準等）をより目立つ位置に配置することを推奨します。

2. 【具体的な業務内容の追記】
   「入社後3ヶ月で任される業務」など、イメージしやすい記載を追加すると応募意欲が高まります。

3. 【成長環境のアピール】
   研修制度やキャリアパスについて具体例を追記すると、長期就業を希望する人材にアピールできます。
`}

■ 応募が集まりやすい表現例

【Before】「営業経験者歓迎」
【After】「法人営業経験2年以上の方歓迎。業界経験不問、異業種からの転職者も多数活躍中！」

■ 追記推奨項目
・選考フロー（面接回数・期間の目安）
・チーム構成（何名規模でどんな人がいるか）
・入社者の声やインタビュー（あれば）

これらの改善により、応募数20〜30%増加が見込めます。`;
}

/**
 * Generate interview analysis report
 * @param {string} transcript - Interview transcript text
 * @param {Object} candidate
 * @returns {Promise<Object>}
 */
export async function generateInterviewAnalysis(transcript, candidate) {
    await delay(1200 + Math.random() * 800);

    const wordCount = transcript.length;

    return {
        summary: `【面談解析レポート】${candidate?.name || '候補者'}様

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 職歴概略
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

面談内容から、${candidate?.jobType || '専門領域'}において継続的なキャリアを築いてこられたことが確認できました。特に直近の経験では、チームマネジメントやプロジェクト推進に携わっていたと推測されます。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ スキル評価
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

【ハードスキル】
・${candidate?.hardSkills?.[0] || '専門スキル'}：十分な経験あり
・${candidate?.hardSkills?.[1] || 'ツール活用'}：実務レベルで対応可能
・業界知識：深い理解が見られる

【ソフトスキル】
・コミュニケーション：明確で論理的な説明ができる
・協調性：チームワークを重視する姿勢が見られる
・主体性：自ら課題を発見し解決する姿勢あり

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 決定しやすさ評価
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

総合評価：${candidate?.marketScore || 75}%（やや高め）

プラス要因：
・希望条件が明確で現実的
・転職理由に納得感がある
・即戦力として期待できる経験

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 懸念・ネガティブチェック
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

・${candidate?.negativeChecks?.[0] || '特記事項なし'}
・回答に詰まる場面が一部あり（深掘り質問への対応力を要確認）

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 希望条件
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

・希望年収：${candidate?.preferences?.salary || '現年収以上を希望'}
・勤務形態：${candidate?.preferences?.remote ? 'リモートワーク希望' : '出社可能'}
・入社時期：${candidate?.preferences?.startDate || '相談可'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 次回面談ポイント
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. 長期的なキャリアビジョンの深掘り
2. マネジメント経験の具体的なエピソード確認
3. 希望条件の優先順位付け

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ 決定までのシナリオ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

【推奨アクション】
1. 本面談結果を踏まえ、マッチ度の高い求人3件を厳選して提案
2. 1週間以内に書類提出、2週間以内に1次面接を目指す
3. 並行して他2社程度に応募し、比較検討できる状態を作る

予想される決定期間：3〜4週間`,

        extractedData: {
            hardSkillsUpdate: [],
            softSkillsUpdate: ['コミュニケーション力', '論理的思考'],
            negativeChecksUpdate: transcript.includes('遅刻') ? ['時間管理に注意'] : [],
            preferencesUpdate: {}
        }
    };
}

/**
 * Parse natural language search query into structured filters
 * @param {string} query
 * @returns {Promise<Object>}
 */
export async function parseNaturalQuery(query) {
    await delay(300 + Math.random() * 200);

    const result = {
        keywords: [],
        jobType: null,
        skills: [],
        preferences: {},
        personality: [],
        excludeNegative: false
    };

    // Simple keyword extraction (would be more sophisticated with real AI)
    const lowerQuery = query.toLowerCase();

    // Job types
    const jobTypes = ['営業', 'マーケティング', 'エンジニア', '経理', '人事', '総務', '企画', 'PM', 'PdM'];
    for (const jt of jobTypes) {
        if (query.includes(jt)) {
            result.jobType = jt;
            result.keywords.push(jt);
        }
    }

    // Skills
    const skills = ['Excel', 'SQL', 'Python', 'JavaScript', 'MA', '採用', '財務'];
    for (const skill of skills) {
        if (lowerQuery.includes(skill.toLowerCase())) {
            result.skills.push(skill);
            result.keywords.push(skill);
        }
    }

    // Personality / Soft skills
    const personalities = ['はきはき', '協調性', '論理性', 'コミュニケーション', '真面目', '積極的'];
    for (const p of personalities) {
        if (query.includes(p)) {
            result.personality.push(p);
            result.keywords.push(p);
        }
    }

    // Preferences
    if (query.includes('リモート')) {
        result.preferences.remote = true;
        result.keywords.push('リモート');
    }

    if (query.includes('決まりやすい')) {
        result.preferences.highMarketScore = true;
        result.keywords.push('高市場スコア');
    }

    if (query.includes('ネガティブが少ない') || query.includes('ネガティブ少')) {
        result.excludeNegative = true;
        result.keywords.push('ネガティブ少');
    }

    return result;
}

/**
 * Generate general AI chat response
 * @param {string} message
 * @param {Object} context
 * @returns {Promise<string>}
 */
export async function generateChatResponse(message, context = {}) {
    await delay(600 + Math.random() * 400);

    const lowerMessage = message.toLowerCase();

    // Check for specific intents
    if (lowerMessage.includes('スカウト') || lowerMessage.includes('メッセージ')) {
        if (context.candidate) {
            return await generateScoutMessage(context.candidate);
        }
        return 'スカウトメッセージを作成するには、まず候補者を選択してください。候補者一覧から対象者をクリックすると、その方に最適化されたメッセージを生成できます。';
    }

    if (lowerMessage.includes('懸念') || lowerMessage.includes('確認質問')) {
        if (context.candidate) {
            return await generateConcernsAndQuestions(context.candidate);
        }
        return '懸念点と確認質問を整理するには、まず候補者を選択してください。選択後に「懸念点と確認質問を出して」とお伝えいただければ、その方の経歴に基づいた分析結果をお出しします。';
    }

    if (lowerMessage.includes('決まりやすい理由') || lowerMessage.includes('なぜ決まる')) {
        if (context.candidate) {
            return await generateHireabilityReason(context.candidate);
        }
        return '決まりやすさの分析には、まず候補者を選択してください。市場スコアや経歴データに基づいて、なぜこの方が内定を得やすいかを詳しく説明いたします。';
    }

    if (lowerMessage.includes('改善') || lowerMessage.includes('求人票')) {
        if (context.job) {
            return await generateJobImprovements(context.job);
        }
        return '求人票の改善提案を行うには、まず対象の求人を選択してください。求人内容を分析し、応募が増える表現や構成をご提案いたします。';
    }

    // Default response
    return `ご質問ありがとうございます。

現在、以下のサポートが可能です：

📝 **候補者に関するサポート**
・スカウトメッセージの作成
・懸念点と確認質問の整理
・決まりやすい理由の分析
・提案用レジュメの生成

📋 **求人に関するサポート**
・求人票の改善提案
・応募が増える表現への修正
・必須/歓迎要件の整理

💡 **使い方のヒント**
候補者や求人を選択した状態で質問いただくと、より具体的なアドバイスが可能です。

何かお手伝いできることはありますか？`;
}
