import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="container">
    <h1>Minha ONG</h1>
    <h2>Status da API:</h2>
    <p id="status">Carregando...</p>
    <p id="data"></p>
  </div>
`;

async function verificarAPI() {
  const status = document.querySelector("#status");
  const data = document.querySelector("#data");

  try {
    const resposta = await fetch("/api/health");
    const resultado = await resposta.json();

    status!.textContent = `Status da API: ${resultado.status}`;
    data!.textContent = `Data e hora: ${resultado.date}`;
  } catch (erro) {
    status!.textContent = "Erro ao conectar com a API";
  }
}

verificarAPI();
