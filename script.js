/* ================= SCROLL ================= */

function scrollToSection(id) {

    const section = document.getElementById(id);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.querySelector(".navbar");

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";

        nav.style.position = "absolute";

        nav.style.top = "80px";

        nav.style.left = "0";

        nav.style.right = "0";

        nav.style.padding = "20px";

        nav.style.background = "white";

        nav.style.flexDirection = "column";

        nav.style.borderRadius = "15px";

        nav.style.boxShadow =
            "0 15px 30px rgba(0,0,0,0.12)";

    }

}


/* ================= MODAL ================= */

function openModal(content) {

    const modal = document.getElementById("modal");

    const modalContent =
        document.getElementById("modalContent");

    modalContent.innerHTML = content;

    modal.classList.add("show");

}


function closeModal() {

    document
        .getElementById("modal")
        .classList.remove("show");

}


/* ================= CHECKLIST ================= */

function showChecklist() {

    openModal(`

        <h2>🎒 Checklist du cartable</h2>

        <ul>

            <li>☐ Cahiers</li>

            <li>☐ Stylos bleus</li>

            <li>☐ Stylos rouges</li>

            <li>☐ Crayon à papier</li>

            <li>☐ Gomme</li>

            <li>☐ Règle</li>

            <li>☐ Trousse</li>

            <li>☐ Agenda</li>

            <li>☐ Calculatrice</li>

            <li>☐ Bouteille d'eau</li>

        </ul>

    `);

}


/* ================= SUPPLIES ================= */

function showSupplies() {

    openModal(`

        <h2>✏️ Fournitures scolaires</h2>

        <ul>

            <li>📓 Cahiers</li>

            <li>🖊️ Stylos</li>

            <li>✏️ Crayons</li>

            <li>📏 Règle</li>

            <li>📐 Équerre</li>

            <li>🧮 Calculatrice</li>

            <li>🖍️ Matériel de dessin</li>

            <li>📁 Classeurs</li>

        </ul>

    `);

}


/* ================= ORGANIZATION ================= */

function showOrganization() {

    openModal(`

        <h2>🗂️ Bien s'organiser</h2>

        <ul>

            <li>✅ Préparez votre sac la veille.</li>

            <li>✅ Rangez vos cahiers par matière.</li>

            <li>✅ Notez vos devoirs.</li>

            <li>✅ Gardez votre bureau propre.</li>

            <li>✅ Préparez vos vêtements à l'avance.</li>

            <li>✅ Évitez de remettre les devoirs au dernier moment.</li>

        </ul>

    `);

}


/* ================= STUDENT SPACE ================= */

function openStudentSpace() {

    openModal(`

        <h2>👤 Espace élève</h2>

        <p>
            Bienvenue dans votre espace personnel !
        </p>

        <br>

        <label>
            Votre prénom :
        </label>

        <input
            id="studentName"
            type="text"
            placeholder="Exemple : Yasmine"
            style="
                width:100%;
                padding:14px;
                margin-top:10px;
                border:1px solid #ddd;
                border-radius:10px;
            "
        >

        <button
            onclick="saveStudent()"
            style="
                margin-top:15px;
                width:100%;
                padding:14px;
                border:none;
                border-radius:10px;
                background:#08783f;
                color:white;
                font-weight:700;
            "
        >
            Continuer
        </button>

    `);

}


function saveStudent() {

    const input =
        document.getElementById("studentName");

    const name =
        input.value.trim();

    if (!name) {

        alert("Veuillez entrer votre prénom.");

        return;

    }

    localStorage.setItem(
        "studentName",
        name
    );

    openModal(`

        <h2>👋 Bonjour ${name} !</h2>

        <p>
            Bienvenue dans ton espace élève.
        </p>

        <br>

        <p>
            🎯 Objectif :
            réussir ton année scolaire 2026–2027.
        </p>

        <br>

        <p>
            📚 Révise régulièrement,
            organise ton temps et crois en toi !
        </p>

    `);

}


/* ================= ADD GOAL ================= */

function addGoal() {

    const input =
        document.getElementById("goalInput");

    const text =
        input.value.trim();

    if (!text) {

        alert("Écrivez d'abord votre objectif.");

        return;

    }

    const goalList =
        document.getElementById("goalList");

    const goal =
        document.createElement("div");

    goal.className = "goal";

    goal.innerHTML = `

        <div>

            <strong>
                🎯 ${text}
            </strong>

            <div class="progress">

                <div style="width:0%"></div>

            </div>

        </div>

        <span>
            0%
        </span>

    `;

    goalList.appendChild(goal);

    input.value = "";

}


/* ================= QUIZ ================= */

function startQuiz(subject) {

    const questions = {

        "Français": [
            "Quel est le contraire de « rapide » ?",
            "Qu'est-ce qu'un verbe ?"
        ],

        "Mathématiques": [
            "Combien font 8 × 7 ?",
            "Combien font 100 ÷ 4 ?"
        ],

        "Sciences": [
            "Quelle planète est la plus proche du Soleil ?",
            "Quel organe permet principalement de respirer ?"
        ],

        "Histoire-Géographie": [
            "Quelle est la capitale du Maroc ?",
            "Sur quel continent se trouve le Maroc ?"
        ],

        "Arabe": [
            "ما هو جمع كلمة كتاب؟",
            "ما هو عكس كلمة كبير؟"
        ],

        "Anglais": [
            "What is the opposite of 'big'?",
            "How do you say 'école' in English?"
        ]

    };

    const list =
        questions[subject] || [];

    openModal(`

        <h2>📖 Révision : ${subject}</h2>

        <p>
            Voici quelques questions pour commencer :
        </p>

        <br>

        <ol>

            ${list.map(q => `<li>${q}</li>`).join("")}

        </ol>

        <br>

        <p>
            💡 Continuez à réviser pour améliorer
            vos connaissances !
        </p>

    `);

}


/* ================= CLOSE MODAL OUTSIDE ================= */

document
    .getElementById("modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeModal();

        }

    });


/* ================= STUDENT GREETING ================= */

window.addEventListener("load", function() {

    const name =
        localStorage.getItem("studentName");

    if (name) {

        console.log(
            "Bienvenue " + name + " !"
        );

    }

});