import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="container">
    <h1>Minha ONG</h1>

    <h2>Status da API</h2>
    <p id="status">Carregando...</p>
    <p id="data"></p>

    <hr>

    <h2>Cadastro de animais</h2>

    <form id="form-animal">
      <input name="nome" placeholder="Nome do animal" required>

      <input name="especie" placeholder="Espécie" required>

      <input name="raca" placeholder="Raça">

      <select name="sexo" required>
        <option value="">Selecione o sexo</option>
        <option value="Macho">Macho</option>
        <option value="Fêmea">Fêmea</option>
      </select>

      <input
        name="idade_aproximada"
        placeholder="Idade aproximada"
      >

      <select name="porte">
        <option value="">Selecione o porte</option>
        <option value="Pequeno">Pequeno</option>
        <option value="Médio">Médio</option>
        <option value="Grande">Grande</option>
      </select>

      <select name="status" required>
        <option value="Disponível">Disponível</option>
        <option value="Adotado">Adotado</option>
        <option value="Em tratamento">Em tratamento</option>
      </select>

      <textarea
        name="descricao"
        placeholder="Descrição do animal"
      ></textarea>

      <button type="submit">Cadastrar animal</button>
    </form>

    <p id="mensagem"></p>

    <hr>

    <h2>Animais cadastrados</h2>
    <div id="lista-animais">Carregando animais...</div>
  </div>
`;

async function verificarAPI() {
  const status = document.querySelector("#status")!;
  const data = document.querySelector("#data")!;

  try {
    const resposta = await fetch("/api/health");
    if (!resposta.ok) throw new Error("Erro na API");

    const resultado = await resposta.json();

    status.textContent = `Status da API: ${resultado.status}`;
    data.textContent = `Data e hora: ${resultado.date}`;
  } catch {
    status.textContent = "Erro ao conectar com a API";
  }
}

async function carregarAnimais() {
  const lista = document.querySelector("#lista-animais")!;

  try {
    const resposta = await fetch("/api/animais");

    if (!resposta.ok) {
      throw new Error("Erro ao buscar animais");
    }

    const resultado = await resposta.json();
    const animais = resultado.value ?? resultado;

    if (!animais.length) {
      lista.textContent = "Nenhum animal cadastrado.";
      return;
    }

    lista.innerHTML = animais
      .map(
        (animal: any) => `
      <div class="animal">
        <h3>${animal.nome}</h3>
        <p>Espécie: ${animal.especie}</p>
        <p>Raça: ${animal.raca ?? "-"}</p>
        <p>Sexo: ${animal.sexo ?? "-"}</p>
        <p>Idade: ${animal.idade_aproximada ?? "-"}</p>
        <p>Porte: ${animal.porte ?? "-"}</p>
        <p>Status: ${animal.status ?? "-"}</p>
        <p>${animal.descricao ?? ""}</p>
      </div>
    `,
      )
      .join("");
  } catch {
    lista.textContent = "Não foi possível carregar os animais.";
  }
}

document
  .querySelector<HTMLFormElement>("#form-animal")!
  .addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const formulario = evento.currentTarget as HTMLFormElement;

    const dados = Object.fromEntries(new FormData(formulario).entries());

    const mensagem = document.querySelector("#mensagem")!;

    try {
      const resposta = await fetch("/api/animais", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || resultado.mensagem || "Erro ao cadastrar animal");
      }

      mensagem.textContent = "Animal cadastrado com sucesso!";

      formulario.reset();

      await carregarAnimais();
    } catch (erro) {
      mensagem.textContent = erro instanceof Error ? erro.message : "Erro ao cadastrar animal.";
    }
  });

verificarAPI();
carregarAnimais();
