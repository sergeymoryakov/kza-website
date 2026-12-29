(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <button class="toggle-animation-white">
                <span class="button-text">Animation</span>
                <span class="toggle-switch"></span>
            </button>
        `}};customElements.define(`toggle-animation-white`,e);var t=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <button class="btn-toggle-less">
                <span class="button-text">less</span>
                <span class="toggle-switch"></span>
            </button>
        `}};customElements.define(`button-toggle-less`,t);var n=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <button class="btn-toggle-more">
                <span class="button-text">more</span>
                <span class="toggle-switch"></span>
            </button>
        `}};customElements.define(`button-toggle-more`,n);var r=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <a class="link-toggle-touch-white" href="#getintouch">
                <span class="button-text">get in touch</span>
                <span class="toggle-switch"></span>
            </a>
        `}};customElements.define(`link-toggle-touch-white`,r);var i=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <a class="link-toggle-touch-black" href="#getintouch">
                <span class="button-text">get in touch</span>
                <span class="toggle-switch"></span>
            </a>
        `}};customElements.define(`link-toggle-touch-black`,i);var a=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <a class="link-icon-touch-white" href="#getintouch">
                <span class="button-text">get in touch</span>
                <span class="arrow-right"></span>
            </a>
        `}};customElements.define(`link-icon-touch-white`,a);var o=class extends HTMLElement{connectedCallback(){this.innerHTML=`
            <a class="link-home-white" href="#header">
                <span class="button-text">up to home</span>
            </a>
        `}};customElements.define(`link-home-white`,o);var s=class extends HTMLElement{static get observedAttributes(){return[`title`,`icon`,`image`,`text`]}attributeChangedCallback(e,t,n){switch(e){case`title`:this._title=n;break;case`icon`:this._icon=n;break;case`image`:this._image=n;break;case`text`:this._text=JSON.parse(n);break}}connectedCallback(){this.classList.add(`card-container`),this.innerHTML=`
                    <div
                        class="card"
                        onclick="this.classList.toggle('flipped')"
                    >
                        <div class="card-front"
                            style="background-image: url('${this._image}');"
                        >
                            <div class="card-front__top-grid">
                                <h4 class="h4">${this._title}</h4>
                                <img
                                    class="card-icon"
                                    src="${this._icon}"
                                    alt=""
                                />
                            </div>
                            <button-toggle-more></button-toggle-more>
                        </div>
                        <div class="card-back">
                            <div class="card-back__top-grid">
                                <h4 class="h4 ft-light">
                                    ${this._title}
                                </h4>
                                <img
                                    class="card-icon"
                                    src="${this._icon}"
                                    alt=""
                                />
                            </div>

                            <div class="card-back__bottom-flex">
                                <div class="card-button-wrapper">
                                    <button-toggle-less></button-toggle-less>
                                </div>
                                <div class="card-items">
                                    ${this._text.map(e=>`<p class="p-body ft-light">${e}</p>`).join(``)}
                                </div>
                            </div>
                        </div>
                    </div>
        `}};customElements.define(`card-container`,s);var c=[{id:1,title:`Research, Identification, and Prospecting`,icon:`3-copter.svg`,image:`1-card.webp`,text:[`Our team specializes in developing and executing targeted marketing, mailing, and direct contact campaigns focused on new sales prospects.`,`We help you envision and strategically plan your market approach, considering long-term perspectives and product line development.`]},{id:2,title:`Customer Relationship Management`,icon:`1-earth.svg`,image:`2-card.webp`,text:[`We maintain a meticulous database of prospecting activities, customer contacts, and sales opportunities.`,`Our system ensures seamless access and handoff of accounts to the responsible Regional Sales Directors (RSDs) based on the sales territory and timing.`]},{id:3,title:`Effective Communication`,icon:`4-communication.svg`,image:`3-card.webp`,text:[`Our team engages in cold-calling, prepares and sends materials requested via hotline calls and web inquiries, and diligently follows up with prospects.`,`We coordinate these activities with the customer's authorized representative to optimize sales efforts.`]},{id:4,title:`Engaging Presentations`,icon:`2-presentation.svg`,image:`4-card.webp`,text:[`We arrange, prepare, and conduct compelling product presentations that captivate your audience.`,`Our expertise extends to the preparation and review of marketing materials, proposals, pre-sale agreements, and related documentation before prospect presentations.`]},{id:5,title:`Facility and Factory Visits`,icon:`5-facility.svg`,image:`5-card.webp`,text:[`We offer support for facility and factory visits, ensuring a seamless experience for your potential customers.`]},{id:6,title:`In-depth Product Knowledge`,icon:`6-product.svg`,image:`6-card.webp`,text:[`Our team develops a comprehensive working knowledge of your product's features and benefits, encompassing various areas, including design, construction, systems architecture, performance, and operating costs`]},{id:7,title:`Competitor Analysis`,icon:`7-competitor.svg`,image:`7-card.webp`,text:[`We analyze competitor products thoroughly, allowing us to effectively communicate your product's strengths and advantages relative to prospect needs.`]},{id:8,title:`Market Intelligence`,icon:`8-market_int.svg`,image:`8-card.webp`,text:[`We assist in obtaining and reporting intelligence on your competitors' activities, including sales, pricing, availability, marketing strategies, and new product development.`]},{id:9,title:`Timely Reporting`,icon:`9-report.svg`,image:`9-card.webp`,text:[`Our commitment to transparency means providing timely reporting to your sales management team and marketing services.`,`We highlight both opportunities won and lost, along with the primary buyer decision factors.`]},{id:10,title:`Industry Engagement`,icon:`10-indusrty.svg`,image:`10-card.webp`,text:[`We actively participate in various local industry functions, promoting your products and services through product presentations, sponsorships, and hosting events.`]},{id:11,title:`Record Keeping`,icon:`11-record.svg`,image:`11-card.webp`,text:[`We maintain a comprehensive and clear record of ongoing prospecting activities using our customer-provided CRM and LMT tools.`,`Upon request, we provide regularly scheduled reports to senior management.`]},{id:12,title:`Sales Forecasts`,icon:`12-salesforcast.svg`,image:`12-card.webp`,text:[`We provide sales forecasts for your assigned prospect base as requested, assisting in strategic planning and decision-making.`]}],l=`fade-in`,u=`fade-out`,d=`loading`,f=`200px`,p=[...document.querySelectorAll(`.image-3d`)],m=new Set,h=new Set,g=!1,_=null;function v(){_.classList.toggle(d,h.size>0)}function y(e){h.delete(e),v()}function b(e,t){let n=e.parentElement.querySelector(`.image-2d`);e.classList.toggle(l,t),e.classList.toggle(u,!t),n.classList.toggle(l,!t),n.classList.toggle(u,t)}function x(e){if(g&&m.has(e)){if(!e.paused)return;h.add(e),v(),e.play().catch(()=>{e.paused&&y(e)})}else e.pause(),y(e),g||b(e,!1)}function S(e){g=e,p.forEach(x)}function C(e){_=e,p.forEach(e=>{e.addEventListener(`playing`,()=>{y(e),g&&b(e,!0)})});let t=new IntersectionObserver(e=>{e.forEach(({target:e,isIntersecting:t})=>{t?m.add(e):m.delete(e),x(e)})},{rootMargin:f});p.forEach(e=>t.observe(e))}var w=`body-fixed`,T=`dynamic`,E=`hide`,D=`hide`,O=`active`,k=`active`,A=`modal-window-active`,j=document.querySelector(`body`),M=document.getElementById(`cardsGrid`),N=document.querySelector(`.menu-top__links`),P=document.querySelector(`.toggle-animation-white`),F=document.getElementById(`menuBtnGetintouch`),I=document.querySelector(`.menu-burger`),L=document.querySelector(`.menu-dropdown-wrapper`),R=document.querySelector(`.menu-dropdown__text`),z=document.getElementById(`modalWindow`),B=document.getElementById(`modalOpenBtn`),V=document.getElementById(`modalWindowContent`),H=document.getElementById(`modalCloseBtn`);function U(){z.classList.toggle(A),j.classList.toggle(w)}function W(){j.classList.toggle(w),N.classList.toggle(E),F.classList.toggle(D),I.classList.toggle(O),L.classList.toggle(k)}function G(){S(P.classList.toggle(T))}c.forEach(e=>{let t=document.createElement(`card-container`);t.setAttribute(`title`,e.title),t.setAttribute(`icon`,`icons/${e.icon}`),t.setAttribute(`image`,`images/${e.image}`),t.setAttribute(`text`,JSON.stringify(e.text)),M.appendChild(t)}),[I,R].forEach(e=>{e.addEventListener(`click`,W)}),C(P),P.addEventListener(`click`,G),B.addEventListener(`click`,U),H.addEventListener(`click`,U),z.addEventListener(`click`,e=>{e.composedPath().includes(V)||U()});