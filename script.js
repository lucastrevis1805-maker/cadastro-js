const cadastrarUsuario = () => {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("CPF").value;
    const endereco = document.getElementById("endereco").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;
    const pais = document.getElementById("pais").value;
    const nascimento = document.getElementById("nascimento").value;

    const senha = document.getElementById("password").value;
    const confirmarSenha = document.getElementById("password2").value;

    
    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
    }

    
    const listaRecuperada = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    
    const novoUsuario = {
        nome: nome,
        email: email,
        cpf: cpf,
        endereco: endereco,
        cidade: cidade,
        estado: estado,
        pais: pais,
        nascimento: nascimento
    };

    
    const novaLista = [...listaRecuperada, novoUsuario];

    
    localStorage.setItem("usuarios", JSON.stringify(novaLista));

    alert("Cadastro realizado com sucesso!");

    
    document.getElementById("formCadastro").reset();

    
    window.location.href = "../login/index.html";
};