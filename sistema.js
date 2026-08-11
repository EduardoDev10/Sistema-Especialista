const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function rodarSistema() {
    console.log("=== SISTEMA ESPECIALISTA ===\n");
    console.log("Responda apenas com 's' (Sim) ou 'n' (Não):\n");

    const perguntar = (texto) => new Promise((resolve) => {
        rl.question(texto + " (s/n): ", (resposta) => resolve(resposta.trim().toLowerCase() === 's'));
    });

    const liga = await perguntar("1. O computador liga?");
    const luzes = await perguntar("2. As luzes/LEDs acendem?");
    const bipa = await perguntar("3. O computador emite bips ao ligar?");
    const temImagem = await perguntar("4. A tela mostra alguma imagem?");
    const lento = await perguntar("5. O sistema está muito lento?");
    const telaAzul = await perguntar("6. Aparece Tela Azul ou reinicia sozinho?");
    const barulho = await perguntar("7. O HD ou ventoinha faz barulho estranho?");
    const internet = await perguntar("8. A internet está funcionando?");

    let diagnosticos = [];

    if (!liga && !luzes) {
        diagnosticos.push({
            peso: 2,
            problema: "Fonte de Alimentação com Defeito",
            solucao: "Verifique o cabo de força ou troque a fonte de alimentação."
        });
    }

    if (liga && luzes && bipa && !temImagem) {
        diagnosticos.push({
            peso: 3, 
            problema: "Mau contato ou defeito na Memória RAM",
            solucao: "Limpe os contatos da memória RAM com uma borracha ou substitua o pente."
        });
    }

    if (liga && !temImagem && !bipa) {
        diagnosticos.push({
            peso: 1,
            problema: "Falha no Monitor ou Cabo de Vídeo",
            solucao: "Verifique os cabos HDMI/VGA ou teste o computador em outro monitor."
        });
    }

    if (lento && (barulho || telaAzul)) {
        diagnosticos.push({
            peso: 3,
            problema: "HD ou SSD Danificado",
            solucao: "Faça um backup urgente dos seus arquivos e troque o disco (HD/SSD)."
        });
    }

    if (liga && temImagem && lento && !barulho) {
        diagnosticos.push({
            peso: 1,
            problema: "Superaquecimento ou Vírus/Malware",
            solucao: "Limpe a poeira interna do PC e rode um antivírus."
        });
    }

    if (liga && temImagem && !internet) {
        diagnosticos.push({
            peso: 1,
            problema: "Problema na Placa de Rede ou Roteador",
            solucao: "Reinicie o roteador de internet ou verifique o cabo de rede."
        });
    }

    if (telaAzul || barulho) {
        diagnosticos.push({
            peso: 1,
            problema: "Erro de Drivers ou Sistema Operacional Corrompido",
            solucao: "Atualize os drivers de sistema ou restaure o Windows/Linux."
        });
    }

    if (!liga && luzes) {
        diagnosticos.push({
            peso: 2,
            problema: "Defeito na Placa-Mãe ou Curto-Circuito",
            solucao: "Leve o equipamento a um técnico para analisar a placa-mãe."
        });
    }

    console.log("\n================ RESULTADO ================");

    if (diagnosticos.length === 0) {
        console.log("Sem informações suficientes para chegar a uma conclusão.");
        console.log("Consulte um técnico para uma análise detalhada.");
    } else {
        diagnosticos.sort((a, b) => b.peso - a.peso);

        const principal = diagnosticos[0];
        console.log(`Problema Principal: ${principal.problema}`);
        console.log(`Solução Recomendada: ${principal.solucao}`);

        if (diagnosticos.length > 1) {
            console.log("\nOutras possibilidades encontradas:");
            for (let i = 1; i < diagnosticos.length; i++) {
                console.log(` - ${diagnosticos[i].problema}`);
            }
        }
    }

    rl.close();
}

rodarSistema();