'use strict';
const $=id=>document.getElementById(id), prompts=window.PROMPTS;
const cats=['全部','備課與課程設計','英語教學','評量與學習支持','跨領域與探究','影片製作','Skill 與教師研習'];
let category='全部';
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node}
function status(id,message,error=false){const n=$(id);n.textContent=message;n.classList.toggle('error',error)}
function buildFilters(){const wrap=$('filters');wrap.replaceChildren();for(const c of cats){const b=el('button','filter',c);b.type='button';b.setAttribute('aria-pressed',String(c===category));b.addEventListener('click',()=>{category=c;buildFilters();renderCards()});wrap.append(b)}}
function renderCards(){const query=$('search').value.trim().toLowerCase();const filtered=prompts.filter(p=>(category==='全部'||p.category===category)&&[p.title,p.instructions,p.description,p.slug,p.category].some(v=>v.toLowerCase().includes(query)));const root=$('cards');root.replaceChildren();$('count').textContent=`${filtered.length} 組提示詞`;if(!filtered.length){root.append(el('p','empty','找不到符合條件的內容，請試試其他關鍵字。'));return}for(const p of filtered){const card=el('article','card');card.append(el('div','category',p.category),el('h3','',p.title),el('p','',p.description));const foot=el('div','foot');foot.append(el('small','',`範例 ${String(p.id).padStart(2,'0')}`));const btn=el('button','linkbtn','使用這個範例 →');btn.type='button';btn.addEventListener('click',()=>loadPrompt(p));foot.append(btn);card.append(foot);const quick=el('div','quick');const copy=el('button','quickbtn','複製提示詞');copy.type='button';copy.addEventListener('click',async()=>{const ok=await copyText(p.instructions,'editor-status');copy.textContent=ok?'已複製':'請手動複製';setTimeout(()=>copy.textContent='複製提示詞',2200)});const down=el('button','quickbtn','下載 SKILL.md');down.type='button';down.addEventListener('click',()=>{downloadText(p.rawMarkdown||markdown(p.slug,p.description,p.instructions));down.textContent='已開始下載';setTimeout(()=>down.textContent='下載 SKILL.md',2200)});quick.append(copy,down);if(p.geminiUrl){const gLink=el('a','quickbtn','Gemini 分享連結 ↗');gLink.href=p.geminiUrl;gLink.target='_blank';gLink.rel='noopener noreferrer';quick.append(gLink)}card.append(quick);root.append(card)}}
function loadPrompt(p){$('name').value=p.slug;$('desc').value=p.description;$('instructions').value=p.instructions;updatePreview();status('editor-status',`已帶入「${p.title}」，可修改後複製或下載。`);status('preview-status','');$('workspace').scrollIntoView({behavior:'smooth',block:'start'});$('name').focus({preventScroll:true})}
function validation(){const n=$('name').value.trim(),d=$('desc').value.trim(),i=$('instructions').value.trim();if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n)||n.length>64)return '名稱請使用小寫英文字母、數字及單一連字號，最多 64 字元。';if(!d||!i)return '請填寫用途與使用時機，以及指令內容。';return ''}
function markdown(name,desc,body){return `---\nname: ${name}\ndescription: ${JSON.stringify(desc)}\n---\n\n# ${name}\n\n${body}\n`}
function buildMarkdown(){return markdown($('name').value.trim(),$('desc').value.trim(),$('instructions').value.trim())}
function downloadText(text){const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='SKILL.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function updatePreview(){const any=['name','desc','instructions'].some(id=>$(id).value.trim());$('preview').textContent=any?buildMarkdown():'填寫左側欄位，即可預覽 SKILL.md。';status('preview-status','')}
async function copyText(text,target){if(!text.trim()){status(target,'請先輸入或選擇內容。',true);return}try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text)}else{const temp=document.createElement('textarea');temp.value=text;temp.style.position='fixed';temp.style.opacity='0';document.body.append(temp);temp.select();const ok=document.execCommand('copy');temp.remove();if(!ok)throw Error('copy')}status(target,'已複製到剪貼簿。');return true}catch(e){status(target,'無法自動複製，請選取文字後手動複製。',true);return false}}
function validForExport(){const err=validation();if(err){status('preview-status',err,true);return false}return true}
$('search').addEventListener('input',renderCards);for(const id of ['name','desc','instructions'])$(id).addEventListener('input',updatePreview);
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText($(b.dataset.copy).value,'editor-status')));
$('copy-all').addEventListener('click',()=>copyText(`技能名稱：${$('name').value}\n\n用途與使用時機：\n${$('desc').value}\n\nGem 原始指令／提示詞：\n${$('instructions').value}`,'editor-status'));
$('copy-md').addEventListener('click',()=>{if(validForExport())copyText(buildMarkdown(),'preview-status')});
$('download').addEventListener('click',()=>{if(!validForExport())return;downloadText(buildMarkdown());status('preview-status','已開始下載 SKILL.md。')});
$('clear').addEventListener('click',()=>{for(const id of ['name','desc','instructions'])$(id).value='';updatePreview();status('editor-status','已清空欄位。');$('name').focus()});
buildFilters();renderCards();

// External skills link to the authoritative folder, including any supporting files.
const externalSkills=window.EXTERNAL_SKILLS;
let externalLimit=24;
const categorySelect=$('external-category');
for(const name of [...new Set(externalSkills.map(skill=>skill.category))].sort((a,b)=>a.localeCompare(b,'zh-Hant'))){const option=el('option','',name);option.value=name;categorySelect.append(option)}
function renderExternal(){
 const query=$('external-search').value.trim().toLowerCase();
 const source=$('external-source').value, category=categorySelect.value;
 const found=externalSkills.filter(skill=>(!source||skill.source===source)&&(!category||skill.category===category)&&[skill.title,skill.slug,skill.description,skill.category,...skill.tags].some(value=>value.toLowerCase().includes(query)));
 $('external-count').textContent=`${found.length} 個技能`;
 const root=$('external-cards');root.replaceChildren();
 if(!found.length)root.append(el('p','empty','找不到符合條件的技能，請試試其他關鍵字或篩選條件。'));
 for(const skill of found.slice(0,externalLimit)){const card=el('article','card');card.append(el('div','category',`${skill.source} · ${skill.category}`),el('h3','',skill.title),el('small','',skill.slug),el('p','',skill.description));const foot=el('div','foot');const link=el('a','linkbtn','查看完整技能 →');link.href=skill.url;link.target='_blank';link.rel='noopener noreferrer';foot.append(link);card.append(foot);const guide=el('a','linkbtn','中文索引與範例 ↗');guide.href='https://clas0429.github.io/web/';guide.target='_blank';guide.rel='noopener noreferrer';card.append(guide);root.append(card)}
 $('external-more').hidden=found.length<=externalLimit;
}
for(const id of ['external-search','external-source','external-category'])$(id).addEventListener(id==='external-search'?'input':'change',()=>{externalLimit=24;renderExternal()});
$('external-more').addEventListener('click',()=>{externalLimit+=24;renderExternal()});
renderExternal();
