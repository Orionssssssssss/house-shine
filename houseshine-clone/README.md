# House Shine — site recriado

Reconstrução do site https://www.houseshine.com.br/ em HTML, CSS e JavaScript puros (sem framework, sem build, sem dependências de CDN além das fontes). Home + seis páginas internas de serviço.

## Rodar

```bash
npx serve .            # ou
python -m http.server 4620
```

Abrir `http://localhost:4620/`. Também funciona abrindo `index.html` direto, menos o vídeo e o embed do YouTube (precisam de http).

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: banner rotativo, 6 modalidades, quem somos + vídeo, 10 diferenciais, como funciona, depoimentos, franquia, formulário |
| `limpeza-residencial.html` | Comparativo de 5 modalidades + 9 serviços em detalhe (manutenção, profunda, direcionada, diarista com/sem produtos, passadoria, pré/pós-mudança, vidros, estofados) + informações do atendimento |
| `limpeza-comercial.html` | Office Shine: atendimento programado, 5 benefícios e 5 segmentos (escritórios, lojas, academias, clínicas, condomínios) com âncoras |
| `limpeza-pos-obra.html` | 6 etapas da contratação, recursos que a equipe leva, equipamentos e o que não está no escopo padrão |
| `limpeza-eventos.html` | 3 modalidades (pré-evento, durante, pós-evento) e o que informar no pedido |
| `lavagem-higienizacao-de-estofados.html` | Lavagem e extração + higienização antialérgica Rainbow, procedimento e limitações do resultado |
| `terceirizacao-de-servico-de-limpeza.html` | 4 benefícios da terceirização e as 4 etapas de implantação |

```
css/style.css         sistema visual + layout responsivo (1080 / 900 / 660)
js/main.js            banner, menu, dropdown, revelações, vídeo, formulário
imagens/              assets originais baixados do site (home + cards de serviço)
```

## O que foi preservado

- Todo texto, lista, tabela comparativa, depoimento, telefone, WhatsApp, e-mail, redes sociais e link de franquia vieram do site original — nada inventado.
- Paleta da marca: `#016980`, `#025669`, `#C2C240` (de `css/visual-id.css` do original), Montserrat.
- Logo, banners, fotos das profissionais, cards de serviço do original, foto de franquia e logos do grupo.

## O que mudou (proposital)

- **Navegação real.** Cada "Saiba mais" e cada item do menu Serviços leva para a página do serviço, não para o formulário. O formulário ficou no fim de cada página, com o serviço já pré-selecionado pelo CTA.
- **`.php` → HTML estático.** O original é multi-página com PHP. Aqui tudo é estático; o formulário não envia para servidor (o `contato.php` original não existe fora da hospedagem dele). Ver "Formulário".
- **Ícones SVG inline** em vez de Font Awesome por CDN — nenhum ícone quebrado offline.
- **Vídeo sob demanda** na home: a miniatura só carrega o iframe do YouTube no clique.
- **Segmentos comerciais em âncoras** (`#escritorios`, `#lojas`, `#academias`, `#clinicas`, `#condominios`) em vez de cinco páginas com pouco conteúdo.

## Acessibilidade e responsividade

- Hierarquia de títulos correta (um `h1` por página), `skip-link`, foco visível, `aria-expanded` / `aria-selected` nos controles, labels reais.
- Tabela comparativa vira cartões empilhados no celular, com rótulo por campo.
- Breakpoints em 1080, 900 e 660px.
- Movimento reduzido desliga revelações, autoplay e zoom do banner.

## Formulário

Validação no cliente (nome, WhatsApp com DDD, CEP com 8 dígitos, serviço obrigatório), máscara de CEP e telefone, mensagem de confirmação com resumo do pedido. **Não há backend**: nada é enviado. Para receber de verdade, ligar em WhatsApp (`wa.me`), e-mail, Formspree ou endpoint próprio.

## Verificação

Auditoria automatizada nas 7 páginas: zero link/âncora quebrada, zero erro de console, zero requisição 404, sem overflow horizontal em 1440 e 390px, `h1` único por página, formulário e rodapé presentes em todas, pré-seleção de serviço funcionando em todas as páginas internas.
