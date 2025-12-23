# Detecção e Mitigação de Phishing (Blue Team)

## Sinais comuns (para usuários)
- URL suspeita: domínios parecidos, erros de digitação, encurtadores.
- Urgência e pressão: “agora”, “última chance”, “conta será bloqueada”.
- Mensagens que pedem credenciais/MFA fora do fluxo normal.
- Erros de idioma/estilo, anexos inesperados, formulários estranhos.
- Pedidos para desativar segurança (“desligue o antivírus”, “ignore alertas”).

## Controles organizacionais
- MFA resistente a phishing: FIDO2/WebAuthn quando possível.
- E-mail security gateway + filtros de URL/anexos + bloqueio de domínios recém-criados.
- SPF, DKIM e DMARC bem configurados.
- Treinamento contínuo com simulações internas autorizadas.
- Canal simples para reportar phishing.

## Controles técnicos
- DNS filtering e listas de reputação.
- Monitoramento de login: anomalias de IP/geo, “impossible travel”, tentativas repetidas.
- Rate limiting e detecção de credential stuffing.
- SSO e políticas de acesso condicional.

## Resposta a incidentes (resumo)
1. Conter: bloquear URL/domínio, isolar endpoints comprometidos.
2. Erradicar: revogar sessões, resetar credenciais, rotacionar chaves.
3. Recuperar: restaurar com MFA forte, validar integridade.
4. Melhorar: ajustar playbooks e treinamento.
