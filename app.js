const THEATER_UPI_ID = "8871280184@ybl";
const THEATER_NAME = "ANJANA CINEMAS";

const itemsData = [
  { id: 1, name: "LARGE POPCORN CHEESE TUB (185G)", price: 470, cat: "popcorn", tag: "CHEESY • 185 GRAM", desc: "Large tub of hot crispy popcorn coated with rich cheddar cheese (185g)", img: "./images/cheese-popcorn.jpg" },
  { id: 2, name: "LARGE POPCORN SALTED TUB (160G)", price: 440, cat: "popcorn", tag: "CLASSIC • 160 GRAM", desc: "Classic large tub of freshly popped warm salted butter popcorn (160g)", img: "./images/salted-popcorn.jpg" },
  { id: 3, name: "LARGE POPCORN CARAMEL TUB (250G)", price: 470, cat: "popcorn", tag: "BESTSELLER • 250 GRAM", desc: "Crunchy gourmet large popcorn glazed with sweet golden caramel (250g)", img: "./images/caramel-popcorn.jpg" },
  { id: 4, name: "CHILLED COKE (650 ML)", price: 300, cat: "beverages", tag: "ICE COLD • 650 ML", desc: "Large 650 ml chilled Coca-Cola served fresh with ice & straw", img: "./images/coke.jpg" },
  { id: 5, name: "FRIES MEAL COMBO (SALTED)", price: 470, cat: "combo", tag: "MEAL COMBO • SALTED", desc: "French Fries (100g) + Small Salted Popcorn (55g) + Coke (300 ml)", img: "./images/fries-salted-combo.jpg" },
  { id: 6, name: "SAMOSA MEAL COMBO (SALTED)", price: 500, cat: "combo", tag: "MEAL COMBO • SALTED", desc: "Small Salted Popcorn (55g) + Samosa (2 Pcs) + Coke (300 ml)", img: "./images/samosa-salted-combo.jpg" },
  { id: 7, name: "FRIES MEAL COMBO (CHEESE)", price: 500, cat: "combo", tag: "MEAL COMBO • CHEESE", desc: "French Fries (100g) + Small Cheese Popcorn (65g) + Coke (300 ml)", img: "./images/fries-cheese-combo.jpg" },
  { id: 8, name: "SAMOSA MEAL COMBO (CHEESE)", price: 530, cat: "combo", tag: "MEAL COMBO • CHEESE", desc: "Small Cheese Popcorn (65g) + Samosa (2 Pcs) + Coke (300 ml)", img: "./images/samosa-cheese-combo.jpg" },
  { id: 9, name: "COUPLE COMBO (CHEESE)", price: 730, cat: "combo", tag: "COUPLE SPECIAL • CHEESE", desc: "Medium Cheese Popcorn Tub (120g) + 2 Coke (450 ml each) + Fries (90g)", img: "./images/couple-cheese-combo.jpg" },
  { id: 10, name: "COUPLE COMBO (SALTED)", price: 700, cat: "combo", tag: "COUPLE SPECIAL • SALTED", desc: "Medium Salted Popcorn Tub + 2 Coke (450 ml each) + Fries (90g)", img: "./images/couple-salted-combo.jpg" },
  { id: 11, name: "FRIES MEAL COMBO (CARAMEL)", price: 530, cat: "combo", tag: "MEAL COMBO • CARAMEL", desc: "French Fries (100g) + Small Caramel Popcorn (75g) + Coke (300 ml)", img: "./images/fries-caramel-combo.jpg" }
];

let cart = {};
let activeCategory = 'all';
let selectedPayMode = '';
let currentTotalAmount = 0;
let lastConfirmedBill = null;

function playCustomerChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch (e) {}
}

function downloadBillToGallery(bill) {
  if (!bill) return;
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 480 + (bill.items.length * 42);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#fbf7f2';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#361e10';
  ctx.fillRect(0, 0, canvas.width, 120);

  ctx.fillStyle = '#ffd7a8';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ANJANA CINEMAS', 300, 58);

  ctx.fillStyle = '#ffffff';
  ctx.font = '18px sans-serif';
  ctx.fillText('IN-SEAT LUXURY CAFÉ RECEIPT', 300, 92);

  ctx.fillStyle = '#361e10';
  ctx.textAlign = 'left';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`SEAT: ${bill.seat}`, 40, 165);
  ctx.font = '17px sans-serif';
  ctx.fillText(`DATE: ${bill.date}`, 40, 198);
  ctx.fillText(`PAYMENT: ${bill.paymentMode} (${bill.status})`, 40, 228);

  ctx.strokeStyle = '#d97932';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(40, 248); ctx.lineTo(560, 248); ctx.stroke();

  let yPos = 288;
  bill.items.forEach(item => {
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`${item.name} x${item.qty}`, 40, yPos);
    ctx.textAlign = 'right';
    ctx.fillText(`₹${item.price * item.qty}`, 560, yPos);
    ctx.textAlign = 'left';
    yPos += 42;
  });

  ctx.beginPath(); ctx.moveTo(40, yPos - 10); ctx.lineTo(560, yPos - 10); ctx.stroke();
  ctx.font = 'bold 26px sans-serif';
  ctx.fillStyle = '#2e7d32';
  ctx.fillText('TOTAL PAID:', 40, yPos + 35);
  ctx.textAlign = 'right';
  ctx.fillText(`₹${bill.total}`, 560, yPos + 35);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b442a';
  ctx.font = '16px sans-serif';
  ctx.fillText('Thank you! Enjoy your movie at ANJANA CINEMAS', 300, yPos + 95);

  const link = document.createElement('a');
  link.download = `Anjana_Cinemas_Bill_${bill.seat.replace(/\s+/g, '_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

$(document).ready(function () {
  const seatModal = new bootstrap.Modal(document.getElementById('seatModal'));

  function renderStream() {
    const $stream = $('#menuStream');
    $stream.empty();
    const list = activeCategory === 'all' ? itemsData : itemsData.filter(x => x.cat === activeCategory);

    list.forEach(item => {
      const qty = cart[item.id] || 0;
      const actionHtml = qty === 0
        ? `<button class="btn-wave add-dish-btn" data-id="${item.id}">+ ADD</button>`
        : `<div class="qty-pill">
             <button class="qty-change" data-id="${item.id}" data-delta="-1">−</button>
             <span>${qty}</span>
             <button class="qty-change" data-id="${item.id}" data-delta="1">+</button>
           </div>`;

      const fallbackSvg = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='100' height='100'><rect width='100' height='100' fill='%23f2e3d5'/><text x='50%' y='55%' font-size='44' text-anchor='middle' dominant-baseline='middle'>🍿</text></svg>";

      const $ribbon = $(`
        <div class="silk-ribbon-3d">
          <div class="medallion-wrap">
            <img src="${item.img}" class="medallion-img" id="disc-${item.id}" loading="eager" onerror="this.onerror=null; this.src='${fallbackSvg}';">
          </div>
          <div class="ribbon-content">
            <div class="ribbon-badge">${item.tag}</div>
            <div class="ribbon-title">${item.name}</div>
            <div class="ribbon-sub">${item.desc}</div>
          </div>
          <div class="ribbon-right">
            <div class="ribbon-price">₹${item.price}</div>
            ${actionHtml}
          </div>
        </div>
      `);

      $ribbon.on('mousemove', function (e) { tilt3D(e.clientX, e.clientY, this); });
      $ribbon.on('touchmove', function (e) {
        const t = e.originalEvent.touches[0];
        tilt3D(t.clientX, t.clientY, this);
      });
      $ribbon.on('mouseleave touchend', function () {
        $(this).css('transform', 'rotateX(0) rotateY(0)');
      });

      $stream.append($ribbon);
    });
  }

  function tilt3D(xPos, yPos, el) {
    const r = el.getBoundingClientRect();
    const x = (xPos - r.left) / r.width - 0.5;
    const y = (yPos - r.top) / r.height - 0.5;
    $(el).css('transform', `rotateX(${-y * 12}deg) rotateY(${x * 12}deg) scale(1.015)`);
  }

  $('.orbit-btn').on('click', function () {
    $('.orbit-btn').removeClass('active');
    $(this).addClass('active');
    activeCategory = $(this).data('cat');
    renderStream();
  });

  $(document).on('click', '.add-dish-btn', function () {
    const id = $(this).data('id');
    animateFly(id);
    cart[id] = 1;
    refreshDock();
    renderStream();
  });

  $(document).on('click', '.qty-change', function () {
    const id = $(this).data('id');
    const delta = $(this).data('delta');
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    refreshDock();
    renderStream();
  });

  function animateFly(id) {
    const $img = $(`#disc-${id}`);
    if (!$img.length) return;
    const rect = $img[0].getBoundingClientRect();
    const $clone = $('<img>', { src: $img.attr('src'), class: 'fly-disc' }).css({
      left: rect.left + 'px',
      top: rect.top + 'px'
    }).appendTo('body');

    setTimeout(() => {
      $clone.css({
        left: (window.innerWidth / 2) + 'px',
        top: (window.innerHeight - 55) + 'px',
        transform: 'scale(0.15) rotate(360deg)',
        opacity: '0'
      });
    }, 20);
    setTimeout(() => $clone.remove(), 680);
  }

  function refreshDock() {
    let sum = 0, count = 0;
    $.each(cart, function (id, qty) {
      const item = itemsData.find(i => i.id == id);
      sum += item.price * qty;
      count += qty;
    });
    currentTotalAmount = sum;
    $('#cartSummary').text(`${count} ITEM${count > 1 ? 'S' : ''} SELECTED`);
    $('#cartAmount').text(`₹${sum}`);
    if (count > 0) {
      $('#waveDock').addClass('show');
    } else {
      $('#waveDock').removeClass('show');
    }
  }

  $('#openOrderBtn').on('click', function () {
    if (Object.keys(cart).length === 0 || currentTotalAmount <= 0) {
      alert("⚠️ कृपया पहले कम से कम 1 आइटम चुनें (+ ADD दबाएं)!");
      return;
    }

    const currentScreen = $('#screenSelect').val();
    const currentSeat = $('#seatInput').val().trim().toUpperCase();

    $('#modalScreen').val(currentScreen);
    $('#modalSeat').val(currentSeat);
    $('#modalPayTotal').text(`₹${currentTotalAmount}`);

    selectedPayMode = '';
    $('.choice-card').removeClass('active');
    $('#cashInfoSection').css('display', 'none');
    $('#onlineQrSection').css('display', 'none');
    $('#confirmSendBtn').css('display', 'none');

    const upiUri = `upi://pay?pa=${THEATER_UPI_ID}&pn=${encodeURIComponent(THEATER_NAME)}&am=${currentTotalAmount}&cu=INR`;
        const qrImgUrl = ["https://api.", "qrserver", ".com/v1/create-qr-code/?size=160x160&data=", encodeURIComponent(upiUri)].join("");

    $('#dynamicUpiQr').attr('src', qrImgUrl);
    $('#upiDirectLink').attr('href', upiUri);

    seatModal.show();
    const modalEl = document.getElementById('seatModal');
    if (modalEl) modalEl.scrollTop = 0;
  });

  $('.choice-card').on('click', function () {
    $('.choice-card').removeClass('active');
    $(this).addClass('active');
    selectedPayMode = $(this).data('mode');
    $('#confirmSendBtn').css('display', 'block');

    if (selectedPayMode === 'Online UPI') {
      $('#onlineQrSection').css('display', 'block');
      $('#cashInfoSection').css('display', 'none');
      $('#confirmSendBtn').text('✅ I HAVE PAID 🚀').css('background', 'linear-gradient(135deg, #2e7d32, #1b5e20)');
    } else {
      $('#onlineQrSection').css('display', 'none');
      $('#cashInfoSection').css('display', 'block');
      $('#confirmSendBtn').text('💵 CONFIRM CASH ORDER 🚀').css('background', 'linear-gradient(135deg, #d97932, #b85818)');
    }
  });

  $('#confirmSendBtn').on('click', function () {
    const mScreen = $('#modalScreen').val();
    const mSeat = $('#modalSeat').val().trim().toUpperCase();

    if (!mSeat) {
      alert("⚠️ कृपया अपना Seat Number डालें (जैसे: G-05)!");
      $('#modalSeat').focus();
      return;
    }

    $('#screenSelect').val(mScreen);
    $('#seatInput').val(mSeat);

    const fullLocation = `${mScreen} • ${mSeat}`;
    const orderItems = [];
    $.each(cart, function (id, qty) {
      const item = itemsData.find(i => i.id == id);
      orderItems.push({ name: item.name, qty: qty, price: item.price });
    });

    const isOnline = selectedPayMode === 'Online UPI';
    const payStatusText = isOnline
      ? 'Customer Clicked I Have Paid'
      : 'Cash on Seat (Collect ₹' + currentTotalAmount + ')';

    lastConfirmedBill = {
      seat: fullLocation,
      items: orderItems,
      total: currentTotalAmount,
      paymentMode: selectedPayMode,
      status: isOnline ? 'Payment Verified' : 'Cash on Seat',
      date: new Date().toLocaleString()
    };

    if (typeof db !== 'undefined') {
      db.collection("anjana_cinemas_orders").add({
        seat: fullLocation,
        items: orderItems,
        total: currentTotalAmount,
        paymentMode: selectedPayMode,
        paymentStatus: payStatusText,
        status: "Pending",
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      }).then((docRef) => {
        seatModal.hide();
        cart = {};
        refreshDock();
        renderStream();

        $('#trackSeatBadge').text(fullLocation);
        $('#liveTrackingScreen').css('display', 'flex');

        if (!isOnline) {
          playCustomerChime();
          $('#trackingCard').addClass('accepted');
          $('#trackIcon').text('✅');
          $('#trackTitle').text('आपका ऑर्डर Accept हो गया है!');
          $('#trackDesc').text(`आपका ऑर्डर जल्द ही आपके पास (${fullLocation}) पहुँच जाएगा। वेटर के आने पर ₹${currentTotalAmount} कैश दे दीजिएगा।`);
          $('#customerBillActions').css('display', 'flex');
        } else {
          $('#trackingCard').removeClass('accepted');
          $('#trackIcon').text('⏳');
          $('#trackTitle').text('काउंटर पर पेमेंट चेक हो रहा है...');
          $('#trackDesc').text('आपने I Have Paid दबा दिया है। जैसे ही काउंटर से पेमेंट कन्फर्म होगा, यहाँ आपका ऑर्डर Accept हो जाएगा...');
          $('#customerBillActions').css('display', 'none');

          const unsub = db.collection("anjana_cinemas_orders").doc(docRef.id).onSnapshot((docSnap) => {
            if (docSnap.exists && docSnap.data().paymentStatus === "Payment Confirmed") {
              playCustomerChime();
              $('#trackingCard').addClass('accepted');
              $('#trackIcon').text('🎉✅');
              $('#trackTitle').text('आपका ऑर्डर Accept हो गया है!');
              $('#trackDesc').text(`पेमेंट कन्फर्म हो गया है! आपका ऑर्डर जल्द ही आपके पास (${fullLocation}) पहुँच जाएगा।`);
              $('#customerBillActions').css('display', 'flex');
              unsub();
            }
          });
        }
      });
    }
  });

  $('#saveGalleryBtn').on('click', function () {
    downloadBillToGallery(lastConfirmedBill);
  });

  $('#printCustomerBillBtn').on('click', function () {
    window.print();
  });

  $('#closeTrackBtn').on('click', function () {
    $('#liveTrackingScreen').css('display', 'none');
  });

  renderStream();
});
