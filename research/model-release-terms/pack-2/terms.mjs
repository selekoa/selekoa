// Standard search terms per question for Pack 2 (case-insensitive regular
// expressions): Pack 1's terms, plus the six questions put to licences alone
// (Q02, Q04–Q07, Q10). A not-found cell's search uses these terms unless the
// draft gives its own; `build.mjs check` flags a not-found cell whose text
// matches a term but which sets no passage aside.
import { TERMS as PACK1 } from '../pack-1/terms.mjs';

export const TERMS = {
  ...PACK1,
  Q02: [
    'grant',
    'licen[cs]e (?:to|under)',
    'royalty',
    'exclusive',
    'worldwide',
    '授予',
    '许可',
  ],
  Q03: [...PACK1.Q03, '商业', '商用'],
  Q04: [
    'monthly active',
    'active users',
    'threshold',
    'revenue',
    'exceed',
    'million',
    '月活',
  ],
  Q05: [
    'attribution',
    'notice',
    'display',
    'built with',
    'model name',
    'prominent',
    '署名',
    '声明',
  ],
  Q06: [
    'copy of this',
    'recipient',
    'redistribut',
    'sublicens',
    'third part',
    '分发',
  ],
  Q07: ['derivative', 'modif', 'fine-?tun', '衍生', '修改'],
  Q08: [...PACK1.Q08, '改进', '训练'],
  Q10: [
    'acceptable use',
    'prohibited use',
    'use polic',
    'use restriction',
    'incorporated',
    'by reference',
    'attachment',
    '使用政策',
  ],
  Q11: [...PACK1.Q11, '武器'],
  Q12: [...PACK1.Q12, '军事', '军'],
  Q13: [...PACK1.Q13, '监控', '监视', '执法'],
  Q14: [...PACK1.Q14, '政府'],
  Q15: [
    ...PACK1.Q15,
    'territor',
    'outside',
    'region',
    '中国',
    '中华人民共和国',
    '境',
  ],
  Q16: [...PACK1.Q16, '终止'],
  Q18: [...PACK1.Q18, 'arbitrat', '法律', '法院', '仲裁'],
};
