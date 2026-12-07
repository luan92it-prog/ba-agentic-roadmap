import { bankingEntries } from './banking-content.js';
const clean = text => String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const english = {
 'lending-general':'Lending is the loan journey: understanding the need and selecting a product, applying, assessing the application, disbursing funds, and managing the loan.\n\nWould you like an overview or a particular loan product family?',
 'lending-flow':'The general lending lifecycle has six stages:\n\n1. Initiate the loan application.\n2. Assess the loan and any collateral.\n3. Make the lending decision.\n4. Complete the agreement and disburse funds.\n5. Manage the loan and repayments.\n6. Resolve, settle or close the loan.\n\nThis is a high-level lifecycle. Subsequent steps depend on the outcome of each stage.',
 'lending-personal':'This family includes personal, consumer and installment loans. The borrowing need and repayment capacity are considered at a general level.',
 'lending-secured':'Secured lending includes home loans, vehicle loans and other loans backed by collateral. The journey includes collateral-related considerations.',
 'lending-facility':'This family focuses on credit provided through a facility, including overdrafts and revolving credit lines.',
 'lending-changes':'This family concerns refinancing, top-ups or changes to an existing loan. Guidance here remains general.'
};
const words={en:{segments:['Retail Banking','Business Banking','Payments'],journeys:['Customer Onboarding','Lending','Cards'],options:['Lending overview','General lending flow','Personal / consumer loans','Secured lending','Overdraft / credit facility','Existing loan changes'],restart:'Change banking area',limit:'This topic does not yet have an approved customer summary in the available Knowledge Hub package. I can help you explore the published Lending overview, or choose another banking area.',ask:'Which banking area would you like to explore?',retail:'Which retail banking journey would you like to learn about?',lending:'Would you like a Lending overview, the general flow, or a particular product family?',welcome:'Welcome to Datum Consulting. What banking journey would you like to explore?'},vi:{segments:['General Retail Ecosystem','Business Banking','Payments'],journeys:['Customer Onboarding','Lending','Cards'],options:['Tổng quan Lending','Luồng tổng quan Lending','Vay cá nhân / tiêu dùng','Vay có tài sản bảo đảm','Thấu chi / hạn mức tín dụng','Điều chỉnh khoản vay hiện có'],restart:'Đổi nhóm khách hàng',limit:'Nội dung này chưa có bản tóm tắt được duyệt cho khách hàng trong gói Knowledge Hub hiện có. Tôi có thể hỗ trợ tổng quan Lending đã được xuất bản, hoặc bạn có thể chọn nhóm nhu cầu khác.',ask:'Bạn muốn tìm hiểu theo nhóm khách hàng nào?',retail:'Bạn muốn tìm hiểu journey nào trong nhóm Retail Banking?',lending:'Bạn muốn tìm hiểu tổng quan Lending, luồng tổng quan hay nhóm sản phẩm nào?',welcome:'Welcome to Datum Consulting, tôi là trợ lý hỗ trợ tư vấn các giải pháp Banking. Bạn cần hỗ trợ vấn đề gì hôm nay?'}};
const segmentIds=['retail','business','payments'],journeyIds=['onboarding','lending','cards'],entryIds=['lending-general','lending-flow','lending-personal','lending-secured','lending-facility','lending-changes'];
const segmentAliases=[['retail banking','general retail ecosystem','retail','ca nhan'],['business banking','sme','enterprise','doanh nghiep'],['payments','payment','thanh toan']];
const journeyAliases=[['customer onboarding','onboarding','casa onboarding'],['lending','cho vay','vay'],['cards','card','the']];
const choice=(id,label)=>({id,label});
export function welcomeBanking(language='en'){const w=words[language]||words.en;return {answer:w.welcome,choices:segmentIds.map((id,i)=>choice(id,w.segments[i])),sources:[],context:{},mode:'reference'};}
export function respondBanking(message,context={},language='en'){
 const lang=language==='vi'?'vi':'en',w=words[lang],query=clean(message);
 const state={};if(segmentIds.includes(context?.segment))state.segment=context.segment;if(journeyIds.includes(context?.journey)&&state.segment==='retail')state.journey=context.journey;
 const restart=choice('restart',w.restart),areaChoices=segmentIds.map((id,i)=>choice(id,w.segments[i]));
 const loanChoices=entryIds.map((id,i)=>choice(id,w.options[i]));
 const result=(answer,choices,sources=[])=>({answer,choices,sources,context:state,mode:'reference'});
 if(['restart','new conversation','bat dau lai','change banking area','doi nhom khach hang'].includes(query))return welcomeBanking(lang);
 const segmentIndex=segmentAliases.findIndex(group=>group.includes(query));
 if(segmentIndex!==-1){state.segment=segmentIds[segmentIndex];delete state.journey;if(state.segment==='retail')return result(w.retail,journeyIds.map((id,i)=>choice(id,w.journeys[i])));return result(w.limit,[choice('retail',w.segments[0]),restart]);}
 const journeyIndex=journeyAliases.findIndex(group=>group.includes(query));
 if(journeyIndex!==-1){state.segment='retail';state.journey=journeyIds[journeyIndex];if(state.journey==='lending')return result(w.lending,[...loanChoices,restart]);return result(w.limit,[choice('lending','Lending'),restart]);}
 const aliases=[['lending overview','tong quan lending','lending la gi'],['general lending flow','lending flow','overall flow','luong tong quan','quy trinh cho vay tong quan','luong tong quan lending','tong quan luong cho vay'],['personal consumer loans','vay ca nhan tieu dung'],['secured lending','vay co tai san bao dam'],['overdraft credit facility','thau chi han muc tin dung'],['existing loan changes','dieu chinh khoan vay hien co']];
 let entry=bankingEntries.find(item=>item.questions.some(question=>clean(question)===query));
 if(!entry){const index=aliases.findIndex(group=>group.includes(query));if(index!==-1)entry=bankingEntries.find(item=>item.id===entryIds[index]);}
 if(entry){state.segment='retail';state.journey='lending';return result(lang==='vi'?entry.summary:english[entry.id],[...loanChoices.filter(c=>c.id!==entry.id),restart],[{title:entry.source.title,version:entry.source.version,url:entry.source.url}]);}
 if(!state.segment)return result(w.ask,areaChoices);
 if(state.segment==='retail'&&!state.journey)return result(w.retail,journeyIds.map((id,i)=>choice(id,w.journeys[i])));
 return result(w.limit,state.journey==='lending'?[...loanChoices,restart]:[choice('lending','Lending'),restart]);
}
