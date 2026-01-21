const API="/api/blogs";
const postsDiv=document.getElementById("posts");
const refreshBtn=document.getElementById("refreshBtn");
const createForm=document.getElementById("createForm");
const titleEl=document.getElementById("title");
const bodyEl=document.getElementById("body");
const authorEl=document.getElementById("author");
const createMsg=document.getElementById("createMsg");
const idField=document.getElementById("idField");
const upTitle=document.getElementById("upTitle");
const upBody=document.getElementById("upBody");
const upAuthor=document.getElementById("upAuthor");
const updateBtn=document.getElementById("updateBtn");
const deleteBtn=document.getElementById("deleteBtn");
const actionMsg=document.getElementById("actionMsg");

function esc(s=""){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");}

async function fetchPosts(){
  postsDiv.textContent="Loading...";
  const res=await fetch(API);
  const data=await res.json();
  postsDiv.innerHTML="";
  data.forEach(p=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><small>${esc(p.author)} | <code>${p._id}</code></small>`;
    card.onclick=()=>{
      idField.value=p._id;
      upTitle.value=p.title;
      upBody.value=p.body;
      upAuthor.value=p.author;
      actionMsg.textContent="Loaded";
    };
    postsDiv.appendChild(card);
  });
}

createForm.addEventListener("submit",async e=>{
  e.preventDefault();
  createMsg.textContent="";
  const payload={title:titleEl.value.trim(),body:bodyEl.value.trim(),author:authorEl.value.trim()};
  const res=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data=await res.json();
  if(!res.ok){createMsg.textContent=data.error||"Error";return;}
  titleEl.value="";bodyEl.value="";authorEl.value="";
  createMsg.textContent="Created";
  fetchPosts();
});

updateBtn.addEventListener("click",async()=>{
  actionMsg.textContent="";
  const id=idField.value.trim();
  if(!id){actionMsg.textContent="Enter id";return;}
  const payload={title:upTitle.value.trim(),body:upBody.value.trim(),author:upAuthor.value.trim()};
  const res=await fetch(`${API}/${id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data=await res.json();
  if(!res.ok){actionMsg.textContent=data.error||"Error";return;}
  actionMsg.textContent="Updated";
  fetchPosts();
});

deleteBtn.addEventListener("click",async()=>{
  actionMsg.textContent="";
  const id=idField.value.trim();
  if(!id){actionMsg.textContent="Enter id";return;}
  const res=await fetch(`${API}/${id}`,{method:"DELETE"});
  const data=await res.json();
  if(!res.ok){actionMsg.textContent=data.error||"Error";return;}
  actionMsg.textContent="Deleted";
  fetchPosts();
});

refreshBtn.addEventListener("click",fetchPosts);
fetchPosts();
