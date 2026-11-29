# Novità

## 1.5.0 — 29/11/2026
- **`/idee`**: ideazione per i post, fusione di creative-ideation (NousResearch, MIT), brainstorming (jwynia, MIT) e creative-thinking-for-research (Orchestra Research). Fase → metodo con nome, idee ovvie dichiarate e scartate, test di convergenza, bisociazione con controllo strutturale, meccanismo + punto debole + storia vera per ogni idea, almeno una pubblicabile subito. Vincoli casuali in italiano (`scripts/vincoli-casuali.mjs`)

## 1.4.0 — 29/11/2026
- **Esempi della voce** (`identita/esempi-voce.md`): ogni tratto mostrato con "così sì" e "così no"
- **Pesi delle regole** (`base/pesi.md`): BLOCCANTE, FORTE, MEDIA, DEBOLE, con contatori +/− aggiornati dall'analista (ispirato ad ACE, ICLR 2026)
- **Registro degli errori** (`identita/errori.md`): una scheda per errore, senza doppioni, curata dall'analista

## 1.3.1 — 29/11/2026
- **Bigliettino dello scrittore** (`identita/bigliettino.md`): 15-20 punti approvati dall'autore, ordinati per peso, letti per primi a ogni bozza. Lo Starter lo prepara, il verificatore usa la sezione "Mai" come bloccante, l'analista propone le modifiche

## 1.3.0 — 29/11/2026
- Skill `/no-ai-slop`, adattata in italiano da [no-ai-slop](https://github.com/petergyang/no-ai-slop) di Peter Yang (MIT): toglie i tic dell'AI senza appiattire la voce, oppure li elenca. Lo scrittore la usa prima di consegnare, il verificatore la usa per segnalare. La voce dell'autore vince sempre

## 1.2.0 — 28/11/2026 · Apprendimento
- **Coppie prima/dopo**: ogni post pubblicato diventa un esempio (proposta del team → versione dell'autore → perché). Lo scrittore le rilegge prima di scrivere (ispirato a TICL, NAACL 2025)
- **Esempi dalla penna dell'autore**: lo scrittore parte da 2-3 suoi post simili, non solo dalla descrizione della voce
- **Varianti da scegliere** per gancio e chiusura; ogni scelta viene registrata (`statistiche/scelte.csv`)
- **Verifica prima di proporre una regola**: "coerente con N su M" coppie (ispirato a PROSE, ICML 2025)
- **Banco di prova** (`/banco`): misura se il team si avvicina davvero all'autore
- **Ogni versione delle bozze e ogni messaggio dell'autore salvati in automatico** (hook)
- **Previsioni** prima della pubblicazione, controllate dopo 7 giorni
- **Protocollo della prima ora** (`/prima-ora`) e lista dei profili da seguire

## 1.1.0 — 28/11/2026
- `/starter`: installazione guidata con progressi salvati e post di prova
- Comandi: `/comandi`, `/nuovo-post`, `/lunedi`, `/domenica`, `/pubblicato`, `/proposte`, `/storico`, `/aggiorna-sistema`
- Principi prioritari e gerarchia delle regole (`base/`)
- Storico con backup e ripristino
- Controllo delle dipendenze
- Un modello per agente, con riserva (`base/modelli.json`)
- Aggiornamenti che non toccano niente di tuo (vedi `base/MANIFEST.txt`)

## 1.0.0 — 24/11/2026
- Prima versione: 14 agenti, caporedattore, APPROVO, copie congelate e playbook
