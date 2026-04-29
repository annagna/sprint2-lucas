// 1. Primeiro declaramos o botão (ou formulário) que está no HTML
const botao = document.getElementById('cadastroForm');

// 2. Adicionamos um único evento de clique (ou submit)
botao.addEventListener('submit', function (event) {
    event.preventDefault();

    // ETAPA 1: Pegar os dados
    const nome1 = prompt("Digite o seu nome:");
    const sobrenome = prompt("Digite o seu sobrenome:");
    const email = prompt("Digite seu email:");

    // ETAPA 2: Validações básicas
    if (!nome1 || !sobrenome || !email) {
        alert("Preencha todos os campos do formulário!");
        return; 
    }

    if (!email.includes("@")) {
        alert("E-mail inválido! Tente Novamente.");
        return; 
    }

    
    alert(`Cadastro realizado com sucesso! Bem-vindo, ${nome1}!`);

    console.log("==============================");
    console.log("      DADOS DO USUÁRIO        ");
    console.log("==============================");
    console.log(`👤 Nome Completo: ${nome1} ${sobrenome}`);
    console.log(`📧 E-mail:        ${email}`);
}); 