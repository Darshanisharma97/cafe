"use strict";
const menu = [
{ name:"Classic Cappuccino", price:159, category:"coffee", desc:"Double espresso, silky milk and velvety foam." },
{ name:"Hazelnut Cold Coffee", price:199, category:"coffee", desc:"Chilled espresso with milk and roasted hazelnut." },
{ name:"Garden Pesto Sandwich", price:249, category:"food", desc:"Basil pesto, grilled vegetables and melted cheese." },
{ name:"Creamy Mushroom Pasta", price:299, category:"food", desc:"Silky cream sauce, sautéed mushrooms and herbs." },
{ name:"Butter Croissant", price:139, category:"dessert", desc:"Golden, flaky layers baked until perfectly crisp." },
{ name:"Chocolate Brownie", price:189, category:"dessert", desc:"Rich, fudgy chocolate with a scoop of vanilla." },
{ name:"Berry & Banana Pancakes", price:279, category:"food", desc:"Fluffy pancakes, fresh fruit and maple syrup." },
{ name:"Citrus Mint Cooler", price:169, category:"drinks", desc:"Fresh citrus, muddled mint and sparkling soda." }
];
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const make = (tag, text, cls) => { const node=document.createElement(tag); if(text!==undefined)node.textContent=text; if(cls)node.className=cls; return node; };
const menuItems=$("#menu-items");
function renderMenu(category){
 const filtered=menu.filter(item=>category==="all"||item.category===category);
 menuItems.replaceChildren(...filtered.map(item=>{
  const article=make("article",undefined,"menu-item"), top=make("div",undefined,"item-top");
  top.append(make("h3",item.name),make("span","₹"+item.price,"price"));
  article.append(top,make("p",item.desc)); return article;
 }));
 $("#menu-count").textContent=filtered.length+" "+(filtered.length===1?"item":"items");
}
$$(".tab").forEach(btn=>btn.addEventListener("click",()=>{
 $$(".tab").forEach(tab=>{const select=btn===tab;tab.classList.toggle("active",select);tab.setAttribute("aria-pressed",String(select));});
 renderMenu(btn.dataset.filter);
}));
renderMenu("all");

const exampleReviews=[
 {name:"Aarav · Sample guest",rating:5,review:"Exactly the kind of place you want to spend a quiet afternoon. The coffee and warm atmosphere are lovely."},
 {name:"Meera · Sample guest",rating:5,review:"The croissant and cappuccino are a perfect combination. Such a cozy, thoughtfully designed space."},
 {name:"Riya · Sample guest",rating:4,review:"A lovely spot for conversations and catching up with friends. I especially enjoyed the fresh food."}
];
function getSaved(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch{return [];}}
function save(key,list){try{localStorage.setItem(key,JSON.stringify(list));return true;}catch{return false;}}
let guestReviews=getSaved("morrow_reviews_v1");if(!Array.isArray(guestReviews))guestReviews=[];
function renderReviews(){
 $("#reviews-grid").replaceChildren(...[...guestReviews,...exampleReviews].map(review=>{
  const card=make("article",undefined,"review-card");
  const num=Math.min(5,Math.max(1,Number(review.rating)||5));
  const stars=make("div","★".repeat(num)+"☆".repeat(5-num),"rating");stars.setAttribute("aria-label",num+" out of 5 stars");
  card.append(stars,make("blockquote","“"+review.review+"”"),make("cite",review.name));return card;
 }));
}
renderReviews();
const openModal=(id)=>{$(id).showModal();};
$$("[data-reserve]").forEach(button=>button.addEventListener("click",()=>openModal("#reserve-dialog")));
$$("[data-feedback]").forEach(button=>button.addEventListener("click",()=>openModal("#feedback-dialog")));
$$("[data-close]").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));
$$("dialog").forEach(dialog=>dialog.addEventListener("click",e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}}));
const localDate=(date)=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
const date=$("#reserve-date"); date.min=localDate(new Date());date.value=date.min;
const times=$("#reserve-form select[name=time]");
for(let hour=10;hour<=21;hour++){for(let minute of [0,30]){const hr=hour%12||12;const text=hr+":"+String(minute).padStart(2,"0")+(hour<12?" AM":" PM");times.append(new Option(text,text));}}
$("#reserve-form").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget,status=$(".form-status",form),data=Object.fromEntries(new FormData(form));
 if(data.date<localDate(new Date())){status.textContent="Please choose today or a future date.";status.classList.add("error");return;}
 const bookings=getSaved("morrow_bookings_v1");
 const stored=save("morrow_bookings_v1",[...(Array.isArray(bookings)?bookings:[]),data]);status.classList.remove("error");
 status.textContent=stored?"Demo booking saved for "+data.name+". No real reservation was made.":"Booking preview complete, but local storage is unavailable.";
});
function setRating(value){$("#rating").value=value; $$("#stars-input button").forEach(btn=>{const rating=Number(btn.dataset.rating);btn.classList.toggle("selected",rating<=value);btn.setAttribute("aria-pressed",String(rating===value));});}
$$("[data-rating]").forEach(btn=>btn.addEventListener("click",()=>setRating(Number(btn.dataset.rating))));
$("#feedback-form").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget,status=$(".form-status",form);const data=Object.fromEntries(new FormData(form));
 if(Number(data.rating)<1){status.textContent="Please select a star rating.";status.classList.add("error");return;}
 if(!data.name.trim()||!data.review.trim()){status.textContent="Please enter your name and feedback.";status.classList.add("error");return;}
 const review={name:data.name.trim()+" · Local demo review",rating:Number(data.rating),review:data.review.trim()};
 guestReviews.unshift(review);const stored=save("morrow_reviews_v1",guestReviews);renderReviews();form.reset();setRating(0);status.classList.remove("error");status.textContent=stored?"Thank you! Your demo review is now visible below.":"Thank you! Your review is visible for this session.";
});
$$("[data-photo]").forEach(tile=>tile.addEventListener("click",()=>{
 $("#lightbox-photo").className="photo photo-"+tile.dataset.photo;$("#lightbox-photo").setAttribute("role","img");$("#lightbox-photo").setAttribute("aria-label",tile.dataset.title);$("#lightbox-title").textContent=tile.dataset.title;openModal("#gallery-dialog");
}));
const toggle=$(".nav-toggle"),nav=$("#nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
$$("#nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");}));
$("#year").textContent=new Date().getFullYear();

$$("[data-enquiry]").forEach(button=>button.addEventListener("click",()=>openModal("#enquiry-dialog")));
$("#enquiry-form").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget,status=$(".form-status",form),data=Object.fromEntries(new FormData(form));
 if(!data.name.trim()||!data.message.trim()){status.textContent="Please enter your name and message.";status.classList.add("error");return;}
 const existing=getSaved("morrow_enquiries_v1");const stored=save("morrow_enquiries_v1",[...(Array.isArray(existing)?existing:[]),data]);form.reset();status.classList.remove("error");status.textContent=stored?"Your demo enquiry was saved on this device. No message was sent.":"Enquiry preview complete; local storage is unavailable.";
});
