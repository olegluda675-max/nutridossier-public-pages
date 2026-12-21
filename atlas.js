'use strict';
const atlas={"stages":[{"id":"intake","title":"Заявка и границы проверки","short":"Что именно хотим подтвердить?","parameters":"Точный продукт, версия рецептуры, партия, упаковка, порция, предполагаемая категория, формулировка на этикетке, перечень документов.","team":"Координатор НутриДосье и заявитель — юридическое лицо. Координатор не подтверждает свойства продукта.","evidence":"Карточка продукта по GTIN, карточка партии, проект этикетки и документ о соответствии, если он применим.","document":"Паспорт заявки и карта обязательных этапов","gate":"Неизвестны партия, состав или проверяемая формулировка: досье не поступает на следующий этап."},{"id":"desk","title":"Кабинетная экспертиза","short":"Можно ли принять имеющиеся данные?","parameters":"Состав, единицы измерения, содержание на порцию, сопоставимость проб, актуальность метода, сведения о происхождении и применимости представленных протоколов.","team":"Координатор и профильный эксперт по категории; по составу и технологии могут подключаться лаборатория РЭУ им. Г. В. Плеханова и эксперты ВГУИТ.","evidence":"Рецептура, спецификации, существующие лабораторные протоколы, документы по образцу. Эксперт может принять пригодный протокол по соответствующей партии либо запросить новые измерения.","document":"Экспертное заключение по функциональным свойствам","gate":"Протокол от другой партии или непригодный метод не подтверждает текущий продукт."},{"id":"audit","title":"Производство и прослеживаемость","short":"Связана ли проба с нужной линией и партией?","parameters":"Входной контроль сырья, технологическая схема, критические точки, журнал выпуска, отбор и маркировка пробы, связь партии с документами и условиями хранения.","team":"К работе добавляются технолог-аудитор и специалист по отбору проб при необходимости. В публичном паспорте отражаются только сведения о продукте, организации и результатах экспертизы.","evidence":"Документы по партии и прослеживаемости, проверка на площадке по согласованной программе, когда без неё нельзя установить соответствие.","document":"Акт отбора проб и методического аудита","gate":"Разрыв прослеживаемости или критическое несоответствие блокирует положительное решение."},{"id":"lab","title":"Состав и безопасность","short":"Что показали измерения готового продукта?","parameters":"Целевой компонент, нутриенты на 100 г и на порцию, показатели безопасности по категории, метод, единицы, предел измерения или неопределённость при применимости.","team":"Испытательная лаборатория с подходящей областью работ; профильные эксперты помогают выбрать и оценить методики. Обязательные процедуры подтверждения соответствия не заменяются.","evidence":"Пригодный ранее выполненный протокол по нужной партии и методу или новые измерения.","document":"Выписка из протокола лабораторных испытаний","gate":"Несовпадение методов, значений или единиц не округляется до положительного результата."},{"id":"stability","title":"Технология и стабильность","short":"Сохраняется ли свойство до употребления?","parameters":"Обработка и температура, варка или разогрев, материал упаковки, срок и режим хранения, изменение заявленного параметра до и после обработки.","team":"Технолог и выбранная испытательная лаборатория по программе работ.","evidence":"Согласованная программа контрольных точек и сравнимые измерения до и после воздействий; применимость выводов ограничена проверенными режимами.","document":"Отчёт о технологической воспроизводимости и стабильности свойства","gate":"Если технология, упаковка или срок годности меняются, прежнее заключение не переносится автоматически."},{"id":"science","title":"Научная оценка эффекта","short":"Применимы ли данные к этому продукту и заявлению?","parameters":"Характер эффекта, целевая группа, доза или порция, сопоставимость продукта и условий, качество исследований и совокупность доказательств.","team":"Профильный научный эксперт и эксперт по маркировке. Исследования с участием людей ведутся отдельно, в НутриПротоколе.","evidence":"Работы по тому же продукту или обоснование переноса данных, литературный обзор и запланированный анализ. Механизм в лаборатории не подменяет наблюдения у людей.","document":"Научно-экспертное заключение и решение о необходимости клинического этапа","gate":"Если имеющиеся данные не отвечают на вопрос, эффект не включается без дополнительного исследования."},{"id":"board","title":"Решение и реестр НутриДосье","short":"Что именно подтверждено и на какой срок?","parameters":"Выполненные этапы, версии документов, перечень доказанных характеристик, ограничения, срок, условия переоценки, основания приостановки и отзыва.","team":"Экспертная комиссия НутриДосье рассматривает материалы и формулировку вывода. Коммерческий доступ к платформе оформляется коротким лицензионным договором.","evidence":"Полный комплект по маршруту. Заинтересованные лица не принимают решение по своему продукту.","document":"Удостоверение добровольной верификации функционального продукта либо мотивированный отказ","gate":"Удостоверение возможно только после прохождения всех применимых этапов и положительного решения. Оплата не гарантирует выдачу."}],"routes":{"composition":{"label":"Состав и пищевая ценность","description":"Количественно подтвердить показатель готового продукта. Для сохранения показателя при обработке или хранении нужен отдельный маршрут.","list":["intake","desk","audit","lab","board"]},"process":{"label":"Стабильность и технология","description":"Проверить, сохраняется ли заявленный показатель после обработки, приготовления или хранения.","list":["intake","desk","audit","lab","stability","board"]},"health":{"label":"Заявление о пользе для здоровья","description":"Оцениваем имеющиеся доказательства по продукту. Если нужно новое исследование с участием людей, оно выносится в НутриПротокол и рассчитывается отдельно.","list":["intake","desk","audit","lab","stability","science","board"]}}};
const products=[
 ['bar','Батончики','Протеиновые и злаковые','Белок, пищевые волокна и сахара на порцию; корректность формулировки на этикетке.'],
 ['bread','Хлеб и выпечка','Хлеб, хлебцы, выпечка','Пищевые волокна, белок или обогащающий компонент; сохранение показателя после выпечки и хранения.'],
 ['dairy','Молочные продукты','Йогурты, напитки, десерты','Белок, кальций или витамины; жизнеспособность заявленных культур, если это входит в область проверки.'],
 ['chocolate','Шоколад и сладости','Шоколад, конфеты, десерты','Содержание сахаров и пищевых волокон; условия сравнительного заявления о снижении сахара.'],
 ['drink','Напитки','Безалкогольные, в том числе обогащённые','Доля заявленного компонента и его стабильность после обработки и до конца срока хранения.'],
 ['cereal','Крупы и завтраки','Каши, гранола, готовые завтраки','Пищевые волокна, витамины или минералы; показатель до и после приготовления, если он заявлен для готовой порции.'],
 ['snack','Снеки','Ореховые, бобовые, зерновые','Белок, пищевые волокна или соль в готовом продукте; проверка порции и заявленного отличия.'],
 ['meal','Готовые блюда','Порционные блюда и смеси','Пищевая ценность порции и стабильность показателя после хранения и разогрева.']
];
const place=[[65,322],[233,306],[444,265],[322,227],[151,192],[303,148],[386,108],[461,55]];
const track=id=>Object.hasOwn(atlas.routes,id)?atlas.routes[id]:atlas.routes.composition;
function trail(route){return track(route).list.slice();}
const statusLabels={pass:'Подтверждено',review:'Нужны сведения',fail:'Не подтверждено',pending:'Ещё не оценено'};
function diplomaStates(length,stage,scenario){
 if(scenario==='passed')return Array.from({length},(_,i)=>i<=stage?'pass':'pending');
 const cutoff=Math.min(stage,Math.max(0,length-2));
 return Array.from({length},(_,i)=>i<cutoff?'pass':i===cutoff?(scenario==='failed'?'fail':'review'):'pending');
}
const stageDocument={intake:'certificate',desk:'expert',audit:'sampling',lab:'lab',stability:'lab',science:'expert',board:'certificate'};
if(typeof module==='object')module.exports={atlas,products,place,trail,diplomaStates,stageDocument};
if(typeof document!=='undefined')(()=>{
 const $=id=>document.getElementById(id);
 const el=(tag,text,cl)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cl)e.className=cl;return e;};
 const radios=[...document.querySelectorAll('input[name=track]')];
 let route='composition', category='bread', selected=0;
 const cat=()=>products.find(p=>p[0]===category);
 function renderProducts(){
  $('products-list').replaceChildren(...products.map(p=>{
   const b=el('button');b.type='button';b.dataset.category=p[0];b.setAttribute('aria-pressed',String(category===p[0]));b.append(el('span',p[2]),el('strong',p[1]));
   b.onclick=()=>{category=p[0];renderProducts();render();$('products-list').querySelector('[data-category="'+category+'"]')?.focus();};return b;
  }));
  const next=el('a','К маршруту проверки','button minor');next.href='#route-map';
  $('product-note').replaceChildren(el('strong',cat()[1]),el('p',cat()[3]),next);
 }
 const marker=(i,title,graphic)=>{
  const b=el('button',graphic?String(i+1):String(i+1).padStart(2,'0')+' '+title,graphic?'map-point'+(i<selected?' seen':''):'');
  b.type='button';b.dataset.stage=String(i);b.setAttribute('aria-pressed',String(i===selected));b.setAttribute('aria-label','Этап '+(i+1)+': '+title);
  b.onclick=()=>{selected=i;render();$(graphic?'map-points':'stage-list').querySelector('[data-stage="'+i+'"]')?.focus();};return b;
 };
 function render(){
  const ids=trail(route);
  if(selected>=ids.length)selected=ids.length-1;
  const steps=ids.map(id=>atlas.stages.find(s=>s.id===id));const stage=steps[selected];
  const locations=place.slice(0,steps.length-1).concat([place.at(-1)]);
  $('map-progress').textContent='Этап '+(selected+1)+' из '+steps.length;
  $('route-base').setAttribute('points',locations.map(x=>x.join(',')).join(' '));$('route-active').setAttribute('points',locations.slice(0,Math.max(1,selected+1)).map(x=>x.join(',')).join(' '));
  $('map-points').replaceChildren(...steps.map((s,i)=>{const b=marker(i,s.title,true);b.style.setProperty('--x',100*locations[i][0]/600+'%');b.style.setProperty('--y',100*locations[i][1]/400+'%');return b;}));
  $('stage-list').replaceChildren(...steps.map((s,i)=>marker(i,s.title,false)));
  $('stage-kicker').textContent=cat()[1]+' · '+$('map-progress').textContent;
  $('stage-heading').textContent=stage.title;
  $('stage-focus').textContent=stage.short;
  $('stage-details').replaceChildren(...[['Что смотрим',stage.parameters],['Кто участвует',stage.team],['Доказательства',stage.evidence],['Документ',stage.document],['Когда не идём дальше',stage.gate]].flatMap(([a,b])=>[el('dt',a),el('dd',b)]));
  if(stage.id==='science'){
   const d=el('dd'),a=el('a','Перейти в отдельный НутриПротокол');a.href='https://xn--o1aaem.com/nutriprotocol/#stages';a.rel='noreferrer';d.append(a);$('stage-details').append(el('dt','Связанный ресурс'),d);
  }
  $('prev').disabled=selected===0;$('next').disabled=selected===steps.length-1;
  $('go-cert').textContent='Открыть бланк этапа';
  $('go-cert').dataset.doc=stageDocument[stage.id]||'certificate';
 }
 $('go-cert').addEventListener('click',e=>{
  e.preventDefault();
  const doc=$('go-cert').dataset.doc||'certificate';
  if(window.NDPassport) window.NDPassport.openStageDocument(doc);
  else location.hash='#passport';
 });
 radios.forEach(n=>n.addEventListener('change',()=>{if(n.checked){route=n.value;selected=0;render();}}));
 $('prev').addEventListener('click',()=>{if(selected>0){selected--;render();}});
 $('next').addEventListener('click',()=>{if(selected<trail(route).length-1){selected++;render();}});
 renderProducts();render();
})();
