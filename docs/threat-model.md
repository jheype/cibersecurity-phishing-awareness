# Threat Model — Phishing Awareness Lab (Simulação Educacional)

## 1) Contexto e objetivo
Este documento descreve um modelo de ameaça (alto nível) para golpes de phishing, com foco em **conscientização e defesa**.
Ele não contém instruções operacionais para executar ataques nem coleta de credenciais.

**Objetivo do lab:** ajudar o usuário a identificar sinais (“red flags”), entender a cadeia de ataque e mapear controles defensivos.

---

## 2) Escopo
### Dentro do escopo
- Campanhas de phishing via e-mail, SMS, redes sociais e mensageria.
- Páginas falsas de “login genérico” (simulação), indução psicológica, pressão e autoridade.
- Tentativas de captura de credenciais e de tokens de MFA (conceitualmente).
- Controles defensivos: MFA resistente a phishing, filtros, autenticação de e-mail (SPF/DKIM/DMARC), monitoramento e resposta.

### Fora do escopo
- Exploração técnica de vulnerabilidades em sistemas.
- Clonagem de serviços reais, kits de phishing, “harvesting” de credenciais, malware delivery.
- Ataques contra alvos reais ou qualquer atividade sem autorização.

---

## 3) Ativos (o que precisa ser protegido)
- **Credenciais:** usuário/senha, tokens de sessão, cookies, chaves de API.
- **MFA/2FA:** códigos temporários, push approvals, recovery codes.
- **Identidade e reputação:** contas pessoais/corporativas, marca e confiança.
- **Dados sensíveis:** informações financeiras, PII, documentos internos.
- **Disponibilidade operacional:** acesso a sistemas críticos e continuidade do negócio.

---

## 4) Agentes de ameaça (ameaçadores)
- Criminosos oportunistas (fraude em massa).
- Grupos organizados (fraude financeira, acesso inicial para extorsão).
- Atores com motivação específica (roubo de conta, perseguição, espionagem).
- Insider malicioso (menos comum, mas relevante em ambientes corporativos).

---

## 5) Vetores e técnicas típicas (alto nível)
> Observação: descrições conceituais, sem passo a passo de execução.

- **Phishing “clássico” por e-mail:** links para páginas falsas ou anexos maliciosos.
- **Spear phishing:** mensagens personalizadas (OSINT) para maior taxa de sucesso.
- **Smishing e vishing:** SMS e ligações (engenharia social por voz).
- **Consent phishing:** abuso de permissões OAuth (convencer a autorizar apps).
- **MFA fatigue / push bombing:** insistência de aprovações para levar ao erro.
- **Typosquatting e lookalike domains:** domínios parecidos com o legítimo.
- **Impersonation:** se passar por RH, TI, banco, suporte ou parceiro.

---

## 6) Cadeia de ataque (Kill Chain simplificada)
1. **Preparação:** escolha do alvo e narrativa (urgência, prêmio, bloqueio).
2. **Entrega:** canal (e-mail/SMS/DM/social) e artefato (link, QR, anexo, chamada).
3. **Engajamento:** usuário clica/abre/segue instruções sob pressão emocional.
4. **Coleta/abuso:** tentativa de obter credenciais, tokens ou autorizações.
5. **Acesso:** uso das credenciais para autenticar e obter sessão.
6. **Persistência/impacto:** troca de senha, regras de e-mail, transferência, escalada.

---

## 7) Principais riscos e impactos
- **Account takeover (ATO):** tomada de conta e sequestro de identidade.
- **Fraude financeira:** transferências, compras, empréstimos, PIX/boletos.
- **Exfiltração de dados:** vazamento de PII e informações corporativas.
- **Movimentação lateral (corporativo):** acesso a sistemas internos.
- **Extorsão e ransomware (indireto):** phishing como vetor de acesso inicial.
- **Danos reputacionais:** perda de confiança em marca/equipe/empresa.

---

## 8) Premissas e condições que aumentam risco
- Ausência de MFA ou MFA vulnerável a phishing (ex.: SMS, OTP sem proteção adicional).
- Falta de treinamento e canal de reporte simples.
- Políticas fracas de e-mail (sem DMARC ou configuração incorreta).
- Falta de monitoramento de autenticação e de alertas de comportamento anômalo.
- Endpoints desatualizados e ausência de filtros DNS/URL.

---

## 9) Controles e mitigação (mapeamento rápido)
### Controles preventivos
- **MFA resistente a phishing:** FIDO2/WebAuthn (preferencial).
- **Autenticação de e-mail:** SPF + DKIM + DMARC (com política adequada).
- **Proteção de navegação:** DNS filtering, bloqueio de domínios recém-criados, URL scanning.
- **SSO/Conditional Access:** contexto de risco, geo, device posture.
- **Treinamento e simulações internas autorizadas.**

### Controles de detecção
- Logs de autenticação (falhas, geoanomalies, “impossible travel”).
- Alertas de criação de regras suspeitas no e-mail, forwarding, OAuth grants.
- Detecção de padrões de “password spraying” / credential stuffing.
- SIEM + correlação de eventos, IOC feeds.

### Controles de resposta
- Revogação de sessões e tokens, reset de credenciais, rotação de chaves.
- Bloqueio de domínios/URLs e quarentena de mensagens.
- Playbooks: comunicação interna, investigação, lessons learned.

---

## 10) Casos de uso do laboratório (educacional)
- Identificar “red flags” em mensagens de urgência.
- Praticar o comportamento correto: **não clicar**, **validar por canal oficial**, **reportar**.
- Entender o porquê de controles (FIDO2, DMARC, logging).
- Registrar eventos didáticos localmente (sem dados sensíveis).

---

## 11) Critérios de sucesso (para o projeto)
- README claro com ética e limites.
- Demonstração local que **não coleta** nem transmite credenciais.
- Documentação de mitigação e threat model bem estruturada.
- Evidências (prints) do funcionamento e dos materiais (pasta `/images` opcional).
