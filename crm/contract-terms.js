/* contract-terms.js v1 (2026-12-24) 회원권·태닝 계약 약관
   종이 계약서(회원가입신청서 · 태닝 약정서) 내용을 그대로 옮겨, 결제할 때 회원이 직접 확인하고 서명하게 한다.
   쓰는 곳: 멤버십 앱 결제 화면(/crm/app.html)
   BNContract.pick(items) → ['membership','tan'] (해당 없으면 빈 배열 → 각 화면의 기존 약관 문구 그대로)
   BNContract.html(keys) · BNContract.bind(root, onChange) → { ok(), missing(), agreed() } · BNContract.text(keys, agreed)
   문구를 고칠 때는 이 파일의 DOCS만 고치고 VER를 올린다. 금액·횟수는 대표가 준 계약서 기준. */
(function () {
  'use strict';
  if (window.BNContract) return;
  var VER = 'paper-2026-12-26.1';
  var DOCS = {
    pt: {"title":"PT 개인 트레이닝 약정","key":["수업은 **50분**입니다. 이용 기간과 횟수, 배정까지 걸리는 시간(약 2~3주)을 확인해 주세요.","수업 취소·변경은 **최소 24시간 전**에 알려 주세요. 사전 협의 없이 불참하면 결석 처리됩니다.","환불·해지·양도에는 제한과 예외가 있으며, 공제액은 **실제 결제금액**을 기준으로 계산합니다."],"full":[["계약기간",["개인 트레이닝 강습은 10회 단위로 진행되며 수업 시간은 50분입니다. 10회는 한달 기준으로 모두 소진하셔야합니다. (해당기간 내 수업을 완료하지 않은 경우라도 환불되거나 연장되지 않으며 강습을 받을 수 없는 부득이한 경우에 한해 지점장 승인을 통해 연장하실 수 있습니다.)"]],["수업확인",["회원님께서는 수업 진행 시 당일 운동 진행 확인란에 수업이 진행되었음을 확인서명 하셔야합니다."]],["트레이너 배정 / 변경",["약정 시 지정된 트레이너가 수업이 불가능 할 경우 동일한 자격을 갖춘 트레이너로 대체 될 수 있습니다. 계약일 이후 트레이너 배정이 되기까지 약2~3주 소요됩니다. (이로 인해 환불을 원할시 이용하지 않았더라도 위약금 10% 발생됩니다.)"]],["수업 취소 / 변경",["예약된 수업을 취소하실 경우는 최소 1일전 (24시간) 예약 취소를 고지해주셔야 하며 사전에 협의되지 않은 상태에서 불참하신 경우 자동으로 결석처리가 됩니다."]],["환불 / 해지 / 양도",["지불된 수강료는 원칙적으로 환불, 양도 및 해지가 불가능하며 \"이민, 입원\"등으로 운동이 불가능 할 경우에 내용을 증명할 수 있는 자료와 함께 환불 및 해지 신청이 가능합니다. 환불 시 결제금액의 10%(위약금)와 이용한 수업료(결제금액 ÷ 총 수업 횟수 × 이용한 횟수)를 공제합니다. 환불은 환불신청서 작성기준으로 2~3주 소요됩니다."]],["숙지사항",["회원님께는 현재 운동을 하실 수 있는 적절한 육체적 정신적 상태이며, 개인트레이닝을 받을 수 없는 심각한 의학적 문제나 건강/쇠약 및 질병을 가지고 있지 않음을 분명히 밝히셨고 사실임을 인정하였습니다.","회원님께서는 건강상 또는 의학적인 우려가 있을 경우 개인강습을 받기 전 반드시 전문의와 상담하셔야 하며, 전문의 상담결과에 대하여 담당 트레이너에게 필히 전달하여 주셔야 합니다. 사전에 전달되지 않은 결과로 인해 발생되는 문제에 대하여서는 당 클럽의 책임이 없음을 알려 드립니다.","개인 트레이닝 강습을 받는 도중 발생 할 수 있는 상태에 대하여 회원님의 부주의 또는 다른 사람의 행위로 인한 회원님의 신체 또는 정신적, 경제적 피해에 대하여 당 클럽에서는 책임이 없습니다.","당 클럽에서 공식적으로 지급하는 영양 제품이나 약품 이외의 허가 없이 회원 간, 또는 직원이 제공하는 영양 제품과 약품의 부작용 및 손해에 대하여 당사에서는 책임이 없음을 알려드립니다.","본 약정서에 기재되어 있지 않은 사항에 대해 당 클럽의 책임을 물을 수 없으며, 본 약정서 이외의 구두 상 또는 서면 상 약정도 효력이 없습니다.","회원님께서는 계약 서명 전 위의 사항을 숙지, 동의, 하셨으며 서명함으로써 약정은 유효하게 됩니다."]]],"checks":[["p0","[필수] 계약기간 내용을 확인하고 동의해요",""],["p1","[필수] 수업확인 내용을 확인하고 동의해요",""],["p2","[필수] 트레이너 배정 / 변경 내용을 확인하고 동의해요",""],["p3","[필수] 수업 취소 / 변경 내용을 확인하고 동의해요",""],["p4","[필수] 환불 / 해지 / 양도 내용을 확인하고 동의해요",""],["all","[필수] PT 숙지사항을 읽고 동의해요",""]]},
    membership: {
      title: '회원권 이용·환불 약정',
      key: [
        '**1개월 이상 계약의 중도 해지**: 정가(월 120,000원) 기준 **하루 4,000원 × 이용일수**와 납부한 총 회비의 **10%(중도해지 수수료)**를 공제해요.',
        '이용일수는 운동 시작 의사를 밝힌 날부터 해지 의사를 밝힌 날까지예요(연기 신청한 날은 제외). 실제로 운동했는지와 관계없고, 이벤트 서비스 기간과 기간연장 혜택은 포함되지 않아요.',
        '**운동복과 락커는 환불 대상에서 제외**돼요. 카드 결제 관련 사항은 약관 9항을 확인해 주세요.',
        '환불은 전화로는 안 되고 **센터에 방문해서 신청**해요. 해지 상담은 월~금 14:00~18:00, 신청 뒤 입금까지 약 2주 걸려요.',
        '**휴회**: 6개월 회원권 1회, 12개월 회원권 2회 · 1회 최대 30일 (입원·임신 등 증빙서류가 필요해요)',
        '**양도**: 1회만, 수수료 55,000원(부가세 포함) · 우리 센터 회원에게는 양도할 수 없어요 · 양도받은 회원권은 재양도·기간연장·환불이 안 돼요.',
        '법정 공휴일과 센터 휴업일도 회원권 기간에 포함돼요.'
      ],
      full: [
        ['1. 회원권 휴회', ['입원(1회) 또는 임신(1년) 기타 본 센터가 인정하는 정당한 사유로 센터를 이용할 수 없는 경우에 한해서 증빙서류를 첨부, 제출하여 휴회할 수 있습니다. 기간 휴회 시 락커 및 운동복 기간은 자동 연장되며 휴회는 전화 신청 가능합니다. 6개월 회원권(1회), 12개월 회원권(2회)입니다. (1회 휴회기간은 최대 30일)']],
        ['2. 회원권 양도', ['본 계약에 따른 회원권은 회원 본인만 이용함을 원칙으로 하나 부득이한 경우 센터의 사전 승인을 받아 양도할 수 있습니다.', '양도는 1회에 한하여 양도 수수료 55,000원(부가세 포함)이 부과되며 당사 회원에게는 양도 불가합니다. 양도 절차에 따라 센터가 요구하는 증빙서류를 제출해야 하며, 양도 시 양도받는 회원권은 기간 휴회 및 종목변경이 불가하며 가입 시 받은 기간 및 기타 서비스에 대한 혜택은 양도가 되지 않으며 자동 소멸됩니다. (운동복, 락커 포함)', '양도받은 회원권은 재양도 및 기간연장/환불이 불가하며 본 센터에서는 양도를 알선하지 않습니다.']],
        ['3. 추가비용 (본 센터의 부대시설을 별도의 추가 비용으로 이용 및 주의사항)', ['1) 개인락커 및 운동복 - 기간이 만료된 개인락커(소지물품)는 7일 안에 회수하지 않을 경우 회수 후 폐기 처분합니다. 개인락커 및 운동복은 환불이 불가합니다.', '2) 대여 중인 개인락커에 보관된 개인 물품 분실 시 책임은 당사자에게 있습니다.', '3) 공휴일은 세탁업체 휴무일로 운동복 및 수건이 제공되지 않습니다.']],
        ['4. 회원권 규정 및 지침의 변경', ['본 센터는 필요한 경우 회원권 규정 및 지침을 수정할 수 있으며, 필요 시 특정 시설 및 영업시간을 변경할 수 있습니다. 또한 시설공사나 전 직원 트레이닝 교육 연수 시 임시로 휴업 및 휴강을 할 수 있습니다. (휴강 및 휴업은 영업일에 포함됩니다)']],
        ['5. 면책규정', ['본 센터는 어느 경우에도 센터 내에서 분실 또는 도난당한 물품에 대해서 책임지지 않으며, 회원님 개인물품의 보관은 전적으로 회원님 자신의 책임입니다.', '본 센터는 시설관리 또는 회원 질서유지 등과 관련하여 책임이 있는 경우를 제외하고, 본 센터의 시설을 이용하는 회원님의 자신 또는 제3자의 행위로 인한 회원님 자신 또는 회원님의 친족에 대한 신체적 또는 정신적 장애, 경제적 손실 혹은 기타 손실에 대하여 어떠한 책임을 지지 않을 것을 동의합니다.']],
        ['6. 회원의 권리와 의무', ['회원님은 본 계약서에 서명할 때 회원님의 권리와 의무를 수락하였음을 인정합니다.', '본 가입 약관과 본 센터와 관련된 모든 사항은 센터가 정한 기준에 준합니다.', '본인은 회원가입 약관에 명시된 계약조건을 읽고 완전히 이해하였으며 이에 동의합니다.', '본인은 회원가입 신청서에 서명함으로써 본 센터의 회원이 되었으며, 회원가입 약관의 조항에 관하여 본 센터와 법적 구속력이 있는 계약 관계가 되었음을 인정합니다.']],
        ['7. 회원권의 환불', ['환불은 전화상담 불가하며, 센터에 방문하셔서 절차에 따라 신청/접수하셔야 합니다. 해지 상담은 매주 월~금 14:00~18:00입니다.']],
        ['8. 회원 준수사항', ['가. 회원 상호 간에 위화감 조성 및 풍기문란 등으로 질서유지에 지장을 초래한 경우 회원의 권리를 제한 및 박탈할 수 있습니다.', '나. 스포츠센터 이용 시 본인 실수로 발생된 사고의 경우 당사자 또는 본인이 책임집니다.', '다. 시설물 및 대여품에 대하여 고의 또는 본인이 책임집니다.']],
        ['9. 회원권 기간', ['본 센터의 회원권은 센터의 휴무일인 법정 공휴일 및 센터 자체 휴업일 모두 회원권 기간에 포함되어 있습니다.', '환불규정 회원권 - 위약금 10%, 사용한 일 수 (연기일은 포함하지 않음, 카드 결제 시 수수료 10%도 제외)']],
        ['환불 관련 확인 사항', ['1) 1개월 이상 계약의 환불 시 정가(월 120,000원)에서 "일할 계산한 금액 4,000원으로 공제"에 운동 시작 의사 표시 일부터 해지 의사 표시 일까지의 이용일수(연기신청일은 포함하지 않음)를 곱한 금액만큼 차감됩니다.', '* 실제로 운동을 하고 안 하고는 무관하며 이벤트 서비스 기간 및 [기간연장 혜택]에 대한 부분은 포함되지 않습니다.', '2) 계약 시 지급한 총 회비 합계금액의 10% 중도해지 수수료가 공제됩니다.', '3) 환불신청 후 입금 및 환불까지는 약 2주가 소요됩니다.', '4) 운동복 및 락커는 환불되지 않습니다.']],
        ['서명 전 유의사항', ['1. 회원님은 본 계약서에 서명함으로써 효력이 즉시 개시되고, 회원님과 베네피트니스 간에 법적 구속력이 있는 계약관계가 성립함을 이해합니다.', '2. 본 계약에 규정된 모든 권리와 의무는 서명 일로부터 효력이 발생합니다.', '3. 회원님은 모든 회원가입 조건에 동의하고 회원권 규정 및 지침을 준수하기로 동의합니다.', '4. 회원님은 회원가입 계약의 모든 내용에 대하여 본 센터의 상담자로부터 충분한 설명을 들었으며, 계약의 모든 내용을 완전히 이해하고 수락하였음을 동의합니다.']]
      ],
      checks: [
        ['refund', '[필수] 환불 기준을 확인했어요', '1개월 이상 계약 시 하루 4,000원 × 이용일수와 중도해지 수수료 10% 공제 · 운동복·락커 환불 제한'],
        ['all', '[필수] 회원권 이용 약관을 모두 읽었고 동의해요', '']
      ]
    },
    tan: {
      title: '태닝 약정',
      key: [
        '**예약제**예요. 예약한 시간에만 이용할 수 있어요. 이용 가능 시간은 7:30~22:30이에요.',
        '**외부 로션은 쓸 수 없어요.** 사용하면 55,000원 추가금이 있어요. 개인 로션을 잃어버려도 센터가 책임지지 않아요.',
        '기계는 정해진 버튼만 사용해 주세요. 고장이 나면 **수리비를 부담**하실 수 있어요.',
        '피부 질환이 있으면 이용을 삼가 주세요. 항생제·항염증제 같은 약을 드시는 중이면 의사와 상담한 뒤 이용해 주세요.',
        '태닝 횟수권은 **10회당 2개월**이에요. 무제한권은 선택한 상품의 기간을 확인해 주세요. **회원권 만료 시 태닝권도 함께 소멸**돼요. 센터 휴일과 정비기간도 기간에 포함돼요.',
        '기간이 끝났는데 횟수가 남았다면, 종료일부터 1개월 안에 연장비 55,000원을 내고 기간을 연장할 수 있어요.',
        '**태닝권은 별도 환불과 양도가 불가**해요. 태닝룸에 게시된 주의사항도 이용 전에 꼭 읽어 주세요.'
      ],
      full: [
        ['1. 예약제 운영', ['- 예약 시간 외 무단으로 이용하실 수 없습니다.', '- 이용 전 인포데스크에 문의하시거나, 센터로 전화 문의 주시기 바랍니다.', '- 이용 가능 시간은 7:30~22:30까지입니다.']],
        ['2. 외부로션 사용 불가', ['- 외부에서 이용하시던 개인 로션은 이용 불가하며, 개인로션 분실 시 책임지지 않습니다.', '- 외부 로션 사용 시 55,000원 추가금이 발생됩니다.']],
        ['3. 유상 책임', ['- 기계 이용 시 정해진 버튼만 사용해주시기 바랍니다. 고장 시, 회원님께 유상수리 책임을 물을 수 있습니다.']],
        ['4. 질병 안내', ['- 피부 질환 있는 분은 이용을 삼가야 하며, 항생제 또는 항염증제 등 약물 복용 시에는 의사와 상담 후 이용해주세요.']],
        ['5. 면책 규정', ['- 주의사항 및 위에 사항을 어겨 발생하는 모든 사고에 대해서는 본 센터가 책임지지 않습니다.', '- 주의 사항은 태닝룸에 안내되어 있습니다. 사용 전 꼭 읽어주세요.']],
        ['6. 태닝권 기간', ['- 태닝권은 10회당 2달의 기간이 부여되며, 회원권 만료 동시와 함께 소멸됩니다.', '- 센터 자체 휴일 및 정비기간은 계약일수에서 따로 제외되지 않습니다.', '- 이용기간 종료 후 잔여 횟수가 남아있는 경우, 55,000원의 연장비를 결제하시면 이용기간이 연장됩니다. (단, 기간 종료일로부터 1개월 이내 신청 가능)']],
        ['7. 태닝권 환불/양도 제도', ['- 태닝권은 별도의 환불이나 양도가 불가합니다.']],
        ['서명 전 유의사항', ['- 본 계약에 규정된 모든 권리와 의무는 서명 일로부터 효력이 발생합니다.', '- 회원님은 모든 회원가입 조건에 동의하고 약정서 규정 및 지침을 준수하기로 동의합니다.', '- 회원님께서는 계약 서명 전 위의 사항을 설명 듣고 숙지하였으며, 서명함으로써 약정은 유효하게 됩니다.']]
      ],
      checks: [
        ['norefund', '[필수] 태닝권은 환불·양도가 안 되는 것을 확인했어요', ''],
        ['all', '[필수] 태닝 약정을 모두 읽었고 동의해요', '']
      ]
    }
  };

  var notice = '이 약정은 센터의 이용 기준입니다. 관련 법령에 따라 보장되는 청약철회·해지·환불 권리와 센터의 법적 책임이 우선합니다.';
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rich = function (s) { return E(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>'); };
  var plain = function (s) { return String(s).replace(/\*\*/g, ''); };
  var TICK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#171719" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
  var ACC = 'var(--accent,#b08d57)';

  /* 어떤 약관을 보여 줄지: 상품 종류(kind) 우선, 없으면 이름으로 판단 */
  function pick(items) {
    var mem = false, tan = false, pt = false;
    (items || []).forEach(function (p) {
      if (!p) return; var k = p.kind || '', n = String(p.name || '');
      var isTan = (k === 'tan' || k === 'tanning' || /태닝/.test(n)) && !/로션|오일|수딩젤/.test(n) && k !== 'goods';
      if (isTan) { tan = true; return; }
      if (k === 'pt' || !k && /PT|피티/i.test(n)) { pt = true; return; }
      if (k) { if (['membership', 'subscription'].indexOf(k) >= 0) mem = true; }
      else if (/헬스|회원권|정기권/.test(n) && !/PT|1일권|일일권/.test(n)) mem = true;
    });
    return (mem ? ['membership'] : []).concat(tan ? ['tan'] : [], pt ? ['pt'] : []);
  }

  function html(keys) {
    return (keys || []).filter(function (k) { return DOCS[k]; }).map(function (k) {
      var d = DOCS[k];
      return '<section data-bnct="' + k + '" style="margin-top:12px;border:1px solid rgba(128,128,128,.3);border-radius:14px;padding:14px 14px 6px;text-align:left">' +
        '<b style="display:block;font-size:18px;font-weight:800">' + E(d.title) + '</b>' +
        '<p style="margin:4px 0 10px;font-size:13px;color:var(--accent)">서명 전에 확인해 주세요</p>' +
        '<ul style="margin:0;padding:0 0 0 18px;font-size:14.5px;line-height:1.65">' + d.key.map(function (x) { return '<li style="margin:0 0 7px">' + rich(x) + '</li>'; }).join('') + '</ul>' +
        '<p style="font-size:13px;line-height:1.6;margin:8px 0">'+E(notice)+'</p>' +
        '<details style="margin:6px 0 4px"><summary style="cursor:pointer;font-size:13px;font-weight:700;padding:8px 0;min-height:44px">약관 전체 보기</summary>' +
        '<div style="font-size:14px;line-height:1.75;opacity:.88;padding:2px 2px 8px;-webkit-overflow-scrolling:touch">' +
        d.full.map(function (s) { return '<p style="margin:10px 0 3px;font-weight:800">' + E(s[0]) + '</p>' + s[1].map(function (l) { return '<p style="margin:0 0 3px">' + E(l) + '</p>'; }).join(''); }).join('') +
        '</div></details>' +
        d.checks.map(function (c) {
          return '<button type="button" data-bnck="' + k + '.' + c[0] + '" aria-pressed="false" style="display:flex;gap:10px;align-items:flex-start;width:100%;min-height:44px;padding:10px 0;margin:0;border:0;border-top:1px solid rgba(128,128,128,.22);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer">' +
            '<i data-box style="flex:none;width:24px;height:24px;border-radius:6px;border:2px solid rgba(128,128,128,.7);display:grid;place-items:center;margin-top:1px"></i>' +
            '<span style="flex:1;min-width:0"><b style="display:block;font-size:14.5px;font-weight:800;line-height:1.4">' + E(c[1]) + '</b>' + (c[2] ? '<small style="display:block;font-size:13px;opacity:.85;line-height:1.5;margin-top:2px">' + E(c[2]) + '</small>' : '') + '</span></button>';
        }).join('') + '</section>';
    }).join('');
  }

  function bind(root, onChange) {
    var btns = function () { return root ? [].slice.call(root.querySelectorAll('[data-bnck]')) : []; };
    var on = function (b) { return b.getAttribute('aria-pressed') === 'true'; };
    var label = function (b) { var t = b.querySelector('b'); return t ? t.textContent.trim() : ''; };
    var api = {
      ok: function () { var l = btns(); return l.length > 0 && l.every(on); },
      missing: function () { var b = btns().filter(function (x) { return !on(x); })[0]; return b ? label(b).replace(/^\[필수\]\s*/, '') + ' 칸을 눌러 확인해 주세요' : ''; },
      agreed: function () { return btns().filter(on).map(label); }
    };
    if (root) root.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-bnck]') : null; if (!b || !root.contains(b)) return;
      var v = !on(b); b.setAttribute('aria-pressed', String(v));
      var box = b.querySelector('[data-box]'); if (box) { box.innerHTML = v ? TICK : ''; box.style.background = v ? ACC : 'none'; box.style.borderColor = v ? ACC : 'rgba(128,128,128,.7)'; }
      if (onChange) onChange(api);
    });
    return api;
  }

  /* 보관용 글: 약관 전체 + 회원이 누른 확인 항목 */
  function text(keys, agreed) {
    var out = (keys || []).filter(function (k) { return DOCS[k]; }).map(function (k) {
      var d = DOCS[k];
      return '[' + d.title + ']\n' + d.key.map(plain).join('\n') + '\n' + notice + '\n\n' + d.full.map(function (s) { return s[0] + '\n' + s[1].join('\n'); }).join('\n\n');
    }).join('\n\n');
    if (agreed && agreed.length) out += '\n\n[회원이 직접 확인한 항목]\n' + agreed.map(function (a) { return '✓ ' + plain(a); }).join('\n');
    return out;
  }

  function ink(cv, init) {
    var pad = init(cv), mark = false, pointer = null, start = null;
    cv.setAttribute('aria-label', '회원 본인 서명란. 손가락이나 마우스로 서명해 주세요');
    cv.addEventListener('pointerdown', function(e){ pointer=e.pointerId; start=[e.clientX,e.clientY]; });
    cv.addEventListener('pointermove', function(e){ if(start && pointer===e.pointerId && Math.hypot(e.clientX-start[0],e.clientY-start[1])>5) mark=true; });
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){cv.addEventListener(ev,function(){pointer=null;start=null})});
    return {get empty(){return !mark||pad.empty}, data:function(){return pad.data()}, clear:function(){mark=false;pointer=null;start=null;pad.clear()}};
  }
  window.BNContract = { view:function(b,o){b=b||{};o=o||{};/* 2026-12-26 v2: 실제 계약서 양식(머리글·회원정보·약정내용·약관·서명). 저장된 계약 내용은 그대로 두고 보여 주는 모양만 */
  var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})},R=function(s){return E(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')},W=function(n){return Number(n||0).toLocaleString('ko-KR')+'원'},D=function(d){return d?String(d).slice(0,10).replace(/-/g,'. '):''},P=function(p){return String(p||'').replace(/\D/g,'').replace(/^(\d{3})(\d{3,4})(\d{4})$/,'$1-$2-$3')};
  if(!document.getElementById('bnp-css')){var st=document.createElement('style');st.id='bnp-css';st.textContent='.bnp{background:#fff;color:#1b1b1b;border:1px solid #dcd7cc;border-radius:12px;padding:20px 18px 18px;font-size:14px;line-height:1.6;text-align:left;word-break:keep-all;overflow-wrap:anywhere;letter-spacing:-.01em}.bnp *{box-sizing:border-box;min-width:0}.bnp b{color:inherit;font-weight:700}.bnp p,.bnp ul,.bnp li{color:inherit;margin:0;padding:0}.bnp-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:2px solid #1b1b1b;padding-bottom:10px}.bnp-h strong{display:block;font-size:19px;line-height:1.35;color:#1b1b1b}.bnp-h small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.02em;color:#1b1b1b}.bnp-h i{flex:none;font-style:normal;font-size:12px;font-weight:800;border:1.5px solid #1b1b1b;border-radius:6px;padding:3px 9px}.bnp-t{display:table;margin:22px 0 0;font-size:13.5px;font-weight:700;background:#4a4a4a;color:#fff;padding:4px 12px;border-radius:8px 8px 0 0;line-height:1.6}.bnp-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #d8d4ca}.bnp-g>div{display:flex;gap:10px;padding:8px 6px;border-bottom:1px solid #e6e2d9}.bnp-g>div:last-child:nth-child(odd){grid-column:1/-1}.bnp-g span{flex:0 0 78px;color:#6b665e}.bnp-g b{font-weight:600}.bnp-i{border-top:1px solid #d8d4ca}.bnp-i>div{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:10px 6px;border-bottom:1px solid #e6e2d9}.bnp-i b{display:block;font-size:14.5px}.bnp-i small{display:block;font-size:13px;color:#6b665e}.bnp-i em{flex:none;font-style:normal;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}.bnp-i .bnp-sum{background:#f6f4ee}.bnp-i .bnp-sum em{font-size:17px;font-weight:800}.bnp-s{padding:12px 6px;border-bottom:1px solid #e6e2d9}.bnp-t+.bnp-s{border-top:1px solid #d8d4ca}.bnp-s>b{display:block;font-size:14.5px;margin-bottom:4px}.bnp-s p{font-size:13.5px;line-height:1.7;color:#444;margin:0 0 5px}.bnp-s p b{color:#1b1b1b}.bnp-s .bnp-k{font-weight:700;color:#1b1b1b}.bnp-s .bnp-k b{color:#b4321f}.bnp-s .bnp-r{display:flex;justify-content:space-between;gap:12px;border-top:1px solid #eeebe3;padding:6px 0;margin:0}.bnp-s .bnp-r b{white-space:nowrap}.bnp-s ul{list-style:none}.bnp-s li{position:relative;padding-left:13px;margin:0 0 6px;font-size:13.5px;line-height:1.7;color:#444}.bnp-s li:before{content:"";position:absolute;left:2px;top:.75em;width:4px;height:4px;border-radius:50%;background:#8b857a}.bnp-ok p{color:#1e7a43;font-weight:600}.bnp details{border-bottom:1px solid #e6e2d9}.bnp summary{cursor:pointer;min-height:46px;padding:12px 6px;font-size:14px;font-weight:700;color:#4a4a4a}.bnp details .bnp-s:last-child{border-bottom:0}.bnp-f{margin:16px 6px 12px!important;font-size:13.5px;font-weight:700;color:#23308a!important}.bnp-x{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bnp-x>div{border:1px solid #d8d4ca;border-radius:10px;padding:9px 10px;min-height:118px;display:flex;flex-direction:column;justify-content:space-between;gap:4px}.bnp-x span{font-size:12.5px;color:#6b665e}.bnp-x span b{color:#1b1b1b}.bnp-x img{display:block;width:100%;height:62px;object-fit:contain;background:#fff}.bnp-x strong{text-align:center;font-size:14.5px;color:#1b1b1b}.bnp-x small{text-align:right;font-size:12px;color:#6b665e}.bnp-n{margin:12px 2px 0!important;font-size:12.5px;color:#6b665e!important}@media(max-width:480px){.bnp{padding:16px 14px}.bnp-g{grid-template-columns:1fr}}';document.head.appendChild(st)}
  var docs=Array.isArray(b.docs)?b.docs:[],its=Array.isArray(b.items)?b.items:[],pt=docs.indexOf('pt')>=0,tan=docs.length===1&&docs[0]!=='pt'&&docs[0]!=='membership',g=Array.isArray(b.guide)?b.guide:[];
  /* 약정 글을 묶음으로: 계약 내용(회원 정보) / 약관 / 회원이 확인한 항목 */
  var bl=String(b.terms||'').split(/\n{2,}/).filter(function(t){return t.trim()}).map(function(t){var a=t.split('\n');if(a[0]==='계약 내용'||/^성명: /.test(a[0]))return {h:'계약 내용',l:a};var hd=a.length>1&&a[0].length<44?a.shift():'';return {h:hd.replace(/^\[(.*)\]$/,'$1'),l:a,b:/^\[/.test(hd)}}),info={},memo=[],ck=[];
  bl=bl.filter(function(x){if(x.h==='계약 내용'){x.l.forEach(function(l){var m=l.match(/^([^:]{1,12}): (.+)$/);if(m)info[m[1]]=m[2];else if(/^(결제|기존|인포 수납)/.test(l))memo.push(l)});return false}if(x.h==='회원이 직접 확인한 항목'){ck=x.l;return false}return true});
  if(!ck.length&&Array.isArray(b.agreed))ck=b.agreed;
  var kv=function(rows){rows=rows.filter(function(r){return r[1]});return rows.length?'<div class="bnp-g">'+rows.map(function(r){return '<div><span>'+E(r[0])+'</span><b>'+E(r[1])+'</b></div>'}).join('')+'</div>':''},pick=function(k){return info[k]||''},gd={F:'여성',M:'남성'}[b.gender]||b.gender||pick('성별'),when=o.at||b.confirmed_at,day=when?new Date(when).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).replace(/\.$/,''):'';
  var line=function(l){var m=String(l).match(/^([^:]{2,22}): (.+)$/);return m&&l.indexOf('**')<0?'<b>'+E(m[1])+'</b> · '+E(m[2]):R(l)},sec=function(x,li){return '<div class="bnp-s">'+(x.h?'<b>'+E(x.h)+'</b>':'')+(li?'<ul>'+x.l.map(function(l){return '<li>'+line(l)+'</li>'}).join('')+'</ul>':x.l.map(function(l){return '<p>'+R(l)+'</p>'}).join(''))+'</div>'};
  var h='<article class="bnp"><div class="bnp-h"><div><strong>'+(pt?'베네피트니스 트레이닝 약정서':tan?'베네피트니스 이용 약정서':'베네피트니스 회원가입 계약서')+'</strong><small>'+(pt?'Personal Training Agreement':tan?'Service Agreement':'Membership Agreement')+'</small></div><i>'+(pt?({walk:'신규',intro:'소개',direct:'바로등록'}[b.flow]||'PT'):tan?'이용권':'회원권')+'</i></div>';
  h+='<div class="bnp-t">회원정보</div>'+kv([['성명',b.member||pick('성명')],['연락처',P(b.phone)||pick('휴대폰')],['생년월일',D(b.birthday)||D(pick('생년월일'))],['성별',gd],['직업',pick('직업')],['신장',pick('신장')],['체중',pick('체중')],['운동 목적',pick('운동 목적')],['희망 시간',pick('희망 요일·시간')]]);
  h+='<div class="bnp-t">약정내용</div><div class="bnp-i">'+its.map(function(i){var s=[[i.uses?E(i.uses)+'회':'',i.min?'회당 '+E(i.min)+'분':''].filter(Boolean).join(' · '),i.start?D(i.start)+(i.end?' ~ '+D(i.end):' 시작'):''].filter(Boolean).join('<br>');return '<div><div><b>'+E(i.name)+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'+(i.net!=null?'<em>'+W(i.net)+'</em>':'')+'</div>'}).join('')+(b.total!=null?'<div class="bnp-sum"><b>계약 금액</b><em>'+W(b.total)+'</em></div>':'')+'</div>'+kv([['계약일',day],['등록 사유',pick('등록 사유')],['상담 선생님',b.consultant],['수업 담당',pick('수업 담당')],['안내',pick('안내')]]);
  h+='<div class="bnp-t">약관 동의</div>';
  if(g.length){h+=g.map(function(x,i){return '<div class="bnp-s"><b>'+(i+1)+'. '+E(x.t)+'</b>'+(x.k?'<p class="bnp-k">'+R(x.k)+'</p>':'')+((x.l||[]).length?'<ul>'+x.l.map(function(l){return '<li>'+R(l)+'</li>'}).join('')+'</ul>':'')+(x.r||[]).map(function(r){return '<p class="bnp-r"><span>'+E(r[0])+'</span><b>'+E(r[1])+'</b></p>'}).join('')+(x.n?'<p style="margin-top:6px">'+E(x.n)+'</p>':'')+'</div>'}).join('');var cut=-1;bl.forEach(function(x,i){if(cut<0&&(x.h==='함께 확인한 안내'||(x.l.length===1&&!x.h&&x.l[0]==='함께 확인한 안내')))cut=i});if(cut>=0)bl=bl.slice(0,cut);if(bl.length)h+='<details><summary>약정서 원문 전체 보기</summary>'+bl.map(function(x){return sec(x,false)}).join('')+'</details>'}
  else h+=bl.map(function(x){return sec(x,x.b)}).join('');
  if(ck.length)h+='<div class="bnp-s bnp-ok"><b>회원이 확인하고 동의한 항목</b>'+ck.map(function(a){return '<p>✔ '+E(String(a).replace(/^✓\s*/,'').replace(/\*\*/g,'').replace(/^\[필수\]\s*/,''))+'</p>'}).join('')+'</div>';
  h+='<p class="bnp-f">회원은 위 내용을 확인하고 동의하여 서명하였습니다.</p><div class="bnp-x"><div><span>회원 · <b>'+E(b.member||'')+'</b></span>'+(o.sign&&/^data:image\/(png|jpeg);base64,/.test(o.sign)?'<img src="'+E(o.sign)+'" alt="회원 서명">':'<strong>서명 없음</strong>')+'<small>'+day+'</small></div><div><span>센터</span><strong>'+E(b.center||'베네피트니스 내포점')+'</strong><small>'+day+'</small></div></div>';
  if(memo.length)h+='<p class="bnp-n">'+memo.map(E).join('<br>')+'</p>';if(b.stage==='desk_before_payment')h+='<p class="bnp-n">결제 전에 확인하고 서명한 계약서예요. 결제 영수증은 결제 내역에서 확인해 주세요.</p>';
  return h+'</article>'}, ink:ink, ver: VER, docs: DOCS, pick: pick, html: html, bind: bind, text: text };
})();
