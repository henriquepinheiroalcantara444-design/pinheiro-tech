document.addEventListener("DOMContentLoaded", function () {

    iniciarSite();
    ativarScrollSuave();
    destacarMenuAtivo();
    controlarBotaoWhatsApp();

});

/* ===============================
   Inicialização geral
================================ */
function iniciarSite() {
    console.log("Site Pinheiro Tech carregado com sucesso");
}

/* ===============================
   Scroll suave no menu
================================ */
function ativarScrollSuave() {
    const links = document.querySelectorAll(".menu a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const alvo = document.querySelector(this.getAttribute("href"));
            if (alvo) {
                alvo.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
}

/* ===============================
   Destacar item do menu ao rolar
================================ */
function destacarMenuAtivo() {
    const secoes = document.querySelectorAll("section");
    const linksMenu = document.querySelectorAll(".menu a");

    window.addEventListener("scroll", () => {
        let posicaoAtual = window.scrollY + 150;

        secoes.forEach(secao => {
            if (
                posicaoAtual >= secao.offsetTop &&
                posicaoAtual < secao.offsetTop + secao.offsetHeight
            ) {
                linksMenu.forEach(link => link.classList.remove("ativo"));

                const linkAtivo = document.querySelector(
                    `.menu a[href="#${secao.id}"]`
                );

                if (linkAtivo) {
                    linkAtivo.classList.add("ativo");
                }
            }
        });
    });
}

/* ===============================
   Controle do botão WhatsApp
================================ */
function controlarBotaoWhatsApp() {
    const botao = document.querySelector(".whatsapp");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            botao.style.opacity = "1";
        } else {
            botao.style.opacity = "0.7";
        }
    });
}
