# Madu Miranda Vet

Site institucional estático, mobile first, pronto para GitHub e Cloudflare Pages.

## Visualização local

Abra `index.html` no navegador. Para testar em servidor local, execute `python -m http.server 8080` na raiz e acesse `http://localhost:8080`.

## Publicação no Cloudflare Pages

1. Extraia o ZIP.
2. Envie o conteúdo da pasta para a raiz do repositório GitHub — não envie apenas o ZIP.
3. No Cloudflare Pages, conecte o repositório e use a branch `main`.
4. Não é necessário comando de build. O diretório de saída é `/`.

## Personalização antes do domínio final

Substitua `https://madumirandavet.com.br/` em `index.html`, `robots.txt` e `sitemap.xml` pelo domínio definitivo, se for diferente.

## Recursos

- HTML5, CSS e JavaScript puros
- Formulário validado com envio formatado ao WhatsApp
- Todos os CTAs conduzem ao formulário
- Fotos e vídeos reais da profissional
- SEO, Schema.org, Open Graph, sitemap, robots, favicon e manifesto
- Google Analytics 4 configurado: `G-H991L6JWRG`
- Scroll reveal, microinterações e suporte a movimento reduzido
- Faixa de benefícios com rolagem lateral contínua e adaptada ao celular


## Versão 2.0 • outubro de 2026

- Visual inspirado no site de Dr. Tiago Neves: foto ampla na abertura, tipografia sem serifa, degradês e seções contrastantes. Preservada a identidade verde da Madu.
- Vacinação destacada na abertura e em seção própria: V10 (cães), quíntupla e quádrupla (gatos), gripe canina (cães) e antirrábica (cães e gatos).
- Atendimento clínico incluído nos serviços, FAQ e formulário.
- Quatro serviços com fotos reais de fundo; texto corrigido para “não realizo cirurgias”.
- FAQ exclusivo: uma resposta aberta por vez, com implementação nativa e fallback em JavaScript.
- Raça obrigatória e peso opcional, aceitando vírgula ou ponto decimal.
- E-mail visível no agendamento e no rodapé: madumirandavet@gmail.com.
- WhatsApp flutuante com símbolo reconhecível completo, preservando o fluxo formulário → validação → WhatsApp.
- Três imagens adicionais extraídas dos dois vídeos reais enviados, sem geração de fotografias. Origem: atendimento-01.mp4 (3s e 9s) e atendimento-03.mp4 (5s).
- Os dois vídeos originais foram mantidos. Não foram fornecidos vídeos adicionais; novos materiais podem substituir ou ampliar esta galeria.
- GA4 G-H991L6JWRG preservado. Evento lead_whatsapp disparado somente no envio validado, sem dados pessoais nos parâmetros.

### Validação desta revisão

- JavaScript verificado; arquivos locais e âncoras conferidos.
- Navegador: FAQ fecha a resposta anterior; campos vazios impedem envio; menu mobile abre e fecha.
- Layout inspecionado em janelas internas de 320, 390 e 430px; sem transbordamento horizontal nas larguras verificadas.
- Simulação local do formulário: mensagem e destino conferidos, com peso vazio e 8,5 kg. Peso negativo bloqueado.
- Evento lead_whatsapp conferido com captura local; nenhuma conversa foi enviada durante os testes.
- Vídeos carregaram com duração de 19,47s e 8,12s, sem erro de mídia.
- A aparição do evento no GA4 Realtime não foi confirmada: requer acesso à propriedade do Analytics após a publicação.
- Projeto estático: sem dependências ou build. Nenhum site foi publicado durante esta revisão.


## Versão 2.1

- Fotografias sem repetição entre as seções: galeria redundante retirada e imagem exclusiva nos diferenciais. Todas as oito fotografias continuam no conteúdo, uma vez cada.
- Vídeos preservados, com o próprio primeiro frame em vez de capas que repetiam fotografias.
- Campo obrigatório “Idade do pet”, aceitando meses ou anos por escrito, incluído na mensagem enviada ao WhatsApp.
- Texto alterado para “Veterinária a domicílio”, também no título da página.
- Validação: imagens únicas no HTML, idade obrigatória e presente na mensagem, referências locais e JavaScript conferidos.

## Versão 7 (19/12/2026)

- Endereço oficial corrigido para https://madumirandavet.primviz.com.br/ no canonical, no robots.txt e no sitemap.xml. Antes apontava para madumirandavet.com.br, que não existe.
- Prévia de link (WhatsApp/Instagram): og:url incluído e og:image com endereço completo.
- Nenhuma mudança visual. GA4 G-H991L6JWRG e evento lead_whatsapp preservados.

## Versão 8 (19/12/2026)
- Campo de peso não trava mais o formulário: aceita "4", "4kg", "4,5 kg" e qualquer outro texto. Antes, "4kg" dava erro.

## Versão 9 (24/12/2026)
- Opção "Hospedagem" incluída no campo de serviço do formulário ("Como podemos ajudar?").
