const c={...window.CONFIG,email:String(window.CONFIG.email||'').trim(),form:{...window.CONFIG.form,options:window.CONFIG.form.options.map(option=>String(option).trim())}}, page=document.body.dataset.page, home=page==='index'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const navigation=Object.entries(c.links), nav=Object.fromEntries(['Home','About','Services','Reviews','Pricing','Contact'].map((key,i)=>[key,navigation[i][1]])), services=Object.keys(c.services), paths=Object.values(c.services)
const serviceIndex=['google-ads','meta-ads','analytics'].indexOf(page), legalIndex=['privacy','terms','cookies'].indexOf(page), legalTitle=Object.keys(c.legal)[legalIndex]
const legalPaths=Object.values(c.legal)
const arrow='<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const dots='<i class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></i>'
const img=(file,alt='')=>`<img src="img/${esc(file.includes('.')?file:file+'.webp')}" alt="${esc(alt)}">`
const brand=`<a href="${esc(nav.Home)}" class="brand"><img src="${esc(c.logo)}" alt="">${esc(c.name)}</a>`
const links=o=>Object.entries(o).map(([label,url])=>`<a href="${esc(url)}">${esc(label)}</a>`).join('')
const button=(url,label,cls='')=>`<a class="btn ${cls}" href="${esc(url)}">${esc(label)}${cls?'':arrow}</a>`
const header=`<header><div class="wrap bar">${brand}<nav id="menu">${navigation.map(([k,v],i)=>i===2?`<div class="drop"><a href="${esc(v)}">${esc(k)}</a><div>${links(c.services)}</div></div>`:`<a href="${esc(v)}">${esc(k)}</a>`).join('')}<div class="mobile-art"><div class="flySearch">${img('300221')}${dots}<svg viewBox="0 0 24 24" fill="none" stroke="#146ef3" stroke-width="2.5"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg></div><div class="flyChart"><i></i><i></i><i></i><i></i></div></div></nav>${button(nav.Contact,'Get in touch')}<button class="burger" aria-controls="menu" aria-label="Toggle menu" aria-expanded="false"><i></i></button></div></header>`
const footer=`<footer><div class="wrap"><div class="foot"><div>${brand}<p>${esc(c.footer)}</p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a><p>${esc(c.address)}</p></div><div><strong>Agency</strong>${links(c.links)}</div><div><strong>Services</strong>${links(c.services)}</div><div><strong>Legal</strong>${links(c.legal)}</div></div><div class="fine">${dots}© ${new Date().getFullYear()} ${esc(c.name)}. ${esc(c.disclaimer)}</div></div></footer>
<aside hidden>${dots}<span>Saves this notice choice · <a href="${esc(legalPaths[2])}">Cookie policy</a></span><button>Got it</button></aside><div class="loader" aria-hidden="true"><div class="launch">${img("300221")}${dots}</div></div>`
const hero=`<section class="wrap hero"><div class="intro"><div class="kicker">${dots}Digital marketing agency</div><h1>Google & Meta<br><em>Advertising</em></h1><p>Reach people on Google, Instagram and Facebook with campaigns built around your sales goals.</p><div class="actions">${button(nav.Contact,'Start a project')}${button(nav.Services,'Our services','outline')}</div></div><div class="world"><div class="planet">${img('world','A blue globe floating on clouds')}<canvas class="earth" tabindex="0" role="img" aria-label="Earth rotating above the clouds. Drag or use arrow keys to turn."></canvas><svg class="pin" viewBox="0 0 52 68" aria-hidden="true"><path fill="#cb3034" d="M26 68C20 52 2 44 2 26A24 24 0 0 1 50 26C50 44 32 52 26 68"/><path fill="#ff493e" d="M24 64C18 49 1 41 1 24A23 23 0 0 1 47 24C47 41 30 49 24 64"/><circle cx="24" cy="24" r="10" fill="white"/></svg><svg class="rings" viewBox="0 0 600 480" aria-hidden="true"><g transform="rotate(-16 300 230)" fill="none" stroke-linecap="round"><path d="M87 187C-44 210 0 314 302 314S644 210 512 184" stroke="#85caff" stroke-width="5"/><path d="M87 181C-44 204 0 308 302 308S644 204 512 178" stroke="white" stroke-width="9"/><circle cx="144" cy="295" r="13" fill="#f94143"/><circle cx="425" cy="300" r="11" fill="#13be73"/><circle cx="532" cy="269" r="12" fill="#ffbc08"/></g></svg><div class="bank"></div></div><a href="${esc(paths[0])}" class="orbit g" aria-label="Google Ads">${img('300221')}</a><a href="${esc(paths[1])}" class="orbit m" aria-label="Meta Ads">${img('meta.svg')}</a><a href="${esc(paths[2])}" class="orbit report" aria-label="Analytics"><svg viewBox="0 0 86 55"><path stroke="#11b77c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M6 29L25 14L43 22L74 5M63 5H74V16"/><path d="M11 49v-9M30 49V29M49 49V35M68 49V24" fill="none" stroke="#3586ff" stroke-width="10" stroke-linecap="round"/></svg></a></div></section>`
const platforms=[['ads.svg','Google Ads'],['2111463','Instagram'],['chart.svg','Google Analytics'],['1384060','YouTube'],['facebook.svg','Facebook'],['5968534','Gmail']]
const strip=`<div class="wrap marquee"><div>${[0,1].map(n=>`<div aria-hidden="${!!n}">${platforms.map(([f,l])=>`<span>${img(f)}${l}</span>`).join('')}</div>`).join('')}</div></div>`
const data=[
['Get found when people are ready to buy. We build Search and Shopping campaigns around the terms your customers actually use.'],
['Turn a scroll into a product discovery with creative tests across Instagram and Facebook.','Inside a creative test','In this illustrative scenario, a shoe label has one product and two stories. We compare a fit demonstration with a street-style clip at the same budget, then check purchases as well as views. This example does not represent a verified client result.',[
['Audience planning','We separate first-time visitors from returning shoppers and agree on exclusions for recent customers.'],
['Creative direction','We write hooks, plan shots and adapt the strongest concept for Reels, Stories and Feed.'],
['Test review','We compare orders, cost per sale and frequency to decide whether to refresh the ad or adjust the offer.']]],
['Connect Google Analytics 4 and your ad accounts to see which clicks become leads, sales and repeat orders.','Follow an order','In this illustrative scenario, a shop records two sales for each purchase. We trace a test checkout, find a duplicate confirmation event and verify the corrected count against the order log. This example does not represent a verified client result.',[
['Measurement plan','We map high-value actions and agree on what counts as a lead, an order and a returning customer.'],
['Tag checks','We test event names, currency, transaction IDs and consent behavior in Google Tag Manager.'],
['Reporting','We deliver a dashboard with channel cost, verified conversions and a short list of discrepancies to monitor.']]]]
const section=(id,title,body,cls='')=>`<section id="${id}" class="block ${cls}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`
const grid=items=>`<div class="grid">${items.join('')}</div>`
const accordion=rows=>`<div class="faq">${rows.map(([q,a])=>`<details><summary>${q}<i></i></summary><p>${a}</p></details>`).join('')}</div>`
const cards=section('services','Our advertising <em>services</em>',grid(services.map((s,i)=>`<a class="card service" href="${esc(paths[i])}"><div class="serviceArt"><img decoding="async" width="480" height="480" src="img/service${i}.webp" alt=""></div><h3>${esc(s)}</h3><p>${data[i][0]}</p><b>Explore service ${arrow}</b></a>`)))
const photo=(i,alt)=>`<div class="photo"><img loading="lazy" src="img/photo${i}.webp" alt="${esc(alt)}"></div>`
const about=`<section class="block sky" id="about"><div class="wrap split"><div class="flight"><div class="photo"><img loading="lazy" width="1100" height="733" decoding="async" src="img/studio.webp" alt="Illustration of analysts reviewing Google campaign data"></div><span class="plane"><svg viewBox="0 0 80 74"><path d="M4 23 75 4 22 40Z" fill="#418aff"/><path d="M22 40 75 4 31 64Z" fill="#0b52c1"/><path d="M31 64 37 40 55 42Z" fill="#fabc10"/><path d="M34 40 75 4 59 70Z" fill="white" stroke="#92c8ff" stroke-width="2"/></svg></span></div><div><h2>About <em>${esc(c.name)}</em></h2><p>We bring media buyers, designers and analysts to the same table. Before writing an ad, we ask what a new customer is worth to you.</p><p>That number shapes the channel, the offer and the first test. Every review ends with a decision about where your next dollar goes. We provide independent campaign management, creative planning and measurement services; references to advertising platforms do not imply their endorsement.</p><p>At ${esc(c.name)}, our own scripts, analytics dashboards and API integrations, including the Google Ads API, support everyday Google and Meta campaign management. They automate advertising statistics collection and analysis, consolidate client reports and help optimize bids. As part of the agreed measurement setup, we also import and synchronize conversion data from clients' CRM systems.</p>${button(nav.Contact,'Talk to us','outline')}</div></div></section>`

const campaign=[
 {
 logo:'ads.svg',label:'Google Shopping',summary:'A florist adds delivery cutoffs and filters out searches for free bouquets. Compare two months with the same $1,800 budget.',
 stats:[['Orders',45,72,90,'90 orders'],['Cost per order','$40','$25',50,'$50'],['Conversion rate','3%','4.8%',6,'6%']],
 stages:[['search','Query','Show a search for same-day roses.',2],['shop','Selection','Compare two bouquets in stock.',5],['calendar','Deadline','Show the 2 pm delivery cutoff.',4],['bag','Order','Choose a bouquet and check out.',4]],
 path:['Someone searches for roses with same-day delivery.','A Shopping ad shows the exact bouquet, price and delivery date.','The buyer picks a delivery slot and pays on the product page.','Use order margins to decide which bouquets deserve more budget.'],
 pitch:'Google Shopping.<br>Same-day sales.',
 lines:[['click','Shopping clicks',[920,1100,1320,1500]],['bag','Orders',[32,44,55,72]],['track','Revenue',[1920,2640,3300,4320]]]
 },
 {
 logo:'meta.svg',label:'Instagram Reels',summary:'A shoe brand tests a close-up of the fit against a street scene. Each version runs for a month with $1,440 in spend.',
 stats:[['Purchases',36,60,75,'75 purchases'],['Cost per sale','$40','$24',50,'$50'],['Click rate','1.2%','2%',3,'3%']],
 stages:[['play','Opening','Cut from a city street to the shoe.',3],['heart','Fit','Show how the heel moves on a step.',5],['chat','Review','Add a customer’s sizing tip.',4],['bag','Shop','Tap through to the featured color.',3]],
 path:['A runner pauses on a Reel showing the shoe on a steep hill.','The product tag opens the exact style featured in the video.','The runner checks the size guide and orders a pair.','Compare sales by opening shot and film a new cut of the stronger one.'],
 pitch:'Instagram Reels.<br>From views to sales.',
 lines:[['play','Video plays',[3400,5100,6700,8950]],['heart','Saves',[84,151,192,318]],['bag','Purchases',[22,34,41,60]]]
 },
 {
 logo:'chart.svg',label:'Google Analytics 4',summary:'We compare the same 200 store orders before and after a tracking fix. Matching transaction IDs recovers missing sales and removes duplicates.',
 stats:[['Matched orders',140,196,200,'200 orders'],['Duplicates',18,2,20,'20 events'],['Coverage','70%','98%',100,'100%']],
 stages:[['click','Visit','Follow a tagged ad to a store.',4],['bag','Checkout','Place one test order.',3],['track','Event','Verify the order ID in GA4.',5],['folder','Report','Match the sale to its campaign.',3]],
 path:['A tagged campaign brings a shopper to a product page.','The store keeps the campaign source through checkout.','One purchase event records the order ID, currency and value.','Reconcile the report with paid orders before reallocating spend.'],
 pitch:'Google Analytics.<br>Trace each sale.',
 lines:[['user','Visitors',[2100,2480,3210,4100]],['bag','Checkouts',[152,215,265,321]],['track','Matched orders',[90,131,154,196]]]
 }
][serviceIndex]
const compare=section('results','Before <em>&</em> after',`<div class="comparison card"><div><h3>${img(campaign?.logo||'ads.svg')} ${campaign?.label||'Google Search'}</h3><p>${campaign?.summary||'Same $1,200 spend. Compare a broad campaign with one focused on local delivery searches.'}</p><div class="switch"><button aria-pressed="false">Before</button><button aria-pressed="true">After</button></div><small>Illustrative scenario, not a verified client outcome or a forecast. Results vary with budget, market and execution. Rings show the share of each scale.</small></div><div class="metrics" aria-live="polite"></div></div>`,'sky')
const reviews=section('reviews','Client <em>reviews</em>',`<div class="slider"><button aria-label="Previous review">${arrow}</button><div class="quote card" aria-live="off"></div><button aria-label="Next review">${arrow}</button></div><div class="pages"></div>`)
const pricing=section('pricing','Monthly <em>pricing</em>',grid(c.plans.map(([name,price,desc,...features],i)=>`<article class="card plan"><div class="planTop"><h3>${esc(name)}</h3><img alt="" width="80" height="80" loading="lazy" src="img/plan${i%3}.webp"></div><p>${esc(desc)}</p><strong>${typeof price==='number'?'$'+price.toLocaleString('en-US'):esc(price)}</strong><span class="monthly">/ month</span><ul>${features.map(f=>'<li>'+esc(f)+'</li>').join('')}</ul>${button(nav.Contact,'Choose '+name,i===1?'':'outline')}</article>`))+`<small>Agency management fees in USD per month. Advertising spend is billed separately by each platform. Before you commit, the written proposal must confirm the total payable, tax treatment, any additional costs, billing, renewal and cancellation terms. Choosing a plan only starts an inquiry. See the <a href="${esc(legalPaths[1])}">Terms of Use</a>.</small>`,'sky')
const questions=accordion([
['Which platform should I start with?','Google Search works well when people already look for your product. Meta is a useful starting point for a visual offer people discover while browsing. Neither choice guarantees placements, leads, sales or a particular return.'],
['Do I keep my accounts?','Yes. You keep ownership of your ad accounts and grant access to the people working on your campaign. Use account permissions rather than sharing passwords. Google Ads customer IDs must be available to clients on request.'],
['What do you need to get started?','Share your website, target markets, monthly media budget and one business goal. We will confirm tracking and creative needs in the proposal.'],
['How will I know what changed?','Each review compares spending and conversions with the agreed baseline and explains the next test.'],
['Can we work on a single project?','Yes. Select '+esc(c.form.options[c.form.options.length-1]||'a service')+' and describe your launch, audit or creative brief.'],
['What is included in the monthly price?','The plans list agency management work. Platform advertising spend is separate. The written proposal must identify the full cost, applicable taxes and any additional production or tool charges before you accept.'],
['Does an inquiry commit me to payment?','No. Sending the form or choosing a plan does not place an order. Payment, renewal, cancellation, refunds and handover for any paid work must be agreed in writing before you commit; mandatory legal rights remain unaffected.']])
const contact=section('contact',esc(c.collaboration.title),`<div class="contact"><div><p>${esc(c.collaboration.text)}</p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
<form class="card" action="${esc(c.form.endpoint)}" method="post"><div class="formTitle">${dots}<h3>Start a conversation</h3></div><div class="fields"><label>Name<input name="name" required maxlength="100" autocomplete="name" placeholder="Your name" pattern=".*\\S.*"></label><label>Email<input type="email" name="email" required maxlength="254" autocomplete="email" placeholder="you@company.com"></label></div>
<input hidden tabindex="-1" name="website" autocomplete="off"><label>Interested in<span class="select"><select name="service" required><option value="" disabled selected>Select a service</option>${c.form.options.map(k=>'<option value="'+esc(k)+'">'+esc(k)+'</option>').join('')}</select></span></label>
<label>Message<textarea name="message" maxlength="3000" rows="2" required placeholder="What would you like to achieve?"></textarea></label>
<label class="consent"><input type="checkbox" name="consent" value="yes" required><svg aria-hidden="true" viewBox="0 0 20 20"><path d="m4 10 4 4 8-9"/></svg><span>I have read the <a href="${esc(legalPaths[0])}">Privacy Policy</a>. My details will be used to respond to this inquiry, without a marketing subscription.</span></label>
<button class="btn">${esc(c.form.button)} ${arrow}</button><div role="status"></div></form></div>`,'sky')
const models=[
 [['Monthly spend',200,10000,100,1500,'$'],['Cost per click',1,20,.5,2.5,'$'],'Estimated clicks',(a,b)=>Math.floor(a/b)],
 [['Impressions',5000,200000,5000,50000,''],['Click-through rate',.1,8,.1,1.5,'%'],'Estimated clicks',(a,b)=>Math.round(a*b/100)],
 [['Ad spend',100,20000,100,2000,'$'],['Tracked revenue',0,80000,500,7000,'$'],'Return on ad spend',(a,b)=>(b/a).toFixed(2)+'×']
]
function calculator(i){
 const model=models[i]
 return section('estimate',['Plan your clicks','Explore your reach','Calculate ROAS'][i],`<div class="card calc">${model.slice(0,2).map(([label,min,max,step,value])=>`<label>${label}<output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')}<div>${model[2]}<output></output></div></div><small>Adjust the sliders to model a scenario. These estimates use your inputs, not live account data, and do not predict performance. Actual results depend on budget, auction conditions, creative, tracking and your website. ROAS compares revenue with ad spend; it does not measure profit or deduct agency fees and other costs. No placement, ad approval or commercial result is guaranteed.</small>`)
}
const icons={
search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
shop:'M3 9l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 13v8h14v-8M10 21v-6h4v6',
play:'M3 5h18v14H3zM10 9l5 3-5 3z',
track:'M3 19V5m0 14h18M6 14l5-6 4 3 5-7m-5 0h5v5',
folder:'M2 6V4h7l3 3h9v12H2V6m0 4h19',
pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
calendar:'M3 5h18v16H3zM7 3v5m10-5v5M3 11h18m-14 5h3m4 0h3',
bookmark:'M5 3h14v18l-7-5-7 5z',
heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6z',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 1 1 16 0',
mail:'M2 5h20v14H2zM2 5l10 8L22 5',
click:'M7 5l14 7-6 2 4 6-3 2-4-7-4 5zM3 2l1 1M9 1v1M1 8h2',
bag:'M4 7h16l1 14H3zM8 10V6a4 4 0 1 1 8 0v4',
chat:'M3 3h18v14H9l-6 4zM7 8h10M7 12h6',
pause:'M8 5v14m8-14v14'
}
const icon=k=>`<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const globeFAQ=`<div class="miniEarth"><div class="planet"><canvas class="earth" tabindex="0" role="img" aria-label="Rotating Earth. Drag or use arrow keys to turn."></canvas><div class="bank"></div></div><i>?</i><i>?</i><i>?</i></div>`
const channels=[
 ['300221','Google Search','Reach shoppers who already know what they need. Pair each query with the right product page.'],
 ['pin','Google Maps','Show directions, store hours and nearby offers to people searching in your area.'],
 ['ads.svg','Google Ads','Choose where your budget goes and track the orders each campaign brings in.'],
 ['1384060','YouTube','Show the product in action before the viewer can skip the ad.'],
 ['chart.svg','Analytics','Follow the journey from the first visit to checkout and spot where shoppers leave.']
]
const report=[
 ['Clicks','2,520','#1669df','0,86 8,72 16,75 24,58 32,70 40,43 48,49 56,28 64,40 72,25 80,36 90,13 100,7'],
 ['Orders','126','#d43f34','0,89 8,77 16,81 24,74 32,45 40,62 48,52 56,64 64,37 72,43 80,16 90,23 100,9'],
 ['Spend','$1,260','#078552','0,91 8,80 16,59 24,69 32,48 40,53 48,30 56,46 64,25 72,48 80,37 90,32 100,19']
]
const laptop=`<div class="laptop">
<img src="img/dashboard.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Laptop with an interactive sample campaign">
<div class="screen">
<div class="screenTitle">${img('ads.svg')}Google Ads<small>April · Demo</small></div>
<div class="screenTabs">${report.map(([label,value,color])=>`<button style="--metric:${color}">${label}<b>${value}</b></button>`).join('')}</div>
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path stroke="#e2ebf5" stroke-width="1" d="M0 10H100M0 35H100M0 60H100M0 85H100"/><polyline fill="none" vector-effect="non-scaling-stroke" stroke-width="2.4" stroke-linejoin="round" pathLength="1"/></svg>
<div class="dates"><span>Apr 1</span><strong aria-live="polite"></strong><span>Apr 30</span></div>
</div></div>`
const network=section('network','Your Google <em>campaign</em>',`
<div class="arc">
<svg class="orbitLine" viewBox="0 0 1000 500" aria-hidden="true"><path d="M75 354 Q115 44 500 44 T925 354" fill="none" stroke="#bfdcff" stroke-width="2"/><path d="M75 354 Q115 44 500 44 T925 354" fill="none" stroke="#287af6" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 83"/></svg>
${laptop}
${channels.map(([file,title],i)=>`<button aria-pressed="${i===2}"><span>${i===1?icon('pin'):img(file)}</span><b>${title}</b></button>`).join('')}
</div><p class="arcTip" aria-live="polite">${channels[2][2]}</p>`)
const trends=campaign?.lines||[
 ['click','Ad clicks',[1200,1650,2100,2520]],
 ['bag','Orders',[48,72,105,126]],
 ['track','Revenue',[2400,3600,5250,6300]]
]
const growth=section('growth','Campaign <em>growth</em>',`
<div class="trendPanel">
<div class="trendChart"><h3>${img(campaign?.logo||'ads.svg')}<span>Ad clicks</span><small>Sample campaign</small></h3>
<div class="columns" aria-live="polite">${['Jan','Feb','Mar','Apr'].map(m=>`<div><div><b></b></div>${m}</div>`).join('')}</div></div>
<div class="trendStats">${trends.map(([ic,label],i)=>`<button aria-pressed="${!i}">${icon(ic)}<span>${label}<strong></strong></span><small></small></button>`).join('')}</div>
</div><p class="trendNote">Illustrative data, not verified client results or a forecast. Each card shows April’s total and the change since January. Growth is not guaranteed.</p>`,'sky')
const library=[
 ['Where should I run my first ad?','Start with Google Search if customers already look for your product. For a product that needs a visual demo, test a short video on Instagram or YouTube.',services[0],paths[0],services[1],paths[1],'platform channel start advertising facebook'],
 ['How much should I budget?','Multiply your target number of orders by what you can afford to spend on each sale. For 20 orders at $25 each, plan for $500 in media spend. This is a budgeting example, not a promise of 20 orders; actual acquisition costs vary. Agency fees are separate.','Monthly pricing','#pricing','Click calculator',paths[0]+'#estimate','price fees costs plans money spend payment'],
 ['How do I track a purchase?','Set up a purchase event with a unique order ID, value and currency. Place a test order and check that it appears only once in your report.',services[2],paths[2],'Sample report','#growth','tracking conversion ga4 sales data duplicate revenue'],
 ['Can I reach local customers?','Keep your Google Business Profile current and set a service area in Google Ads. Check which search terms bring people to the store.','Local discovery','#local','Campaigns','#explore','nearby maps business shop location'],
 ['What should a video ad show?','Open with the problem, show the product solving it and end with one clear action. Try two openings with the same offer.','Storyboard','#reel','Creative tests',paths[1]+'#brief','creative seconds clips reels short content'],
 ['How do I start a project?','Send your website, goal, target market and monthly budget. We’ll use those details to prepare a proposal.','Contact us','#contact','Services','#services','collaborate proposal agency cooperation contact email']
]
const help=section('answers','Ad <em>answers</em>',`
<div class="lookup">
<div class="papers">${['Brief','Budget','Report'].map((k,i)=>`<button data-help="${i}"><b>${k}</b><i></i><i></i></button>`).join('')}</div>
<div class="lookupBox"><div class="searchBox">${img('300221')}<input type="search" aria-label="Search advertising questions" placeholder="Search advertising questions" value="${library[0][0]}" maxlength="100" autocomplete="off"><button type="button" aria-label="Clear search">×</button></div>
<div class="answersList" aria-live="polite"></div></div></div>`)

const toolsRow=[['search','Search ads','Match real queries to the right landing page.',paths[0]+'#estimate'],['shop','Local discovery','Help nearby customers find your business.',nav.Home+'#local'],['play','Short video','Plan a story for YouTube or Instagram.','#reel'],['track','Event tracking','See which visits lead to paid orders.',paths[2]+'#brief']]
const toolkit=`<div class="wrap shortcuts">${toolsRow.map(([ic,k,v,url])=>`<a href="${esc(url)}">${icon(ic)}<div><b>${k}</b><p>${v}</p><strong>Explore ${arrow}</strong></div></a>`).join('')}</div>`
const articles=[
 ['Search intent','From keywords to orders',paths[0]],
 ['Video launch','A 15-second storyboard','#reel'],
 ['Local discovery','Bring shoppers through the door','#local'],
 ['Creative tests','Compare two product stories',paths[1]],
 ['The studio','How we plan a campaign','#about'],
 ['Measuring sales','Connect visits to revenue',paths[2]]
]
const gallery=section('explore','Campaign <em>explorer</em>',`
<div class="lane">${[['search','Discovery'],['pin','Local reach'],['play','Video'],['heart','Social'],['track','Measurement']].map(([ic,k],i)=>`<button data-index="${[0,2,1,3,5][i]}">${icon(ic)}${k}</button>`).join('')}</div>
<div class="stories">${articles.map(([title,sub,url],i)=>`<a draggable="false" href="${esc(url)}"><img draggable="false" loading="eager" decoding="async" fetchpriority="low" width="621" height="412" src="img/story${i}.webp" alt=""><div><h3>${title}</h3><span>${sub}</span></div></a>`).join('')}</div>
`,'sky')
const milestones=[
 ['folder','Build your profile','Collect business details, opening hours and a clear photo of the entrance.'],
 ['pin','Check the map','Test the route from the nearest landmark and confirm the pin marks the right door.'],
 ['calendar','Plan a local offer','Match the dates on your profile, ads and landing page before launch.']]
const local=section('local','Get found <em>locally</em>',`<div class="localGrid"><img width="800" height="800" loading="lazy" decoding="async" src="img/store.webp" alt="Bakery on Google Business Profile and Maps"><div class="milestones">${milestones.map(([ic,k,v],i)=>`<button aria-pressed="${i===1}"><span>0${i+1}</span>${icon(ic)}<strong>${k}</strong><small>${v}</small></button>`).join('')}</div></div>`)
const stages=campaign?.stages||[['play','Hook','Show a warm croissant breaking open.',3],['search','Discovery','Show the bakery in a local search.',4],['pin','Directions','Trace a short walk from the station.',5],['shop','Visit','Invite viewers to stop by today.',3]]
const reel=section('reel','A 15-second <em>ad</em>',`<div class="board"><button class="clock" aria-label="Play storyboard"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="71"/><circle pathLength="15" cx="80" cy="80" r="71"/></svg><strong>15</strong><span>seconds</span><b>Play</b></button><div class="frames">${stages.map(([ic,k,v,d])=>`<button><strong>${k}</strong>${icon(ic)}<b>${d}s</b><span>${v}</span></button>`).join('')}</div></div>`,'sky')
const route=['Reach','Click','Convert','Growth'].map((k,i)=>[null,k,campaign?.path[i]])
const stepArt=[
 '<circle cx="24" cy="12" r="9"/><path d="M7 39v-5c0-15 34-15 34 0v5Z"/>',
 '<path d="m18 15 24 11-11 3 6 10-6 3-6-10-6 7Z"/><path stroke="currentColor" stroke-width="4" stroke-linecap="round" d="M7 5l5 5M3 19h8m-2 12 4-5M20 2v7m11-4-5 5"/>',
 '<path d="M5 42V31h8v11zm14 0V24h8v18zm14 0V18h8v24z"/><path d="m4 23 12-12 8 5L39 4m-9 0h9v9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4"/>',
 '<path d="M9 10h34l-6 18H14Z"/><path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" d="M3 5h5l7 28h23"/><circle cx="18" cy="40" r="4"/><circle cx="34" cy="40" r="4"/>'
]
const conversion=`<section class="block" id="conversion"><div class="wrap convertScene">
<div class="convertCopy"><h2>Clicks that<br><em>convert.</em></h2><h3>${campaign?.pitch}</h3><p aria-live="polite">${route[0][2]}</p></div>
<div class="stairs">
<svg class="runway" viewBox="0 0 500 450" aria-hidden="true"><path fill="#f3d9a8" d="M44 369 386 47 421 63 108 433Z"/><path d="M68 398 406 54" stroke="#fff1d2" stroke-width="5"/><path class="spark" d="M68 398 406 54" stroke="white" stroke-width="8" stroke-linecap="round" stroke-dasharray="35 500"/></svg>
${route.map(([ic,k],i)=>`<button style="--step:${i}" aria-pressed="${!i}"><svg viewBox="0 0 48 48" aria-hidden="true">${stepArt[i]}</svg>${i===3?'Growth':k}</button>`).join('')}
<a class="bullseye" aria-label="Discuss your campaign" href="${esc(nav.Contact)}"><svg viewBox="0 0 140 164"><circle cx="64" cy="65" r="61" fill="#3889de"/><circle cx="64" cy="65" r="48" fill="#fff"/><circle cx="64" cy="65" r="35" fill="#ee493e"/><circle cx="64" cy="65" r="19" fill="#ffbf23"/><path fill="#fff" opacity=".53" d="m64 65-48 54 34 12Z"/><path class="cursor" fill="#10233f" stroke="#fff" stroke-width="2" stroke-linejoin="round" d="M64 65l55 49-21 2 14 29-15 7-14-29-14 16Z"/></svg></a>
</div></div></section>`

function detail(i){
 const [lead,title,example,steps]=data[i]
 const headlines=services,words=['for sales','for brands','that fits']
 return `<section class="hero wrap channel"><div class="intro"><div class="kicker">${dots} ${esc(c.name)} services</div><h1>${esc(headlines[i])}<br><em>${words[i]}</em></h1><p>${lead}</p><div class="actions">${button(nav.Contact,'Start a project')}${button(i?'#brief':'#estimate','See how','outline')}</div></div><div class="channelArt">${img('hero'+i,services[i])}<div class="bank"></div><span>${icon(['search','heart','track'][i])}</span><span>${icon(['pin','play','bag'][i])}</span></div></section>
`+toolkit+(i?`<section class="block sky" id="brief"><div class="wrap split"><div><h2>${title}</h2><p>${example}</p>${photo(i+4,services[i]+' example')}</div>${accordion(steps)}</div></section>`:'')+reel+conversion+compare+growth+calculator(i)
}

const symbols={
 privacy:'<path fill="#4285f4" d="M32 3 57 13v17Q56 50 32 61 8 50 7 30V13Z"/><path fill="#2262cd" d="M32 3 57 13v17Q56 50 32 61Z"/><path stroke="white" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="m20 31 8 8 16-17"/>',
 terms:'<path fill="#34a853" d="M11 4h29l13 14v41H11Z"/><path fill="#ffd04a" d="M39 4v15h14Z"/><path stroke="white" stroke-width="4" stroke-linecap="round" d="M21 27h22M21 36h22M21 45h14"/>',
 cookies:'<path fill="#fbbc04" d="M57 30A27 27 0 1 1 32 5Q30 18 42 17Q43 30 57 30"/><circle fill="#4285f4" cx="21" cy="24" r="5"/><circle fill="#ea4335" cx="40" cy="40" r="5"/><circle fill="#34a853" cx="22" cy="45" r="4"/><circle fill="#4285f4" cx="53" cy="10" r="5"/>'
}
const badge=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${symbols[k]}</svg>`
function legal(){
 const rows={
 privacy:[
 ['Who is responsible',`This notice covers personal data received through the ${esc(c.name)} website and its inquiry email. The website operator is the controller for this information: it decides why and how inquiries are handled. Contact us at <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>${c.address?' or at '+esc(c.address):''} with questions or requests about your data. Client campaign data processed under a separate service agreement is subject to that agreement and any applicable data processing terms.`],
 ['Information you provide','The project form requires your name, email address, service interest, message and acknowledgment that you have read this notice. If you choose a plan, its name is added to your message. You may also provide a website, business details or a proposed budget in your message or email. These details come directly from you. Providing them is voluntary, but the form cannot be sent without its required fields; without usable contact details we may be unable to respond. Browsing does not require an inquiry or an account.'],
 ['What to leave out','A link to a public page and a brief description of the campaign are usually enough. Please do not send account passwords, payment information, customer lists or sensitive personal information in the form. If you include another person’s information, make sure you are authorized to share it and that they know why it is being provided.'],
 ['Technical information','Loading a page and submitting a form sends connection information to the hosting system, including an IP address and browser request headers. Depending on the hosting and email configuration, providers may keep access, delivery and error logs containing timestamps, requested URLs, browser details and delivery diagnostics. The form checks required fields, the service selected, acknowledgment and anti-spam signals. The website also saves a notice preference in your browser, as explained in the Cookie Policy.'],
 ['Purposes and legal grounds','We use inquiry details to answer questions, assess a requested project, prepare a proposal and manage related correspondence. Where the GDPR applies, steps you request before entering a contract, and performance of a contract with you, rely on Article 6(1)(b). Business contact correspondence where you act for an organization, proportionate security checks and the handling of legal claims rely on legitimate interests under Article 6(1)(f): communicating with potential clients, protecting the website and establishing or defending rights, balanced against your rights. Records required by applicable law rely on Article 6(1)(c). We do not treat acknowledgment of this notice as blanket consent. Any separate activity that requires consent must have its own valid consent process.'],
 ['Processing and delivery','The form sends its fields to the website server for validation, then passes the inquiry to the agency mailbox through the configured email service. The form does not create an inquiry database entry, but messages can be held in mailboxes and provider systems. It does not create an account, enroll you in a mailing list or make a purchase. A success message means the mail transport accepted the request; it does not prove delivery to an inbox or that a person has read it.'],
 ['Service providers and sharing','Hosting and email providers process the connection details and message content needed to operate the site and deliver correspondence. Information may also need to be disclosed to professional advisers or competent authorities where necessary for a legal obligation or legal claim. The website form does not sell contact details or send inquiries to Google Ads or Meta for audience targeting. Platform names and locally hosted icons do not themselves transmit inquiry data to those platforms. An inquiry alone does not grant permission to publish your name, logo or message as a testimonial or case study. Ask us for the providers relevant to your correspondence.'],
 ['Retention','We retain inquiry correspondence only for as long as needed to answer the request, discuss a proposal and manage any resulting work. The retention decision depends on whether discussions are ongoing, an agreement exists, accounting records are legally required or a dispute needs to be resolved. Information no longer needed for these purposes is to be deleted or anonymized, subject to applicable legal duties. Hosting logs, email records and backups may have separate provider retention arrangements. You can ask about the period or criteria applicable to your information; clearing browser storage does not delete email correspondence.'],
 ['Your rights','Where applicable data protection law provides these rights, you may request access, a copy, correction, erasure, restriction or portability of your personal data. You may object to processing based on legitimate interests, taking account of your particular situation, and to direct marketing at any time. If an activity relies on consent, you may withdraw it without affecting the lawfulness of processing before withdrawal. Rights can have legal conditions or exceptions, including records that must be retained by law. We respond within applicable statutory deadlines. You may also complain to the competent data protection authority; under the GDPR this can be the authority where you live, work or where the alleged infringement occurred.']
 ],
 terms:[
 ['General information',`These Terms govern use of the ${esc(c.name)} website, its service information and planning tools. References to we or us mean the website operator. You can browse service descriptions, compare budgets and contact us about a project. The website is intended for people exploring advertising and measurement services for a business. Questions about the site or a proposal can be sent to <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>${c.address?' or to '+esc(c.address):''}. The <a href="${esc(legalPaths[0])}">Privacy Policy</a> explains personal data handling, and the <a href="${esc(legalPaths[2])}">Cookie Policy</a> explains browser storage.`],
 ['Using this website','Use the website lawfully and provide accurate contact details. Submit only material and personal data you are entitled to share, and obtain any permissions required to act for a business. Do not send malicious code, interfere with the website, attempt unauthorized access or use the form for spam. Sending a request, selecting a plan or using a calculator does not place an order, create a subscription or authorize a charge.'],
 ['Services and project scope','Services described here include Google Ads and Meta Ads campaign planning and management, creative testing, conversion tracking and analytics reporting. An engagement requires a separate written agreement identifying the parties, channels, markets, deliverables, access, approvals and timeline. A listed service is not permission to access an account or launch an ad. Changes to scope, costs and advertising budgets require agreement before additional work or spending.'],
 ['Fees, taxes and payments','Monthly plans display agency management fees in US dollars for the listed scope. Media spend is separate and, as stated alongside the plans, is billed by the advertising platforms. The written proposal must confirm the total amount payable, applicable taxes and whether they are included, any production or third-party tool charges, payment timing, billing intervals and renewal arrangements before you commit. No payment is collected through this website form. Agency management fees must be distinguished from platform charges in the written offer and invoices. Calculator budgets are planning inputs, not service prices or spending authorizations.'],
 ['Account access and reporting','Clients retain control of their advertising accounts. Any access must use agreed account roles and permissions; never send passwords through the contact form. Google Ads work must use an account dedicated to the end advertiser. Clients must be able to obtain their Google Ads customer ID on request. Reporting should distinguish platform advertising costs from agency fees and identify the relevant reporting period. Direct account access lets clients check platform costs and performance independently.'],
 ['Examples and no guarantee of results','Campaign scenarios, before-and-after comparisons, sample dashboards and growth charts are illustrative planning examples, not verified client outcomes or predictions. Calculators use the values shown or entered, not live advertising account data. No particular ad position, approval, click volume, lead count, sales, revenue, profit or return on ad spend is guaranteed. Actual results depend on factors including budget, competition, auction conditions, targeting, creative, measurement accuracy and the client website. A past outcome or an individual testimonial, if published, cannot establish what another client will achieve.'],
 ['Intellectual property and platform status',`Website content and campaign materials may be protected by copyright and other intellectual property rights. Browsing grants no ownership or general right to reproduce them beyond uses permitted by law or the rights holder. Rights to commissioned work, third-party assets and any portfolio reuse must be addressed in the project agreement. Google, Meta and other product names and marks belong to their respective owners. We are an independent agency, not Google or Meta, and are not affiliated with or endorsed by them. Naming a platform or showing its logo does not claim certification or partner status. Google explains agency relationships in its <a href="https://support.google.com/adspolicy/answer/9457109?hl=en">Advertiser guide: Working with third parties</a>.`],
 ['Cancellation, refunds and handover','You can end an inquiry without placing an order by telling us you do not wish to proceed. For paid work, the project agreement must specify any minimum term, renewal, notice period, cancellation procedure, refunds and account or asset handover before you commit. No standard cancellation fee, refund deadline or no-refund rule is established by this website. Platform charges and credits are also subject to the relevant platform terms. Any mandatory consumer cancellation, withdrawal or refund rights remain unaffected.']
 ],
 cookies:[
 ['Cookies and local storage',`This policy explains storage used by the ${esc(c.name)} website. Cookies are small pieces of information a browser may send with requests to a website. Local storage is saved in the browser for a particular site address and is not automatically included in web requests. Both can fall under rules about storing or accessing information on a device. The website scripts do not set HTTP cookies; they use the single notice preference described below.`],
 ['Notice preference','The local storage key is cirrovia-notice. Its value is 1 after you choose Got it. Its sole purpose is to keep the notice closed in that browser for the same site address. It contains no name, email address, campaign data, advertising identifier or consent timestamp. The website code reads it to decide whether to show the notice and does not send its value to an advertising platform. This is a notice preference, not a record of consent to analytics, advertising or all data processing.'],
 ['How long it lasts','The preference has no automatic expiry. It remains until you clear site data or use a browser setting that deletes local data. Other devices and private windows may display the notice again.'],
 ['Essential and functional storage','The page scripts do not set authentication, shopping cart or payment cookies, and they do not require the notice preference to display pages or accept an inquiry. Saving that preference supports the notice interface only. Network requests still take place when pages load or a form is sent, even if local storage is blocked. Hosting security or access systems, if present, operate separately from this preference.'],
 ['Analytics and advertising cookies','These pages do not load Google Analytics, Google Tag Manager, Google Ads conversion or remarketing tags, or the Meta Pixel. They therefore do not set analytics or advertising cookies through those tools. Charts and calculators run locally in your browser. References to Google Ads, Meta Ads and analytics describe services offered to clients; they do not activate those services on this website.'],
 ['Third parties and hosting','Images, platform icons, fonts and website scripts are served with the site rather than embedded from an advertising platform. Following an external link opens a separate service with its own data handling and storage policies. Hosting, proxy or preview access systems may add security or sign-in cookies outside the page scripts. Any such provider cookies and their lifetimes depend on the deployed service; they are not authorized by choosing Got it.'],
 ['Managing storage','To remove the notice choice or show the notice again, open your browser privacy settings, find this website under site data and clear its local storage. You can also block site storage or use a private window. If storage is unavailable, the pages remain usable and the notice may appear again on the next page. Deleting the preference does not delete messages already sent, withdraw an inquiry or change settings on other websites.']
 ]}
 const lead={privacy:'How we handle the information you share when you start a conversation.',terms:'What to expect when you explore our services, compare plans or request a proposal.',cookies:'What this site remembers in your browser and how you can change it.'}
 rows.privacy.push(
 ['International processing','Where a hosting or email provider processes data outside your country, the applicable transfer rules depend on the provider locations and the data protection law governing the processing. Transfers subject to the GDPR require an appropriate legal mechanism, such as a relevant adequacy decision or appropriate safeguards, unless a lawful exception applies. Sending an inquiry is not consent to unrestricted international transfers. Contact us for the provider locations and any applicable safeguards relevant to your information.'],
 ['Security and confidentiality','The form handler validates submissions and uses origin and anti-spam checks. Where configured SMTP uses TLS, it verifies the mail server certificate. These measures reduce particular risks but do not guarantee complete security, uninterrupted availability or end-to-end encryption of email. Only send information needed to discuss a project. If account access is later required, use agreed account permissions rather than sharing credentials in a message.'],
 ['Campaign tools and automated decisions','No live advertising account is connected to the public calculators. Changing a slider, browsing the gallery or playing the storyboard does not share those inputs with an advertising platform or create a media order. Those controls keep their current state in page memory, without a stored viewing history. This website does not use inquiry data for profiling or solely automated decisions with legal or similarly significant effects. Technical validation can reject an incomplete or invalid form without assessing your suitability as a client.'],
 ['Children and business inquiries','This website presents services for business use and does not seek personal data from children. Children should not submit personal information through the inquiry form. If you believe a child has provided information, contact us so that it can be located and handled under applicable law, including deletion where required.'],
 ['Questions about your data',`Send privacy requests to <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>, preferably from the address used for the inquiry, with its approximate date and topic. We may need proportionate information to verify identity and protect the correspondence before disclosure or deletion. Do not send identity documents or passwords unless a necessary and appropriate verification method has been explained. The required form checkbox acknowledges that you have read this notice; it is not permission for unrelated marketing.`],
 ['Notice updates','Last updated: 17 December 2026. This notice may need to change when website features, providers, processing purposes or legal requirements change. The revised notice will identify its update date. Where the law requires additional information or new consent for a changed activity, posting an update alone does not replace that requirement.'],
 ['Google Ads API and Advertising Account Data',`With client authorization, ${esc(c.name)} accesses and processes client advertising account data through Google APIs, including the Google Ads API. Access is limited to the permissions needed for the agreed services. This data may include campaign settings, advertising spend, impressions, clicks, conversions and other performance statistics.</p><p>We use this data solely to manage and optimize advertising campaigns, analyze performance and prepare client reports, including bid optimization and agreed CRM conversion imports and synchronization.</p><p>Advertising account data is stored and processed securely, with access restricted to authorized personnel who need it to provide the agreed services. Service providers processing it on our behalf may access only the data needed for their work and must follow our instructions and confidentiality requirements. We do not sell, rent or commercially resell this data, share it with third parties for their own purposes, or use it for purposes unrelated to the agreed services. Disclosures required by law remain subject to the provisions of this policy.</p><p>Clients may request deletion of their advertising account data by emailing <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>. We may need to verify the requester's authority; any applicable legal retention duties will be explained when handling the request.`])
 rows.terms.push(
 ['Interactive planning tools','The storyboard, local profile checklist and sample customer journey are planning aids. Playing a video sequence or browsing an idea does not create an advertisement, reserve a placement or update a business profile.'],
 ['Approval before launch','A campaign brief should specify the approved message, regions, dates and spending limit. Check stock availability, offer conditions and landing pages before approving the creative. Budget changes require separate agreement.'],
 ['Reporting differences','Ad platforms and checkout systems may use different attribution windows, currencies or time zones. When reviewing results, compare the same date range and confirm whether returns or canceled orders are included. Return on ad spend compares attributed revenue with ad spend; it is not profit and does not account for agency fees, product costs or all other expenses.'],
 ['Client responsibilities','Clients are responsible for the accuracy and legality of their offers, claims, prices and supplied materials, as well as permissions for customer information, images and testimonials. Before measurement or advertising tools are installed on a client site, the parties must agree responsibilities for privacy notices, consent, access and any required data processing terms. These responsibilities do not remove obligations that the law places on the agency itself.'],
 ['Third-party platforms','Google, Meta and other service providers apply their own account, billing, advertising and data use terms. They can change features, reject ads or restrict accounts under their rules. We do not control their decisions or guarantee continued access, approval or policy compliance outcomes. External links are provided for relevant information; their inclusion does not create an endorsement or a contract with the linked provider.'],
 ['Website information and liability','Service information and tools support a discussion about a project and are not individualized legal, tax or financial advice. Website availability, estimates and third-party information may be affected by errors or changes. Responsibility for losses is determined by applicable law and any valid project agreement. Nothing here excludes or limits liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence where such exclusion is unlawful, or any other liability or remedy that cannot lawfully be excluded or limited.'],
 ['Applicable law and disputes','Unless a valid project agreement provides otherwise, the law and courts with jurisdiction are determined by the applicable conflict-of-law and jurisdiction rules. Any mandatory protections, including consumer protections where applicable, remain available. Please contact us about a concern so it can be considered; doing so does not prevent you from exercising statutory rights or approaching a competent authority or court.'],
 ['Updates and contact',`Last updated: 17 December 2026. Website Terms may be revised as services or legal requirements change, with the update date shown here. A website update does not itself amend an existing signed project agreement or authorize new charges. Contact <a href="mailto:${esc(c.email)}">${esc(c.email)}</a> about these Terms, a proposal, cancellation or a service concern.`])
 rows.cookies.push(
 ['Browsing the gallery','The campaign gallery keeps its position in page memory. It does not write your viewing history to local storage.'],
 ['Temporary controls','The current review, globe angle, storyboard playback position and calculator values are held in page memory. They do not create an advertising profile or follow you to other websites.'],
 ['Consent and future tools','Got it dismisses this notice and saves that choice only. It is not an Accept all button and does not authorize analytics or advertising tracking. No such optional tracking is active in these pages. If optional tools are introduced, their providers, purposes, storage and durations must be explained and legally required consent obtained before activation. Users must then be able to refuse and withdraw that consent; this notice preference cannot substitute for that mechanism.'],
 ['Policy updates and questions',`Last updated: 17 December 2026. Changes to website features or hosting may require an updated storage notice and, where legally required, a separate consent choice. See the <a href="${esc(legalPaths[0])}">Privacy Policy</a> for connection details, inquiries and your data rights. Questions about site storage can be sent to <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>.`])
 const titles=['privacy','terms','cookies']
 return `<section class="lawHero"><div class="wrap"><div><div class="kicker">${dots} ${esc(c.name)} · Legal</div><h1>${esc(legalTitle)}</h1><p>${lead[page]}</p></div><div class="seal">${badge(page)}${dots}</div></div></section>
 <div class="wrap lawLayout"><div class="lawNav"><div class="reading"><i></i></div><strong>Legal center</strong>${Object.entries(c.legal).map(([k,url],i)=>`<a href="${esc(url)}" ${titles[i]===page?'aria-current="page"':''}>${badge(titles[i])}<span>${esc(k)}</span></a>`).join('')}<div class="toc">${rows[page].map(([q],i)=>`<a href="#topic${i}">${q}</a>`).join('')}</div></div>
 <article class="lawText">${rows[page].map(([q,a],i)=>`<section id="topic${i}"><div class="lawIcon">${icon(['mail','folder','track','user','calendar','chat','search','play','bookmark','click'][i%10])}</div><h2>${q}</h2><p>${a}</p></section>`).join('')}<div class="lawMail">${dots}<h2>Have a question?</h2><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div></article></div>`
}

const faq=section('questions','Common <em>questions</em>', '<div class="qaLayout">'+globeFAQ+questions+'</div>')
document.title=(c.tabName||c.name)+' | '+(home?c.title:legalTitle||services[serviceIndex])
$('link[rel=icon]').href=c.favicon||c.logo
document.body.innerHTML=header+'<main>'+(home?hero+strip+cards+about+gallery+network+local+reel+compare+growth+reviews+pricing+help+faq+contact:legalTitle?legal():detail(serviceIndex))+'</main>'+footer
if($('.calc')){
 const model=models[serviceIndex]
 const update=()=>{
 const values=all('.calc input').map((el,i)=>{
 const unit=model[i][5],n=Number(el.value)
 all('.calc output')[i].textContent=(unit==='$'?'$':'')+n.toLocaleString('en-US')+(unit==='%'?'%':'')
 return n
 })
 $('.calc div output').textContent=model[3](...values).toLocaleString('en-US')
 }
 $('.calc').oninput=update
 update()
}
if(home){
 const setActive=()=>all('nav a').forEach(el=>{
 if(el.hash===location.hash||(!el.hash&&location.hash==='#top'))el.setAttribute('aria-current','location')
 else el.removeAttribute('aria-current')
 })
 setActive()
 addEventListener('popstate',setActive)
 document.addEventListener('click',()=>requestAnimationFrame(setActive))
}
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const compact=matchMedia('(max-width:1050px)')
compact.onchange=()=>menu(false)
function menu(open){
 if(!open&&!document.body.classList.contains('open'))return
 for(const el of all('main,footer,aside'))el.inert=open
 if(open)$('#menu').scrollTop=0

 document.body.classList.toggle('open',open)
 $('.burger').setAttribute('aria-expanded',open)
}
$('.burger').onclick=()=>menu(!document.body.classList.contains('open'))
function closeMenus(){
 menu(false)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open')){closeMenus();$('.burger').focus()}})
document.onclick=e=>{
 const link=e.target.closest('a')
 if(!e.target.closest('.drop')&&!e.target.closest('.burger,nav')||link)closeMenus()
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.origin!==location.origin||!link.pathname.endsWith('.html'))return
 if(home&&link.pathname.endsWith('/index.html')){
  e.preventDefault()
  const id=link.hash||'#top'
  history.pushState(null,'',id)
  if(id==='#top')scrollTo({top:0,behavior:motion?'smooth':'instant'})
  else document.getElementById(id.slice(1))?.scrollIntoView({behavior:motion?'smooth':'instant'})
 }else if(motion&&link.pathname!==location.pathname){
  e.preventDefault()
  $('.loader').classList.add('show')
  setTimeout(()=>location.assign(link.href),240)
 }
}
addEventListener('pageshow',()=>$('.loader').classList.remove('show'))
function notice(){
 try{
 $('aside').hidden=!!localStorage.getItem('cirrovia-notice')
 }catch{$('aside').hidden=false}
}
notice()
$('aside button').onclick=()=>{$('aside').hidden=true;try{localStorage.setItem('cirrovia-notice','1')}catch{}}
if(home){
 const info=[['We finally knew which searches led to bookings. That changed how we spent our Friday budget.','Local services · Google Ads'],['Seeing two edits side by side helped us understand why shoppers saved one ad and bought from the other.','Online retail · Meta Ads'],['Our weekly meeting used to start with three different sales totals. Now we start with the orders.','E-commerce · Analytics']]
 let current=0,timer,start
 const slider=$('.slider')
 let onScreen=false
 new IntersectionObserver(([e])=>onScreen=e.isIntersecting).observe(slider)
 $('.pages').innerHTML=info.map((_,i)=>`<button aria-label="Review ${i+1}"></button>`).join('')
 function slide(n){
  const dir=n<current?-1:1
  current=(n+info.length)%info.length
  const [quote,role]=info[current]
  $('.quote').innerHTML=`<div class="reviewer"><span>${['A','M','J'][current]}</span><div><b>${['Alex R.','Morgan T.','Jamie S.'][current]}</b><small>${role}</small></div><svg class="quoteMark" viewBox="0 0 42 32" aria-hidden="true"><path d="M1 30V18Q1 4 17 1v6Q9 9 9 16h9v14Z" fill="#4285f4"/><path d="M23 30V18Q23 4 39 1v6q-8 2-8 9h9v14Z" fill="#34a853"/></svg></div><div class="stars" aria-label="5 stars">${'<svg viewBox="0 0 24 24"><path d="m12 1 3.4 7 7.6 1-5.5 5.4 1.3 7.6-6.8-3.6L5.2 22l1.3-7.6L1 9l7.6-1Z"/></svg>'.repeat(5)}</div><blockquote>${quote}</blockquote>`
  if(motion)for(const child of $('.quote').children)child.animate([{opacity:0,translate:dir*9+'px 0'},{opacity:1,translate:'0 0'}],{duration:620,easing:'cubic-bezier(.22,.62,.22,1)'})
  all('.pages button').forEach((el,i)=>el.setAttribute('aria-pressed',i===current))
  clearInterval(timer)
  if(motion)timer=setInterval(()=>{if(onScreen&&!document.hidden&&!slider.matches(':hover,:focus-within')&&start==null)slide(current+1)},4000)
 }
 slide(0)
 all('.slider button').forEach((b,i)=>b.onclick=()=>slide(current+(i?1:-1)))
 all('.pages button').forEach((b,i)=>b.onclick=()=>slide(i))
 slider.onpointerdown=e=>{if(!e.target.closest('button')){start=e.clientX;slider.setPointerCapture(e.pointerId)}}
 slider.onpointerup=e=>{if(start!=null&&Math.abs(start-e.clientX)>38)slide(current+(start>e.clientX?1:-1));start=null}
 slider.onpointercancel=()=>start=null
 const form=$('form')
 all('form .fields label,form label:has(textarea)').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',icon(['user','mail','chat'][i])))
 const select=form.elements.service
 const choice=document.createElement('details')
 choice.className='choice'
 choice.innerHTML='<summary>Select a service</summary><div>'+c.form.options.map(k=>'<button type="button">'+esc(k)+'</button>').join('')+'</div>'
 const field=select.closest('label')
 const holder=document.createElement('div')
 holder.className='picker'
 holder.innerHTML=icon('folder')+'<span>Interested in</span>'
 field.replaceWith(holder)
 holder.append(select,choice)
 select.hidden=true
 select.required=false
 const caption=choice.querySelector('summary')
 caption.setAttribute('aria-label','Interested in — select a service')
 function choose(value){
 select.value=value
 caption.textContent=select.value||'Select a service'
 caption.setAttribute('aria-label','Interested in — '+caption.textContent)
 choice.open=false
 }
 choice.querySelectorAll('button').forEach(el=>el.onclick=()=>{choose(el.textContent);caption.focus()})
 document.addEventListener('click',e=>{if(!choice.contains(e.target))choice.open=false})
 choice.onkeydown=e=>{if(e.key==='Escape'){choice.open=false;caption.focus()}}
 const submit=form.querySelector('button.btn')
 all('.plan a').forEach((a,i)=>a.onclick=()=>{form.elements.message.value='I’m interested in the '+c.plans[i][0]+' plan. '+form.elements.message.value.replace(/^I’m interested in the .*? plan\. /,'');choose(c.form.options[c.form.options.length-1]||'')})
 form.onsubmit=async e=>{
 e.preventDefault()
 if(submit.disabled||!form.reportValidity())return
 const status=$('[role=status]')
 if(!select.value){choice.open=true;caption.focus();status.textContent='Please choose a service.';return}
 if(!form.elements.message.value.trim()){status.textContent='Please describe your project.';return}
 submit.disabled=true
 status.textContent='Sending…'
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000)
 try{
 const response=await fetch(form.action,{method:'POST',body:new FormData(form),signal:controller.signal,headers:{Accept:'application/json'},cache:'no-store'})
 const result=await response.json()
 if(!response.ok||result.ok!==true)throw Error(result.error||'delivery')
 status.textContent=c.form.success
 form.reset();choose('')
 }catch(err){status.textContent=err.message==='configuration'?'The contact form is not available yet. Please contact us by email.':err.message==='validation'?'Please check your details and try again.':'Delivery could not be confirmed. Please contact us by email.'}
 finally{clearTimeout(timeout);submit.disabled=false}
 }
}
if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
if(motion){
 const photos=all('.photo')
 let busy=false
 function parallax(){
 for(const frame of photos){
 const r=frame.getBoundingClientRect()
 if(r.top<innerHeight&&r.bottom>0)frame.firstChild.style.translate='0 '+Math.round((.5-(r.top+r.height/2)/innerHeight)*22)+'px'
 }
 busy=false
 }
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(parallax)}},{passive:true})
 parallax()
}


const activate=(elements,handler)=>elements.forEach((b,i)=>{
 b.onpointerenter=e=>{if(e.pointerType==='mouse')handler(i)}
 b.onfocus=b.onclick=()=>handler(i)
 })
if(home||campaign){
 const metrics=all('.trendStats button')
 const amount=(i,n)=>(trends[i][1]==='Revenue'?'$':'')+n.toLocaleString('en-US')
 metrics.forEach((b,i)=>{
 const values=trends[i][2]
 b.querySelector('strong').textContent=amount(i,values[3])
 b.querySelector('small').textContent='+'+Math.round((values[3]/values[0]-1)*100)+'%'
 })
 function chart(i){
 const [,label,values]=trends[i]
 metrics.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const heading=$('.trendChart h3>span')
 if(heading.textContent!==label){heading.textContent=label;heading.parentElement.removeAttribute('aria-label')}
 all('.columns>div>div').forEach((el,j)=>{
 el.style.height=values[j]/Math.max(...values)*85+'%'
 el.firstChild.textContent=amount(i,values[j])
 })
 }
 chart(0)
 activate(metrics,chart)
}
if(home){
 const tabs=all('.screenTabs button')
 function plot(i){
 const [label,value,color,points]=report[i]
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 const line=$('.screen polyline')
 line.setAttribute('stroke',color)
 line.setAttribute('points',points)
 $('.dates strong').textContent=label+' · '+value
 if(motion)line.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:320,easing:'ease-out'})
 }
 tabs.forEach((b,i)=>b.onclick=()=>plot(i))
 plot(0)
 const nodes=all('.arc > button')
 activate(nodes,i=>{
 nodes.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('.arcTip').textContent=channels[i][2]
 })
 const field=$('.lookup input'),answer=$('.answersList')
 function showAnswers(){
 const terms=field.value.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1&&!['what','which','the','my','how','to','do','can','is','an','should','where'].includes(t))
 const ranked=library.map(([q,a,l,u,k,v,tags],i)=>[i,q===field.value?100:terms.reduce((s,t)=>s+(q.toLowerCase().includes(t)?5:(tags+' '+l+' '+k).toLowerCase().includes(t)?3:a.toLowerCase().includes(t)?1:0),0)]).sort((a,b)=>b[1]-a[1])
 const [index,score]=ranked[0]
 const [q,a,l,u,k,v]=library[index]
 answer.innerHTML=(score?`<article><h3>${q}</h3><p>${a}</p><div><a href="${u}">${icon('folder')}${l}</a><a href="${v}">${icon('bookmark')}${k}</a></div></article>`:terms.length?'<p>No matching answer. <a href="#contact">Ask our team</a></p>':'')+ranked.filter(([i,s])=>!score||i!==index&&s).map(([i])=>`<button data-help="${i}">${icon('search')}${library[i][0]}</button>`).join('')
 }
 field.onfocus=()=>field.select()
 field.oninput=showAnswers
 $('.lookup').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 field.value=b.hasAttribute('data-help')?library[b.dataset.help][0]:''
 showAnswers()
 field.focus({preventScroll:true})
 }
 showAnswers()

 const rail=$('.stories'),slides=all('.stories a'),count=slides.length
 let position=0,target=0,stride=0,visible=3,animation=0,drag=null,ignoreClick=false
 const wrap=(v,m=count)=>((v%m)+m)%m
 function layout(){
 slides.forEach((card,i)=>{
 const slot=wrap(i-position+1.5)-1.5
 card.style.transform='translate3d('+slot*stride+'px,0,0)'
 })
 }
 function select(){
 const index=wrap(target)
 all('[data-index]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.index===index))
 slides.forEach((card,i)=>{
 const offset=wrap(i-index)
 card.dataset.slot=offset
 card.inert=offset>=visible
 })
 }
 function sizeRail(){
 visible=Number(getComputedStyle(rail).getPropertyValue('--visible'))
 stride=slides[0].getBoundingClientRect().width+20
 layout()
 select()
 }
 function slideTo(n){
 cancelAnimationFrame(animation)
 target=n
 select()
 const start=position,delta=target-start,time=performance.now()
 if(!motion||Math.abs(delta)<.002){position=target;layout();return}
 function animate(now){
 const t=Math.min(1,Math.max(0,(now-time)/(350+Math.min(150,Math.abs(delta)*65))))
 position=start+delta*(1-Math.pow(1-t,3.3))
 layout()
 if(t<1)animation=requestAnimationFrame(animate)
 }
 animation=requestAnimationFrame(animate)
 }
 sizeRail()
 new ResizeObserver(sizeRail).observe(rail)
 all('[data-index]').forEach(b=>b.onclick=()=>{
 const diff=wrap(+b.dataset.index-target+count/2)-count/2
 slideTo(target+diff)
 })
 rail.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 ignoreClick=false
 drag={x:e.clientX,id:e.pointerId}
 }
 rail.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=drag.x-e.clientX
 if(!ignoreClick){
 if(Math.abs(dx)<7)return
 ignoreClick=true
 cancelAnimationFrame(animation)
 drag.start=position
 rail.setPointerCapture(e.pointerId)
 }
 position=drag.start+dx/stride
 layout()
 }
 function release(e){
 if(!drag||drag.id!==e.pointerId)return
 if(ignoreClick){
 const diff=position-drag.start
 slideTo(Math.abs(diff)>.11&&Math.abs(diff)<.5?Math.round(drag.start)+Math.sign(diff):Math.round(position))
 }
 drag=null
 }
 rail.onlostpointercapture=rail.onpointercancel=rail.onpointerup=release
 rail.onclick=e=>{if(ignoreClick&&e.detail){e.stopPropagation();e.preventDefault();ignoreClick=false}}
 rail.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
 e.preventDefault()
 slideTo(target+(e.key==='ArrowRight'?1:-1))
 slides[wrap(target)].focus({preventScroll:true})
 }
 }

}
if(home||campaign){
 const metrics=campaign?.stats||[['Orders',24,48,60,'60 orders'],['Cost per order','$50','$25',60,'$60'],['Conversion rate','2.4%','4.8%',6,'6%']]
 $('.metrics').innerHTML=metrics.map(([k,,,max,scale])=>`<div><div class="dial"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="46"/><circle cx="55" cy="55" r="46" pathLength="100"/></svg><b></b></div><span>${k}</span><small>of ${scale}</small></div>`).join('')
 function compareAt(i){
 all('.switch button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 all('.metrics b').forEach((b,n)=>{b.textContent=metrics[n][1+i];b.previousElementSibling.lastElementChild.style.strokeDashoffset=100-100*parseFloat(String(metrics[n][1+i]).replace('$',''))/metrics[n][3]})
 }
 all('.switch button').forEach((b,i)=>b.onclick=b.onmouseenter=()=>compareAt(i))
 compareAt(1)
 function selectGroup(selector,handler){
 const list=all(selector)
 list.forEach((el,i)=>{
 const select=()=>{list.forEach(item=>item.setAttribute('aria-pressed',item===el));handler(i)}
 el.onclick=el.onfocus=select
 el.onpointerenter=e=>{if(e.pointerType==='mouse')select()}
 })
 }
 selectGroup('.milestones button',i=>$('.localGrid>img').style.rotate=(i-1)*4+'deg')
 selectGroup('.stairs button',i=>$('#conversion p').textContent=route[i][2])
 let elapsed=0,playing=false,stamp,handle
 const clock=$('.clock'),segments=all('.frames button')
 const offsets=stages.map((_,i)=>stages.slice(0,i).reduce((sum,stage)=>sum+stage[3],0))
 function paint(){
 const seconds=String(Math.ceil(15-elapsed))
 if(clock.querySelector('strong').textContent!==seconds)clock.querySelector('strong').textContent=seconds
 const action=playing?'Pause':elapsed===15?'Replay':'Play'
 if(clock.querySelector('b').textContent!==action)clock.querySelector('b').textContent=action
 clock.setAttribute('aria-label',clock.querySelector('b').textContent+' storyboard')
 clock.querySelector('circle:last-child').style.strokeDashoffset=elapsed
 segments.forEach((b,i)=>b.setAttribute('aria-pressed',elapsed>=offsets[i]&&elapsed<(offsets[i+1]||16)))
 }
 function playFrame(now){
 elapsed=Math.min(15,elapsed+(now-stamp)/1000)
 stamp=now
 if(elapsed>=15)playing=false
 paint()
 if(playing)handle=requestAnimationFrame(playFrame)
 }
 clock.onclick=()=>{
 playing=!playing
 if(elapsed===15)elapsed=0
 stamp=performance.now()
 cancelAnimationFrame(handle)
 if(playing)handle=requestAnimationFrame(playFrame)
 paint()
 }
 segments.forEach((b,i)=>{
 const preview=()=>{
 cancelAnimationFrame(handle)
 playing=false
 elapsed=offsets[i]
 paint()
 }
 b.onpointerenter=e=>{if(e.pointerType!=='touch')preview()}
 b.onpointerdown=e=>{if(e.pointerType==='touch')preview()}
 b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();preview()}}
 b.onfocus=()=>{if(b.matches(':focus-visible'))preview()}
 })
 paint()
}
if(motion){
 all('.faq details').forEach(item=>{
 let animation
 const summary=item.querySelector('summary')
 summary.onclick=e=>{
 e.preventDefault()
 const start=item.getBoundingClientRect().height
 const opening=!item.open||item.classList.contains('closing')
 animation?.cancel()
 item.classList.toggle('closing',!opening)
 item.open=true
 if(opening)rise(item.querySelector('p'),5,450,35)
 const end=opening?item.getBoundingClientRect().height:summary.offsetHeight+2
 animation=item.animate([{height:start+'px'},{height:end+'px'}],{duration:380,easing:'cubic-bezier(.22,.7,.25,1)'})
 animation.onfinish=()=>{item.open=opening;item.classList.remove('closing')}
 }
 })
 const ease='cubic-bezier(.22,.62,.22,1)'
 function rise(el,distance,duration,delay=0){
 el.animate([
 {opacity:0,translate:'0 '+distance+'px'},
 {opacity:1,translate:'0 0'}
 ],{duration,delay,easing:ease,fill:'backwards'})
 }
 function reveal(target){
 if(target.matches('.intro p,.lawHero p,.intro .actions')){
 rise(target,10,810,target.matches('.actions')?180:100)
 }else if(target.matches('.kicker')){
 rise(target,6,630)
 }else{
 rise(target,8,720,target.matches('p,small')?65:0)
 }
 }
 const entrance=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
 if(!isIntersecting)continue
 entrance.unobserve(target)
 reveal(target)
 }
 },{rootMargin:'0px 0px 32px 0px'})
 all('main .kicker,.intro .actions,main p:not([role=status],.faq p,.answersList p,.service p,.plan p,.comparison p,.contact p,.shortcuts p),.wrap>small,.contact>div:first-child,.grid>*,.comparison,.contact>form,.faq details,.photo,.stories a>div').forEach(el=>{
 if(el.closest('.intro,.lawHero'))reveal(el)
 else entrance.observe(el)
 })
 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('en',{granularity:'grapheme'}):null
 const pending=new WeakMap()
 const watch=new IntersectionObserver(entries=>{
 for(const entry of entries){
 const node=entry.target
 const run=pending.get(node)
 if(!run)continue
 if(entry.isIntersecting)run.start()
 else if(run.started)run.finish()
 }
 },{threshold:.12})
 function typeTitle(node){
 const compact=node.matches('h3')
 const label=node.innerText.replace(/\s+/g,' ').trim()
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT)
 const texts=[]
 while(walker.nextNode()){
 const text=walker.currentNode
 if(text.data.trim()&&!text.parentElement.closest('small'))texts.push(text)
 }
 if(!texts.length)return
 const letters=[]
 let word=0
 const shades=['#2378f6','#ef5044','#f4ac00','#0aab73']
 for(const text of texts){
 const line=document.createElement('span')
 line.className='typingLine'
 for(const token of text.data.split(/(\s+)/)){
 if(!token.trim()){line.append(token);continue}
 const group=document.createElement('span')
 group.className='typedWord'
 group.style.setProperty('--cursor',shades[word++%4])
 const parts=segmenter?Array.from(segmenter.segment(token),p=>p.segment):Array.from(token)
 parts.forEach((value,i)=>{
 const letter=document.createElement('i')
 letter.textContent=value
 group.append(letter)
 letters.push({letter,pause:i===0&&letters.length>0})
 })
 line.append(group)
 }
 text.replaceWith(line)
 }
 node.setAttribute('aria-label',label)
 node.classList.add('typing')
 const beat=[1,.84,1.14,.91,.78,1.07,.92,1.18]
 const pace=Math.min(compact?39:node.matches('h1')?74:65,(compact?900:1850)/letters.length)
 let index=0,previous,timer
 function next(){
 if(previous)previous.classList.remove('keyNow')
 const current=letters[index].letter
 current.classList.add('keyOn','keyNow')
 previous=current
 index++
 if(index===letters.length){
 node.classList.add('typed')
 timer=setTimeout(run.finish,compact?300:520)
 }else timer=setTimeout(next,pace*beat[index%beat.length]+(letters[index].pause?compact?42:100:0))
 }
 const run={
 started:false,
 start(){
 if(run.started)return
 run.started=true
 next()
 },
 finish(){
 clearTimeout(timer)
 watch.unobserve(node)
 pending.delete(node)
 node.classList.remove('typing','typed')
 previous?.classList.remove('keyNow')
 }
 }
 pending.set(node,run)
 watch.observe(node)
 }
 all('main h1,main h2,main h3').forEach(typeTitle)
 if(home){
 const answer=$('.answersList')
 let last=answer.querySelector('h3')
 new MutationObserver(()=>{
 const current=answer.querySelector('h3')
 if(last)pending.get(last)?.finish()
 if(current&&current.textContent!==last?.textContent)typeTitle(current)
 last=current
 }).observe(answer,{childList:true})
 }

}

if(legalTitle){
 const topics=all('.lawText section'),toc=all('.toc a'),meter=$('.reading i')
 let frame=false
 function readProgress(){
 const edge=$('header').offsetHeight+40
 const top=topics[0].getBoundingClientRect().top
 const bottom=topics.at(-1).getBoundingClientRect().bottom
 let current=0
 topics.forEach((el,i)=>{if(el.getBoundingClientRect().top<=edge)current=i})
 if(bottom<=innerHeight)current=topics.length-1
 toc.forEach((link,i)=>{
 if(i===current)link.setAttribute('aria-current','location')
 else link.removeAttribute('aria-current')
 })
 meter.style.transform='scaleX('+Math.min(1,Math.max(0,(innerHeight-top)/(bottom-top)))+')'
 frame=false
 }
 readProgress()
 addEventListener('scroll',()=>{if(!frame){frame=true;requestAnimationFrame(readProgress)}},{passive:true})
 addEventListener('resize',readProgress)
}
