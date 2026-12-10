# Potevamo Essere Noi

Sito istituzionale di **Potevamo Essere Noi APS**, associazione no profit che dà voce e supporto
alle vittime di violenza. Nasce dal progetto Instagram [@potevo_essere_io](https://www.instagram.com/potevo_essere_io/).

Sito statico: solo HTML, CSS e JavaScript vanilla. Nessuna build, nessuna dipendenza.

## Struttura

```
.
├── index.html                  # Home (sezione unica con ancore)
├── privacy.html                # Informativa privacy e cookie
└── assets/
    ├── css/
    │   ├── style.css           # Stili del sito
    │   └── fonts.css           # @font-face di Nunito (self-hosted)
    ├── js/
    │   └── main.js             # Navbar, menu mobile, animazioni fade-in
    ├── fonts/                  # Nunito variabile (.woff2)
    └── images/                 # Logo e copertine dei libri
```

## Sviluppo

Non serve alcun tool. Apri il file direttamente:

```bash
open index.html
```

Oppure servilo in locale (consigliato, per avere path assoluti coerenti):

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Note tecniche

**Font self-hostati.** Nunito è servito dal dominio, non da Google Fonts. Questo evita di
trasmettere l'IP dei visitatori ai server di Google (requisito GDPR). Nunito è un font
variabile: un solo file per subset copre tutti i pesi da 400 a 900.

**Consenso.** Il sito non carica analytics, pixel o contenuti incorporati. Il banner salva la scelta nella memoria locale per 180 giorni. Prima di introdurre strumenti facoltativi occorre aggiornare l'informativa e implementare l'attivazione solo dopo consenso, la revoca e la rimozione dei relativi dati: il banner attuale non integra strumenti di terze parti.

**Sezioni in stand-by.** Nel sorgente di `index.html` sono commentate — e quindi facilmente
riattivabili — le sezioni *I nostri numeri*, *Testimonianze* e *Sostienici*. Quest'ultima va
riattivata quando sarà disponibile il conto corrente dell'associazione.

**Logo.** In `assets/images/` ci sono due varianti. Il sito usa `logo-potevamo-essere-noi.png`
(sfondo trasparente), che si adatta a qualsiasi fondale. La variante
`logo-potevamo-essere-noi-sfondo-bianco.jpg` non è usata dal sito ed è pensata per stampa,
email e documenti.

## Da completare prima della pubblicazione

- [ ] Compilare i campi `[…]` in `privacy.html`: denominazione, sede legale, CF/P.IVA, fornitore
      di hosting, provider email (se Gmail, dichiarare il trasferimento extra-UE), tempi di
      conservazione. Poi rimuovere il riquadro giallo di avviso.
- [ ] Far validare l'informativa da un consulente privacy o da un DPO.
- [ ] Configurare la casella `info@potevamoesserenoi.it` (eventualmente con inoltro a Gmail).
