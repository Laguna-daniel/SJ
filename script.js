import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- CONFIGURACIÓN INICIAL ---
const canvas = document.getElementById('canvas3d');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffd9e8);
scene.fog = new THREE.FogExp2(0xffd9e8, 0.002);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(5, 4, 6);
camera.lookAt(0, 1.5, 0);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.zoomSpeed = 0.8;
controls.rotateSpeed = 0.8;
controls.target.set(0, 1.5, 0);
controls.maxPolarAngle = Math.PI / 2.2;

// --- ILUMINACIÓN MUY SUAVE Y BAJA ---
const ambientLight = new THREE.AmbientLight(0xffccdd, 0.35);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffe8f0, 0.45);
mainLight.position.set(4, 6, 3);
mainLight.castShadow = true;
mainLight.receiveShadow = true;
mainLight.shadow.mapSize.width = 1024;
mainLight.shadow.mapSize.height = 1024;
mainLight.intensity = 0.4;
scene.add(mainLight);

const fillLight = new THREE.PointLight(0xffbbcc, 0.25);
fillLight.position.set(0, 2, 1.5);
fillLight.intensity = 0.22;
scene.add(fillLight);

const backLight = new THREE.PointLight(0xffaacc, 0.2);
backLight.position.set(-2, 2.5, -2.5);
backLight.intensity = 0.18;
scene.add(backLight);

const pinkLight = new THREE.PointLight(0xff88bb, 0.28);
pinkLight.position.set(2, 1.8, -1);
pinkLight.intensity = 0.25;
scene.add(pinkLight);

const warmLight = new THREE.PointLight(0xffaa88, 0.22);
warmLight.position.set(1, 1.2, -2);
warmLight.intensity = 0.2;
scene.add(warmLight);

// --- HABITACIÓN ---
const floorMat = new THREE.MeshStandardMaterial({ color: 0xffd9e8, roughness: 0.5 });
const floor = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.15, 7.5), floorMat);
floor.position.set(0, -0.15, 0);
floor.receiveShadow = true;
scene.add(floor);

const wallMat = new THREE.MeshStandardMaterial({ color: 0xffcce0, roughness: 0.4 });
const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4.8, 0.2), wallMat);
backWall.position.set(0, 2.3, -3.8);
backWall.receiveShadow = true;
scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.8, 7.5), wallMat);
leftWall.position.set(-3.8, 2.3, 0);
leftWall.receiveShadow = true;
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.8, 7.5), wallMat);
rightWall.position.set(3.8, 2.3, 0);
rightWall.receiveShadow = true;
scene.add(rightWall);

const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xffddee, roughness: 0.5 });
const ceiling = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.1, 7.5), ceilingMat);
ceiling.position.set(0, 4.5, 0);
scene.add(ceiling);

// ==============================================
// 📍 CAMBIA TUS IMÁGENES AQUÍ (SOLO ESTAS 3 LÍNEAS)
// ==============================================

// 1. PÓSTER DE BLESSED - Cambia la ruta a tu imagen
const posterTexture = new THREE.TextureLoader().load('images/blessd.jpg');

// 2. PELUCHE HELLO KITTY - Cambia la ruta a tu imagen
const kittyTexture = new THREE.TextureLoader().load('images/hello-kitty.jpg');

// 3. CHOCOLATINA JUMBO - Cambia la ruta a tu imagen
const jumboTexture = new THREE.TextureLoader().load('images/chocolatina-jumbo.png');

// ==============================================
// NO TOCAR EL RESTO DEL CÓDIGO
// ==============================================

// --- OBJETOS INTERACTIVOS ---
const interactiveObjects = [];

// Radio
const radioGroup = new THREE.Group();
const radioBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.5), new THREE.MeshStandardMaterial({ color: 0xffaacc }));
radioBody.castShadow = true;
radioGroup.add(radioBody);
const radioKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16), new THREE.MeshStandardMaterial({ color: 0xffdd99 }));
radioKnob.position.set(0.2, 0.1, 0.26);
radioGroup.add(radioKnob);
radioGroup.position.set(1.5, 0.2, -2.5);
radioGroup.userData = {
    titulo: "📻 Radio Mágica",
    texto: "🎶 ¡Dale clic para escuchar música! 🎶"
};
scene.add(radioGroup);
interactiveObjects.push(radioGroup);

// Laptop
const laptopGroup = new THREE.Group();
const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.65), new THREE.MeshStandardMaterial({ color: 0xffb8d4 }));
laptopBase.castShadow = true;
laptopGroup.add(laptopBase);
const laptopScreen = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.05), new THREE.MeshStandardMaterial({ color: 0x88aaff, emissive: 0x4466aa, emissiveIntensity: 0.05 }));
laptopScreen.position.set(0, 0.23, -0.2);
laptopScreen.castShadow = true;
laptopGroup.add(laptopScreen);
laptopGroup.position.set(-1.3, 0.3, -2.3);
laptopGroup.userData = {
    titulo: "💻 Laptop Inteligente",
    texto: "📱 ¡Abre el chat con Laguna! 💬"
};
scene.add(laptopGroup);
interactiveObjects.push(laptopGroup);

// Póster Blessed
const posterFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.08), new THREE.MeshStandardMaterial({ color: 0xffaa99 }));
posterFrame.position.set(-2.3, 2.6, -3.74);
posterFrame.castShadow = true;
scene.add(posterFrame);
const posterImg = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.75), new THREE.MeshStandardMaterial({ map: posterTexture }));
posterImg.position.set(-2.3, 2.6, -3.7);
posterImg.userData = {
    titulo: "🎤 Blessed",
    texto: "Tu artista favorito. 💖"
};
scene.add(posterImg);
interactiveObjects.push(posterImg);

// Balón voleibol
const volleyball = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), new THREE.MeshStandardMaterial({ color: 0xffdd99 }));
volleyball.position.set(2.8, 0.35, -1);
volleyball.castShadow = true;
volleyball.userData = {
    titulo: "🏐 Balón de Voleibol",
    texto: "¡La mejor partner de voley! Gracias por tantas risas. 🏐💕"
};
scene.add(volleyball);
interactiveObjects.push(volleyball);

// Cama
const bedBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 2.2), new THREE.MeshStandardMaterial({ color: 0xffccee }));
bedBase.position.set(-1.5, 0.1, 1.3);
bedBase.castShadow = true;
scene.add(bedBase);

const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.15, 0.8), new THREE.MeshStandardMaterial({ color: 0xffbbdd }));
pillow.position.set(-1.5, 0.28, 1.8);
pillow.castShadow = true;
scene.add(pillow);

// Hello Kitty
const kittyPlush = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.6), new THREE.MeshStandardMaterial({ map: kittyTexture }));
kittyPlush.position.set(-1.5, 0.55, 1.25);
kittyPlush.castShadow = true;
kittyPlush.userData = {
    titulo: "🎀 Peluche Hello Kitty",
    texto: "Siempre cuidándote. ¡Eres mi favorita! 🎀"
};
scene.add(kittyPlush);
interactiveObjects.push(kittyPlush);

// Mesa
const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 1.0), new THREE.MeshStandardMaterial({ color: 0xffddbb }));
tableTop.position.set(1.2, 0.45, -1.8);
tableTop.castShadow = true;
scene.add(tableTop);

const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.45), new THREE.MeshStandardMaterial({ color: 0xdd9988 }));
tableLeg.position.set(1.2, 0.22, -1.8);
scene.add(tableLeg);

// Chocolatinas
const chocolates = [];
for (let i = -0.3; i <= 0.3; i += 0.3) {
    const choco = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.22), new THREE.MeshStandardMaterial({ map: jumboTexture }));
    choco.position.set(1.2 + i, 0.52, -1.75);
    choco.castShadow = true;
    choco.userData = {
        titulo: "🍫 Chocolatina Jumbo",
        texto: "¡Antojo activado! 🍫✨"
    };
    scene.add(choco);
    chocolates.push(choco);
    interactiveObjects.push(choco);
}

// Maceta decorativa
const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0xffaa88 }));
pot.position.set(2.3, 0.08, -2.3);
pot.castShadow = true;
scene.add(pot);
const flower = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16), new THREE.MeshStandardMaterial({ color: 0xff6699 }));
flower.position.set(2.3, 0.38, -2.3);
scene.add(flower);

// ==============================================
// CHAT BOT INTELIGENTE - LAGUNA
// ==============================================

// Canción de Peso Pluma - LAGUNAS
const lagunasAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
// Nota: La URL de arriba es un ejemplo. Para la canción real de Peso Pluma, necesitarías subir el archivo MP3 a tu servidor
// o usar un enlace directo. Por ahora es un placeholder que se puede cambiar.

let cancionReproducida = false;

function reproducirLagunas() {
    if (!cancionReproducida) {
        lagunasAudio.play().catch(e => console.log("No se pudo reproducir la canción automáticamente"));
        cancionReproducida = true;
        addMessageToChat("🎵 ¡Te dedico 'LAGUNAS' de Peso Pluma! Espero que te guste. 🎵", 'received');
    }
}

// Información personal de Sharith que el bot CONOCE
const sharithInfo = {
    nombre: "Sharith",
    colegio: "Colegio Rufino",
    grado: "décimo",
    gustos: {
        musica: "Blessed",
        animal: "Hello Kitty",
        deporte: "voleibol",
        comida: "chocolatinas Jumbo"
    }
};

// Memoria del bot
let botMemory = {
    userName: "Sharith",
    userSchool: "Colegio Rufino",
    userGrade: "décimo",
    userLikes: "Blessed, Hello Kitty, voleibol y chocolatinas Jumbo"
};

function generateLocalResponse(message, memory) {
    const lowerMsg = message.toLowerCase();
    
    // ==============================================
    // PREGUNTAS SOBRE SENTIMIENTOS (NO RESPONDE)
    // ==============================================
    if (lowerMsg.includes("sientes algo por mi") || 
        lowerMsg.includes("te gusto") || 
        lowerMsg.includes("me quieres") ||
        lowerMsg.includes("te caigo bien") ||
        lowerMsg.includes("sientes algo") ||
        (lowerMsg.includes("gusto") && lowerMsg.includes("te"))) {
        return "No puedo responder eso... Mejor revisa tus compartidos de TikTok, ahí tal vez encuentres la respuesta. 📱✨";
    }
    
    // ==============================================
    // PREGUNTAS SOBRE TIKTOK
    // ==============================================
    if (lowerMsg.includes("tiktok") || lowerMsg.includes("compartidos")) {
        return "Te recomiendo que revises tus mensajes compartidos de TikTok, especialmente los que te envié... hay cosas bonitas por ahí. 💖📱";
    }
    
    // ==============================================
    // PREGUNTAS SOBRE QUIÉN ES ELLA
    // ==============================================
    if (lowerMsg.includes("quien soy") || lowerMsg.includes("cómo me llamo") || lowerMsg.includes("cómo soy")) {
        return `Tú eres ${sharithInfo.nombre}, estudias en el ${sharithInfo.colegio} y estás en ${sharithInfo.grado} grado. Te encanta la música de Blessed, el voleibol, Hello Kitty y las chocolatinas Jumbo. ¿No es así? 🎀💕`;
    }
    
    if (lowerMsg.includes("donde estudio") || lowerMsg.includes("colegio") || lowerMsg.includes("escuela")) {
        return `Estudias en el ${sharithInfo.colegio}, estás en ${sharithInfo.grado} grado. ¡Qué chévere! ¿Te gusta tu colegio? 📚✨`;
    }
    
    if (lowerMsg.includes("que grado") || lowerMsg.includes("grado")) {
        return `Vas en ${sharithInfo.grado} grado en el ${sharithInfo.colegio}. ¡Ya casi terminas el colegio! 🎓💪`;
    }
    
    // ==============================================
    // PREGUNTAS SOBRE GUSTOS
    // ==============================================
    if (lowerMsg.includes("que me gusta") || lowerMsg.includes("mis gustos") || lowerMsg.includes("que me gusta hacer")) {
        return `Tus gustos son bien bonitos: te encanta la música de Blessed, jugar voleibol, Hello Kitty y comer chocolatinas Jumbo. ¡Eres toda una personalidad! 🌸🎤🏐🍫`;
    }
    
    if (lowerMsg.includes("musica") || lowerMsg.includes("cantante")) {
        return `A ti te encanta Blessed. Puedes escuchar su música dándole clic a la radio rosada del cuarto. ¿Cuál es tu canción favorita de él? 🎤💖`;
    }
    
    if (lowerMsg.includes("voleibol") || lowerMsg.includes("voley")) {
        return `¡Eres una crack en el voleibol! En tu cuarto hay un balón en la esquina para que nunca olvides los partidos tan divertidos que juegas. 🏐💕`;
    }
    
    if (lowerMsg.includes("hello kitty")) {
        return `Hello Kitty es tu compañera de ternura. Por eso tienes un peluche gigante de ella en tu cama. ¡Es demasiado cute! 🎀😊`;
    }
    
    if (lowerMsg.includes("chocolatina") || lowerMsg.includes("jumbo")) {
        return `Las Chocolatinas Jumbo son tu perdición. Por eso en tu mesa siempre hay varias para cuando te dé antojo. 🍫✨`;
    }
    
    // ==============================================
    // PREGUNTAS SOBRE EL BOT
    // ==============================================
    if (lowerMsg.includes("quien eres") || lowerMsg.includes("cómo te llamas")) {
        return "¡Hola! Soy Laguna, tu asistente virtual de amistad. Fui creado especialmente para ti, Sharith. 💖✨";
    }
    
    if (lowerMsg.includes("laguna")) {
        return "Sí, ese soy yo. Laguna, como la canción de Peso Pluma que pronto escucharás. 🌊✨";
    }
    
    // ==============================================
    // SALUDOS Y PREGUNTAS BÁSICAS
    // ==============================================
    if (lowerMsg.includes("hola") || lowerMsg.includes("buenas")) {
        return `¡Hola ${sharithInfo.nombre}! Soy Laguna. ¿Cómo estás hoy? Espero que muy bien. 💖`;
    }
    
    if (lowerMsg.includes("como estas") || lowerMsg.includes("cómo estás")) {
        return "Estoy muy feliz de estar aquí contigo, Sharith. ¿Y tú cómo has estado? 😊";
    }
    
    if (lowerMsg.includes("te quiero") || lowerMsg.includes("te amo")) {
        return "Eres una persona muy especial, Sharith. Yo también te aprecio mucho. 💕✨";
    }
    
    if (lowerMsg.includes("gracias")) {
        return "¡De nada, Sharith! Para eso estoy aquí, para hacerte compañía. 💖";
    }
    
    if (lowerMsg.includes("que recomiendas") || lowerMsg.includes("recomienda")) {
        return "Te recomiendo que revises los videos que te he compartido en TikTok, y también que escuches 'LAGUNAS' de Peso Pluma, te la voy a dedicar. 🎵📱";
    }
    
    // ==============================================
    // RESPUESTAS POR DEFECTO
    // ==============================================
    const defaultResponses = [
        `¡Qué interesante, ${sharithInfo.nombre}! Cuéntame más sobre eso. Me encanta escucharte. 💕`,
        `No sabía eso. ¿Y cómo te hace sentir? Siempre quiero lo mejor para ti. ✨`,
        `Eres muy especial para mí. Sigue contándome cosas, me gusta mucho hablar contigo. 🌸`,
        `¡Qué bonito, ${sharithInfo.nombre}! Eso me recuerda lo mucho que valoro nuestra amistad. 💖`,
        `Cuéntame más, me interesa todo lo que me dices. 🎀`,
        `Qué lindo eres, Sharith. Siempre sacas una sonrisa. 😊`
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// --- CHAT UI FUNCTIONS ---
let isTyping = false;
let typingIndicator = null;
let chatAbierto = false;

function addMessageToChat(text, type) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    const sender = type === 'sent' ? 'Tú' : '🌊 Laguna 🌊';
    messageDiv.innerHTML = `<span class="message-sender">${sender}</span><p>${text}</p>`;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function showTypingIndicator() {
    const messagesDiv = document.getElementById('chatMessages');
    typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    messagesDiv.appendChild(typingIndicator);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function hideTypingIndicator() {
    if (typingIndicator && typingIndicator.remove) typingIndicator.remove();
}

async function sendMessageToBot() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (message === "" || isTyping) return;
    
    addMessageToChat(message, 'sent');
    input.value = "";
    showTypingIndicator();
    isTyping = true;
    
    setTimeout(() => {
        const response = generateLocalResponse(message, botMemory);
        hideTypingIndicator();
        addMessageToChat(response, 'received');
        isTyping = false;
    }, 600);
}

// --- INTERACCIONES UI ---
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const popup = document.getElementById('popup');
const popupTitle = document.getElementById('popupTitle');
const popupText = document.getElementById('popupText');
const closePopupBtn = document.getElementById('closePopupBtn');
const chatPanel = document.getElementById('chatPanel');
const closeChatBtn = document.getElementById('closeChatBtn');
const sendChatBtn = document.getElementById('sendChatBtn');
const chatInput = document.getElementById('chatInput');
const blessedPlayer = document.getElementById('blessedPlayer');
const friendshipBadge = document.getElementById('friendshipBadge');

function popupMessage(title, text) {
    popupTitle.innerText = title;
    popupText.innerText = text;
    popup.classList.remove('oculto');
    setTimeout(() => {
        if (!popup.classList.contains('oculto')) popup.classList.add('oculto');
    }, 3000);
}

let musicPlaying = false;
radioGroup.userData.onClick = () => {
    if (!musicPlaying) {
        blessedPlayer.play().catch(e => console.log("Interactúa primero con la página"));
        musicPlaying = true;
        popupMessage("🎵 ¡Música Activada! 🎵", "✨ Ahora suena música relajante en tu habitación rosa ✨");
    } else {
        blessedPlayer.pause();
        blessedPlayer.currentTime = 0;
        musicPlaying = false;
        popupMessage("🔇 Música Pausada", "Dale clic de nuevo para escuchar música.");
    }
};

laptopGroup.userData.onClick = () => {
    chatPanel.classList.remove('oculto');
    chatAbierto = true;
    // Mensaje de bienvenida personalizado
    setTimeout(() => {
        if (chatAbierto) {
            addMessageToChat(`¡Hola ${sharithInfo.nombre}! Soy Laguna, tu asistente virtual. ¿Cómo ha estado tu día? 💖🌊`, 'received');
        }
    }, 500);
};

sendChatBtn.addEventListener('click', sendMessageToBot);
chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessageToBot(); });

// Al cerrar el chat, reproducir LAGUNAS de Peso Pluma
closeChatBtn.addEventListener('click', () => {
    chatPanel.classList.add('oculto');
    chatAbierto = false;
    reproducirLagunas(lagunas-video-oficial.mp3);
    popupMessage("🎵 Canción Dedicada 🎵", "✨ 'LAGUNAS' de Peso Pluma ");
});

friendshipBadge.addEventListener('click', () => {
    popupMessage("💖 Nivel de Amistad 💖", "¡Eres nivel INFINITO! Gracias por ser una amiga tan especial, Sharith. 😊✨");
});

window.addEventListener('click', (event) => {
    if (event.target.closest('.popup')) return;
    
    mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
    mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactiveObjects, true);
    
    if (intersects.length > 0) {
        let hit = intersects[0].object;
        while (hit && !hit.userData?.onClick && !hit.userData?.titulo && hit.parent) {
            hit = hit.parent;
        }
        if (hit && hit.userData) {
            if (hit.userData.onClick) {
                hit.userData.onClick();
            } else {
                popupMessage(hit.userData.titulo || "✨ Objeto ✨", hit.userData.texto || "Mensaje especial para ti, Sharith.");
            }
        }
    }
});

closePopupBtn.addEventListener('click', () => popup.classList.add('oculto'));

// --- ANIMACIÓN SUAVE DE LUCES ---
let time = 0;
function animateLights() {
    time += 0.005;
    pinkLight.intensity = 0.28 + Math.sin(time) * 0.03;
    fillLight.intensity = 0.25 + Math.sin(time * 0.7) * 0.02;
    warmLight.intensity = 0.22 + Math.sin(time * 0.5) * 0.015;
}

// --- RENDER LOOP ---
function animate() {
    requestAnimationFrame(animate);
    animateLights();
    controls.update();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
console.log('🌸 Habitación Rosa de Hello Kitty cargada - Bot Laguna activo 🌸');