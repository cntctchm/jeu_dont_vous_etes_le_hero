// == Variables scènes ==

let texteForet = 'Le héros poursuit un ogre monstrueux qui a enlevé la fille du forgeron. Il l\'a suivie jusque dans une forêt dense et inquiétante. Les arbres étouffent la lumière et chaque craquement de branche lui rappelle la présence de l\'ogre et le danger pour la jeune fille. Vous avancez à pas silencieux dans la forêt, vos yeux scrutant chaque ombre. L\'ogre est proche et, quelque part dans cette obscurité, la fille du forgeron est prisonnière. Devant vous, le chemin se divise : à gauche, une caverne sombre et étroite, d\'où s\'échappent des échos inquiétants. À droite, une construction en pierre ancienne, peut-être un fort ou une tour, qui semble encore habitée.';

let texteTour = 'Après avoir choisi le chemin à droite dans la forêt, le héros arrive devant une tour en pierre ancienne. Malgré son apparence abîmée par le temps, la tour semble habité : de la fumée s\'échappe d\'une cheminée branlante, et on entend des craquements venant de l\'intérieur. L\'air est lourd et chargé de tension. L\'ogre pourrait s\'y trouver, et la fille du forgeron être retenue à l\'intérieur ou à proximité. Vous vous tenez devant la tour. Ses murs sont couverts de lierre, et certaines pierres semblent prêtes à tomber. Pourtant, des signes de vie sont présents : une lumière vacille à travers une fenêtre fissurée et de petits bruits proviennent de l\'intérieur. Devant vous, le chemin se divise à nouveau.';

let texteTourFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux de retourner en arrière ou d\'avancer vers la clairrière';

let textePrairie = 'Après avoir quitté la tour, le héros s\'avance dans une clairière lugubre. Au bout, un lac noir reflète à peine les arbres environnants. Plus il s\'approche, plus l\'obscurité devient oppressante. Vous avancez dans la clairière. Un lac noir se dessine devant vous, et l\'air devient glacial. Soudain, le noir total vous engloutit. Une force invisible vous attire vers le lac…';

let textePrairieLumiere = 'Une épée scintillante surgit du lac, et une femme fantomatique apparaît, vous poussant doucement vers l\'arme. Votre cœur bat à tout rompre, et vous sentez la présence menaçante derrière vous. Au dernier moment, vous réussissez à vous écarter de la femme fantomatique, utilisant un mouvement rapide et précis. La femme s\'empale sur l\'épée à votre place, disparaissant dans un cri silencieux. Vous récupérez l\'épée et l\'ajoutez à votre inventaire, tremblant mais vivant. Sur la droite, vous appercevez une vieille batisse en bois !';

let textePrairieFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux d\'aller voir la batisse ou de retourner en arrière !';

let textePrairieMort = 'Le noir total l\'engloutit. Le héros meurt mystérieusement, sans jamais savoir ce qui l\'a frappé.';

let texteBat = 'Après avoir traversé le lac et récupéré l\'épée, le héros arrive devant une vieille bâtisse en bois, délabrée par le temps. Les planches grincent sous le vent, et la structure semble prête à s\'effondrer. En s\'approchant, le héros remarque sur la façade une étrange gravure sur la cheminée, qui semble être une énigme. La bâtisse semble abandonnée depuis des décennies. Cependant, en observant de plus près, vous découvrez une énigme gravée sur la pierre de la cheminée : <br /> "Je suis levé pour protéger, <br /> Je repousse ce qui menace. <br /> Sans moi, le courage ne suffit pas. <br /> Qui suis-je ?"';

let texteBatBouclier = 'La cheminée en pierre s\'ouvre lentement, révélant une cachette secrète. À l\'intérieur se trouve un bouclier en acier, que le héros ajoute à son inventaire. Le héros est désormais mieux protégé pour le combat final contre l\'ogre.';

let texteBatFini = 'Je n\'ai plus rien à faire ici. Il va être temps d\'aller voir ce qu\'il se passe dans la grotte !';

let texteBatMort = 'Une force mystérieuse surgit de la bâtisse, et le héros est instantanément désintégré, disparu dans un éclair de lumière noire.';

let texteMagicien = 'Le héros monte tout en haut de la tour. Au sommet, il découvre un magicien étrange, apparemment fou mais bienveillant. Vous atteignez le sommet de la tour. Devant vous se tient un magicien à l\'allure dégingandée, ses vêtements flottant comme animés par un souffle invisible. Il vous sourit et vous invite à vous asseoir. "Ah, enfin un visiteur !", dit-il d\'une voix chantante. "Prenez donc une collation et une boisson chaude, vous en aurez besoin pour la suite." Après quelques instants, le magicien vous conduit vers le balcon. De là, vous apercevez la caverne sombre de la forêt. "Là-bas vit l\'ogre qui a enlevé la fille du forgeron. Il est féroce et la caverne est truffée de pièges. Aucune lumière ne pénètre dans son antre. Si vous voulez survivre et espérer secourir la jeune fille, vous aurez besoin d\'un objet utile… Mais pour l\'obtenir, vous devez répondre à mon énigme :" <br/> "Je ne peux pas être vue, <br/> mais je guide tous les pas. <br/> Sans moi, le voyageur se perd. <br/> Qui suis-je ?"';

let texteMagicienLumiere = 'Le magicien sourit et vous tend un objet magique lumineux (orbe de lumière), ajouté à votre inventaire. Il explique que cet objet permettra d\'éclairer la caverne et d\'éviter les pièges. Le héros redescend en bas de la tour.';

let texteMagicienMort = 'Le visage du magicien se tord, son rire devient hystérique. Il pousse soudain le héros du balcon. Le héros meurt de la chute, fin dramatique immédiate.';

let texteGrotte = 'Le héros se tient devant l\'entrée de la caverne qu\'il avait repérée depuis la tour. L\'air à l\'intérieur est glacial, et une obscurité totale règne à l\'intérieur. Les murs sont humides et le sol irrégulier, et chaque bruit résonne de façon inquiétante. Vous pénétrez dans la caverne. L\'obscurité est totale, et l\'air est lourd. Le moindre pas est dangereux et les échos de vos mouvements vous font frissonner. Vous savez que l\'ogre vit quelque part plus loin.';

let texteGrotteLumiere = 'La caverne s\'illumine grâce à l\'objet lumineux. Vous pouvez voir clairement le chemin, éviter les pièges et avancer sans encombre. La progression vers le cœur de la caverne et l\'ogre devient possible.';

let texteGrotteMort = 'L\'obscurité totale vous empêche de voir quoi que ce soit. Vous avancez, mais votre pied heurte un trou rempli de pics en bois que vous ne pouviez pas voir. Vous tombez et êtes mortellement blessé, vous êtes mort !';

let texteOgre = 'Le héros arrive dans une grande salle humide et sombre, éclairée par le feu de la marmite bouillante. La fille du forgeron est enfermée dans une cage en bois au fond de la salle. L\'ogre, énorme et menaçant, s\'active autour de sa marmite, certainement pour y préparer un repas macabre. Alors que vous entrez dans la pièce, l\'ogre vous voit Il se redresse, massue à la main, et pousse un grondement guttural. "Ah… un invité imprévu ! Vous allez rejoindre votre amie ici !" Il s\'avance vers vous, sa massue prête à frapper. La tension est à son comble…';

let texteOgreVaincu = 'Le héros attaque avec son épée. L\'ogre tente de l\'éviter et lui assène un coup de massue. Grâce au bouclier, le héros bloque le coup puissant. Profitant de l\'ouverture, il contre-attaque et transperce le cœur de l\'ogre avec son épée. L\'ogre s\'effondre, vaincu. Le héros libère la fille du forgeron de sa cage. Elle est saine et sauve, et l\'aventure se termine triomphalement.';

let texteOgreSansArme = 'Le héros tente de se défendre, mais il est complètement désarmé. L\'ogre l\'attrape sans effort, le ligote et le place dans la marmite avec la fille du forgeron.';

let texteOgreSansBouclier = 'Le héros frappe de toutes ses forces avec son épée. L\'ogre esquive habilement et riposte d\'un violent coup de massue, tuant instantanément le héros !';

// == Variables globales ==

let inventory = [];

// == Fonctions globales ==

// Fonction qui affiche la scène de la mort
function restartGame() {
    sceneImage.removeEventListener("click", restartGame);
    startGame();
}

function mort(message = "Vous êtes mort ! Cliquez sur l'image pour recommencer.") {
    // Affiche l'image de la mort
    sceneImage.src = "img/died.jpg";
    sceneImage.alt = "photo mort";

    sceneImage.classList.remove("victoire-animation");
    sceneImage.classList.add("mort-animation");

    storyText.innerHTML = message;

    inventory = [];
    inventoryDiv.innerHTML = "";

    const mortSound = new Audio("sounds/death.mp3");
    mortSound.volume = 0.5;
    mortSound.addEventListener("canplaythrough", () => mortSound.play(), { once: true });

    choicesDiv.innerHTML = "";

    sceneImage.addEventListener("click", restartGame, { once: true });
}

//fonction win
function victoire(message = "Vous avez gagné ! L'aventure est terminée.") {
    sceneImage.src = "img/win.jpg";
    sceneImage.alt = "victoire";

    // Ajoute l'animation de victoire
    sceneImage.classList.remove("mort-animation");
    sceneImage.classList.add("victoire-animation");

    storyText.innerHTML = message;
    choicesDiv.innerHTML = "";
    inventoryDiv.innerHTML = "";

    sceneImage.addEventListener("click", restartGame, { once: true });
}



// Fonction de gestion des images dans l'inventaire

function inventoryImg(item) {
}

// == Fonctions scènes ==

// Fonction qui affiche la scène de la forêt
function sceneForet() {
    sceneImage.src = "img/foret.jpg";
    sceneImage.alt = "forêt";
    storyText.innerHTML = texteForet;
    choicesDiv.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Aller à gauche vers la caverne obscure";
    choix1.addEventListener("click", () => sceneGrotte());
    
    const choix2 = document.createElement("p");
    choix2.textContent = "Aller à droite vers la construction en pierre";
    choix2.addEventListener("click", () => sceneTour());

    choicesDiv.appendChild(choix1);
    choicesDiv.appendChild(choix2);
}

// Fonction qui affiche la scène de la tour
function sceneTour() {
    sceneImage.src = "img/tour.jpg";
    sceneImage.alt = "tour";
    storyText.innerHTML = texteTour;
    choicesDiv.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Monter jusqu'au sommet de la tour";
    choix1.addEventListener("click", () => sceneMagicien());

    const choix2 = document.createElement("p");
    choix2.textContent = "Aller vers la clairière";
    choix2.addEventListener("click", () => scenePrairie());

    const choix3 = document.createElement("p");
    choix3.textContent = "Retourner en arrière vers la forêt";
    choix3.addEventListener("click", () => sceneForet());

    choicesDiv.appendChild(choix1);
    choicesDiv.appendChild(choix2);
    choicesDiv.appendChild(choix3);
}


// Fonction qui affiche la scène de la prairie
function scenePrairie() {
    sceneImage.src = "img/prairie.jpg";
    sceneImage.alt = "photo prairie";
    storyText.innerHTML = textePrairie;
    choicesDiv.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Approcher du lac et tenter de récupérer l'épée";
    choix1.addEventListener("click", () => {
        choicesDiv.innerHTML = "";

        if (inventory.includes("lumière")) {
            // Le héros possède la lumière magique
            storyText.innerHTML = textePrairieLumiere;
            if (!inventory.includes("épée")) {
                inventory.push("épée");

                const epeeImg = document.createElement("img");
                epeeImg.src = "img/epee.png";
                epeeImg.alt = "photo épée";
                inventoryDiv.appendChild(epeeImg);
            }

            // Choix après avoir obtenu l'épée
            const choixSuite1 = document.createElement("p");
            choixSuite1.textContent = "Continuer vers la vieille bâtisse en bois";
            choixSuite1.addEventListener("click", () => {
                sceneBat();
            });

            const choixSuite2 = document.createElement("p");
            choixSuite2.textContent = "Retourner vers la tour";
            choixSuite2.addEventListener("click", () => {
                sceneTour();
            });

            choicesDiv.appendChild(choixSuite1);
            choicesDiv.appendChild(choixSuite2);

        } else {
            // Le héros ne possède pas la lumière magique → mort
            storyText.innerHTML = textePrairieMort;
            mort(textePrairieMort);
        }
    });

    const choix2 = document.createElement("p");
    choix2.textContent = "Retourner vers la tour";
    choix2.addEventListener("click", () => {
        sceneTour();
    });

    choicesDiv.appendChild(choix1);
    choicesDiv.appendChild(choix2);
}


// Fonction qui affiche la scène du bâtiment
function sceneBat() {
    sceneImage.src = "img/batiment.jpg";
    sceneImage.alt = "bâtisse";
    storyText.innerHTML = texteBat;
    choicesDiv.innerHTML = "";

    const choixCasque = document.createElement("p");
    choixCasque.textContent = "Prendre le casque";
    choixCasque.addEventListener("click", () => {
        storyText.innerHTML = texteBatMort;
        mort();
    });

    const choixBouclier = document.createElement("p");
    choixBouclier.textContent = "Prendre le bouclier";
    choixBouclier.addEventListener("click", () => {
        storyText.innerHTML = texteBatBouclier;
        if (!inventory.includes("bouclier")) {
            inventory.push("bouclier");
            const bouclierImg = document.createElement("img");
            bouclierImg.src = "img/bouclier.png";
            bouclierImg.alt = "bouclier";
            inventoryDiv.appendChild(bouclierImg);
        }

        choicesDiv.innerHTML = "";
        const retour = document.createElement("p");
        retour.textContent = "Retourner en arrière";
        retour.addEventListener("click", () => scenePrairie());
        choicesDiv.appendChild(retour);
    });

    const choixEpee = document.createElement("p");
    choixEpee.textContent = "Prendre l'épée";
    choixEpee.addEventListener("click", () => {
        storyText.innerHTML = texteBatMort;
        mort();
    });

    choicesDiv.appendChild(choixCasque);
    choicesDiv.appendChild(choixBouclier);
    choicesDiv.appendChild(choixEpee);
}

// Fonction qui affiche la scène du magicien
function sceneMagicien() {
    sceneImage.src = "img/magicien.jpg";
    sceneImage.alt = "magicien";
    storyText.innerHTML = texteMagicien;
    choicesDiv.innerHTML = "";

    const choixVent = document.createElement("p");
    choixVent.textContent = "Le vent";
    choixVent.addEventListener("click", () => {
        storyText.innerHTML = texteMagicienMort;
        mort(texteMagicienMort);
    });

    const choixLumiere = document.createElement("p");
    choixLumiere.textContent = "La lumière";
    choixLumiere.addEventListener("click", () => {
        storyText.innerHTML = texteMagicienLumiere;
        if (!inventory.includes("lumière")) {
            inventory.push("lumière");
            const orbeImg = document.createElement("img");
            orbeImg.src = "img/lumiere.png";
            orbeImg.alt = "lumière";
            inventoryDiv.appendChild(orbeImg);
        }

        choicesDiv.innerHTML = "";
        const choixForet = document.createElement("p");
        choixForet.textContent = "Redescendre vers la forêt";
        choixForet.addEventListener("click", () => sceneForet());

        const choixPrairie = document.createElement("p");
        choixPrairie.textContent = "Aller vers la clairière";
        choixPrairie.addEventListener("click", () => scenePrairie());

        choicesDiv.appendChild(choixForet);
        choicesDiv.appendChild(choixPrairie);
    });

    const choixOmbre = document.createElement("p");
    choixOmbre.textContent = "L'ombre";
    choixOmbre.addEventListener("click", () => {
        storyText.innerHTML = texteMagicienMort;
        mort(texteMagicienMort);
    });

    choicesDiv.appendChild(choixVent);
    choicesDiv.appendChild(choixLumiere);
    choicesDiv.appendChild(choixOmbre);
}

//scène grotte
function sceneGrotte() {
    sceneImage.src = "img/fond-noir.jpg";
    sceneImage.alt = "caverne";
    storyText.innerHTML = texteGrotte;
    choicesDiv.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Explorer la grotte";
    choix1.addEventListener("click", () => {
        if (inventory.includes("lumière")) {
            sceneImage.src = "img/grottelumiere.jpg";
            sceneImage.alt = "caverne éclairée";
            storyText.innerHTML = texteGrotteLumiere;

            const continuer = document.createElement("p");
            continuer.textContent = "Continuer";
            continuer.addEventListener("click", () => sceneOgre());
            choicesDiv.innerHTML = "";
            choicesDiv.appendChild(continuer);
        } else {
            storyText.innerHTML = texteGrotteMort;
            mort(texteGrotteMort);
        }
    });

    const choix2 = document.createElement("p");
    choix2.textContent = "Retourner sur vos pas";
    choix2.addEventListener("click", () => sceneForet());

    choicesDiv.appendChild(choix1);
    choicesDiv.appendChild(choix2);
}


function sceneOgre() {
    sceneImage.src = "img/ogre.jpg";
    sceneImage.alt = "ogre";
    storyText.innerHTML = texteOgre;
    choicesDiv.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Se préparer au combat";
    choix1.addEventListener("click", () => {
        choicesDiv.innerHTML = "";

        if (inventory.includes("épée") && inventory.includes("bouclier")) {
            storyText.innerHTML = texteOgreVaincu;
        } else if (inventory.includes("épée")) {
            storyText.innerHTML = texteOgreSansBouclier;
            mort(texteOgreSansBouclier);
        } else {
            storyText.innerHTML = texteOgreSansArme;
            mort(texteOgreSansArme);
        }
    });

    choicesDiv.appendChild(choix1);

    if (inventory.includes("épée") && inventory.includes("bouclier")) {
    victoire(texteOgreVaincu);
} else if (inventory.includes("épée")) {
    mort(texteOgreSansBouclier);
} else {
    mort(texteOgreSansArme);
}
}

// == Éléments du dom réutilisable ==

// == Éléments du DOM ==
const sceneImage = document.querySelector("#scene-image");
const storyText = document.querySelector("#story-text");
const choicesDiv = document.querySelector("#choices");
const inventoryDiv = document.querySelector("#inventory"); 


// == Code ==

function startGame() {
    sceneForet();
}
    document.addEventListener("DOMContentLoaded", () => {
    sceneImage.src = "img/start-game.jpg";
    sceneImage.alt = "Écran de démarrage";
    storyText.innerHTML = "Cliquez sur l'image pour commencer votre aventure.";
    choicesDiv.innerHTML = "";
    inventoryDiv.innerHTML = "";

    // un seul clic pour lancer le jeu
    sceneImage.addEventListener("click", startGame, { once: true });
});

