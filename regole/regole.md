# Regole

Due tipi di regole:
1. **Di partenza**: buon senso, valgono finché i tuoi numeri non dicono altro.
2. **Dai tuoi numeri**: le scrive l'`analista` dopo aver letto i tuoi export. Ogni regola ha un livello di fiducia (BASSA / MEDIA / ALTA) e cambia solo con almeno 5 post a sostegno.

Ogni regola ha un peso (`base/pesi.md`): BLOCCANTE, FORTE, MEDIA, DEBOLE, con contatore +/− aggiornato la domenica. Le regole che scegli tu e che non si discutono sono **BLOCCANTI**: il verificatore ferma la bozza.

## Cosa misuriamo
Copiato da `identita/cliente-ideale.md`: cosa conta come post riuscito, in ordine.

## Regole di partenza
Peso: **DEBOLE** finché i tuoi numeri non le confermano `[DEBOLE · regola di partenza · installazione · +0/−0]`.
- **Un post al giorno, mai due.** Due post lo stesso giorno si tolgono pubblico a vicenda. (Con la prima redazione è successo: 205+174 e 290+87 impressioni nei giorni doppi, contro una media di ~325.)
- **Gancio in una riga, sotto i 60 caratteri, che non spiega niente.**
- **Niente hashtag nel gancio, al massimo 2 in fondo.**
- **I casi cliente si raccontano come una conversazione e un errore scoperto, non come una lista di risultati.** Il risultato va in fondo, in una riga.
- **Chiudi con una domanda sull'esperienza del lettore**, non con "che ne pensate?".
- **Un dato da una ricerca vale più di tre opinioni.** Uno per post, con la fonte nel primo commento.

## Regole comuni (BLOCCANTI)
Stanno in `base/regole-comuni.md`: tic dell'AI, parole vietate, i due test, numeri mai inventati. Le aggiornano gli aggiornamenti del sistema; le tue aggiunte vanno qui sotto.

In uso TEAM valgono in più le regole di `base/regole-team.md`.

## Regole tue (BLOCCANTI)
Esempi: "mai vendita diretta nei post", "niente politica nei post", "mai nominare l'azienda per cui lavoro in certi post".
-

## Regole dai tuoi numeri
Le compila l'`analista`.

## Cosa testare (un test alla volta)
1. Orario: mattina presto contro pausa pranzo
2. Una serie ricorrente (stesso format, stesso giorno) contro post sciolti
3. Carosello o documento contro solo testo, a parità di tema

## Numeri da raccogliere
- **Visite al profilo per ogni post.** L'export aggregato le dà solo per gli ultimi post: esporta ogni 2 settimane, oppure annotale a mano in `statistiche/visite-profilo.csv` 7 giorni dopo ogni post.
- I 4 numeri del riquadro Analisi del profilo, ogni lunedì, in `statistiche/profilo-settimanale.csv`.
- Messaggi e contatti arrivati da ogni post.
