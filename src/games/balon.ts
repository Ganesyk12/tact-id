
// @ts-nocheck
/* Auto-generated from balon.html — jangan diedit manual, regenerate via scripts. */
export function mountGame(handlers: Record<string, any> = {}): Record<string, any> {
  const __ivs = new Set()
  const __rafs = new Set()
  const __audios = []
  const __wins = []
  const __docs = []
  const __iv = (fn, ms) => { const id = setInterval(fn, ms); __ivs.add(id); return id }
  const __clrIv = (id) => { clearInterval(id); __ivs.delete(id) }
  const __raf = (fn) => { const id = requestAnimationFrame((t) => { __rafs.delete(id); fn(t) }); __rafs.add(id); return id }
  const __caf = (id) => { cancelAnimationFrame(id); __rafs.delete(id) }
  const __audio = (src) => { const a = new Audio(src); __audios.push(a); return a }
  const __winAdd = (...a) => { window.addEventListener(...a); __wins.push(a) }
  const __docAdd = (...a) => { document.addEventListener(...a); __docs.push(a) }
  const __bodyAdd = (...a) => { document.body.addEventListener(...a); __docs.push(['__body', ...a]) }
  const __alert = (msg) => {
    const text = String(msg)
    if (typeof handlers.alert === 'function') handlers.alert(text)
    else window.alert(text)
  }



    // --- Game JS (from balon29) ---
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    let money = 0;
    let price = 2;
    let autoCustomers = 0;

    // LIMIT & HARGA NAIK (upgrade)
    let premiumCount = 0, limitedCount = 0, adsCount = 0;
    let premiumPrice = 100, limitedPrice = 250, adsPrice = 8000;

    let salesHistory = [];

    const bgList = [
      { file: "/images/bgbalon.png",  price: 0,     name: "Gelora Bung Karno", sound: "/audio/bsbalon.mp3" },
      { file: "/images/bgbalon2.png", price: 7500,  name: "FX Sudirman",       sound: "/audio/bsbalon2.mp3" },
      { file: "/images/bgbalon3.png", price: 10000, name: "Jam Gadang",        sound: "/audio/bsbalon3.mp3" },
      { file: "/images/bgbalon4.png", price: 15000, name: "ISEKAI",            sound: "/audio/bsbalon4.mp3" },
      { file: "/images/bgbalon5.png", price: 20000, name: "Galaksi",           sound: "/audio/bsbalon5.mp3" }
    ];
    let currentBg = 0;
    let ownedBg = [0];
    const bgImg = new Image();
    bgImg.src = bgList[currentBg].file;

    let bgMusic = __audio(bgList[currentBg].sound);
    bgMusic.loop = true;
    bgMusic.volume = 0.5;

    // ✅ Mulai musik setelah klik pertama
    __bodyAdd("click", function startMusic() {
      if (bgMusic.paused) {
        bgMusic.play();
      }
      document.body.removeEventListener("click", startMusic);
    });

    function changeBackground(index) {
      currentBg = index;
      bgImg.src = bgList[currentBg].file;

      if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
      }

      bgMusic = __audio(bgList[currentBg].sound);
      bgMusic.loop = true;
      bgMusic.volume = 0.5;
      bgMusic.play();
    }

    // seller/buyer images
    const sellerImgs = ["/images/pedagang1.png","/images/pedagang2.png","/images/pedagang3.png","/images/pedagang4.png"];
    let currentSeller = 0;
    const penjualImg = new Image();
    penjualImg.src = sellerImgs[currentSeller];

    const buyerImgs = [
      "/images/jalan1.png","/images/jalan2.png","/images/jalan3.png",
      "/images/jalan4.png","/images/jalan5.png","/images/jalan6.png"
    ];
    let buyersUnlocked = [0];

    const buyerWithBalloonImgs = [
      "/images/beli1.png","/images/beli2.png","/images/beli3.png",
      "/images/beli4.png","/images/beli5.png","/images/beli6.png"
    ];
    const buyerWaitingImgs = [
      "/images/b1.png","/images/b2.png","/images/b3.png","/images/b4.png","/images/b5.png","/images/b6.png"
    ];

    const pedagang = {
      x: 90, y: 309,
      frame: 0, frameCount: 4,
      frameWidth: 128, frameHeight: 128,
      tick: 0
    };

    const pelangganList = [];

    const balloonPriceEl = document.getElementById("balloon-price");
    const salesPMEl = document.getElementById("sales-per-minute");
    const totalMoneyEl = document.getElementById("total-money");

    document.getElementById("btn-sell").addEventListener("click", () => sellBalon());

    function updateUpgradeUI() {
      const btnPremium = document.getElementById("buy-speaker");
      const btnLimited = document.getElementById("buy-resep");
      const btnAds = document.getElementById("buy-tenda");

      document.getElementById("premium-count").textContent = `${premiumCount}/10`;
      if (!btnPremium.disabled) btnPremium.textContent = `Beli Rp ${premiumPrice}`;

      document.getElementById("limited-count").textContent = `${limitedCount}/10`;
      if (!btnLimited.disabled) btnLimited.textContent = `Beli Rp ${limitedPrice}`;

      document.getElementById("ads-count").textContent = `${adsCount}/5`;
      if (!btnAds.disabled) btnAds.textContent = `Beli Rp ${adsPrice}`;
    }

    document.getElementById("buy-speaker").addEventListener("click", () => {
      const btn = document.getElementById("buy-speaker");
      if (premiumCount < 10) {
        if (money >= premiumPrice) {
          money -= premiumPrice;
          price += 5;
          premiumCount++;
          premiumPrice += 100;
          document.getElementById("premium-count").textContent = `${premiumCount}/10`;
          if (premiumCount >= 10) {
            btn.disabled = true;
            btn.textContent = "MAX";
          } else {
            btn.textContent = `Beli Rp ${premiumPrice}`;
          }
          updateUI();
        } else {
          __alert("Uangmu tidak cukup untuk membeli Balon Premium!");
        }
      }
    });

    document.getElementById("buy-resep").addEventListener("click", () => {
      const btn = document.getElementById("buy-resep");
      if (limitedCount < 10) {
        if (money >= limitedPrice) {
          money -= limitedPrice;
          price += 12;
          limitedCount++;
          limitedPrice += 250;
          document.getElementById("limited-count").textContent = `${limitedCount}/10`;
          if (limitedCount >= 10) {
            btn.disabled = true;
            btn.textContent = "MAX";
          } else {
            btn.textContent = `Beli Rp ${limitedPrice}`;
          }
          updateUI();
        } else {
          __alert("Uangmu tidak cukup untuk membeli Balon Limited Edition!");
        }
      }
    });

    document.getElementById("buy-tenda").addEventListener("click", () => {
      const btn = document.getElementById("buy-tenda");
      if (adsCount < 5) {
        if (money >= adsPrice) {
          money -= adsPrice;
          autoCustomers += 1;
          adsCount++;
          adsPrice += 4000;
          document.getElementById("ads-count").textContent = `${adsCount}/5`;
          if (adsCount >= 5) {
            btn.disabled = true;
            btn.textContent = "MAX";
          } else {
            btn.textContent = `Beli Rp ${adsPrice}`;
          }
          updateUI();
        } else {
          __alert("Uangmu tidak cukup untuk Pasang Iklan!");
        }
      }
    });

    // SHOP POPUP
    const shopPopup = document.getElementById("shop-popup");
    document.getElementById("open-shop").addEventListener("click", ()=> { shopPopup.style.display="block"; shopPopup.setAttribute('aria-hidden','false'); });
    document.getElementById("close-shop").addEventListener("click", ()=> { shopPopup.style.display="none"; shopPopup.setAttribute('aria-hidden','true'); });
    __winAdd("click", (e)=>{ if(e.target===shopPopup) { shopPopup.style.display="none"; shopPopup.setAttribute('aria-hidden','true'); } });

    function buySeller(index, cost){
      cost = Math.floor(cost);
      if(money>=cost && currentSeller!==index){
        money -= cost;
        currentSeller = index;
        penjualImg.src = sellerImgs[currentSeller];
        document.getElementById(`btn-seller${index+1}`).textContent="Pakai";
        document.getElementById(`btn-seller${index+1}`).setAttribute("onclick",`useSeller(${index})`);
        updateUI();
        __alert("Berhasil beli pedagang!");
      } else if (currentSeller === index) {
        __alert("Kamu sudah menggunakan pedagang ini.");
      } else {
        __alert("Uangmu tidak cukup untuk membeli pedagang ini!");
      }
    }
    function useSeller(index){
      currentSeller = index;
      penjualImg.src = sellerImgs[currentSeller];
      __alert("Sekarang pakai pedagang " + (index+1));
    }

    // BUYER SHOP
    const buyerShopDiv = document.getElementById("buyer-shop");
    const buyerPrices = [];
    const baseBuyerCost = 1000;

    const buyerNames = [
      "Shonichi",
      "Seifuku Biru",
      "Meet and Greet",
      "Kumbang Putih",
      "J-Trust",
      "Tenshi no Shippo"
    ];

    buyerImgs.forEach((img, i)=>{
      let priceForThis;
      if (i === 0) priceForThis = 0;
      else priceForThis = Math.floor(baseBuyerCost * Math.pow(2, i-1));

      buyerPrices[i] = priceForThis;

      const div = document.createElement("div");
      div.className="char-card";

      const buttonText = (i===0) ? "Pakai" : `Beli Rp ${priceForThis}`;
      const btnId = `btn-buyer${i}`;
      div.innerHTML = `
        <img src="${img}" alt="pembeli${i}">
        <div>${buyerNames[i]}</div>
        <button id="${btnId}">${buttonText}</button>
      `;
      buyerShopDiv.appendChild(div);

      document.getElementById(btnId).addEventListener("click",()=>{ 
        if(i === 0){
          useBuyer(0);
          return;
        }

        if(!buyersUnlocked.includes(i)){
          const harga = priceForThis;
          if(money >= harga){
            money -= harga;
            buyersUnlocked.push(i);
            const btn = document.getElementById(btnId);
            btn.textContent = "Aktif";
            btn.disabled = true;
            updateUI();
            __alert(`Berhasil beli ${buyerNames[i]}!`);
          } else {
            __alert("Uangmu tidak cukup untuk membeli pembeli ini!");
          }
        } else {
          useBuyer(i);
        }
      });
    });

    function useBuyer(index){
      if(buyersUnlocked.includes(index) || index === 0){
        __alert("Sekarang pakai pembeli " + (index+1));
      } else {
        __alert("Kamu belum punya pembeli ini!");
      }
    }

    // BG SHOP
    const bgShopDiv = document.getElementById("bg-shop");
    bgList.forEach((bg, i)=>{
      const div = document.createElement("div");
      div.className="char-card";
      div.innerHTML = `
        <img src="${bg.file}" style="width:80px; height:60px; object-fit:cover;" alt="bg${i}">
        <div>${bg.name}</div>
        <button id="btn-bg${i}">${i===0?"Pakai":"Beli Rp "+bg.price}</button>
      `;
      bgShopDiv.appendChild(div);

      document.getElementById(`btn-bg${i}`).addEventListener("click", ()=>{ 
        if(ownedBg.includes(i)){
          changeBackground(i);
          __alert("Sekarang pakai background " + (i+1));
        } else {
          if(money>=bg.price){
            money -= bg.price;
            ownedBg.push(i);
            changeBackground(i);
            document.getElementById(`btn-bg${i}`).textContent="Pakai";
            updateUI();
            __alert("Berhasil beli background!");
          } else {
            __alert("Uangmu tidak cukup untuk membeli background ini!");
          }
        }
        updateUI();
      });
    });

    // SALE LOGIC
    function sellBalon() {
      money += price;
      salesHistory.push(Date.now());
      const randBuyer = buyersUnlocked[Math.floor(Math.random()*buyersUnlocked.length)];
      const lanes = [305,295,285];
      const laneY = lanes[Math.floor(Math.random()*lanes.length)];
      pelangganList.push({
        x: 550,
        y: laneY,
        img: buyerImgs[randBuyer],
        buyerIndex: randBuyer,
        hasBalloon: false,
        waitTime: 0
      });
      updateUI();
    }

    function updateUI(){
      balloonPriceEl.textContent = Math.floor(price);
      totalMoneyEl.textContent = Math.floor(money);
    }

    function updateSalesPerMinute(){
      const now = Date.now();
      salesHistory = salesHistory.filter(t => now - t < 60000);
      salesPMEl.textContent = Math.floor(salesHistory.length);
    }

    __iv(()=>{ 
      if(autoCustomers>0){ 
        for(let i=0;i<autoCustomers;i++){ 
          setTimeout(()=>{ sellBalon(); }, i * 300 + Math.random()*200); 
        }
      }
    },1000);

    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if(bgImg.complete && bgImg.naturalWidth>0){
        ctx.drawImage(bgImg,0,0,canvas.width,canvas.height);
      } else {
        ctx.fillStyle="#aee"; ctx.fillRect(0,0,canvas.width,canvas.height);
      }
      if(penjualImg.complete && penjualImg.naturalWidth>0){
        const fw=pedagang.frameWidth, fh=pedagang.frameHeight;
        ctx.drawImage(penjualImg,pedagang.frame*fw,0,fw,fh,pedagang.x,pedagang.y-fh,fw,fh);
      }
      pedagang.tick++;
      if(pedagang.tick>10){ pedagang.frame=(pedagang.frame+1)%pedagang.frameCount; pedagang.tick=0; }
      for(let i=pelangganList.length-1;i>=0;i--){
        const p=pelangganList[i];
        const img=new Image();
        if(p.hasBalloon && p.waitTime<=0){ img.src=buyerWithBalloonImgs[p.buyerIndex]; }
        else if(p.hasBalloon && p.waitTime>0){ img.src=buyerWaitingImgs[p.buyerIndex]; }
        else { img.src=p.img; }
        if(img.complete && img.naturalWidth>0){
          ctx.drawImage(img,p.x,p.y-64,64,64);
        } else {
          ctx.fillStyle="green"; ctx.fillRect(p.x,p.y-64,64,64);
        }
        if(p.x > pedagang.x+40 && !p.hasBalloon){
          p.x -= 2;
        } else {
          if(!p.hasBalloon){
            p.hasBalloon=true;
            p.waitTime=Math.floor(Math.random()*(120-60+1))+60;
          }
          if(p.waitTime>0){
            p.waitTime--;
          } else if(p.hasBalloon){
            p.x -= 2;
            if(p.x<-70) pelangganList.splice(i,1);
          }
        }
      }
      updateSalesPerMinute();
    }

    function gameLoop(){ draw(); __raf(gameLoop); }
    gameLoop();

    // inisialisasi UI awal
    updateUI();
    updateUpgradeUI();
  

  const __api = {}
  try { __api.useSeller = useSeller } catch (e) { /* nested/!defined */ }
  try { __api.buySeller = buySeller } catch (e) { /* nested/!defined */ }
  for (const k in __api) { if (typeof __api[k] !== 'function') delete __api[k] }

  const __noGlobals = ['open','close','name','length','top','self','parent','frames','status','location','document','window','history','navigator','alert','confirm','prompt','print','focus','blur','scroll','stop']
  const __exposed = []
  for (const k in __api) {
    if (__noGlobals.includes(k)) continue
    try { window[k] = __api[k]; __exposed.push([k, __api[k]]) } catch (e) {}
  }

  __api.__destroy = () => {
    __ivs.forEach((id) => clearInterval(id))
    __rafs.forEach((id) => cancelAnimationFrame(id))
    __audios.forEach((a) => { try { a.pause(); a.currentTime = 0 } catch (e) {} })
    __wins.forEach((a) => window.removeEventListener(...a))
    __docs.forEach((a) => {
      if (a[0] === '__body') document.body.removeEventListener(...a.slice(1))
      else document.removeEventListener(...a)
    })
    __exposed.forEach(([k, v]) => { if (window[k] === v) { try { delete window[k] } catch (e) {} } })
  }
  return __api
}
