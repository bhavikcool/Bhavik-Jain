const USERS_KEY = "mailchat_users";
const SESSION_KEY = "mailchat_session";

const authScreen = document.getElementById("authScreen");
const app = document.getElementById("app");
const authForm = document.getElementById("authForm");
const authMsg = document.getElementById("authMsg");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const newChatForm = document.getElementById("newChatForm");
const newChatEmail = document.getElementById("newChatEmail");
const chatList = document.getElementById("chatList");
const chatTitle = document.getElementById("chatTitle");
const callBtn = document.getElementById("callBtn");
const videoBtn = document.getElementById("videoBtn");
const messagesEl = document.getElementById("messages");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const gifSearchForm = document.getElementById("gifSearchForm");
const gifQuery = document.getElementById("gifQuery");
const gifResults = document.getElementById("gifResults");
const msgTemplate = document.getElementById("messageTemplate");

let currentUser = null;
let currentChat = null;

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function saveSession(email) {
  localStorage.setItem(SESSION_KEY, email);
}
function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
function userData() {
  const users = getUsers();
  return users[currentUser];
}
function persistUserData(data) {
  const users = getUsers();
  users[currentUser] = data;
  saveUsers(users);
}
function roomId(withEmail) {
  return [currentUser, withEmail].sort().join("__");
}

function ensureData(email) {
  const users = getUsers();
  if (!users[email]) {
    users[email] = { password: "", chats: ["ai@assistant"], messages: {} };
  }
  users[email].chats = users[email].chats || ["ai@assistant"];
  users[email].messages = users[email].messages || {};
  saveUsers(users);
}

function openApp(email) {
  currentUser = email;
  ensureData(currentUser);
  saveSession(currentUser);
  authScreen.classList.add("hidden");
  app.classList.remove("hidden");
  renderChats();
}

function renderChats() {
  const data = userData();
  chatList.innerHTML = "";
  data.chats.forEach((chatEmail) => {
    const li = document.createElement("li");
    li.textContent = chatEmail;
    if (chatEmail === currentChat) li.classList.add("active");
    li.onclick = () => {
      currentChat = chatEmail;
      renderChats();
      renderMessages();
    };
    chatList.appendChild(li);
  });
}

function getMessages(peer) {
  const data = userData();
  const id = roomId(peer);
  data.messages[id] = data.messages[id] || [];
  persistUserData(data);
  return data.messages[id];
}

function renderMessages() {
  messagesEl.innerHTML = "";
  if (!currentChat) {
    chatTitle.textContent = "Select a chat";
    callBtn.disabled = true;
    videoBtn.disabled = true;
    return;
  }
  chatTitle.textContent = currentChat;
  callBtn.disabled = false;
  videoBtn.disabled = false;
  getMessages(currentChat).forEach((m, idx) => {
    const node = msgTemplate.content.firstElementChild.cloneNode(true);
    if (m.from === currentUser) node.classList.add("me");
    const bubble = node.querySelector(".bubble");
    if (m.type === "gif") {
      const img = document.createElement("img");
      img.src = m.text;
      img.alt = "GIF";
      bubble.appendChild(img);
    } else {
      bubble.textContent = m.text;
    }
    node.querySelector(".delete").onclick = () => deleteMessage(idx);
    messagesEl.appendChild(node);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addMessage(peer, text, type = "text", from = currentUser) {
  const data = userData();
  const id = roomId(peer);
  data.messages[id] = data.messages[id] || [];
  data.messages[id].push({ from, text, type, at: Date.now() });
  if (!data.chats.includes(peer)) data.chats.push(peer);
  persistUserData(data);
  renderChats();
  renderMessages();
}

function deleteMessage(idx) {
  const data = userData();
  const id = roomId(currentChat);
  data.messages[id].splice(idx, 1);
  persistUserData(data);
  renderMessages();
}

function aiReply(input) {
  const text = input.toLowerCase();
  if (text.includes("hello") || text.includes("hi")) return "Hey! I am your AI assistant 🤖";
  if (text.includes("help")) return "I can suggest replies, ideas, reminders, and quick summaries.";
  if (text.includes("gif")) return "Use the GIF search box below to send fun GIFs.";
  return `AI suggestion: "${input}" sounds great. Want a shorter or more formal version?`;
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = normalizeEmail(document.getElementById("email").value);
  const password = document.getElementById("password").value;
  const users = getUsers();
  if (!users[email] || users[email].password !== password) {
    authMsg.textContent = "Invalid credentials. Sign up first.";
    return;
  }
  authMsg.textContent = "";
  openApp(email);
});

signupBtn.addEventListener("click", () => {
  const email = normalizeEmail(document.getElementById("email").value);
  const password = document.getElementById("password").value;
  const users = getUsers();
  if (!email || password.length < 6) {
    authMsg.textContent = "Use a valid email and at least 6 characters password.";
    return;
  }
  if (users[email]) {
    authMsg.textContent = "Account already exists. Please login.";
    return;
  }
  users[email] = { password, chats: ["ai@assistant"], messages: {} };
  saveUsers(users);
  authMsg.textContent = "Signup successful. Now login.";
});

logoutBtn.addEventListener("click", () => {
  clearSession();
  currentUser = null;
  currentChat = null;
  app.classList.add("hidden");
  authScreen.classList.remove("hidden");
});

newChatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const peer = normalizeEmail(newChatEmail.value);
  if (!peer || peer === currentUser) return;
  const data = userData();
  if (!data.chats.includes(peer)) {
    data.chats.push(peer);
    persistUserData(data);
  }
  newChatEmail.value = "";
  currentChat = peer;
  renderChats();
  renderMessages();
});

messageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentChat || !messageInput.value.trim()) return;
  const text = messageInput.value.trim();
  addMessage(currentChat, text);
  messageInput.value = "";
  if (currentChat === "ai@assistant") {
    setTimeout(() => addMessage(currentChat, aiReply(text), "text", "ai@assistant"), 300);
  }
});

async function searchGifs(q) {
  if (!q) return [];
  const res = await fetch(`https://g.tenor.com/v1/search?q=${encodeURIComponent(q)}&key=LIVDSRZULELA&limit=8`);
  const data = await res.json();
  return (data.results || []).map((r) => r.media?.[0]?.gif?.url).filter(Boolean);
}

gifSearchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  gifResults.innerHTML = "";
  const gifs = await searchGifs(gifQuery.value.trim());
  gifs.forEach((url) => {
    const img = document.createElement("img");
    img.src = url;
    img.alt = "GIF option";
    img.onclick = () => currentChat && addMessage(currentChat, url, "gif");
    gifResults.appendChild(img);
  });
});

function launchCall(video = false) {
  if (!currentChat) return;
  const room = encodeURIComponent(`mailchat-${roomId(currentChat)}`);
  const url = `https://meet.jit.si/${room}${video ? "#config.startWithVideoMuted=false" : "#config.startWithVideoMuted=true"}`;
  window.open(url, "_blank");
}

callBtn.addEventListener("click", () => launchCall(false));
videoBtn.addEventListener("click", () => launchCall(true));

const session = localStorage.getItem(SESSION_KEY);
if (session && getUsers()[session]) {
  openApp(session);
}
