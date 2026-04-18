        const ecran = document.querySelector(".ecran");
        const touches = document.querySelectorAll("button");

        touches.forEach(function (button) {
            button.addEventListener("click", () => {
                let valeur = button.textContent;

               
                if (valeur === "x") valeur = "*";
                if (valeur === "÷") valeur = "/";

                if (valeur === "AC") {
                   ecran.value = "";
                }
                else if (valeur === "=") {
                    try{
                        ecran.value  = eval( ecran.value);
                    }catch {
                         ecran.value = "Erreur";
                    }
                }
                else {
                     ecran.value += valeur;
                }
            });
        });
    