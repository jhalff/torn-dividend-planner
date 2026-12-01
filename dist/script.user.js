// ==UserScript==
// @name         TORN Dividend Planner
// @namespace    https://github.com/jhalff/torn-dividend-planner
// @version      1.4.4
// @description  Build and manage TORN stock dividend combinations
// @author       Draxeth
// @match        https://www.torn.com/page.php*
// @include      https://www.torn.com/page.php?sid=stocks*
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/jhalff/torn-dividend-planner/main/script.user.js
// @downloadURL  https://raw.githubusercontent.com/jhalff/torn-dividend-planner/main/script.user.js
// @supportURL   https://github.com/jhalff/torn-dividend-planner/issues
// @grant        none
// ==/UserScript==

(function(){var e={THS:{benefit:`1x Box of Medical Supplies`,shares:15e4,payoutCycle:7,incrementShares:3e5},WSU:{benefit:`10% education course time reduction`,shares:1e6,payoutCycle:7,incrementShares:null},TCT:{benefit:`$1,000,000`,shares:1e5,payoutCycle:31,incrementShares:2e5},IST:{benefit:`Free education courses`,shares:1e5,payoutCycle:7,incrementShares:null},TCI:{benefit:`10% bank interest bonus`,shares:15e5,payoutCycle:7,incrementShares:15e5},FHG:{benefit:`1x Feathery Hotel Coupon`,shares:2e6,payoutCycle:7,incrementShares:2e6},MCS:{benefit:`100 energy`,shares:35e4,payoutCycle:7,incrementShares:35e4},WLT:{benefit:`Private jet access`,shares:9e6,payoutCycle:7,incrementShares:9e6},SYM:{benefit:`1x Drug Pack`,shares:5e5,payoutCycle:7,incrementShares:5e5},EVL:{benefit:`1000 happiness`,shares:1e5,payoutCycle:7,incrementShares:1e5},SYS:{benefit:`An Advanced firewall`,shares:3e6,payoutCycle:7,incrementShares:3e6},PRN:{benefit:`1x Erotic DVD`,shares:1e6,payoutCycle:7,incrementShares:1e6},LSC:{benefit:`1x Lottery Voucher`,shares:5e5,payoutCycle:7,incrementShares:5e5},MUN:{benefit:`1x Six-Pack of Energy Drink`,shares:5e6,payoutCycle:7,incrementShares:5e6},TCP:{benefit:`A Company sales boost`,shares:1e6,payoutCycle:7,incrementShares:1e6},BAG:{benefit:`1x Ammunition Pack`,shares:3e6,payoutCycle:7,incrementShares:3e6},LAG:{benefit:`1x Lawyer's Business Card`,shares:75e4,payoutCycle:7,incrementShares:75e4},CBD:{benefit:`50 nerve`,shares:35e4,payoutCycle:7,incrementShares:345e3},ASS:{benefit:`1x Six-Pack of Alcohol`,shares:1e6,payoutCycle:7,incrementShares:1e6},ELT:{benefit:`10% home upgrade discount`,shares:5e6,payoutCycle:7,incrementShares:5e6},TCM:{benefit:`10% racing skill gain boost`,shares:1e6,payoutCycle:7,incrementShares:1e6},MSG:{benefit:`Free classified advertising`,shares:3e5,payoutCycle:7,incrementShares:3e5},EWM:{benefit:`1x Box of Grenades`,shares:1e6,payoutCycle:7,incrementShares:1e6},TGP:{benefit:`A Company advertising boost`,shares:25e5,payoutCycle:7,incrementShares:25e5},IIL:{benefit:`50% coding time reduction`,shares:1e6,payoutCycle:7,incrementShares:1e6},LOS:{benefit:`25% boost to mission credits and money earned`,shares:75e5,payoutCycle:7,incrementShares:75e5},PTS:{benefit:`100 points`,shares:1e7,payoutCycle:7,incrementShares:1e7},YAZ:{benefit:`Free banner advertising`,shares:1e6,payoutCycle:7,incrementShares:1e6},TSB:{benefit:`$50,000,000`,shares:3e6,payoutCycle:31,incrementShares:3e6},CNC:{benefit:`$80,000,000`,shares:75e5,payoutCycle:31,incrementShares:75e5},TCC:{benefit:`1x Clothing Cache`,shares:75e5,payoutCycle:31,incrementShares:75e5},GRN:{benefit:`$4,000,000`,shares:5e5,payoutCycle:31,incrementShares:5e5},HRG:{benefit:`1x Random Property`,shares:1e7,payoutCycle:31,incrementShares:1e7},TMI:{benefit:`$25,000,000`,shares:6e6,payoutCycle:31,incrementShares:6e6},IOU:{benefit:`$12,000,000`,shares:3e6,payoutCycle:31,incrementShares:3e6}},t={"Torn City Health Service":`THS`,"West Side University":`WSU`,"The Torn City Times":`TCT`,"International School TC":`IST`,"Torn City Investments":`TCI`,"Feathery Hotels Group":`FHG`,"Mc Smoogle Corp":`MCS`,"Wind Lines Travel":`WLT`,"Symbiotic Ltd.":`SYM`,"Evil Ducks Candy Corp":`EVL`,"Syscore MFG":`SYS`,"Performance Ribaldry":`PRN`,"Lucky Shot Casino":`LSC`,"Munster Beverage Corp.":`MUN`,"TC Media Productions":`TCP`,"Big Al's Gun Shop":`BAG`,"Legal Authorities Group":`LAG`,"Herbal Releaf Co.":`CBD`,"Alcoholics Synonymous":`ASS`,"Empty Lunchbox Traders":`ELT`,"Torn City Motors":`TCM`,"Messaging Inc.":`MSG`,"Eaglewood Mercenary":`EWM`,"Tell Group Plc.":`TGP`,"I Industries Ltd.":`IIL`,"Lo Squalo Waste":`LOS`,PointLess:`PTS`,Yazoo:`YAZ`,"Torn & Shanghai Banking":`TSB`,"Crude & Co":`CNC`,"Torn City Clothing":`TCC`,Grain:`GRN`,"Home Retail Group":`HRG`,"TC Music Industries":`TMI`,"Insured On Us":`IOU`},n=e,r=t,i=`[data-name="nameTab"]`,a=class e{acronym;name;price;ownedShares;benefit;benefitShares;payoutCycle;constructor({acronym:e,name:t,price:n,ownedShares:r,dividend:i}){this.acronym=e,this.name=t,this.price=n,this.ownedShares=r,this.benefit=i.benefit,this.benefitShares=i.shares,this.payoutCycle=i.payoutCycle}get ownedValue(){return this.price*this.ownedShares}get dividendCost(){return this.price*this.benefitShares}static getAvailableStocks(){let t=new Set;return document.querySelectorAll(i).forEach(e=>{let n=e.closest(`ul`);n&&t.add(n)}),[...t].map(t=>e.fromElement(t)).filter(e=>e!==null)}static fromElement(t){let i=t.querySelector(`[data-name="nameTab"]`),a=t.querySelector(`[data-name="priceTab"]`),o=t.querySelector(`[data-name="ownedTab"]`);if(!i||!a||!o)return null;let s=(i.textContent??``).trim().replace(/^\([A-Z]+\)\s*/,``).trim(),c=i.dataset.acronym||i.querySelector(`[data-acronym]`)?.dataset.acronym||r[s];if(!c)return null;let l=(a.textContent??``).match(/[\d,]+(?:\.\d+)?/),u=e.parseNumber(l?.[0]??``),d=(o.getAttribute(`aria-label`)||``).match(/Owned:\s*([\d,]+)\s*shares/i),f=e.parseNumber(d?.[1]??``),p=n[c];return p?new e({acronym:c,name:s,price:u,ownedShares:f,dividend:p}):null}static parseNumber(e){if(!e.trim())return 0;let t=Number(e.replace(/[$,]/g,``).trim());return Number.isFinite(t)?t:0}},o=class{selectedAcronyms;stocks;cashBalance;constructor(){this.selectedAcronyms=new Set,this.stocks=[],this.cashBalance=0}get selectedStocks(){return this.stocks.filter(e=>this.selectedAcronyms.has(e.acronym))}get sortedStocks(){return[...this.stocks].sort((e,t)=>(e.dividendCost??1/0)-(t.dividendCost??1/0))}get totalValue(){return this.stocks.reduce((e,t)=>e+t.ownedValue,0)}get totalBalance(){return this.totalValue+this.cashBalance}get selectedCost(){return this.selectedStocks.reduce((e,t)=>e+t.dividendCost,0)}get availableBudget(){return this.totalBalance-this.selectedCost}update(e,t){this.stocks=e,this.cashBalance=t}remove(e){return this.selectedAcronyms.delete(e.acronym)}isSelected(e){return this.selectedAcronyms.has(e.acronym)}canAfford(e){return Number.isFinite(e.dividendCost)&&e.dividendCost>0&&e.dividendCost<=this.availableBudget}select(e){if(this.isSelected(e))return!1;let t=this.stocks.find(t=>t.acronym===e.acronym);return!t||!this.canAfford(t)?!1:(this.selectedAcronyms.add(t.acronym),!0)}};function s(e,t){if(document.getElementById(e))return;let n=document.createElement(`style`);n.id=e,n.textContent=t,document.head.appendChild(n)}function c(e){return`$${Math.round(e).toLocaleString()}`}function l(e){return`${e.toLocaleString()} shares`}function u(e){return e?`Every ${e} days`:``}var d=`<div id="torn-dividend-manager" class="tsm tsm--collapsed">\r
	<div class="tsm__header">\r
		<div class="tsm__header-title">\r
			<strong>Dividend Planner</strong>\r
			<span class="tsm__header-count"></span>\r
		</div>\r
		<button type="button" class="tsm__toggle" aria-label="Expand stock manager" aria-expanded="false">\r
			▼\r
		</button>\r
	</div>\r
	<div class="tsm__content">\r
		<div class="tsm__portfolio">\r
			<div class="tsm__portfolio-breakdown">\r
				<div class="tsm__portfolio-value">\r
					Stocks: <strong>$0</strong>\r
				</div>\r
				<div class="tsm__portfolio-cash">\r
					Cash: <strong>$0</strong>\r
				</div>\r
				<div class="tsm__portfolio-total">\r
					Total: <strong>$0</strong>\r
				</div>\r
			</div>\r
			<div class="tsm__portfolio-remaining">\r
				Available: <strong>$0</strong>\r
			</div>\r
		</div>\r
		<div class="tsm__layout">\r
			<div class="tsm__stocks-panel">\r
				<div class="tsm__section-title">\r
					Dividend stocks\r
				</div>\r
				<div class="tsm__stock-list"></div>\r
			</div><div class="tsm__portfolio">\r
			<div class="tsm__portfolio-breakdown">\r
				<div class="tsm__portfolio-value">\r
					Stocks: <strong>$0</strong>\r
				</div>\r
\r
				<div class="tsm__portfolio-cash">\r
					Cash: <strong>$0</strong>\r
				</div>\r
\r
				<div class="tsm__portfolio-total">\r
					Total: <strong>$0</strong>\r
				</div>\r
			</div>\r
\r
			<div class="tsm__portfolio-remaining">\r
				Available: <strong>$0</strong>\r
			</div>\r
		</div>\r
			<div class="tsm__right-panel">\r
				<div class="tsm__combinations">\r
					<div class="tsm__section-title">\r
						Your combination\r
					</div>\r
					<div class="tsm__combination-list"></div>\r
				</div>\r
			</div>\r
		</div>\r
	</div>\r
</div>\r
`,f=`<button type="button" class="tsm__stock">\r
	<span class="tsm__stock-acronym"></span>\r
	<span class="tsm__stock-name">\r
    <span class="tsm__stock-company"></span>\r
    <span class="tsm__stock-benefit"></span>\r
    <span class="tsm__stock-cycle"></span>\r
  </span>\r
	<span class="tsm__stock-details">\r
    <span class="tsm__stock-shares"></span>\r
    <span class="tsm__stock-price"></span>\r
  </span>\r
</button>\r
`,p=`<button type="button" class="tsm__selected-stock">\r
  <span class="tsm__selected-main">\r
    <span class="tsm__selected-acronym"></span>\r
    <span class="tsm__selected-info">\r
      <span class="tsm__selected-company"></span>\r
      <span class="tsm__selected-benefit"></span>\r
      <span class="tsm__selected-cycle"></span>\r
    </span>\r
  </span>\r
	<span class="tsm__selected-details">\r
    <span class="tsm__selected-shares"></span>\r
    <span class="tsm__selected-cost"></span>\r
  </span>\r
</button>\r
`,m=`<div class="tsm__combination-summary">\r
	<div>\r
		<span>Combination cost</span>\r
		<strong class="tsm__combination-cost"></strong>\r
	</div>\r
	<div class="tsm__combination-remaining">\r
		<span>Remaining</span>\r
		<strong class="tsm__remaining-budget"></strong>\r
	</div>\r
</div>\r
`,h=`<div class="tsm__empty">\r
	Select an affordable stock to build your combination.\r
</div>\r
`,g=`#torn-dividend-manager{--primary-color:#8fc98f;--primary-color-soft:#46824614;--primary-color-hover:#46824633;--primary-color-selected:#466e4638;--primary-color-selected-hover:#466e464d;--danger-color:#c47b7b;--danger-color-soft:#82373714;--danger-color-muted:#b87878;--danger-background:#3a2424;--background-color:#242424;--surface-color:#303030;--surface-raised-color:#292929;--surface-hover-color:#333;--surface-active-color:#3a3a3a;--border-color:#333;--scrollbar-color:#444;--text-primary:#ddd;--text-secondary:#aaa;--text-muted:#888;--text-subtle:#777;--text-white:#fff}.tsm{background:var(--background-color);border-radius:4px;margin-bottom:10px;overflow:hidden}.tsm__header{background:var(--surface-color);color:var(--text-primary);justify-content:space-between;align-items:center;padding:10px 12px;font-size:14px;display:flex}.tsm__header-title{align-items:center;gap:8px;min-width:0;display:flex}.tsm__header-count{color:var(--text-muted);font-size:12px}.tsm__toggle{background:var(--surface-active-color);width:24px;height:24px;color:var(--text-secondary);cursor:pointer;border:0;border-radius:3px;justify-content:center;align-items:center;padding:0;font-size:10px;display:flex}.tsm__toggle:hover{color:var(--text-white);background:#525252}.tsm__content{display:block}.tsm--collapsed .tsm__content{display:none}.tsm__layout{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;display:grid}.tsm__stocks-panel,.tsm__right-panel{min-width:0;max-width:100%}.tsm__stocks-panel{border-right:1px solid var(--border-color)}.tsm__portfolio{background:var(--surface-raised-color);border-bottom:1px solid var(--border-color);align-items:center;gap:8px;padding:9px 12px;display:flex}.tsm__portfolio--budget-negative{background:var(--danger-background)}.tsm__portfolio-value,.tsm__portfolio-remaining{color:var(--text-subtle);font-variant-numeric:tabular-nums;font-size:11px}.tsm__portfolio-value strong,.tsm__portfolio-remaining strong{color:var(--text-secondary)}.tsm__portfolio-remaining{margin-left:auto}.tsm__portfolio-breakdown{align-items:center;gap:16px;display:flex}.tsm__portfolio-cash,.tsm__portfolio-total{color:var(--text-subtle);font-variant-numeric:tabular-nums;font-size:11px}.tsm__portfolio-cash strong,.tsm__portfolio-total strong{color:var(--text-secondary)}.tsm__portfolio-total strong{color:var(--text-white)}.tsm__stock,.tsm__selected-stock{border:0;border-bottom:1px solid var(--border-color);width:100%;color:var(--text-primary);text-align:left;background:0 0;grid-template-columns:40px 1fr 110px;align-items:center;gap:8px;padding:7px 12px;display:grid}.tsm__stock{cursor:pointer;transition:background .1s}.tsm__stock:hover{background:var(--surface-hover-color)}.tsm__stock:disabled{cursor:not-allowed}.tsm__stock--affordable{background:var(--primary-color-soft)}.tsm__stock--affordable:hover{background:var(--primary-color-hover)}.tsm__stock--affordable .tsm__stock-acronym{color:var(--primary-color)}.tsm__stock--unaffordable{background:var(--danger-color-soft);opacity:.65}.tsm__stock--unaffordable .tsm__stock-acronym{color:var(--danger-color)}.tsm__stock--unaffordable .tsm__stock-price{color:var(--danger-color-muted)}.tsm__stock--selected{background:var(--primary-color-selected);box-shadow:inset 3px 0 #6fa66f}.tsm__stock--selected:hover{background:var(--primary-color-selected-hover)}.tsm__stock--selected .tsm__stock-acronym{color:var(--primary-color)}.tsm__selected-stock{cursor:pointer}.tsm__selected-stock:hover{background:var(--surface-hover-color)}.tsm__stock-acronym,.tsm__selected-acronym{color:var(--text-secondary);font-weight:700}.tsm__stock-name,.tsm__selected-info{flex-direction:column;gap:2px;min-width:0;display:flex}.tsm__stock-company,.tsm__selected-company{color:var(--text-primary);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.tsm__stock-benefit,.tsm__selected-benefit{color:var(--text-muted);text-overflow:ellipsis;white-space:nowrap;font-size:11px;overflow:hidden}.tsm__stock-cycle,.tsm__selected-cycle{color:var(--text-subtle);white-space:nowrap;font-size:10px}.tsm__stock-details,.tsm__selected-details{flex-direction:column;align-items:flex-end;gap:2px;display:flex}.tsm__stock-shares,.tsm__selected-shares{color:var(--text-subtle);white-space:nowrap;font-size:10px}.tsm__stock-price,.tsm__selected-cost{color:var(--text-white);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}.tsm__combinations{border-bottom:1px solid var(--border-color)}.tsm__combination-list{height:600px;overflow:hidden auto}.tsm__selected-main{display:contents}.tsm__combination-summary{border-top:1px solid var(--border-color);background:var(--surface-raised-color);color:var(--text-subtle);padding:10px 12px;font-size:11px}.tsm__combination-summary>div{justify-content:space-between;align-items:center;gap:10px;display:flex}.tsm__combination-summary strong{color:var(--text-white);font-variant-numeric:tabular-nums}.tsm__combination-remaining{margin-top:4px}.tsm__stock-list{height:600px;overflow:hidden auto}.tsm__stock-list::-webkit-scrollbar{width:2px}.tsm__combination-list::-webkit-scrollbar{width:2px}.tsm__stock-list::-webkit-scrollbar-track{background:var(--background-color)}.tsm__combination-list::-webkit-scrollbar-track{background:var(--background-color)}.tsm__stock-list::-webkit-scrollbar-thumb{background:var(--scrollbar-color);border-radius:3px}.tsm__combination-list::-webkit-scrollbar-thumb{background:var(--scrollbar-color);border-radius:3px}.tsm__section-title{background:var(--surface-color);color:var(--text-secondary);text-transform:uppercase;padding:9px 12px;font-size:12px;font-weight:700}.tsm__empty{color:var(--text-subtle);padding:12px;font-size:12px;line-height:1.5}.tsm__label{color:var(--text-muted);margin-bottom:3px;font-size:11px}@media screen and (width<=800px){.tsm .tsm__tooltip{display:none}.tsm__layout{flex-direction:column;width:100%;display:flex}.tsm__stocks-panel,.tsm__right-panel{width:100%;min-width:0;max-width:100%}.tsm__stocks-panel{border-right:0;border-bottom:1px solid var(--border-color)}.tsm__stock-list,.tsm__combination-list{height:auto;max-height:none;overflow:visible}}`,_=`[data-testid*="stock-market" i]`,v=`[class*="stockMarket___"]`,y=`[data-name="nameTab"]`,b={manager:w(d),stock:w(f),selectedStock:w(p),combinationSummary:w(m),emptyState:w(h)},x=class{portfolio;onSelectStock;onRemoveStock;element;stockMarketElement;ui;constructor({portfolio:e,onSelectStock:t,onRemoveStock:n}){this.portfolio=e,this.onSelectStock=t,this.onRemoveStock=n,this.element=null,this.stockMarketElement=null}mount(){if(this.element)return!0;let e=T(b.manager),t=S();return t?.parentElement?(t.parentElement.insertBefore(e,t),this.element=e,this.stockMarketElement=t,this.cacheUIElements(),s(`torn-dividend-manager-style`,g),this.bindEvents(),!0):!1}cacheUIElements(){let e=this.element;if(!e)throw Error(`Cannot cache UI elements before mounting the manager.`);this.ui={stockCount:C(e,`.tsm__header-count`),toggle:C(e,`.tsm__toggle`),portfolio:C(e,`.tsm__portfolio`),portfolioValue:C(e,`.tsm__portfolio-value strong`),portfolioRemaining:C(e,`.tsm__portfolio-remaining strong`),portfolioCash:C(e,`.tsm__portfolio-cash strong`),portfolioTotal:C(e,`.tsm__portfolio-total strong`),stockList:C(e,`.tsm__stock-list`),combinationList:C(e,`.tsm__combination-list`)}}bindEvents(){let e=this.element;e&&this.ui.toggle.addEventListener(`click`,()=>{let t=e.classList.toggle(`tsm--collapsed`);this.ui.toggle.textContent=t?`▼`:`▲`,this.ui.toggle.setAttribute(`aria-expanded`,String(!t)),this.ui.toggle.setAttribute(`aria-label`,t?`Expand stock manager`:`Collapse stock manager`)})}createStockElement(e){let t=T(b.stock),n=this.portfolio.canAfford(e);return t.classList.add(n?`tsm__stock--affordable`:`tsm__stock--unaffordable`),t.disabled=!n,t.title=n?`Click to add to combination`:`Not enough funds`,C(t,`.tsm__stock-acronym`).textContent=e.acronym,C(t,`.tsm__stock-company`).textContent=e.name,C(t,`.tsm__stock-benefit`).textContent=e.benefit,C(t,`.tsm__stock-cycle`).textContent=u(e.payoutCycle),C(t,`.tsm__stock-shares`).textContent=l(e.benefitShares),C(t,`.tsm__stock-price`).textContent=c(e.dividendCost),n&&t.addEventListener(`click`,()=>{this.onSelectStock(e)}),t}createSelectedStockElement(e){let t=T(b.selectedStock);return t.title=`Click to remove from combination`,C(t,`.tsm__selected-acronym`).textContent=e.acronym,C(t,`.tsm__selected-company`).textContent=e.name,C(t,`.tsm__selected-benefit`).textContent=e.benefit,C(t,`.tsm__selected-cycle`).textContent=u(e.payoutCycle),C(t,`.tsm__selected-shares`).textContent=l(e.benefitShares),C(t,`.tsm__selected-cost`).textContent=c(e.dividendCost),t.addEventListener(`click`,()=>{this.onRemoveStock(e)}),t}createCombinationSummary(){let e=T(b.combinationSummary);return C(e,`.tsm__combination-cost`).textContent=c(this.portfolio.selectedCost),C(e,`.tsm__remaining-budget`).textContent=c(this.portfolio.availableBudget),e}renderPortfolio(){this.ui.portfolioValue.textContent=c(this.portfolio.totalValue),this.ui.portfolioCash.textContent=c(this.portfolio.cashBalance),this.ui.portfolioTotal.textContent=c(this.portfolio.totalBalance),this.ui.portfolioRemaining.textContent=c(this.portfolio.availableBudget),this.ui.portfolio.classList.toggle(`tsm__portfolio--budget-negative`,this.portfolio.availableBudget<0)}renderStocks(){let e=document.createDocumentFragment(),t=this.portfolio.sortedStocks;this.ui.stockCount.textContent=`${t.length} stocks`,t.filter(e=>!this.portfolio.isSelected(e)).forEach(t=>{e.appendChild(this.createStockElement(t))}),this.ui.stockList.replaceChildren(e)}renderCombination(){let e=this.portfolio.selectedStocks,t=document.createDocumentFragment();e.length?(e.forEach(e=>{t.appendChild(this.createSelectedStockElement(e))}),t.appendChild(this.createCombinationSummary()),this.ui.combinationList.replaceChildren(t)):(t.appendChild(T(b.emptyState)),this.ui.combinationList.replaceChildren(t))}render(){this.element&&(this.renderPortfolio(),this.renderCombination(),this.renderStocks())}};function S(){return document.querySelector(_)||document.querySelector(v)||(document.querySelector(y)?.parentElement??null)}function C(e,t){let n=e.querySelector(t);if(!n)throw Error(`Required element not found: ${t}`);return n}function w(e){let t=document.createElement(`template`);return t.innerHTML=e,t}function T(e){return e.content.firstElementChild.cloneNode(!0)}var E=`[data-name="nameTab"]`,D=`#user-money`,O=500,k=class{portfolio;manager;stockObserver;cashObserver;constructor(){this.portfolio=new o,this.manager=new x({portfolio:this.portfolio,onSelectStock:e=>this.selectStock(e),onRemoveStock:e=>this.removeStock(e)}),this.stockObserver=null,this.cashObserver=null}initialize(){document.querySelectorAll(E).length&&this.manager.mount()?(this.updateManager(),this.observeStockMarket(),this.observeCashBalance()):setTimeout(()=>this.initialize(),O)}updateManager(e=a.getAvailableStocks()){e.length&&(this.portfolio.update(e,this.getCashBalance()),this.manager.render())}selectStock(e){let t=a.getAvailableStocks();this.portfolio.update(t,this.getCashBalance()),this.portfolio.select(e)&&this.manager.render()}removeStock(e){this.portfolio.remove(e)&&this.updateManager()}observeStockMarket(){!this.stockObserver&&this.manager.stockMarketElement&&(this.stockObserver=new MutationObserver(()=>{this.updateManager()}),this.stockObserver.observe(this.manager.stockMarketElement,{attributes:!0,attributeFilter:[`aria-label`,`data-acronym`],childList:!0,characterData:!0,subtree:!0}))}observeCashBalance(){if(this.cashObserver)return;let e=document.querySelector(D);e&&(this.cashObserver=new MutationObserver(()=>{this.updateManager()}),this.cashObserver.observe(e,{attributes:!0,attributeFilter:[`data-money`]}))}getCashBalance(){let e=document.querySelector(D),t=Number(e?.dataset.money);return Number.isFinite(t)?t:0}};new URL(window.location.href).searchParams.get(`sid`)===`stocks`&&new k().initialize()})();