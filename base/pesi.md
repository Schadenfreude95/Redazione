# I pesi delle regole

Ogni regola della redazione ha un **peso**, una **fonte**, una **data** e un **contatore**. Il peso dice allo scrittore quanto può spostarsi da quella regola.

| Peso | Da dove viene | Cosa fa lo scrittore | Chi lo cambia |
|---|---|---|---|
| **BLOCCANTE** | Principio dettato dall'autore ("mai vendita diretta") o regola comune | Mai violarla. Il verificatore ferma la bozza | Solo l'autore |
| **FORTE** | Dettata dall'autore su una bozza (una bocciatura) o approvata nel playbook | Sempre rispettata. Se pensa di doverla violare, lo scrive nella bozza e chiede | Su: solo con il sì dell'autore. Giù: l'analista propone |
| **MEDIA** | Ricavata dai testi dell'autore o dai numeri con fiducia media | Seguita di base | L'analista, con i dati |
| **DEBOLE** | Osservazione vista 1-2 volte, numeri a fiducia bassa | Spunto, mai obbligo | L'analista, con i dati |

## Il formato accanto a ogni regola
`[PESO · fonte · data · +N/−N]`
Esempio: `[FORTE · bocciatura dell'autore · 24/11/2026 · +0/−0]`

## Il contatore (+ / −)
Lo aggiorna l'`analista` la domenica, guardando le coppie prima/dopo della settimana:
- **+1** quando la bozza rispettava la regola e l'autore ha tenuto quella parte;
- **−1** quando l'autore ha corretto proprio lì (la regola non l'ha protetta, o l'ha portata fuori strada).

Un contatore che va sotto zero fa scattare una proposta: abbassare il peso, riscrivere la regola o toglierla. **Si sale di peso solo con il sì dell'autore.** Le regole BLOCCANTI non hanno contatore: non si discutono.

Ispirato ai contatori utile/dannoso di ACE (Agentic Context Engineering, ICLR 2026).
