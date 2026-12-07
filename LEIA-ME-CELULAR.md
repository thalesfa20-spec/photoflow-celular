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
- O celular não apaga nada. Importar do cartão SD, DNG, Lightroom, CapCut e copiar arquivos continuam só no PC.
