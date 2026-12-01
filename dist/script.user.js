// ==UserScript==
// @name         TORN Dividend Planner
// @namespace    https://github.com/jhalff/torn-dividend-planner
// @version      1.4.1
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

(function(){var e={THS:{benefit:`1x Box of Medical Supplies`,shares:15e4,payoutCycle:7,incrementShares:3e5},WSU:{benefit:`10% education course time reduction`,shares:1e6,payoutCycle:7,incrementShares:null},TCT:{benefit:`$1,000,000`,shares:1e5,payoutCycle:31,incrementShares:2e5},IST:{benefit:`Free education courses`,shares:1e5,payoutCycle:7,incrementShares:null},TCI:{benefit:`10% bank interest bonus`,shares:15e5,payoutCycle:7,incrementShares:15e5},FHG:{benefit:`1x Feathery Hotel Coupon`,shares:2e6,payoutCycle:7,incrementShares:2e6},MCS:{benefit:`100 energy`,shares:35e4,payoutCycle:7,incrementShares:35e4},WLT:{benefit:`Private jet access`,shares:9e6,payoutCycle:7,incrementShares:9e6},SYM:{benefit:`1x Drug Pack`,shares:5e5,payoutCycle:7,incrementShares:5e5},EVL:{benefit:`1000 happiness`,shares:1e5,payoutCycle:7,incrementShares:1e5},SYS:{benefit:`An Advanced firewall`,shares:3e6,payoutCycle:7,incrementShares:3e6},PRN:{benefit:`1x Erotic DVD`,shares:1e6,payoutCycle:7,incrementShares:1e6},LSC:{benefit:`1x Lottery Voucher`,shares:5e5,payoutCycle:7,incrementShares:5e5},MUN:{benefit:`1x Six-Pack of Energy Drink`,shares:5e6,payoutCycle:7,incrementShares:5e6},TCP:{benefit:`A Company sales boost`,shares:1e6,payoutCycle:7,incrementShares:1e6},BAG:{benefit:`1x Ammunition Pack`,shares:3e6,payoutCycle:7,incrementShares:3e6},LAG:{benefit:`1x Lawyer's Business Card`,shares:75e4,payoutCycle:7,incrementShares:75e4},CBD:{benefit:`50 nerve`,shares:35e4,payoutCycle:7,incrementShares:345e3},ASS:{benefit:`1x Six-Pack of Alcohol`,shares:1e6,payoutCycle:7,incrementShares:1e6},ELT:{benefit:`10% home upgrade discount`,shares:5e6,payoutCycle:7,incrementShares:5e6},TCM:{benefit:`10% racing skill gain boost`,shares:1e6,payoutCycle:7,incrementShares:1e6},MSG:{benefit:`Free classified advertising`,shares:3e5,payoutCycle:7,incrementShares:3e5},EWM:{benefit:`1x Box of Grenades`,shares:1e6,payoutCycle:7,incrementShares:1e6},TGP:{benefit:`A Company advertising boost`,shares:25e5,payoutCycle:7,incrementShares:25e5},IIL:{benefit:`50% coding time reduction`,shares:1e6,payoutCycle:7,incrementShares:1e6},LOS:{benefit:`25% boost to mission credits and money earned`,shares:75e5,payoutCycle:7,incrementShares:75e5},PTS:{benefit:`100 points`,shares:1e7,payoutCycle:7,incrementShares:1e7},YAZ:{benefit:`Free banner advertising`,shares:1e6,payoutCycle:7,incrementShares:1e6},TSB:{benefit:`$50,000,000`,shares:3e6,payoutCycle:31,incrementShares:3e6},CNC:{benefit:`$80,000,000`,shares:75e5,payoutCycle:31,incrementShares:75e5},TCC:{benefit:`1x Clothing Cache`,shares:75e5,payoutCycle:31,incrementShares:75e5},GRN:{benefit:`$4,000,000`,shares:5e5,payoutCycle:31,incrementShares:5e5},HRG:{benefit:`1x Random Property`,shares:1e7,payoutCycle:31,incrementShares:1e7},TMI:{benefit:`$25,000,000`,shares:6e6,payoutCycle:31,incrementShares:6e6},IOU:{benefit:`$12,000,000`,shares:3e6,payoutCycle:31,incrementShares:3e6}},t={"Torn City Health Service":`THS`,"West Side University":`WSU`,"The Torn City Times":`TCT`,"International School TC":`IST`,"Torn City Investments":`TCI`,"Feathery Hotels Group":`FHG`,"Mc Smoogle Corp":`MCS`,"Wind Lines Travel":`WLT`,"Symbiotic Ltd.":`SYM`,"Evil Ducks Candy Corp":`EVL`,"Syscore MFG":`SYS`,"Performance Ribaldry":`PRN`,"Lucky Shot Casino":`LSC`,"Munster Beverage Corp.":`MUN`,"TC Media Productions":`TCP`,"Big Al's Gun Shop":`BAG`,"Legal Authorities Group":`LAG`,"Herbal Releaf Co.":`CBD`,"Alcoholics Synonymous":`ASS`,"Empty Lunchbox Traders":`ELT`,"Torn City Motors":`TCM`,"Messaging Inc.":`MSG`,"Eaglewood Mercenary":`EWM`,"Tell Group Plc.":`TGP`,"I Industries Ltd.":`IIL`,"Lo Squalo Waste":`LOS`,PointLess:`PTS`,Yazoo:`YAZ`,"Torn & Shanghai Banking":`TSB`,"Crude & Co":`CNC`,"Torn City Clothing":`TCC`,Grain:`GRN`,"Home Retail Group":`HRG`,"TC Music Industries":`TMI`,"Insured On Us":`IOU`},n=e,r=t,i=`[data-name="nameTab"]`,a=class e{acronym;name;price;ownedShares;benefit;benefitShares;payoutCycle;constructor({acronym:e,name:t,price:n,ownedShares:r,dividend:i}){this.acronym=e,this.name=t,this.price=n,this.ownedShares=r,this.benefit=i.benefit,this.benefitShares=i.shares,this.payoutCycle=i.payoutCycle}get ownedValue(){return this.price*this.ownedShares}get dividendCost(){return this.price*this.benefitShares}static getAvailableStocks(){let t=new Set;return document.querySelectorAll(i).forEach(e=>{let n=e.closest(`ul`);n&&t.add(n)}),[...t].map(t=>e.fromElement(t)).filter(e=>e!==null)}static fromElement(t){let i=t.querySelector(`[data-name="nameTab"]`),a=t.querySelector(`[data-name="priceTab"]`),o=t.querySelector(`[data-name="ownedTab"]`);if(!i||!a||!o)return null;let s=(i.textContent??``).trim().replace(/^\([A-Z]+\)\s*/,``).trim(),c=i.dataset.acronym||i.querySelector(`[data-acronym]`)?.dataset.acronym||r[s];if(!c)return null;let l=(a.textContent??``).match(/[\d,]+(?:\.\d+)?/),u=e.parseNumber(l?.[0]??``),d=(o.getAttribute(`aria-label`)||``).match(/Owned:\s*([\d,]+)\s*shares/i),f=e.parseNumber(d?.[1]??``),p=n[c];return p?new e({acronym:c,name:s,price:u,ownedShares:f,dividend:p}):null}static parseNumber(e){if(!e.trim())return 0;let t=Number(e.replace(/[$,]/g,``).trim());return Number.isFinite(t)?t:0}},o=class{selectedAcronyms;stocks;constructor(){this.selectedAcronyms=new Set,this.stocks=[]}get selectedStocks(){return this.stocks.filter(e=>this.selectedAcronyms.has(e.acronym))}get sortedStocks(){return[...this.stocks].sort((e,t)=>(e.dividendCost??1/0)-(t.dividendCost??1/0))}get totalValue(){return this.stocks.reduce((e,t)=>e+t.ownedValue,0)}get selectedCost(){return this.selectedStocks.reduce((e,t)=>e+t.dividendCost,0)}get availableBudget(){return this.totalValue-this.selectedCost}update(e){this.stocks=e}remove(e){return this.selectedAcronyms.delete(e.acronym)}isSelected(e){return this.selectedAcronyms.has(e.acronym)}canAfford(e){return Number.isFinite(e.dividendCost)&&e.dividendCost>0&&e.dividendCost<=this.availableBudget}select(e){if(this.isSelected(e))return!1;let t=this.stocks.find(t=>t.acronym===e.acronym);return!t||!this.canAfford(t)?!1:(this.selectedAcronyms.add(t.acronym),!0)}};function s(e,t){if(document.getElementById(e))return;let n=document.createElement(`style`);n.id=e,n.textContent=t,document.head.appendChild(n)}function c(e){return`$${Math.round(e).toLocaleString()}`}function l(e){return`${e.toLocaleString()} shares`}function u(e){return e?`Every ${e} days`:``}var d=`\r
<div id="torn-dividend-manager" class="is-collapsed">\r
	<div class="tsm-header">\r
		<div class="tsm-header-title">\r
			<strong>Dividend Planner</strong>\r
			<span class="tsm-header-count"></span>\r
		</div>\r
		<button type="button" class="tsm-toggle" aria-label="Expand stock manager" aria-expanded="false">\r
			▼\r
		</button>\r
	</div>\r
	<div class="tsm-content">\r
		<div class="tsm-portfolio">\r
			<div class="tsm-portfolio-value">\r
				Total: <strong>$0</strong>\r
			</div>\r
			<div class="tsm-portfolio-remaining">\r
				Available: <strong>$0</strong>\r
			</div>\r
		</div>\r
		<div class="tsm-layout">\r
			<div class="tsm-stocks-panel">\r
				<div class="tsm-section-title">\r
					Dividend stocks\r
				</div>\r
				<div class="tsm-list"></div>\r
			</div>\r
			<div class="tsm-right-panel">\r
				<div class="tsm-combinations">\r
					<div class="tsm-section-title">\r
						Your combination\r
					</div>\r
					<div class="tsm-combination-list"></div>\r
				</div>\r
			</div>\r
		</div>\r
	</div>\r
</div>\r
`,f=`<button type="button" class="tsm-stock">\r
	<span class="tsm-acronym"></span>\r
	<span class="tsm-name">\r
    <span class="tsm-company"></span>\r
    <span class="tsm-benefit"></span>\r
    <span class="tsm-cycle"></span>\r
  </span>\r
	<span class="tsm-details">\r
    <span class="tsm-shares"></span>\r
    <span class="tsm-price"></span>\r
  </span>\r
</button>\r
`,p=`<button type="button" class="tsm-selected-stock">\r
  <span class="tsm-selected-main">\r
    <span class="tsm-selected-acronym"></span>\r
    <span class="tsm-selected-info">\r
      <span class="tsm-selected-company"></span>\r
      <span class="tsm-selected-benefit"></span>\r
      <span class="tsm-selected-cycle"></span>\r
    </span>\r
  </span>\r
	<span class="tsm-selected-details">\r
    <span class="tsm-selected-shares"></span>\r
    <span class="tsm-selected-cost"></span>\r
  </span>\r
</button>\r
`,m=`<div class="tsm-combination-summary">\r
	<div>\r
		<span>Combination cost</span>\r
		<strong class="tsm-combination-cost"></strong>\r
	</div>\r
	<div class="tsm-combination-remaining">\r
		<span>Remaining</span>\r
		<strong class="tsm-remaining-budget"></strong>\r
	</div>\r
</div>\r
`,h=`<div class="tsm-empty">\r
	Select an affordable stock to build your combination.\r
</div>\r
`,g=`#torn-dividend-manager {\r
    margin-bottom: 10px;\r
    background: #242424;\r
    border-radius: 4px;\r
    overflow: hidden;\r
}\r
\r
#torn-dividend-manager .tsm-header {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    padding: 10px 12px;\r
    background: #303030;\r
    color: #ddd;\r
    font-size: 14px;\r
}\r
\r
#torn-dividend-manager .tsm-header-title {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    min-width: 0;\r
}\r
\r
#torn-dividend-manager .tsm-header-count {\r
    color: #888;\r
    font-size: 12px;\r
}\r
\r
#torn-dividend-manager .tsm-toggle {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    width: 24px;\r
    height: 24px;\r
    padding: 0;\r
    border: 0;\r
    border-radius: 3px;\r
    background: #3a3a3a;\r
    color: #aaa;\r
    font-size: 10px;\r
    cursor: pointer;\r
}\r
\r
#torn-dividend-manager .tsm-toggle:hover {\r
    background: #525252;\r
    color: #fff;\r
}\r
\r
#torn-dividend-manager .tsm-content {\r
    display: block;\r
}\r
\r
#torn-dividend-manager.is-collapsed .tsm-content {\r
    display: none;\r
}\r
\r
#torn-dividend-manager .tsm-layout {\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    align-items: start;\r
}\r
\r
#torn-dividend-manager .tsm-stocks-panel {\r
    min-width: 0;\r
    border-right: 1px solid #333;\r
}\r
\r
#torn-dividend-manager .tsm-right-panel {\r
    min-width: 0;\r
}\r
\r
#torn-dividend-manager .tsm-portfolio {\r
    background: #292929;\r
    border-bottom: 1px solid #333;\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    padding: 9px 12px;\r
}\r
\r
#torn-dividend-manager .tsm-portfolio-value {\r
    color: #777;\r
    font-size: 11px;\r
    font-variant-numeric: tabular-nums;\r
}\r
\r
#torn-dividend-manager .tsm-portfolio-value strong {\r
    color: #aaa;\r
}\r
\r
#torn-dividend-manager .tsm-portfolio-remaining {\r
    margin-left: auto;\r
    color: #777;\r
    font-size: 11px;\r
    font-variant-numeric: tabular-nums;\r
}\r
\r
#torn-dividend-manager .tsm-portfolio-remaining strong {\r
    color: #aaa;\r
}\r
\r
#torn-dividend-manager .tsm-budget-negative {\r
    background: #3a2424;\r
}\r
\r
#torn-dividend-manager .tsm-combination {\r
    padding: 9px 12px;\r
    border-bottom: 1px solid #333;\r
}\r
\r
#torn-dividend-manager .tsm-combination-list {\r
    height: 600px;\r
    overflow-y: auto;\r
    overflow-x: hidden;\r
}\r
\r
#torn-dividend-manager .tsm-empty {\r
    padding: 12px;\r
    color: #777;\r
    font-size: 12px;\r
    line-height: 1.5;\r
}\r
\r
#torn-dividend-manager .tsm-selected-stock {\r
    display: grid;\r
    grid-template-columns: 40px 1fr 110px;\r
    align-items: center;\r
    gap: 8px;\r
    width: 100%;\r
    padding: 7px 12px;\r
    border: 0;\r
    border-bottom: 1px solid #333;\r
    background: transparent;\r
    color: #ccc;\r
    text-align: left;\r
    cursor: pointer;\r
}\r
\r
#torn-dividend-manager .tsm-selected-stock:hover {\r
    background: #333;\r
}\r
\r
#torn-dividend-manager .tsm-selected-main {\r
    display: contents;\r
}\r
\r
#torn-dividend-manager .tsm-selected-acronym {\r
    color: #8fc98f;\r
    font-weight: bold;\r
}\r
\r
#torn-dividend-manager .tsm-selected-info {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 2px;\r
    min-width: 0;\r
}\r
\r
#torn-dividend-manager .tsm-selected-company {\r
    color: #ccc;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-selected-benefit {\r
    color: #8f8f8f;\r
    font-size: 11px;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-selected-details {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: flex-end;\r
    gap: 2px;\r
}\r
\r
#torn-dividend-manager .tsm-selected-shares {\r
    color: #777;\r
    font-size: 10px;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-selected-cost {\r
    color: #fff;\r
    font-size: 12px;\r
    font-variant-numeric: tabular-nums;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-combination-summary {\r
    padding: 10px 12px;\r
    border-top: 1px solid #333;\r
    background: #292929;\r
    color: #777;\r
    font-size: 11px;\r
}\r
\r
#torn-dividend-manager .tsm-combination-summary>div {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 10px;\r
}\r
\r
#torn-dividend-manager .tsm-combination-summary strong {\r
    color: #fff;\r
    font-variant-numeric: tabular-nums;\r
}\r
\r
#torn-dividend-manager .tsm-combination-remaining {\r
    margin-top: 4px;\r
}\r
\r
#torn-dividend-manager .tsm-stocks-panel,\r
#torn-dividend-manager .tsm-right-panel {\r
    min-width: 0;\r
    max-width: 100%;\r
}\r
\r
#torn-dividend-manager .tsm-stock {\r
    display: grid;\r
    grid-template-columns: 40px 1fr 110px;\r
    align-items: center;\r
    gap: 8px;\r
    width: 100%;\r
    padding: 7px 12px;\r
    border: 0;\r
    border-bottom: 1px solid #333;\r
    background: transparent;\r
    color: #ccc;\r
    text-align: left;\r
    cursor: pointer;\r
    transition: background 0.1s ease;\r
}\r
\r
#torn-dividend-manager .tsm-stock:hover {\r
    background: #333;\r
}\r
\r
#torn-dividend-manager .tsm-stock:disabled {\r
    cursor: not-allowed;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-affordable {\r
    background: rgba(70, 130, 70, 0.08);\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-affordable:hover {\r
    background: rgba(70, 130, 70, 0.20);\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-unaffordable {\r
    background: rgba(130, 55, 55, 0.08);\r
    opacity: 0.65;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-selected {\r
    background: rgba(70, 110, 70, 0.22);\r
    box-shadow: inset 3px 0 0 #6fa66f;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-selected:hover {\r
    background: rgba(70, 110, 70, 0.30);\r
}\r
\r
#torn-dividend-manager .tsm-acronym {\r
    color: #aaa;\r
    font-weight: bold;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-affordable .tsm-acronym {\r
    color: #8fc98f;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-unaffordable .tsm-acronym {\r
    color: #c47b7b;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-selected .tsm-acronym {\r
    color: #8fc98f;\r
}\r
\r
#torn-dividend-manager .tsm-name {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 2px;\r
    min-width: 0;\r
}\r
\r
#torn-dividend-manager .tsm-company {\r
    color: #ccc;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-benefit {\r
    color: #8f8f8f;\r
    font-size: 11px;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-cycle {\r
    color: #777;\r
    font-size: 10px;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-details {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: flex-end;\r
    gap: 2px;\r
}\r
\r
#torn-dividend-manager .tsm-shares {\r
    color: #777;\r
    font-size: 10px;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-price {\r
    color: #fff;\r
    font-size: 12px;\r
    font-variant-numeric: tabular-nums;\r
    white-space: nowrap;\r
}\r
\r
#torn-dividend-manager .tsm-stock.tsm-unaffordable .tsm-price {\r
    color: #b87878;\r
}\r
\r
#torn-dividend-manager .tsm-selected-cycle {\r
    color: #777;\r
    font-size: 10px;\r
}\r
\r
#torn-dividend-manager .tsm-list {\r
    height: 600px;\r
    overflow-y: auto;\r
    overflow-x: hidden;\r
}\r
\r
#torn-dividend-manager .tsm-list::-webkit-scrollbar,\r
#torn-dividend-manager .tsm-combination-list::-webkit-scrollbar {\r
    width: 2px;\r
}\r
\r
#torn-dividend-manager .tsm-list::-webkit-scrollbar-track,\r
#torn-dividend-manager .tsm-combination-list::-webkit-scrollbar-track {\r
    background: #242424;\r
}\r
\r
#torn-dividend-manager .tsm-list::-webkit-scrollbar-thumb,\r
#torn-dividend-manager .tsm-combination-list::-webkit-scrollbar-thumb {\r
    background: #444;\r
    border-radius: 3px;\r
}\r
\r
#torn-dividend-manager .tsm-label {\r
    color: #888;\r
    font-size: 11px;\r
    margin-bottom: 3px;\r
}\r
\r
#torn-dividend-manager .tsm-section-title {\r
    padding: 9px 12px;\r
    background: #303030;\r
    color: #aaa;\r
    font-size: 12px;\r
    font-weight: bold;\r
    text-transform: uppercase;\r
}\r
\r
@media screen and (max-width: 800px) {\r
    #torn-dividend-manager .tsm-tooltip {\r
        display: none;\r
    }\r
\r
    #torn-dividend-manager .tsm-layout {\r
        display: flex;\r
        flex-direction: column;\r
        width: 100%;\r
    }\r
\r
    #torn-dividend-manager .tsm-stocks-panel,\r
    #torn-dividend-manager .tsm-right-panel {\r
        width: 100%;\r
        max-width: 100%;\r
        min-width: 0;\r
    }\r
\r
    #torn-dividend-manager .tsm-stocks-panel {\r
        border-right: 0;\r
        border-bottom: 1px solid #333;\r
    }\r
\r
    #torn-dividend-manager .tsm-list,\r
    #torn-dividend-manager .tsm-combination-list {\r
        height: auto;\r
        max-height: none;\r
        overflow: visible;\r
    }\r
}`,_=`[data-testid*="stock-market" i]`,v=`[class*="stockMarket___"]`,y=`[data-name="nameTab"]`,b={manager:w(d),stock:w(f),selectedStock:w(p),combinationSummary:w(m),emptyState:w(h)},x=class{portfolio;onSelectStock;onRemoveStock;element;stockMarketElement;ui;constructor({portfolio:e,onSelectStock:t,onRemoveStock:n}){this.portfolio=e,this.onSelectStock=t,this.onRemoveStock=n,this.element=null,this.stockMarketElement=null}mount(){if(this.element)return!0;let e=T(b.manager),t=S();return t?.parentElement?(t.parentElement.insertBefore(e,t),this.element=e,this.stockMarketElement=t,this.cacheUIElements(),s(`torn-dividend-manager-style`,g),this.bindEvents(),!0):!1}cacheUIElements(){let e=this.element;if(!e)throw Error(`Cannot cache UI elements before mounting the manager.`);this.ui={stockCount:C(e,`.tsm-header-count`),toggle:C(e,`.tsm-toggle`),portfolio:C(e,`.tsm-portfolio`),portfolioValue:C(e,`.tsm-portfolio-value strong`),portfolioRemaining:C(e,`.tsm-portfolio-remaining strong`),stockList:C(e,`.tsm-list`),combinationList:C(e,`.tsm-combination-list`)}}bindEvents(){let e=this.element;e&&this.ui.toggle.addEventListener(`click`,()=>{let t=e.classList.toggle(`is-collapsed`);this.ui.toggle.textContent=t?`▼`:`▲`,this.ui.toggle.setAttribute(`aria-expanded`,String(!t)),this.ui.toggle.setAttribute(`aria-label`,t?`Expand stock manager`:`Collapse stock manager`)})}createStockElement(e){let t=T(b.stock),n=this.portfolio.canAfford(e);return t.classList.add(n?`tsm-affordable`:`tsm-unaffordable`),t.disabled=!n,t.title=n?`Click to add to combination`:`Not enough funds`,C(t,`.tsm-acronym`).textContent=e.acronym,C(t,`.tsm-company`).textContent=e.name,C(t,`.tsm-benefit`).textContent=e.benefit,C(t,`.tsm-cycle`).textContent=u(e.payoutCycle),C(t,`.tsm-shares`).textContent=l(e.benefitShares),C(t,`.tsm-price`).textContent=c(e.dividendCost),n&&t.addEventListener(`click`,()=>{this.onSelectStock(e)}),t}createSelectedStockElement(e){let t=T(b.selectedStock);return t.title=`Click to remove from combination`,C(t,`.tsm-selected-acronym`).textContent=e.acronym,C(t,`.tsm-selected-company`).textContent=e.name,C(t,`.tsm-selected-benefit`).textContent=e.benefit,C(t,`.tsm-selected-cycle`).textContent=u(e.payoutCycle),C(t,`.tsm-selected-shares`).textContent=l(e.benefitShares),C(t,`.tsm-selected-cost`).textContent=c(e.dividendCost),t.addEventListener(`click`,()=>{this.onRemoveStock(e)}),t}createCombinationSummary(){let e=T(b.combinationSummary);return C(e,`.tsm-combination-cost`).textContent=c(this.portfolio.selectedCost),C(e,`.tsm-remaining-budget`).textContent=c(this.portfolio.availableBudget),e}renderPortfolio(){this.ui.portfolioValue.textContent=c(this.portfolio.totalValue),this.ui.portfolioRemaining.textContent=c(this.portfolio.availableBudget),this.ui.portfolio.classList.toggle(`tsm-budget-negative`,this.portfolio.availableBudget<0)}renderStocks(){let e=document.createDocumentFragment(),t=this.portfolio.sortedStocks;this.ui.stockCount.textContent=`${t.length} stocks`,t.filter(e=>!this.portfolio.isSelected(e)).forEach(t=>{e.appendChild(this.createStockElement(t))}),this.ui.stockList.replaceChildren(e)}renderCombination(){let e=this.portfolio.selectedStocks,t=document.createDocumentFragment();e.length?(e.forEach(e=>{t.appendChild(this.createSelectedStockElement(e))}),t.appendChild(this.createCombinationSummary()),this.ui.combinationList.replaceChildren(t)):(t.appendChild(T(b.emptyState)),this.ui.combinationList.replaceChildren(t))}render(){this.element&&(this.renderPortfolio(),this.renderCombination(),this.renderStocks())}};function S(){return document.querySelector(_)||document.querySelector(v)||(document.querySelector(y)?.parentElement??null)}function C(e,t){let n=e.querySelector(t);if(!n)throw Error(`Required element not found: ${t}`);return n}function w(e){let t=document.createElement(`template`);return t.innerHTML=e,t}function T(e){return e.content.firstElementChild.cloneNode(!0)}var E=`[data-name="nameTab"]`,D=500,O=class{portfolio;manager;stockObserver;constructor(){this.portfolio=new o,this.manager=new x({portfolio:this.portfolio,onSelectStock:e=>this.selectStock(e),onRemoveStock:e=>this.removeStock(e)}),this.stockObserver=null}initialize(){document.querySelectorAll(E).length&&this.manager.mount()?(this.updateManager(),this.observeStockMarket()):setTimeout(()=>this.initialize(),D)}updateManager(e=a.getAvailableStocks()){e.length&&(this.portfolio.update(e),this.manager.render())}selectStock(e){let t=a.getAvailableStocks();this.portfolio.update(t),this.portfolio.select(e)&&this.manager.render()}removeStock(e){this.portfolio.remove(e)&&this.updateManager()}observeStockMarket(){!this.stockObserver&&this.manager.stockMarketElement&&(this.stockObserver=new MutationObserver(()=>{this.updateManager()}),this.stockObserver.observe(this.manager.stockMarketElement,{attributes:!0,attributeFilter:[`aria-label`,`data-acronym`],childList:!0,characterData:!0,subtree:!0}))}};new URL(window.location.href).searchParams.get(`sid`)===`stocks`&&new O().initialize()})();