var INDEX = [{"t": "Все предметы", "u": "items.html", "s": "все предметы"}, {"t": "Дерево", "u": "item-wood.html", "s": "дерево wood"}, {"t": "Палка", "u": "item-stick.html", "s": "палка stick"}, {"t": "Камень", "u": "item-stone.html", "s": "камень stone"}, {"t": "Доски", "u": "item-planks.html", "s": "доски planks"}, {"t": "Железная руда", "u": "item-iron_ore.html", "s": "железная руда iron_ore"}, {"t": "Железный слиток", "u": "item-iron_ingot.html", "s": "железный слиток iron_ingot"}, {"t": "Пшеница", "u": "item-wheat.html", "s": "пшеница wheat"}, {"t": "Семена пшеницы", "u": "item-wheat_seed.html", "s": "семена пшеницы wheat_seed"}, {"t": "Топор", "u": "item-axe.html", "s": "топор axe"}, {"t": "Кирка", "u": "item-pick.html", "s": "кирка pick"}, {"t": "Мотыга", "u": "item-hoe.html", "s": "мотыга hoe"}, {"t": "Лопата", "u": "item-shovel.html", "s": "лопата shovel"}, {"t": "Молот", "u": "item-hammer.html", "s": "молот hammer"}, {"t": "Удочка", "u": "item-fishing_rod.html", "s": "удочка fishing_rod"}, {"t": "Меч", "u": "item-sword.html", "s": "меч sword"}, {"t": "Лук", "u": "item-bow.html", "s": "лук bow"}, {"t": "Стрела", "u": "item-arrow.html", "s": "стрела arrow"}, {"t": "Лагерь", "u": "item-camp.html", "s": "лагерь camp"}, {"t": "Печь", "u": "item-furnace.html", "s": "печь furnace"}, {"t": "Верстак", "u": "item-workbench.html", "s": "верстак workbench"}, {"t": "Атлас Валло", "u": "index.html", "s": "атлас валло"}, {"t": "Башни", "u": "towers.html", "s": "башни"}, {"t": "Приборы Валло", "u": "vallo.html", "s": "приборы валло"}, {"t": "Мир", "u": "world.html", "s": "мир"}];
(function(){
  var q=document.getElementById('q'), box=document.getElementById('results');
  if(!q) return;
  var idx=INDEX;
  q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase();
    box.innerHTML='';
    if(v.length<2) return;
    idx.filter(function(e){return e.s.indexOf(v)>=0}).slice(0,12).forEach(function(e){
      var a=document.createElement('a');
      a.className='item res'; a.href=e.u;
      a.innerHTML='<span class="dot"></span>'+e.t;
      box.appendChild(a);
    });
  });
})();
