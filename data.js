/* ---------- Sounds ---------- */
function playSound(type){
  try{
    if(type === "dog"){ new Audio("https://www.fesliyanstudios.com/play-mp3/387").play(); }
    else if(type === "cat"){ new Audio("https://www.fesliyanstudios.com/play-mp3/6588").play(); }
  }catch(e){ console.warn("sound error", e); }
}

/* ---------- Smooth scroll + active highlight ---------- */
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click", function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if(!target) return;
    target.scrollIntoView({behavior:"smooth", block:"start"});
    // highlight
    document.querySelectorAll(".section, .hero").forEach(s=>s.classList.remove("active-section"));
    target.classList.add("active-section");
  });
});

// highlight on scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll(".section, .hero");
  const y = window.scrollY;
  sections.forEach(sec=>{
    const top = sec.offsetTop - 80;
    const h = sec.offsetHeight;
    if(y >= top && y < top + h){
      sections.forEach(s=>s.classList.remove("active-section"));
      sec.classList.add("active-section");
    }
  });
});

/* ---------- Info popup (image + youtube video embed) ---------- */
function openInfo(name){
  const popup = document.getElementById("infoPopup");
  const infoName = document.getElementById("infoPetName");
  const infoImage = document.getElementById("infoPetImage");
  const infoVideo = document.getElementById("infoPetVideo");
  const infoDesc = document.getElementById("infoPetDesc");

  infoName.textContent = name;
  // placeholder images (replace later with real files)
  if(name === "Buddy"){
    infoImage.src = "https://picsum.photos/seed/buddy/900/500";
    // example YouTube video (open friendly demo) - autoplay disabled for browser rules
    infoVideo.src = "https://www.youtube.com/embed/tntOCGkgt98"; // friendly dog video
    infoDesc.textContent = "Buddy is 2 years old Labrador. Friendly, vaccinated, loves fetch and families with kids.";
  } else if(name === "Luna"){
    infoImage.src = "https://picsum.photos/seed/luna/900/500";
    infoVideo.src = "https://www.youtube.com/embed/jNQXAC9IVRw"; // placeholder video
    infoDesc.textContent = "Luna is a 1 year old Persian cat. Calm, affectionate, indoor-friendly and vaccinated.";
  } else {
    infoImage.src = "https://picsum.photos/900/500";
    infoVideo.src = "";
    infoDesc.textContent = "No info yet.";
  }

  popup.classList.add("show");
  popup.setAttribute("aria-hidden","false");
}

function closeInfo(){
  const popup = document.getElementById("infoPopup");
  const infoVideo = document.getElementById("infoPetVideo");
  // stop embedded video by clearing src
  infoVideo.src = "";
  popup.classList.remove("show");
  popup.setAttribute("aria-hidden","true");
}

/* ---------- Adoption form popup ---------- */
function openForm(pet){
  document.getElementById("petName").innerText = pet;
  document.getElementById("adoptForm").classList.add("show");
  document.getElementById("adoptForm").setAttribute("aria-hidden","false");
}
function closeForm(){
  document.getElementById("adoptForm").classList.remove("show");
  document.getElementById("adoptForm").setAttribute("aria-hidden","true");
}

/* validate phone: +<countrycode> <10digits> or +<countrycode><10digits> */
function validPhone(phone){
  const re = /^\+\d{1,3}\s?\d{10}$/;
  return re.test(phone.trim());
}

/* adopt form submit -> validate then append story */
document.getElementById("adoptFormInner").addEventListener("submit", function(e){
  e.preventDefault();
  const pet = document.getElementById("petName").innerText.trim();
  const name = document.getElementById("adopterName").value.trim();
  const email = document.getElementById("adopterEmail").value.trim();
  const phone = document.getElementById("adopterPhone").value.trim();
  const reason = document.getElementById("adopterReason").value.trim();

  if(name.length < 2){ alert("Please enter your full name."); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert("Enter a valid email."); return; }
  if(!validPhone(phone)){ alert("Phone must be in format +<countrycode> <10digits>, e.g. +91 9876543210"); return; }

  // Add story card
  const storiesGrid = document.getElementById("storiesGrid");
  const card = document.createElement("div");
  card.className = "story-card";
  const img = document.createElement("img");
  // use same placeholder image as pet
  if(pet === "Buddy") img.src = "https://picsum.photos/seed/buddy/320/200";
  else if(pet === "Luna") img.src = "https://picsum.photos/seed/luna/320/200";
  else img.src = "https://picsum.photos/320/200?random=1";
  img.alt = pet;
  const p = document.createElement("p");
  p.innerHTML = `<strong>${pet}</strong> — adopted by ${escapeHtml(name)}`;
  card.appendChild(img);
  card.appendChild(p);
  storiesGrid.insertBefore(card, storiesGrid.firstChild);

  closeForm();
  showSuccess(`Thank you ${name}! ${pet} adopted successfully — we will contact you at ${phone}.`);
  // clear form
  e.target.reset();
});

/* ---------- Success popup ---------- */
function showSuccess(msg){
  const popup = document.getElementById("successPopup");
  document.getElementById("successText").innerText = msg;
  popup.classList.add("show");
  popup.setAttribute("aria-hidden","false");
  setTimeout(()=> closeSuccess(), 2500);
}
function closeSuccess(){
  const popup = document.getElementById("successPopup");
  popup.classList.remove("show");
  popup.setAttribute("aria-hidden","true");
}

/* ---------- Donate (mock) ---------- */
function payNow(event){
  event.preventDefault(); // form reload na ho

  let name = document.getElementById("donorName").value;
  let email = document.getElementById("donorEmail").value;
  let amount = document.getElementById("donateAmount").value;

  if(!name || !email || !amount || amount <= 0){
    alert("Please fill all fields correctly");
    return;
  }

  var options = {
    "key": "rzp_test_xxxxxxxxxxxx", // ⚡ apna Razorpay Test Key ID yahan daalo
    "amount": amount * 100,         // Amount paise me (100 = ₹1)
    "currency": "INR",
    "name": "Adopt A Pet",
    "description": "Donation for pets",
    "handler": function (response){
        alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);
    },
    "prefill": {
        "name": name,
        "email": email
    },
    "theme": {
        "color": "#ff6f61"
    }
  };

  var rzp1 = new Razorpay(options);
  rzp1.open();
}

/* ---------- Contact form ---------- */
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const msg = document.getElementById("contactMessage").value.trim();

  if(name.length < 2){ alert("Enter your name"); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert("Enter a valid email"); return; }
  if(!validPhone(phone)){ alert("Enter phone like +91 9876543210"); return; }

  showSuccess(`Thanks ${name}, we received your message. We'll contact you at ${phone}.`);
  e.target.reset();
});

/* ---------- Utility: close popup when clicking outside ---------- */
document.querySelectorAll(".popup").forEach(p => {
  p.addEventListener("click", function(e){
    if(e.target === this){
      this.classList.remove("show");
      this.setAttribute("aria-hidden","true");
      // if it was info popup, stop video
      if(this.id === "infoPopup"){ closeInfo(); }
    }
  });
});

/* ---------- small helper to escape HTML (for names) ---------- */
function escapeHtml(text){
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
