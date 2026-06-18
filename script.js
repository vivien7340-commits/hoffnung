const akten = [
    {
        type: "mc",
        title: "Der emotionale Köder",
        dialog: "Nova: »Dieser Post geht gerade massiv viral. Schau dir die Wortwahl an. Fühlt sich das nach seriösem Journalismus an?«",
        evidence: `<div style="text-align:left; background:#fff; padding:15px; font-family:sans-serif; border: 1px solid #ccc;">
            <b style="color:#c45b4c; font-size:1.2rem;">SKANDAL!! WACHT AUF!</b><br><br>
            Die Regierung plant ANGEBLICH ein hochgeheimes Gesetz, um uns alle Rechte wegzunehmen! WIEDERSETZT EUCH! Teile das bevor sie es löschen!!!
        </div>`,
        question: "Was ist das Hauptziel dieses Textes?",
        options: [
            { text: "Er will sachlich und neutral über ein neues Gesetz informieren.", correct: false },
            { text: "Er triggert Wut und Panik, damit man teilt, bevor man nachdenkt.", correct: true }
        ],
        learningTitle: "Emotionen als Instrument",
        learningText: "Desinformation zielt auf unser limbisches System ab (Angst, Wut). Wenn wir emotionalisiert sind, sinkt unsere Medienkritik. <b>Deshalb: Bei starker Wut immer erst eine Pause machen und googeln!</b>"
    },
    {
        type: "dragdrop",
        title: "Die Troll-Fabrik",
        dialog: "Nova: »Weißt du, wie Lügen künstlich viral gehen? Das ist eine systematische Maschinerie. Ordne die Kette der Verbreitung!«",
        evidence: `<p style="color:#555; text-align:center;">Ziehe die Elemente in die richtige chronologische Reihenfolge, von der Erstellung bis zum Opfer.</p>`,
        question: "Wie ist der Weg einer gezielten Fake News Kampagne?",
        items: ["Algorithmus der Plattform", "Troll-Fabrik (Erstellung)", "Echte Nutzer (Opfer)", "Bot-Netzwerk (Fake-Likes)"],
        correctOrder: ["Troll-Fabrik (Erstellung)", "Bot-Netzwerk (Fake-Likes)", "Algorithmus der Plattform", "Echte Nutzer (Opfer)"],
        learningTitle: "Schwarm-Manipulation (Astroturfing)",
        learningText: "Fake News verbreiten sich 6x schneller als Fakten. <b>Bots</b> erzeugen künstlich hunderte Likes. Der <b>Algorithmus</b> belohnt diese Aktivität und spült den Beitrag in den Feed der <b>echten User</b>."
    },
    {
        type: "hotspot",
        title: "Das Kontext-Feuer",
        dialog: "Nova: »Jemand behauptet auf Social Media, dieses Bild stammt von gestern Abend aus unserer Stadt. Prüfe das Bild.«",
        evidence: `<div class="hotspot-container">
            <img src="riot-photo.png" alt="Brennendes Auto Straße" onerror="this.outerHTML='<div style=\\'background:#fbeeece; padding:20px; border:2px solid red;\\'>Bild <b>riot-photo.png</b> nicht gefunden!</div>'">
            <div class="hotspot-zone pulsing-hint" style="top: 60%; left: 70%; width: 25%; height: 25%;" title="Klicken, um Detail zu untersuchen"></div>
        </div>`,
        question: "Finde im Bild den Hinweis darauf, dass es fälschlicherweise in einen aktuellen Kontext gesetzt wurde (Klicke auf den Bereich).",
        learningTitle: "Die Bild-Rückwärtssuche",
        learningText: "Hervorragend erkannt! Bilder sind oft echt, aber der <b>Kontext ist falsch</b> (altes Datum, anderes Land). Werkzeuge wie Google Lens oder dpa-Faktencheck helfen, das Originaldatum zu finden."
    },
    {
        type: "mc",
        title: "Die Faktenchecker",
        dialog: "Nova: »Du weißt jetzt, wie es geht. Wo gehst du hin, um verlässliche Experten-Analysen zu lesen?«",
        evidence: `<div style="padding: 10px; background:#eef3f0; font-weight:bold; text-align:center;">Tipp: Du musst nicht alles alleine aufdecken.</div>`,
        question: "Welche Portale arbeiten transparent und entlarven Falschmeldungen professionell?",
        options: [
            { text: "Unabhängige Portale wie Correctiv, Mimikama oder der ARD-Faktenfinder.", correct: true },
            { text: "Private Telegram-Gruppen und anonyme YouTube-Kommentare.", correct: false }
        ],
        learningTitle: "Dein Werkzeugkasten",
        learningText: "Correctiv und Mimikama suchen gezielt nach Originalquellen und legen ihre Arbeit offen. Vertraue Plattformen mit Impressum und klarer Redaktion!"
    }
];

// DOM
const startBtn = document.getElementById("start-btn");
const defSection = document.getElementById("definition-section");
const whyImportant = document.getElementById("why-important");
const hero = document.getElementById("hero");
const mainContainer = document.getElementById("main-container");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");

const akteNumber = document.getElementById("akte-number");
const akteTitle = document.getElementById("akte-title");
const dialogBox = document.getElementById("nova-dialog");
const evidenceBox = document.getElementById("evidence-container");
const questionText = document.getElementById("question-text");
const interactionContainer = document.getElementById("interaction-container");

const learningBlock = document.getElementById("learning-block");
const learningTitle = document.getElementById("learning-title");
const learningText = document.getElementById("learning-text");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

let currentAkte = 0;

// Event Listeners
startBtn.addEventListener("click", () => {
    // Versteckt BEIDE Intro-Sektionen beim Starten
    defSection.classList.add("hidden");
    whyImportant.classList.add("hidden");
    quizSection.classList.remove("hidden");
    quizSection.scrollIntoView({behavior: "smooth", block: "start"});
    loadAkte();
});

prevBtn.addEventListener("click", () => {
    if (currentAkte > 0) {
        currentAkte--;
        loadAkte();
    }
});

function loadAkte() {
    const data = akten[currentAkte];
    learningBlock.classList.add("hidden");
    interactionContainer.innerHTML = "";
    
    prevBtn.classList.toggle("hidden", currentAkte === 0);
    
    akteNumber.innerText = `Akte ${currentAkte + 1}/${akten.length}`;
    akteTitle.innerText = data.title;
    dialogBox.innerText = data.dialog;
    evidenceBox.innerHTML = data.evidence;
    questionText.innerText = data.question;

    if (data.type === "mc") renderMultipleChoice(data);
    else if (data.type === "dragdrop") renderDragDrop(data);
    else if (data.type === "hotspot") renderHotspot(data);
}

function showLearning(data) {
    learningTitle.innerHTML = data.learningTitle;
    learningText.innerHTML = data.learningText;
    learningBlock.classList.remove("hidden");
    learningBlock.scrollIntoView({behavior: "smooth"});
}

/* --- Render Funktionen --- */
function renderMultipleChoice(data) {
    data.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.innerText = opt.text;
        btn.onclick = () => {
            Array.from(interactionContainer.children).forEach(b => b.disabled = true);
            if(opt.correct) {
                btn.classList.add("correct");
            } else {
                btn.classList.add("wrong");
                Array.from(interactionContainer.children).find(b => b.innerText === data.options.find(o=>o.correct).text).classList.add("correct");
            }
            showLearning(data);
        };
        interactionContainer.appendChild(btn);
    });
}

function renderDragDrop(data) {
    const list = document.createElement("div");
    list.classList.add("drag-container");
    
    let shuffled = [...data.items].sort(() => Math.random() - 0.5);
    shuffled.forEach((item, idx) => {
        const row = document.createElement("div");
        row.classList.add("draggable-item");
        row.draggable = true;
        row.innerHTML = `<span class="drag-number">${idx+1}.</span> <span class="item-text">${item}</span> <span>🔃</span>`;
        row.addEventListener('dragstart', () => row.classList.add('dragging'));
        row.addEventListener('dragend', () => { row.classList.remove('dragging'); updateDragNumbers(list); });
        list.appendChild(row);
    });

    list.addEventListener('dragover', e => {
        e.preventDefault();
        const afterElement = getDragAfterElement(list, e.clientY);
        const draggable = document.querySelector('.dragging');
        if (afterElement == null) list.appendChild(draggable);
        else list.insertBefore(draggable, afterElement);
    });

    const checkBtn = document.createElement("button");
    checkBtn.classList.add("btn-primary"); checkBtn.innerText = "Reihenfolge prüfen"; checkBtn.style.marginTop = "10px";
    checkBtn.onclick = () => {
        const currentItems = Array.from(list.querySelectorAll('.item-text')).map(span => span.innerText);
        if(JSON.stringify(currentItems) === JSON.stringify(data.correctOrder)) {
            checkBtn.innerText = "Korrekt! ✅"; checkBtn.style.backgroundColor = "#688a70";
            showLearning(data);
        } else {
            checkBtn.innerText = "Noch nicht ganz richtig. Versuche es nochmal!"; checkBtn.style.backgroundColor = "#c45b4c";
            setTimeout(() => { checkBtn.innerText = "Reihenfolge prüfen"; checkBtn.style.backgroundColor = ""; }, 2000);
        }
    };
    interactionContainer.appendChild(list); interactionContainer.appendChild(checkBtn);
}

function updateDragNumbers(container) {
    container.querySelectorAll('.draggable-item').forEach((row, idx) => {
        row.querySelector('.drag-number').innerText = `${idx+1}.`;
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.draggable-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect(); const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) return { offset: offset, element: child };
        else return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function renderHotspot(data) {
    interactionContainer.innerHTML = `<p style="font-style:italic; color:#666;">Fahre mit der Maus über das Bild und klicke auf den Fehler.</p>`;
    setTimeout(() => {
        const hotspot = document.querySelector('.hotspot-zone');
        if(hotspot) {
            hotspot.addEventListener('click', () => {
                hotspot.style.backgroundColor = "rgba(104, 138, 112, 0.5)";
                hotspot.style.borderColor = "#688a70";
                hotspot.classList.remove("pulsing-hint");
                showLearning(data);
            });
        }
    }, 100);
}

nextBtn.addEventListener("click", () => {
    currentAkte++;
    if(currentAkte < akten.length) {
        loadAkte();
    } else {
        hero.classList.add("hidden");
        mainContainer.classList.add("hidden");
        resultSection.classList.remove("hidden");
        window.scrollTo({top: 0});
    }
});
