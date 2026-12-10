---
titre: invoice-ai
ordre: 3
phare: true
type: Projet personnel
resume: Prototype de traitement des factures fournisseurs. Il lit les PDF et les scans par OCR, extrait les champs avec un LLM local, les valide par des règles métier et envoie les cas douteux en révision humaine.
besoin: Saisir des factures fournisseurs sans tout recopier à la main, sans laisser passer une erreur ou une fraude au changement d'IBAN, et sans envoyer les factures à un service externe.
fonctionnalites:
  - "Lecture des PDF par leur couche texte et des scans par Tesseract, après redressement et débruitage, avec une confiance et une position pour chaque mot"
  - "Extraction d'une facture structurée (numéro, dates, fournisseur, TVA, IBAN, montants, lignes) par qwen2.5:7b en local avec Ollama, sortie contrainte par un schéma JSON puis validée par Pydantic"
  - "Règles métier : HT + TVA = TTC, somme des lignes, clés du numéro de TVA et de l'IBAN, dates plausibles, doublons, IBAN nouveau ou différent de ceux déjà approuvés pour ce fournisseur"
  - "Ancrage : une valeur clé introuvable sur le document, donc peut-être inventée par le LLM, envoie la facture en révision"
  - "Texte invisible des PDF (blanc sur blanc, hors page, microscopique) écarté et signalé, contre la fraude à l'IBAN"
  - "Page de révision : le document avec les champs signalés surlignés, la correction revalidée et l'historique complet de la facture"
  - "Banc d'évaluation sur 40 factures synthétiques, dont 19 scans dégradés : 94 % d'exactitude sur les champs principaux, 12 anomalies plantées sur 12 envoyées en révision, avec les bornes statistiques et les limites de cette mesure écrites dans le README"
stack: [Python 3.12, Tesseract, OpenCV, Ollama, Pydantic, FastAPI, Jinja2, SQLite, pytest, mypy]
choixTechniques:
  - "Le LLM recopie les valeurs telles qu'écrites ; la conversion en date et en montant est faite par du code testé, qui signale l'ambiguïté au lieu de deviner"
  - "La confiance d'un champ ne vient pas du LLM : elle mesure si la valeur figure sur le document et avec quelle confiance l'OCR l'a lue"
  - "Architecture en couches vérifiée par import-linter : le domaine ne fait aucune entrée-sortie"
  - "File de traitement SQLite (mode WAL), décisions et alternatives écartées documentées dans une spécification"
securite:
  - "Audit de sécurité mené sur le projet : 12 défauts corrigés (dont 4 critiques), chacun avec un test qui échouait avant le correctif"
  - "Comptes avec mot de passe en scrypt, session signée, requêtes d'une autre origine refusées (CSRF), en-tête Host filtré contre le DNS rebinding"
  - "Facture approuvée verrouillée ; un IBAN saisi à la main doit être approuvé par une autre personne (règle des quatre yeux)"
  - "Fichiers déposés contrôlés : extension, premiers octets, 25 Mo et 50 pages au plus, nombre de pixels borné, délai maximal pour Tesseract"
  - "Tout tourne en local et uniquement sur des factures synthétiques : aucune donnée réelle dans le dépôt"
qualite:
  - "235 tests pytest, sans Ollama : un extracteur factice lit la vérité terrain"
  - "mypy en mode strict, ruff et import-linter, lancés par la CI GitHub Actions"
  - "README qui annonce « pas prêt pour la production » et rapport d'audit qui liste les limites ouvertes"
testsAutomatises: 235
depot: invoice-ai
liens:
  code: https://github.com/mohamed-ali-akir/invoice-ai
captures:
  - src: ../../assets/projets/invoice-ai/revision-detail.jpg
    alt: "Page de révision : le scan de la facture avec les mots lus encadrés, et à côté les champs extraits avec leur ancrage"
  - src: ../../assets/projets/invoice-ai/revision-approbation.jpg
    alt: "Facture en révision : écarts de montants signalés, approbation avec une raison obligatoire et historique de la facture"
  - src: ../../assets/projets/invoice-ai/revision-correction.jpg
    alt: "Correction d'une échéance : la correction et chaque étape du traitement restent dans l'historique"
  - src: ../../assets/projets/invoice-ai/tableau-de-bord.jpg
    alt: "Tableau de bord : factures en file, en cours, approuvées, à revoir et en échec, avec le dépôt de nouveaux fichiers"
competences:
  - code: B1.4
    preuve: "Projet découpé en 7 jalons, décisions et alternatives écartées documentées dans une spécification"
  - code: B2.1
    preuve: "Chaîne complète en Python : OCR, extraction par LLM, règles métier, API FastAPI et pages de révision"
  - code: B2.2
    preuve: "Audit suivi de 12 corrections, chacune prouvée par un test qui échouait avant le correctif"
  - code: B2.3
    preuve: "Stockage et file de traitement SQLite, historique de chaque facture et de ses corrections"
  - code: B3.5
    preuve: "Authentification, CSRF, filtre de l'en-tête Host, règle des quatre yeux, défense contre les PDF piégés"
en:
  type: Personal project
  resume: Prototype for processing supplier invoices. It reads PDFs and scans with OCR, extracts the fields with a local LLM, validates them with business rules and sends doubtful cases to human review.
  besoin: Enter supplier invoices without retyping everything by hand, without letting an error or an IBAN-change fraud slip through, and without sending invoices to an external service.
  fonctionnalites:
    - "Reads PDFs through their text layer and scans with Tesseract, after deskewing and denoising, with a confidence and a position for each word"
    - "Extraction of a structured invoice (number, dates, supplier, VAT, IBAN, amounts, lines) by qwen2.5:7b running locally with Ollama, output constrained by a JSON schema then validated by Pydantic"
    - "Business rules: net + VAT = total, sum of lines, VAT number and IBAN check digits, plausible dates, duplicates, IBAN new or different from those already approved for this supplier"
    - "Grounding: a key value that cannot be found on the document, and may therefore have been invented by the LLM, sends the invoice to review"
    - "Invisible PDF text (white on white, off-page, microscopic) discarded and flagged, against IBAN fraud"
    - "Review page: the document with the flagged fields highlighted, the correction validated again and the invoice's full history"
    - "Evaluation bench on 40 synthetic invoices, 19 of them degraded scans: 94% accuracy on the main fields, 12 out of 12 planted anomalies sent to review, with the statistical bounds and the limits of this measurement written in the README"
  choixTechniques:
    - "The LLM copies values as written; conversion to dates and amounts is done by tested code, which flags ambiguity instead of guessing"
    - "A field's confidence does not come from the LLM: it measures whether the value appears on the document and how confidently the OCR read it"
    - "Layered architecture checked by import-linter: the domain does no input/output"
    - "SQLite processing queue (WAL mode), decisions and rejected alternatives documented in a specification"
  securite:
    - "Security audit carried out on the project: 12 defects fixed (4 of them critical), each with a test that failed before the fix"
    - "Password accounts with scrypt, signed sessions, cross-origin requests refused (CSRF), Host header filtered against DNS rebinding"
    - "Approved invoices locked; an IBAN typed in by hand must be approved by another person (four-eyes rule)"
    - "Uploaded files checked: extension, first bytes, 25 MB and 50 pages at most, bounded pixel count, time limit for Tesseract"
    - "Everything runs locally and only on synthetic invoices: no real data in the repository"
  qualite:
    - "235 pytest tests, without Ollama: a fake extractor reads the ground truth"
    - "mypy in strict mode, ruff and import-linter, run by GitHub Actions CI"
    - "README that states “not ready for production” and an audit report listing the open limitations"
  captures:
    - "Review page: the invoice scan with the words read boxed, and next to it the extracted fields with their grounding"
    - "Invoice under review: amount discrepancies flagged, approval with a mandatory reason and the invoice's history"
    - "Correction of a due date: the correction and every processing step remain in the history"
    - "Dashboard: invoices queued, in progress, approved, to review and failed, with the upload of new files"
  preuves:
    B1.4: "Project split into 7 milestones, decisions and rejected alternatives documented in a specification"
    B2.1: "Complete Python pipeline: OCR, LLM extraction, business rules, FastAPI API and review pages"
    B2.2: "Audit followed by 12 fixes, each proven by a test that failed before the fix"
    B2.3: "SQLite storage and processing queue, history of each invoice and its corrections"
    B3.5: "Authentication, CSRF, Host header filtering, four-eyes rule, defence against booby-trapped PDFs"
---
