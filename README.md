# Prosa

App para treinar conversa em **espanhol** e **inglês** em voz alta. Uma pessoa faz uma pergunta, você responde falando, ela puxa assunto a partir do que você disse e o app corrige em português. Funciona sem internet depois de baixar o idioma.

## Como usar no celular

1. Abra o link do GitHub Pages no navegador (Safari no iPhone, Chrome no Android).
2. Adicione à Tela de Início e abra por lá.
3. Na tela inicial, toque em **Baixar** no Wi-Fi. São 172 MB para o espanhol e 88 MB para o inglês, uma vez só.
4. Toque em **Conversar** e depois no microfone.

O som da sua voz é processado no próprio aparelho e não é enviado nem gravado.

## Arquivos

- `fala-es.js`, `fala-en.js`: as conversas, em texto simples. Dá para acrescentar assuntos e situações seguindo o formato do topo do arquivo.
- `cerebro.js`: conduz o papo e corrige.
- `ouvido.js`, `ouvido-worker.js`, `mic.js`: microfone e reconhecimento de fala.
- `gente.js`: os personagens. `app.js`, `estilo.css`: as telas.
- `audio/`: vozes gravadas. `modelo/`: reconhecimento de fala, em pedaços.
- `sw.js`: faz o app abrir sem internet. Ao mudar o app, aumente o número em `prosa-app-1`.

## Créditos

- Modelos de fala [Kroko-ASR](https://huggingface.co/Banafo/Kroko-ASR), da Banafo, CC BY-SA 4.0, na versão em ONNX distribuída pelo projeto sherpa-onnx. Aqui os arquivos só foram divididos em pedaços.
- Motor [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 2.0.4, Apache 2.0. O arquivo `lib/sherpa.js` foi alterado para rodar no navegador.
- Vozes geradas com [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache 2.0.
- Fontes Baloo 2 e Figtree, SIL Open Font License.
