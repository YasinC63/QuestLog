let quetes = {
  principales: [],
  secondaires: []
};

function sauvegarder() {
  localStorage.setItem("questlog", JSON.stringify(quetes));
}

function charger() {
  const data = localStorage.getItem("questlog");
  if (data) {
    quetes = JSON.parse(data);
    quetes.principales.forEach(q => ajouterQuete(q.texte, "list-principales", q.faite));
    quetes.secondaires.forEach(q => ajouterQuete(q.texte, "list-secondaires", q.faite));
    mettreAJourStats();
  }
}

const annee = new Date().getFullYear();
document.getElementById("annee-titre").textContent = annee;

// Principales
document.getElementById("btn-ajouter-principale").addEventListener("click", function() {
  document.getElementById("input-principale").hidden = false;
});

document.getElementById("annuler-principale").addEventListener("click", function() {
  document.getElementById("input-principale").hidden = true;
  document.getElementById("text-principale").value = "";
});

// Secondaires
document.getElementById("btn-ajouter-secondaire").addEventListener("click", function() {
  document.getElementById("input-secondaire").hidden = false;
});

document.getElementById("annuler-secondaire").addEventListener("click", function() {
  document.getElementById("input-secondaire").hidden = true;
  document.getElementById("text-secondaire").value = "";
});

document.getElementById("valider-principale").addEventListener("click", function() {
  const texte = document.getElementById("text-principale").value.trim();
  if (texte === "") return;

  ajouterQuete(texte, "list-principales");

  document.getElementById("text-principale").value = "";
  document.getElementById("input-principale").hidden = true;
});

document.getElementById("valider-secondaire").addEventListener("click", function() {
  const texte = document.getElementById("text-secondaire").value.trim();
  if (texte === "") return;

  ajouterQuete(texte, "list-secondaires");

  document.getElementById("text-secondaire").value = "";
  document.getElementById("input-secondaire").hidden = true;
});

function ajouterQuete(texte, listeId, faite = false) {
  const type = listeId === "list-principales" ? "principales" : "secondaires";

  const quete = { texte, faite };
  if (!quetes[type].find(q => q.texte === texte)) {
    quetes[type].push(quete);
    sauvegarder();
    mettreAJourStats(); // ← ici
  }

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = faite;
  if (faite) {
    li.style.textDecoration = "line-through";
    li.style.opacity = "0.5";
  }
  checkbox.addEventListener("change", function() {
    quete.faite = checkbox.checked;
    if (checkbox.checked) {
      li.style.textDecoration = "line-through";
      li.style.opacity = "0.5";
    } else {
      li.style.textDecoration = "none";
      li.style.opacity = "1";
    }
    sauvegarder();
    mettreAJourStats();
  });

  const span = document.createElement("span");
  span.textContent = texte;
  span.style.marginLeft = "0.5rem";

  const btnSuppr = document.createElement("button");
  btnSuppr.textContent = "✕";
  btnSuppr.style.marginLeft = "1rem";
  btnSuppr.addEventListener("click", function() {
    quetes[type] = quetes[type].filter(q => q.texte !== texte);
    sauvegarder();
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(btnSuppr);
  document.getElementById(listeId).appendChild(li);
}

charger();

function mettreAJourStats() {
  const total = quetes.principales.length + quetes.secondaires.length;
  const faites = quetes.principales.filter(q => q.faite).length + quetes.secondaires.filter(q => q.faite).length;
  const pct = total === 0 ? 0 : Math.round(faites / total * 100);

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-done").textContent = faites;
  document.getElementById("stat-pct").textContent = pct + "%";
}