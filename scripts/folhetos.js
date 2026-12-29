document.addEventListener("DOMContentLoaded", () => {

    const folhetos = [
        { data: "01-Jan-27", arquivo: "01-jan-27.pdf", ativo: true },
        { data: "03-Jan-27", arquivo: "03-jan-27.pdf", ativo: true },
        { data: "10-Jan-27", arquivo: "10-jan-27.pdf", ativo: true },
        { data: "17-Jan-27", arquivo: "17-jan-27.pdf", ativo: true },
        { data: "24-Jan-27", arquivo: "24-jan-27.pdf", ativo: true },
        { data: "31-Jan-27", arquivo: "31-jan-27.pdf", ativo: true },
    ];

    const coresButtons = [
        "#FFD700",
        "#FFD700",
        "#FFD700",
        "#5aec20",
        "#5aec20",
        "#5aec20",
    ];
    
    const container = document.getElementById("folhetosContainer");

    folhetos.forEach((folheto, index) => {
        const div = document.createElement("div");
        div.classList.add("div-folhetos");
        
        const estaAtivo = folheto.ativo;
        
        const corDoButton = estaAtivo ? coresButtons[index % coresButtons.length] : "gray";
        const disabledAttr = estaAtivo ? "" : "disabled";
        const linkHref = estaAtivo ? `folhetos/${folheto.arquivo}` : "javascript:void(0)";
        const pointerEvents = estaAtivo ? "" : "pointer-events: none; opacity: 0.6;";

        div.innerHTML = `
            <h1 class="text-folhetos">${folheto.data}</h1>
            <a href="${linkHref}" target="${estaAtivo ? "_blank" : "_self"}" style="${pointerEvents}">
                <button class="button-folhetos" style="background-color: ${corDoButton}; cursor: ${estaAtivo ? "pointer" : "not-allowed"};" ${disabledAttr}>
                    ${estaAtivo ? "Baixar" : "Indisponível"}
                </button>
            </a>
        `;
        container.appendChild(div);
    });
    document.querySelector("#folhetosContent .content").classList.remove("hidden");
});
