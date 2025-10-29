// spa.js — Sistema de Navegação SPA para "Sementes do Amanhã"

document.addEventListener("DOMContentLoaded", () => {
  const conteudo = document.getElementById("conteudo");
  const links = document.querySelectorAll("[data-page]");
  const paginas = {
    inicio: `
      <section id="inicio" class="pagina fade-in">
        <h2>Sobre a ONG</h2>
        <p>
          A Sementes do Amanhã é uma organização sem fins lucrativos que promove
          educação ambiental em escolas e comunidades, plantios urbanos e oficinas de conscientização.
        </p>

        <div class="imagens-home">
          <figure>
            <img src="voluntarios.jpg" alt="Voluntários em ação" width="300">
            <figcaption>Voluntários em mutirões de plantio</figcaption>
          </figure>

          <figure>
            <img src="doacoes.jpg" alt="Doações recebidas" width="300">
            <figcaption>Doações que fazem a diferença</figcaption>
          </figure>
        </div>
      </section>
    `,

    projetos: `
      <section id="projetos" class="pagina fade-in">
        <h2>Nossos Projetos</h2>

        <article>
          <h3>Plantios Urbanos</h3>
          <p>Realizamos mutirões de plantio em parques e praças, envolvendo escolas e moradores.</p>
          <p><strong>Como ajudar:</strong> participar como voluntário em mutirões; doar mudas.</p>
        </article>

        <article>
          <h3>Oficinas Educativas</h3>
          <p>Oficinas para crianças e adolescentes sobre reciclagem, hortas caseiras e compostagem.</p>
          <p><strong>Como ajudar:</strong> ministrar oficinas, logística e material didático.</p>
        </article>

        <article>
          <h3>Voluntariado</h3>
          <p>Temos vagas regulares para voluntários: coordenação de eventos, comunicação e apoio pedagógico.</p>
          <p><a href="#cadastro" data-page="cadastro">Clique aqui para se cadastrar como voluntário</a>.</p>
        </article>

        <article>
          <h3>Doações</h3>
          <p>Aceitamos doações em dinheiro e materiais (mudas, ferramentas, material escolar).</p>
          <p><a href="#cadastro" data-page="cadastro">Saiba como doar</a></p>
        </article>
      </section>
    `,

    cadastro: `
      <section id="cadastro" class="pagina fade-in">
        <h2>Cadastro de Voluntário / Doador</h2>
        <p>Preencha seus dados. Campos com * são obrigatórios.</p>

        <form id="form-cadastro" action="#" method="post" novalidate>
          <fieldset>
            <legend>Dados Pessoais</legend>

            <label for="nome">Nome completo *</label>
            <input id="nome" name="nome" type="text" required minlength="3" placeholder="Seu nome completo" />

            <label for="email">E-mail *</label>
            <input id="email" name="email" type="email" required placeholder="seu@exemplo.com" />

            <label for="cpf">CPF *</label>
            <input id="cpf" name="cpf" type="text" required placeholder="000.000.000-00" />

            <label for="telefone">Telefone *</label>
            <input id="telefone" name="telefone" type="tel" required placeholder="(11) 9xxxx-xxxx" />

            <label for="nascimento">Data de Nascimento</label>
            <input id="nascimento" name="nascimento" type="date" />
          </fieldset>

          <fieldset>
            <legend>Endereço</legend>

            <label for="cep">CEP *</label>
            <input id="cep" name="cep" type="text" required placeholder="00000-000" />

            <label for="endereco">Endereço</label>
            <input id="endereco" name="endereco" type="text" placeholder="Rua, número, complemento" />

            <label for="cidade">Cidade *</label>
            <input id="cidade" name="cidade" type="text" required />

            <label for="estado">Estado *</label>
            <input id="estado" name="estado" type="text" required maxlength="2" placeholder="UF" />
          </fieldset>

          <fieldset>
            <legend>Interesse</legend>

            <label for="tipo">Sou:</label>
            <select id="tipo" name="tipo" required>
              <option value="">-- selecione --</option>
              <option value="voluntario">Voluntário</option>
              <option value="doador">Doador</option>
              <option value="parceiro">Parceiro</option>
            </select>

            <label for="observacoes">Observações (opcional)</label>
            <textarea id="observacoes" name="observacoes" rows="4" placeholder="Como você quer ajudar?"></textarea>
          </fieldset>

          <button type="submit">Enviar cadastro</button>
        </form>

        <p id="mensagem-validacao" role="status" aria-live="polite"></p>
      </section>
    `
  };

  // Função para carregar a página desejada
  function carregarPagina(pagina) {
    conteudo.classList.remove("fade-in");
    conteudo.innerHTML = paginas[pagina] || paginas["inicio"];
    conteudo.classList.add("fade-in");

    if (pagina === "cadastro") {
      // Se for a página de cadastro, ativa a validação do form
      if (typeof inicializarFormulario === "function") {
        inicializarFormulario();
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Intercepta os cliques nos links
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const pagina = link.dataset.page;
      carregarPagina(pagina);
      history.pushState({ pagina }, "", `#${pagina}`);
    });
  });

  // Carrega a página correta ao abrir com hash na URL
  const paginaInicial = location.hash.replace("#", "") || "inicio";
  carregarPagina(paginaInicial);

  // Suporte ao botão "voltar" do navegador
  window.addEventListener("popstate", (e) => {
    const pagina = e.state?.pagina || "inicio";
    carregarPagina(pagina);
  });
});
