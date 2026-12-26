(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var hoje=new Date();
qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje.getDay())r.className="hoje"});
var f=q("#marcar");
if(f){
 var iso=hoje.getFullYear()+"-"+("0"+(hoje.getMonth()+1)).slice(-2)+"-"+("0"+hoje.getDate()).slice(-2);
 f.dia.min=iso;
 var tipo=function(){return q("input[name=tipo]:checked",f).value};
 var mostra=function(){var c=tipo()==="cão";q(".so-cao",f).hidden=!c;q("#d-peso").hidden=!(c&&f.peso.value==="mais de 25 kg")};
 f.addEventListener("change",mostra);mostra();
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var ver={
  nome:function(){return erro(f.nome,f.nome.value.trim()?"":"Escreva o seu nome.")},
  animal:function(){return erro(f.animal,f.animal.value.trim()?"":"Escreva o nome do animal.")},
  servico:function(){return erro(f.servico,f.servico.value?"":"Escolha uma opção.")},
  dia:function(){var v=f.dia.value;if(!v)return erro(f.dia,"");if(v<iso)return erro(f.dia,"Escolha um dia a partir de hoje.");var s=new Date(v+"T12:00").getDay();return erro(f.dia,s===5?"Fecho à sexta. Escolha outro dia.":s===0?"Fecho ao domingo. Escolha outro dia.":"")},
  para:function(){return erro(f.para,f.para.checked?"":"Preciso desta confirmação antes de marcar.")}};
 var campos=["nome","animal","servico","dia","para"];
 campos.forEach(function(k){f[k].addEventListener("change",ver[k])});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=campos.filter(function(k){return !ver[k]()});if(mau.length){f[mau[0]].focus();return}
  var c=tipo()==="cão",l=["Olá, Patty! Chamo-me "+f.nome.value.trim()+" e queria marcar para "+f.animal.value.trim()+" ("+tipo()+")."];
  l.push("Serviço: "+f.servico.value);
  if(f.raca.value.trim())l.push("Raça: "+f.raca.value.trim());
  if(c&&f.peso.value)l.push("Peso: "+f.peso.value);
  l.push("Pelo: "+f.pelo.value);
  if(f.dia.value)l.push("Dia preferido: "+f.dia.value.split("-").reverse().join("/"));
  l.push("Está desparasitado.");
  var u="https://wa.me/351933575136?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, escreva-me para o 933\u00a0575\u00a0136.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Patty Serviços de Tosquias e Banhos";i.src="https://www.google.com/maps?q=41.1656474,-8.3119035&hl=pt-PT&z=16&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
