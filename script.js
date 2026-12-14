// Vercel Web Analytics is served by the deployment itself.
if (import.meta.env.PROD && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    window.va ||= function () { (window.vaq ||= []).push(arguments); };
    const analytics = document.createElement('script');
    analytics.src = '/_vercel/insights/script.js';
    analytics.defer = true;
    document.head.appendChild(analytics);
}

document.addEventListener('DOMContentLoaded', () => {
    // Services Data
    const services = [
    {
        "title": "Roteiros de viagem",
        "description": "Quanto eu gastei, como cheguei e o que eu faria diferente se fosse de novo."
    },
    {
        "title": "Hospedagem",
        "description": "Quero ver o quarto, a vista e, principalmente, o que tem no café da manhã."
    },
    {
        "title": "À mesa",
        "description": "Mostro o que eu pedi, quanto paguei e se voltaria só pra comer aquilo de novo."
    },
    {
        "title": "Vida noturna",
        "description": "O que toca, que horas a pista enche e se eu iria sozinho nessa festa."
    }
];

    const motifs = [
        '<path d="M12 72 45 26 62 49 74 34 108 72Z M34 42l11 5 7-8M21 79h78M48 72l14-23"/><circle cx="65" cy="22" r="8"/>',
        '<path d="M24 76V44a36 36 0 0 1 72 0v32M18 77h84M60 9v68M24 49h72M26 66l16-9 18 8 16-5 18 6M75 59q-1-19 9-24M84 35q-10-7-17 4 10-4 17-4-1-12-11-12M84 35q6-12 16-5"/><circle cx="43" cy="34" r="9"/>',
        '<path d="M26 39h61q-2 31-30 31T26 39ZM87 43q19-5 13 8-4 8-18 8M16 70q40 14 81 0ZM44 31c9-9-10-10 2-20M59 30c10-10-10-11 2-23M73 31q5-4 0-12"/>',
        '<circle cx="60" cy="49" r="31"/><ellipse cx="60" cy="49" rx="15" ry="31"/><path d="M60 3v77M29 49h62M33 34q27 11 54 0M33 64q27-11 54 0M18 13q0 11 10 11-10 0-10 11 0-11-10-11 10 0 10-11ZM101 48q0 11 10 11-10 0-10 11 0-11-10-11 10 0 10-11Z"/>'
    ];

    function renderServices() {
        const container = document.getElementById('cardsContainer');
        if (!container) return;

        services.forEach((service, index) => {
            const card = document.createElement('div');
            card.className = 'card is-flipped';
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', 'Virar carta de ' + service.title + '. ' + service.description);
            card.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    card.click();
                }
            });
            
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <img src="/carta.webp" alt="Carta Misteriosa">
                    </div>
                    <div class="card-back">
                        <svg aria-hidden="true" viewBox="0 0 120 88" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${motifs[index]}</svg>
                        <h4>${service.title}</h4>
                        <p>${service.description}</p>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => {
                card.classList.toggle('is-flipped');
            });

            container.appendChild(card);
        });
    }

    renderServices();

    // Project Details Modal Data & Handlers
    const projectsData = {
    "viagem": {
        "category": "Viagens",
        "title": "Dá pra passar o dia fora com R$ 100?",
        "fullDesc": "Vocês acham que eu consigo sair de SP, almoçar, passear e voltar com R$ 100? E antes que alguém pergunte, sim, eu vou querer sobremesa.",
        "highlights": [
            "Na estação eu mostro quanto sobrou depois de pagar a ida e a volta.",
            "No almoço eu abro o cardápio e faço as contas com vocês. Será que ainda dá pra pedir um doce?",
            "Na volta eu mostro por onde passei, quanto gastei e qual parada eu repetiria."
        ],
        "tags": [
            "Bate e volta",
            "Trem",
            "Orçamento"
        ]
    },
    "hotel": {
        "category": "Hospedagem",
        "title": "E se a viagem fosse só pra ficar na pousada?",
        "fullDesc": "Vocês também ficam procurando uma pousada linda pra depois passar o dia inteiro fora e só voltar pra dormir? Dessa vez eu vou ficar por aqui mesmo.",
        "highlights": [
            "Chego, largo a mala e mostro o detalhe que me fez escolher essa pousada nas fotos.",
            "No dia seguinte levo vocês pro café e mostro onde eu resolvi passar a tarde com um livro ou um fone de ouvido.",
            "Na hora de ir embora, conto quanto paguei na diária, o que tava incluso e se eu faria essa viagem de novo."
        ],
        "tags": [
            "Pousada",
            "Diário de viagem"
        ]
    },
    "cafe": {
        "category": "Gastronomia",
        "title": "O que você pede aqui na sua folga?",
        "fullDesc": "Hoje eu vou entrar na cafeteria e fazer uma pergunta pra quem me atender. “Se você viesse aqui na sua folga e fosse pagar do seu bolso, o que pediria?”",
        "highlights": [
            "Mostro o que eu tava de olho na vitrine antes de perguntar.",
            "Peço a indicação da pessoa e provo ali mesmo. Inclusive, sem saber o preço ainda.",
            "Com a conta na mão, conto se eu pediria de novo ou se ainda tô pensando no que ficou na vitrine."
        ],
        "tags": [
            "Cafeteria",
            "Degustação"
        ]
    },
    "festa": {
        "category": "Vida noturna",
        "title": "Vocês iriam pra uma balada sozinhos?",
        "fullDesc": "Tem uma festa em SP que eu tô doido pra conhecer e ninguém animou de ir comigo. Adivinha quem tá indo sozinho mesmo assim?",
        "highlights": [
            "Na fila, conto o que me fez querer ir nessa festa e quanto paguei pra entrar.",
            "Mostro onde dá pra ficar de boa entre uma música e outra. Quando tocar a minha, vocês vão saber.",
            "Na saída, conto em que momento eu me senti mais à vontade e se voltaria sozinho."
        ],
        "tags": [
            "Festa",
            "Cobertura"
        ]
    }
};

    const projectModal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalFullDesc = document.getElementById('modalFullDesc');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalTags = document.getElementById('modalTags');

    let opener;

    function openProjectModal(projectId, card) {
        const data = projectsData[projectId];
        if (!data || !projectModal) return;

        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalFullDesc.textContent = data.fullDesc;

        // Highlights
        modalHighlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');

        // Tags
        modalTags.innerHTML = data.tags.map(t => `<span class="project-modal-tag">${t}</span>`).join('');

        opener = card;
        projectModal.inert = false;
        projectModal.classList.add('is-active');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modalCloseBtn.focus({ preventScroll: true });
    }

    function closeProjectModal() {
        if (!projectModal) return;
        opener?.focus({ preventScroll: true });
        projectModal.inert = true;
        projectModal.classList.remove('is-active');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-card').forEach(card => {
        const id = card.dataset.projectId;
        card.addEventListener('click', () => {
            openProjectModal(id, card);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(id, card);
            }
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

    // The close button is the only interactive element in the dialog.
    projectModal.addEventListener('keydown', event => {
        if (event.key === 'Tab') event.preventDefault();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal && projectModal.classList.contains('is-active')) {
            closeProjectModal();
        }
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const header = menuToggle.closest('header');
function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
    }
});
