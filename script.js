const details = {
  veselka:{icon:'🎨',title:'Студія образотворчого мистецтва «Веселка»',text:'Простір для тих, хто любить малювати, експериментувати з кольором і втілювати власні ідеї у творчих роботах.',items:['розвиток фантазії та образного мислення','основи малюнка, кольору й композиції','участь у виставках і творчих конкурсах']},
  tourism:{icon:'⛺',title:'Спортивний туризм',text:'Напрям для активних та допитливих. Заняття поєднують рух, навички командної взаємодії та любов до рідного краю.',items:['туристські навички й орієнтування','смуги перешкод та спортивні змагання','краєзнавчі мандрівки й командна робота']},
  dance:{icon:'♬',title:'Хореографічний напрям',text:'Танець допомагає відчути музику, розвинути координацію та впевнено проявити себе на сцені.',items:['ритм, пластика й сценічна культура','постановка танцювальних номерів','виступи на подіях громади']},
  craft:{icon:'✂',title:'Декоративно-ужиткова творчість',text:'Тут народжуються красиві речі, створені власноруч: від перших творчих спроб до завершених авторських робіт.',items:['традиційні й сучасні творчі техніки','робота з різними матеріалами','виставки та тематичні творчі проєкти']}
};
const dialog=document.querySelector('#club-dialog'), content=document.querySelector('#dialog-content');
document.querySelectorAll('[data-club]').forEach(button=>button.addEventListener('click',()=>{const d=details[button.dataset.club];content.innerHTML=`<div class="dialog-icon">${d.icon}</div><h2>${d.title}</h2><p>${d.text}</p><h3>На заняттях:</h3><ul>${d.items.map(i=>`<li>${i}</li>`).join('')}</ul><a class="button button-primary" href="#enroll" onclick="document.querySelector('#club-dialog').close()">Залишити заявку →</a>`;dialog.showModal()}));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.querySelector('.nav');nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));
document.querySelector('#enroll-form').addEventListener('submit',e=>{e.preventDefault();e.target.reset();const toast=document.querySelector('#toast');toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),4000)});
document.querySelector('#year').textContent=new Date().getFullYear();
