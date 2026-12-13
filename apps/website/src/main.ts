import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="container">
    <h1>Minha ONG</h1>

    <h2>Status da API</h2>
    <p id="status">Carregando...</p>
    <p id="data"></p>

    <hr>

    <h2 id="titulo-formulario">Cadastro de animais</h2>

    <form id="form-animal">
      <input name="nome" placeholder="Nome do animal" required>

      <input name="especie" placeholder="Espécie" required>

      <input name="raca" placeholder="Raça">

      <select name="sexo" required>
        <option value="">Selecione o sexo</option>
        <option value="Macho">Macho</option>
        <option value="Fêmea">Fêmea</option>
      </select>

      <input name="idade_aproximada" placeholder="Idade aproximada">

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

      <textarea name="descricao" placeholder="Descrição do animal"></textarea>

      <button type="submit" id="botao-salvar">Cadastrar animal</button>
      <button type="button" id="botao-cancelar" hidden>Cancelar edição</button>
    </form>

    <p id="mensagem"></p>

    <hr>

    <h2>Animais cadastrados</h2>
    <div id="lista-animais">Carregando animais...</div>
  </div>
`;

let animalEditando: number | null = null;

const formulario = document.querySelector<HTMLFormElement>("#form-animal")!;
const mensagem = document.querySelector<HTMLParagraphElement>("#mensagem")!;
const lista = document.querySelector<HTMLDivElement>("#lista-animais")!;
const botaoSalvar = document.querySelector<HTMLButtonElement>("#botao-salvar")!;
const botaoCancelar = document.querySelector<HTMLButtonElement>("#botao-cancelar")!;
const tituloFormulario = document.querySelector<HTMLHeadingElement>("#titulo-formulario")!;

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

            <button type="button" class="editar" data-id="${animal.id_animal}">
              Editar
            </button>

            <button type="button" class="excluir" data-id="${animal.id_animal}">
              Excluir
            </button>
          </div>
        `,
      )
      .join("");
  } catch {
    lista.textContent = "Não foi possível carregar os animais.";
  }
}

function cancelarEdicao() {
  animalEditando = null;
  formulario.reset();
  botaoSalvar.textContent = "Cadastrar animal";
  botaoCancelar.hidden = true;
  tituloFormulario.textContent = "Cadastro de animais";
  mensagem.textContent = "";
}

async function editarAnimal(id: number) {
  try {
    const resposta = await fetch("/api/animais");

    if (!resposta.ok) throw new Error("Erro ao buscar animal.");

    const animais = await resposta.json();
    const animal = animais.find((item: any) => item.id_animal === id);

    if (!animal) {
      throw new Error("Animal não encontrado.");
    }

    animalEditando = id;

    formulario.elements.namedItem("nome")!.value = animal.nome ?? "";
    formulario.elements.namedItem("especie")!.value = animal.especie ?? "";
    formulario.elements.namedItem("raca")!.value = animal.raca ?? "";
    formulario.elements.namedItem("sexo")!.value = animal.sexo ?? "";
    formulario.elements.namedItem("idade_aproximada")!.value = animal.idade_aproximada ?? "";
    formulario.elements.namedItem("porte")!.value = animal.porte ?? "";
    formulario.elements.namedItem("status")!.value = animal.status ?? "Disponível";
    formulario.elements.namedItem("descricao")!.value = animal.descricao ?? "";

    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;
    tituloFormulario.textContent = "Editar animal";
    mensagem.textContent = "Altere os dados e clique em Salvar alterações.";

    formulario.scrollIntoView({ behavior: "smooth" });
  } catch (erro) {
    mensagem.textContent = erro instanceof Error ? erro.message : "Erro ao editar animal.";
  }
}

async function excluirAnimal(id: number) {
  if (!confirm("Tem certeza que deseja excluir este animal?")) {
    return;
  }

  try {
    const resposta = await fetch(`/api/animais/${id}`, {
      method: "DELETE",
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || resultado.mensagem || "Erro ao excluir animal.");
    }

    mensagem.textContent = "Animal excluído com sucesso!";
    await carregarAnimais();
  } catch (erro) {
    mensagem.textContent = erro instanceof Error ? erro.message : "Erro ao excluir animal.";
  }
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const dados = Object.fromEntries(new FormData(formulario).entries());

  try {
    const resposta = await fetch(
      animalEditando === null ? "/api/animais" : `/api/animais/${animalEditando}`,
      {
        method: animalEditando === null ? "POST" : "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      },
    );

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || resultado.mensagem || "Erro ao salvar animal.");
    }

    mensagem.textContent =
      animalEditando === null ? "Animal cadastrado com sucesso!" : "Animal atualizado com sucesso!";

    cancelarEdicao();
    await carregarAnimais();
  } catch (erro) {
    mensagem.textContent = erro instanceof Error ? erro.message : "Erro ao salvar animal.";
  }
});

botaoCancelar.addEventListener("click", cancelarEdicao);

lista.addEventListener("click", async (evento) => {
  const alvo = evento.target as HTMLElement;
  const botao = alvo.closest("button") as HTMLButtonElement | null;

  if (!botao) return;

  const id = Number(botao.dataset.id);

  if (botao.classList.contains("editar")) {
    await editarAnimal(id);
  }

  if (botao.classList.contains("excluir")) {
    await excluirAnimal(id);
  }
});

verificarAPI();
carregarAnimais();
