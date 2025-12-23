# Phishing Awareness Lab (Simulação Educacional)

## Visão geral
Este repositório apresenta um laboratório educacional para demonstrar, de forma ética e segura, como campanhas de phishing enganam usuários e quais medidas reduzem o risco.
Não há clonagem de sites reais, captura de credenciais reais ou qualquer tentativa de ataque contra terceiros.

## Objetivos de aprendizagem
- Entender o fluxo típico de phishing (cadeia de ataque) em nível conceitual.
- Identificar sinais (“red flags”) de engenharia social.
- Mapear controles de mitigação (MFA/FIDO2, filtros, DMARC/SPF/DKIM, logging e resposta).
- Documentar escopo, ética e limites de uso em um projeto público no GitHub.

## Escopo e ética
- Simulação local/offline.
- Não replica identidade visual de serviços reais (ex.: Facebook) e não usa marcas/logos.
- Não captura nem persiste credenciais reais; qualquer “entrada” é tratada como dado fictício e descartada.
- Uso permitido: estudo, conscientização e treinamento com consentimento explícito.
- Uso proibido: qualquer aplicação contra terceiros ou ativos não autorizados.

## Como executar (local)
1. Abra `demo/index.html` no navegador.
2. Interaja com a tela e observe os avisos educativos.
3. Abra o console do navegador (F12) para ver os “eventos” registrados.

## Conteúdo
- `demo/`: interface e lógica da simulação (front-end).
- `docs/ethics-scope.md`: limites éticos e legais do projeto.
- `docs/detection-mitigation.md`: medidas defensivas e boas práticas (Blue Team).

## Observação importante
Este repositório não contém instruções ou artefatos para coletar senhas de terceiros. O foco é conscientização e defesa.
