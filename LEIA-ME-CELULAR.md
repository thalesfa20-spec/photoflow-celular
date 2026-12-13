# PhotoFlow no celular (iPhone)

Esta pasta (`mobile`) é o app do celular. Ela não tem nenhum dado seu: só o "casco" do app. Os dados vêm do seu Google (o mesmo script da galeria).

## 1) Colocar o app no ar (uma vez)
1. No GitHub, crie um repositório novo (ex.: `photoflow-celular`), **Public**.
2. **Add file > Upload files** e arraste TODO o conteúdo desta pasta `mobile` (index.html, manifest.webmanifest, sw.js e os 4 ícones .png). **Commit changes**.
3. **Settings > Pages**: Branch `main`, `/ (root)`, **Save**. O endereço será `https://SEU-USUARIO.github.io/photoflow-celular/`.
   (Se um dia atualizar o app, envie os arquivos de novo e, no celular, use Configurações > Recarregar o app.)

## 2) Ativar no PC
1. Cole o `nuvem\Code.gs` novo no Apps Script, confira a sua chave e publique **nova versão** da implantação.
2. Abra o PhotoFlow e, no navegador do PC, `http://127.0.0.1:5000/mobile`. Toque em **Ativar** e copie o **código**.

## 3) Instalar no iPhone
1. No **Safari**, abra o endereço do GitHub Pages. (Tem que ser o Safari; outros navegadores não instalam.)
2. Toque em **Compartilhar** (quadrado com seta) > **Adicionar à Tela de Início** > **Adicionar**.
3. Abra o ícone **PhotoFlow** na tela inicial (não o Safari). Cole o código, crie um PIN e toque em **Conectar**.
   Mande o código para você mesmo (AirDrop, anotações) e apague depois: quem tiver o código vê seus dados.

## Como funciona
- O celular mostra a última cópia que o PhotoFlow enviou. A tela mostra se o PC está ligado.
- O que você altera no celular vira um **pedido**. O PhotoFlow aplica quando estiver ligado (até ~45 segundos) e o resultado volta para o celular. Toque em 📨 para ver os pedidos.
- O iPhone só sincroniza quando você abre o app.
- Na fase 2 o celular também exclui orçamentos, contratos e tarefas (sempre com confirmação e sempre pelas rotas do PC). Importar do cartão SD, DNG, Lightroom, CapCut e copiar arquivos continuam só no PC.

## Fase 2 — orçamentos, contratos, tarefas e Central no celular <!-- PF-MOBILE-V2 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, cole o `nuvem\Code.gs` novo no Apps Script e publique **nova versão** da implantação (a mesma de sempre).
2. Envie a pasta `mobile` de novo para o GitHub Pages (só os arquivos mudados: `index.html` e `sw.js`).
3. No iPhone, abra o app e toque em Configurações > **Recarregar o app**. Aparecem as abas **Orçam.**, **Contratos** e **Central**.
4. **Orçamentos:** dá para criar e editar (itens, custos, desconto, horas, pessoas), marcar follow-up, virar contrato e excluir. **Contratos:** dá para criar e editar (serviços, sinal, parcelas) e mudar o status — assinar lança os pagamentos no Financeiro do PC. **Tarefas:** dá para arquivar, ver as arquivadas e excluir. **Central:** monta a mensagem com os dados do cliente, copia ou abre no WhatsApp e registra no histórico do PC. Nada é enviado sozinho.
5. Na fase 2 o celular também exclui orçamentos, contratos e tarefas (sempre com confirmação e sempre pelas rotas do PC). Importar do cartão SD, DNG, Lightroom, CapCut e copiar arquivos continuam só no PC.

## Fase 3 — Arquivos, gráfico e atualização mais rápida <!-- PF-MOBILE-V3 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, cole o `nuvem\\Code.gs` novo no Apps Script (conferindo a sua chave no topo) e publique **nova versão** da implantação (a mesma de sempre).
2. Envie a pasta `mobile` de novo para o GitHub Pages (só os arquivos mudados: `index.html` e `sw.js`).
3. No iPhone, abra o app e toque em Configurações (⚙) > **Recarregar o app**. Em ⚙ deve aparecer `Versão do app: fase3 (08/12/2026)`.
4. **Início:** o cartão **Arquivos e backup** mostra se algum disco está ficando cheio; ao tocar, aparecem os discos, a lixeira, o backup automático, quantos trabalhos estão sem backup e a fila de conversão de DNG. É só consulta: copiar, converter e arquivar continuam no PhotoFlow do computador.
5. **Dinheiro:** gráfico dos últimos 12 meses (recebido x pago) com o lucro do mês.
6. **Mais rápido:** o celular só baixa o que mudou desde a última vez. Na primeira atualização depois de trocar o Code.gs ainda baixa tudo; depois fica bem mais leve.

## Fase 4 — Tema igual ao do PC e Oportunidades <!-- PF-MOBILE-V4 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, cole o `nuvem\Code.gs` novo no Apps Script (conferindo a sua chave no topo) e publique **nova versão** da implantação.
2. Envie a pasta `mobile` de novo para o GitHub Pages (`index.html` e `sw.js`).
3. No iPhone, abra o app e toque em Configurações (⚙) > **Recarregar o app**. Em ⚙ deve aparecer `Versão do app: fase4 (08/12/2026)`.
4. **Tema:** o app passa a usar o tema ativo do PhotoFlow (fundo, destaque, cores e cantos) e o nome do estúdio no Início. Para voltar ao visual padrão do celular: ⚙ > **Usar o tema padrão do celular** (e depois **Usar o tema do PC** para voltar). Se trocar o tema no PC, atualize o celular.
5. **Oportunidades:** no Início, o cartão mostra aniversariantes do mês, quem fez 1 ano do trabalho e clientes sem contato há 12+ meses. Ao tocar, cada pessoa tem um botão de WhatsApp com uma mensagem sugerida que você pode mudar antes de enviar.

## Fase 5 — Organização por trabalho e Relatório anual <!-- PF-MOBILE-V5 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, cole o `nuvem\Code.gs` novo no Apps Script (conferindo a sua chave no topo) e publique **nova versão** da implantação.
2. Envie a pasta `mobile` de novo para o GitHub Pages (`index.html` e `sw.js`).
3. No iPhone, abra o app e toque em Configurações (⚙) > **Recarregar o app**. Em ⚙ deve aparecer `Versão do app: fase5 (08/12/2026)`.
4. **Organização:** abra um trabalho em andamento (aba Trabalhos) e toque em **Organização**. Mostra o plano, a equipe, o cronograma, a shotlist, os entregáveis, as tarefas e os equipamentos. É só consulta; para editar, use o PhotoFlow no computador. Pode levar até 15 minutos para refletir uma mudança feita no PC.
5. **Relatório:** na aba Dinheiro, toque em **Relatório de AAAA** para ver totais, mês a mês, resultado por tipo de trabalho e os números dos orçamentos; o botão do ano anterior compara.


## Fase 6 — Fotos na Aprovação, marcar na Organização, resumos e mensagens da Central <!-- PF-MOBILE-V6 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, cole o `nuvem\Code.gs` novo no Apps Script (conferindo a sua chave no topo) e publique **nova versão** da implantação.
2. Envie a pasta `mobile` de novo para o GitHub Pages (`index.html` e `sw.js`).
3. No iPhone, abra o app e toque em Configurações (⚙) > **Recarregar o app**. Em ⚙ deve aparecer `Versão do app: fase6 (10/12/2026)`.
4. **Aprovação:** abra uma galeria e toque em **Ver as fotos**. Aparecem as miniaturas das fotos selecionadas, favoritas e comentadas pelo cliente (★ favorita, 💬 comentário). Toque numa foto para ampliar. As miniaturas só aparecem se a pasta das fotos no Drive estiver como "qualquer pessoa com o link", a mesma exigência da galeria do cliente.
5. **Organização:** em Trabalhos > Organização, toque nas etiquetas para marcar passos manuais, itens da shotlist, entregáveis (pendente/entregue) e tarefas (pendente/concluída). Cada toque vira um pedido que o PC aplica em até ~45 segundos (aparece em 📨). Passos que o PhotoFlow detecta sozinho (contrato, sinal, backup, edição…) só mudam no computador. Se o computador estiver com a Organização aberta e o celular marcar algo, o PC avisa e recarrega em vez de gravar por cima.
6. **Resumos:** em Cadastros, abra um cliente ou um local e toque em **Resumo do cliente** / **Resumo do local** (trabalhos, orçamentos, contratos, contratado, recebido e a receber). Atualiza a cada 30 minutos.
7. **Oportunidades:** o WhatsApp usa os modelos "Retorno de cliente antigo", "Pós-venda" e o novo "Parabenizar o cliente no aniversário" da Central (o seu texto editado no PC, se houver) com o seu nome e o do estúdio na assinatura.


## Fase 7 — Visual igual ao do PC <!-- PF-MOBILE-V7 -->
1. Depois de aplicar o script no PC e publicar o PhotoFlow, envie a pasta `mobile` de novo para o GitHub Pages (`index.html` e `sw.js`). Não precisa mexer no Apps Script.
2. No iPhone, abra o app e toque em Configurações (⚙) > **Recarregar o app**. Em ⚙ deve aparecer `Versão do app: fase7 (11/12/2026)`.
3. O app passa a usar a fonte, o fundo, o vidro e o estilo de cartões do tema do PC (Configurações > Tema, no PhotoFlow). Ao trocar o tema no PC, o celular acompanha na próxima atualização (cerca de 1 minuto com o PhotoFlow aberto; ou toque em ↻).
4. A imagem de fundo enviada no PC não vai para o celular: ele usa o degradê/brilho do mesmo tema. Para voltar ao visual simples do celular, ⚙ > **Usar o tema padrão do celular**.


## Fase 8 — Cobrança, busca, dia do trabalho, agenda, meta e resumo <!-- PF-MOBILE-V8 -->
1. Rode o script no PC e envie a pasta `mobile` de novo ao GitHub Pages (`index.html` e `sw.js`). Não precisa de build nem de Apps Script.
2. No iPhone: ⚙ > **Recarregar o app** (versão `fase8 (12/12/2026)`).
3. Novidades: **Dinheiro** (meta do mês e cartão Cobranças, com WhatsApp pronto); **lupa** no topo (busca em tudo); **Início** (Hoje e amanhã, Resumo da semana); no **trabalho**: Modo dia do trabalho e Adicionar à agenda do iPhone; na **Agenda**: exportar eventos futuros.
4. A meta do mês e a conferência de equipamentos ficam só neste iPhone.


## Fase 9 — Avisos (push) e Face ID <!-- PF-MOBILE-V9 -->
1. No PC: feche o PhotoFlow, rode o script, rode o `dotnet publish` (com internet) e abra o PhotoFlow.
2. Cole o `nuvem\Code.gs` novo no Apps Script e publique uma nova versão da implantação.
3. Envie a pasta `mobile` de novo ao GitHub Pages.
4. No iPhone, abra o app pela Tela de Início, ⚙ > Recarregar o app (`fase9 (12/12/2026)`).
5. ⚙ > **Ativar avisos neste iPhone** (permita as notificações) e depois **Enviar aviso de teste**. Os avisos só chegam com o PhotoFlow ligado no PC.
6. ⚙ > **Ativar Face ID**. Na próxima vez que abrir o app aparece "Entrar com Face ID"; o PIN continua valendo.


## Fase 10 — Seleção concluída, meta no PC e cobrança na Central <!-- PF-MOBILE-V10 -->
1. No PC: feche o PhotoFlow, rode o script, rode o `dotnet publish`, abra o PhotoFlow. Cole o `nuvem\Code.gs` no Apps Script e publique nova versão. Envie `mobile` ao GitHub Pages. No iPhone: ⚙ > Recarregar o app (`fase10 (12/12/2026)`).
2. **Aviso "Seleção concluída":** chega por push (precisa dos avisos ativados e do PC ligado) quando o cliente conclui a seleção na Aprovação.
3. **Meta do mês:** agora fica no PC e vale em todos os iPhones.
4. **Cobranças:** ao tocar em "Cobrar no WhatsApp", o envio aberto é registrado no histórico da Central do PC.


## Fase 11 — Meta na tela do PC e confirmação de cobrança <!-- PF-MOBILE-V11 -->
1. No PC: feche o PhotoFlow, rode o script, rode o `dotnet publish` e abra o PhotoFlow. Envie `mobile` ao GitHub Pages. No iPhone: ⚙ > Recarregar o app (`fase11 (13/12/2026)`). Não precisa colar o `Code.gs`.
2. **Meta do mês:** aparece em Finanças no PC (modo Mês) e em Dinheiro no celular; é a mesma nos dois.
3. **Cobranças:** depois de abrir o WhatsApp, toque em "Confirmar que enviei" para registrar o envio na Central.
