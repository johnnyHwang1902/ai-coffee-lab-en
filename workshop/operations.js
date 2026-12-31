

function assert(t){if(!t)throw Error('Check quantities, prices and shift time')}assert.equal=(a,b)=>assert(a===b)
// Money is integer US cents. Times are seconds.
const base={
 hours:[30,54,40,25,32,24,19,16],factor:1,
 wage:2000,bar:2100,extraPay:2000,fixed:13400,
 prices:[400,450,600,550],cost:[60,70,20,250],
 durations:[55,65,95],overlap:15,assist:20,register:42,bag:12,
 low:180,high:600,attach:0.32,budget:150,spread:100,
 feeBps:260,feeFlat:15,days:[.90,.91,1,1,1.09,1.15,.95]
};
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function conditions(d,p=base){
 const w=(d-1)%7, rain=[8,19].includes(d), market=[12,26].includes(d);
 return {scale:p.days[w]*(rain?.72:market?1.33:1),weather:days[w]+(rain?' · Rain':market?' · Street market':' · Regular')};
}

function traffic(seed,factor=1,p=base){
 let n=seed;
 const rand=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
 const int=(a,b)=>a+Math.floor(rand()*(b-a+1));
 const guests=[];
 // Fixed pool keyed by hour and potential guest. Nested volume sweeps preserve individual marks.
 for(const [hr,mean] of p.hours.entries()){
  n=(seed+Math.imul(0x9e3779b9,hr))>>>0;
  const count=Math.round(mean*factor*p.factor*(.79+.42*rand()));
  const cap=i=>Math.max(0,p.prices[i]+p.budget+Math.round((rand()+rand()+rand()-1.5)*2*p.spread));
  for(let j=0;j<count;j++){
   const r=rand(),item=r<.12?0:r<.46?1:2;
   guests.push({arrival:hr*3600+int(0,3599),item,budget:cap(item),patience:int(p.low,p.high),pastry:rand()<p.attach,pastryBudget:cap(3),register:int(p.register-10,p.register+10),extra:int(-6,12)});
  }
 }
 guests.sort((a,b)=>a.arrival-b.arrival).forEach((v,i)=>v.id=i+1);
 return guests
}

const items=['Espresso','Americano','Latte','Croissant'];
function simulate(d,G,prior={cash:1000000,kept:[0,0,0,0]},p=base){
 const price=[d.espresso,d.americano,d.latte,d.croissant],lots=[d.beans,d.milk,d.cups,d.trays];
 for(const [i,c] of price.entries()){let v=c-p.prices[i];assert(Number.isInteger(c)&&v%25===0&&v>=-50&&v<=100)}
 lots.forEach((n,i)=>assert(Number.isInteger(n)&&n>=[0,0,0,0][i]&&n<=[20,50,10,40][i]));
 assert([0,8,9,10,11,12,13].includes(d.helper));
 const purchase=lots.map((n,i)=>n*[25,10,50,6][i]),stock=purchase.map((x,i)=>x+prior.kept[i]),initial=[...stock],cost=p.cost;
 const val=A=>A.reduce((s,n,i)=>s+n*cost[i],0);
 const buy=val(purchase),carry=val(prior.kept),regular=Math.round((p.wage+p.bar)*8.5),labor=regular+(d.helper?p.extraPay*3:0),fixed=p.fixed,opening=prior.cash;
 const on=t=>!!d.helper&&t>=(d.helper-8)*3600&&t<(d.helper-5)*3600;
 let till=0,machine=0,fees=0,lastReady=0,revenue=0,count=[0,0,0,0],registerSec=0,brewSec=0;
 const ledger=[],orders=[];
 let cash=opening;
 function post(t,label,value,id=0){cash+=value;assert(cash>=0);ledger.push({t,label,value,cash,id})}
 post(-900,'Stock',-buy);
 for(const guest of G){
  const {arrival:a,id,item:i,budget,patience,pastry,pastryBudget}=guest;
  const r={...guest,amount:0};orders.push(r);
  function reject(why){Object.assign(r,{reason:why,exit:a+19})}
  if(budget<price[i]){reject('Over budget');continue}
  if(!stock[0]||!stock[2]||(i===2&&!stock[1])){reject('Sold out');continue}
  const add=pastry&&pastryBudget>=price[3]&&stock[3]>0;
  const start=Math.max(till,a+12),pay=start+guest.register+(add&&!on(start)?p.bag:0);
  const brew=Math.max(pay,machine),work=p.durations[i]+guest.extra-(on(brew)?p.assist:0),ready=brew+work;
  if(ready-a>patience){reject('Long wait');continue}
  assert(ready<29700);
  assert(ready>=lastReady && work>=25);
  till=pay;machine=ready-Math.min(p.overlap,work-25);registerSec+=pay-start;brewSec+=ready-Math.max(brew,lastReady);lastReady=ready;
  const amount=price[i]+(add?price[3]:0);
  count[i]++;stock[0]--;stock[2]--;if(i===2)stock[1]--;
  if(add){count[3]++;stock[3]--}
  revenue+=amount;fees+=Math.round(amount*p.feeBps/10000)+p.feeFlat;
  Object.assign(r,{add,start,pay,brew,ready,exit:ready+16,amount,remaining:[...stock],assisted:on(brew)});
  post(pay,items[i]+(add?' +Croissant':''),amount,id)
 }
 post(29700,'Card fees',-fees);post(29700,'Core staff',-regular);if(d.helper)post(29700,'Extra shift',-p.extraPay*3);post(29700,'Rent and utilities',-fixed);
 const sold=orders.filter(o=>o.amount),wasteQty=[0,stock[1]%10,0,stock[3]],kept=stock.map((v,i)=>v-wasteQty[i]);
 const waste=val(wasteQty),inventory=val(kept),cogs=carry+buy-val(stock),profit=cash+inventory-opening-carry;
 assert.equal(profit,revenue-cogs-waste-labor-fixed-fees);
 assert.equal(sold.length,initial[0]-stock[0]);assert.equal(count[2],initial[1]-stock[1]);
 assert.equal(revenue,count.reduce((sum,v,i)=>sum+price[i]*v,0));
 return {fees,carry,purchase,d,orders,ledger,initial,stock,wasteQty,kept,cost,price,count,registerSec,brewSec,buy,labor,fixed,opening,cash,inventory,revenue,waste,cogs,profit,served:sold.length,missed:G.length-sold.length,avg:Math.round(sold.reduce((a,r)=>a+r.ready-r.arrival,0)/(sold.length||1))}
}
