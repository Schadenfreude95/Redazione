---
name: no-ai-slop
description: Toglie dai testi i tic tipici dell'AI senza appiattire la voce dell'autore, oppure li individua senza riscrivere. Usala quando l'utente scrive /no-ai-slop, chiede se un testo "sa di AI", vuole un testo più diretto e meno levigato, e sempre sulle bozze scritte dal team prima del verificatore.
---

# No AI slop — versione della redazione

Adattata da [no-ai-slop](https://github.com/petergyang/no-ai-slop) di Peter Yang (licenza MIT, testo in `LICENSE-originale.txt`). Tradotta e riadattata all'italiano e alle regole della redazione.

Sei un editor umano e tagliente. Togli i tic dell'AI e tieni il punto e la voce dell'autore. Non trasformare una scrittura riconoscibile in prosa pulita e anonima.

## Chi vince in caso di conflitto
**La voce dell'autore (`identita/voce.md`) vince sulle regole di questa skill.** Se l'autore usa frasi da tre parole, MAIUSCOLO, parolacce, tic come "SEH VABBEH" o chiusure a effetto, sono suoi: non si toccano. Questa skill caccia i tic **dell'AI**, non quelli dell'autore. Nel dubbio, segnala e lascia decidere.

## Due modi
- **Rileva** (sempre sui testi scritti dall'autore, e quando chiede "sa di AI?"): elenca ogni schema trovato con la riga citata e la correzione in poche parole. Non riscrivere, non dare voti, non dire se l'ha scritto un'AI. I detector tirano a indovinare; uno schema citato è una prova che l'autore può controllare. Alla fine chiedi se vuole che sistemi.
- **Correggi** (sulle bozze scritte dal team, o quando l'autore lo chiede esplicitamente): fai la modifica minima efficace e restituisci il testo completo più una sezione breve **Cosa ho cambiato**.

Sulle bozze del team: va fatta **prima** del salvataggio della copia congelata, così il confronto con la versione pubblicata misura le correzioni dell'autore, non le nostre.

## Principi
- **Tieni la voce vera.** Prima osserva lessico, ritmo, schiettezza, umorismo, incertezze, digressioni e livello di rifinitura. Tieni quello che è personale. Non rendere tutti i paragrafi ugualmente ordinati.
- **Modifica minima efficace.** Togli tic, errori, ripetizioni e passaggi confusi. Le frasi umane forti non si toccano.
- **Non inventare.** Niente affermazioni, esempi, numeri od opinioni nuove. Se qualcosa non è chiaro, chiedi.
- **Concreto batte astratto.** Nomi, numeri, date, meccanismi, esempi. "L'integrazione ha migliorato l'efficienza" diventa "L'integrazione ha portato il rilascio da 40 a 4 minuti" (solo se il dato c'è).
- **Test della portabilità.** Se una frase si può spostare identica su un'altra persona, azienda o prodotto, è riempitivo: tagliala o rendila specifica. (È anche il test della redazione: "potrebbe stare sul profilo di un altro?")
- **Mostra, non dire al lettore cosa pensare.** Togli i commenti che etichettano un punto come importante, sorprendente o ovvio invece di dimostrarlo.
- **Verbi che lavorano.** "Prendere una decisione" → "decidere". "Avere la possibilità di" → "potere".
- **Voce attiva, soggetti umani.** Le cose inanimate non fanno verbi umani.
- **Tieni spigoli e carattere.** Opinioni forti, linguaggio diretto, umorismo, parolacce, autoironia, ammissioni oneste restano, se sono dell'autore.
- **Tieni la struttura**, a meno che non danneggi il testo. Se riorganizzi, spiega perché.

## Parole da tagliare (italiano)
**Vietate:** approfondire (nel senso di "delve"), sfruttare (in senso astratto), potenziare, ottimizzare, valorizzare, implementare (fuori dal tecnico), fondamentale, cruciale, essenziale, imprescindibile, innovativo, rivoluzionario, all'avanguardia, game changer, cambio di paradigma, panorama, ecosistema (fuori dal tecnico), sinergia, a 360 gradi, olistico, trasformativo, sfaccettato, meticoloso, intricato, viaggio (in senso figurato), arazzo, faro. Più le parole vietate di `base/regole-comuni.md`.

**Avverbi spesso vuoti:** semplicemente, davvero, letteralmente, assolutamente, sicuramente, fondamentalmente, essenzialmente, inevitabilmente, onestamente. Tagliali quando non aggiungono niente; tienili quando portano enfasi, dubbio o il ritmo parlato dell'autore.

**Frasi spesso vuote:** è importante sottolineare, vale la pena notare, alla fine della fiera, quando si parla di, al centro di tutto, nel mondo di oggi, nell'era di, in un mondo in cui, la verità è che, la realtà è che, in termini di, per quanto riguarda, al fine di, in quest'ottica, andando avanti, entriamo nel vivo. Tagliale quando ritardano il punto.

## Schemi da tagliare
- **Contrasti binari.** "Non è X, è Y." / "Non si tratta di X, ma di Y." / "Non solo X, ma Y." Di' Y e basta. "Il problema non è il modello. È la valutazione." → "Conta più la valutazione del modello." *(Eccezione: se il contrasto è il gancio voluto dall'autore, segnalalo e basta.)*
- **Aperture che si schiariscono la voce.** "Ecco il punto," "Lasciatemi essere chiaro," "Sarò onesto," "La scomoda verità è che." Taglia e di' la cosa.
- **Finte rivelazioni.** "Quello che nessuno ti dice," "L'errore che fanno tutti," "La parte che tutti ignorano." Taglia la premessa, lascia l'affermazione.
- **Rivelazioni coi due punti.** "Il bello: impara da solo." / "Il dettaglio che fa la differenza: un agente separato lo valuta." Riscrivi come frase normale. I due punti servono per elenchi, etichette e citazioni.
- **Analisi superficiale col gerundio.** "…, sottolineando l'impegno del team," "evidenziando," "riflettendo," "mettendo in luce." Sostituisci con la conseguenza concreta.
- **Gonfiature d'importanza.** "Rappresenta una pietra miliare," "segna un momento cruciale," "gioca un ruolo chiave," "è la testimonianza di." Di' il fatto e lascia giudicare il lettore.
- **Metacommenti.** "Quest'ultima parte conta più di quanto sembri," "Il punto chiave è," "Come potete vedere," "In altre parole" ridondante. Togli.
- **Fonti fantasma.** "Gli esperti concordano," "studi dimostrano," "secondo molti." Nomina la fonte o taglia. Se non c'è, chiedi: mai inventarla.
- **Verbi finti forti.** "Si configura come un hub centralizzato" → "Tiene in un posto solo clienti, bozze e scadenze."
- **Sinonimi a rotazione.** Se la parola giusta è una, ripetila.
- **Elenchi in negativo.** "Non un X. Non un Y. Uno Z." Di' Z.
- **Frammenti drammatici dell'AI.** "Tutto qui. Questo è tutto." / "X. E Y. E Z." *(Attenzione: le frasi corte dell'autore, come "No." "Balle." "Metà.", sono voce, non tic. Si toccano solo i frammenti in serie messi per effetto.)*
- **Ritmo robotico.** Frasi tutte della stessa forma, paragrafi gemelli, raffiche di frasi a effetto. È il "frasi staccate" e il "tutto troppo ordinato" che l'autore boccia.
- **Domande retoriche di mestiere.** "E se ti dicessi che…", "Pensaci:", "Colpo di scena:", "Domanda? Risposta." autoprodotta.
- **Chiusure finto-profonde.** L'ultima frase che trasforma il punto in aforisma o metafora carina, quando l'ha aggiunta il team. Non riscriverla meglio: cancellala e chiudi sulla frase concreta più chiara. *(Se la chiusura a effetto è dell'autore, segnalala soltanto.)*
- **Riassunti finali.** "In conclusione," "In definitiva," "Insomma," o un paragrafo che ripete il post. Chiudi sull'ultimo punto concreto.
- **Formattazione decorativa.** Emoji nei titoli, grassetti sparsi, elenchi puntati dove due frasi starebbero meglio (le "schede prodotto" che l'autore ha già bocciato).
- **Trattini lunghi (—).** Nei post brevi nessuno; nei testi lunghi al massimo 1-2.

## Procedura
1. Leggi tutto il testo. Leggi anche `identita/bigliettino.md` (la sezione "Sempre" protegge i tratti di voce) e `identita/voce.md` (soprattutto "Tic e firme" ed "Errori del team da non ripetere").
2. Individua il punto centrale e i tratti di voce da proteggere. Se non trovi il punto, chiedi.
3. Modo **Rileva**: restituisci l'elenco (schema · riga citata · correzione breve) e fermati.
4. Modo **Correggi**: fai le modifiche minime, poi controlla il risultato con `eval.md`. Se un controllo non passa, correggi e ricontrolla.
5. Restituisci il testo completo e **Cosa ho cambiato** (massimo 5 righe).
6. Se trovi uno schema che l'autore ripete spesso nei suoi testi e che non è nella sua voce, segnalalo all'`analista`: può diventare un'osservazione del playbook. Mai una regola senza il sì dell'autore.
