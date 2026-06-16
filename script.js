// Função do Simulador de Manejo
function simular(tipo) {
    const painel = document.getElementById('resultado-simulacao');
    
    if (tipo === 'sustentavel') {
        painel.className = "status-box sucesso";
        painel.innerHTML = `
            <strong>Resultado: Solo Vivo e Protegido!</strong><br>
            Utilizando rotação de culturas e controle biológico, você mantém os polinizadores (como as abelhas) vivos, reduz custos com químicos e preserva os lençóis freáticos.
        `;
    } else if (tipo === 'intensivo') {
        painel.className = "status-box alerta";
        painel.innerHTML = `
            <strong>Resultado: Alerta de Degradação!</strong><br>
            O uso excessivo de fertilizantes sintéticos e monocultura repetida pode esgotar os nutrientes do solo rapidamente e contaminar fontes de água próximas a longo prazo.
        `;
    }
}

// Função da Calculadora de Água
function calcularAgua() {
    const area = document.getElementById('area').value;
    const resultado = document.getElementById('resultado-calculo');

    if (area === '' || area <= 0) {
        resultado.className = "status-box";
        resultado.innerText = "Por favor, insira um número válido de hectares.";
        return;
    }

    // Estimativa fictícia pedagógica: economia média de 40.000 litros de água por hectare/mês usando gotejamento eficiente
    const economiaLitros = area * 40000;

    resultado.className = "status-box sucesso";
    resultado.innerHTML = `
        <strong>Economia Estimada:</strong><br>
        Ao adotar o sistema de irrigação por gotejamento automatizado nesta área de ${area} hectares, você pode economizar cerca de <strong>${economiaLitros.toLocaleString('pt-BR')} litros</strong> de água por mês em comparação à aspersão comum!
    `;
}