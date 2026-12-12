---
titre: Triage
ordre: 2
phare: true
type: Projet réalisé dans le cadre du BTS SIO SLAM
resume: Helpdesk interne pour une PME. Les salariés déclarent leurs incidents informatiques, une IA propose une catégorie, une priorité et une réponse, et un technicien valide toujours avant toute action.
besoin: Dans une PME de 50 à 200 salariés, les incidents arrivent par e-mail ou par téléphone, donc rien n'est tracé ni priorisé. Il faut tracer chaque demande, trier plus vite et garder l'humain aux commandes.
fonctionnalites:
  - "Tickets avec captures d'écran jointes, fil de discussion, notes internes et avis du salarié une fois le ticket résolu"
  - "Machine à états qui refuse les changements de statut interdits, avec un historique de chaque changement"
  - "Tri assisté par IA : catégorie et priorité proposées, que le technicien accepte, corrige ou rejette ; tri manuel si l'IA est en panne ou désactivée"
  - "Brouillon de réponse rédigé à partir de la base de connaissances, avec les articles cités, et signalement des tickets qui semblent porter sur le même problème"
  - "Centre d'aide : articles proposés au salarié pendant qu'il saisit le titre de son ticket"
  - "Tableau de bord : délais moyens, tickets en retard, satisfaction, usage de l'IA, export CSV"
  - "Application Android du technicien (Kotlin, Jetpack Compose) : tickets assignés, changement de statut et réponse, par une API REST protégée par jeton"
stack:
  [
    Laravel 13,
    Livewire 4,
    Fortify,
    Sanctum,
    Tailwind CSS 4,
    MySQL / MariaDB,
    SQLite,
    Pest,
    Kotlin,
    Jetpack Compose,
    Retrofit,
    Claude ou Ollama,
  ]
choixTechniques:
  - "Un seul point d'entrée pour modifier un ticket (TicketWorkflow) : il vérifie la machine à états, verrouille le ticket, écrit l'historique et notifie"
  - "Le site, l'API mobile et les données de démonstration passent par les mêmes actions et les mêmes Policies"
  - "L'IA est derrière une interface (Claude, Ollama ou fournisseur simulé pour les tests), appelée par une file d'attente, et sa réponse est validée comme une saisie"
  - "Décisions techniques justifiées une par une dans un journal (91 décisions), à partir d'un cahier des charges"
securite:
  - "Rôles utilisateur, technicien et administrateur appliqués par des Policies, couverts par les tests"
  - "Double authentification (TOTP) imposable au support, mot de passe provisoire à remplacer à la première connexion"
  - "Limites de débit sur la connexion, la création de tickets, les messages et l'API mobile"
  - "Jeton mobile limité aux tickets du technicien, valable 7 jours, révoqué au changement de mot de passe ou de rôle ; version Android publiée en HTTPS avec épinglage du certificat"
  - "Données personnelles masquées avant tout envoi à l'IA, purge planifiée après 24 mois, droit à l'effacement en une commande"
  - "Journal de sécurité (connexions, échecs, comptes modifiés) conservé 180 jours, et commande qui refuse un déploiement mal configuré"
qualite:
  - "702 cas de test Pest (droits, machine à états, tri par IA simulé, injection de prompt, anonymisation, purge RGPD, API mobile) et 50 tests Kotlin"
  - "CI GitHub Actions sur SQLite (PHP 8.3 et 8.4) et MySQL, avec PHPStan niveau 6, Pint, composer audit et npm audit"
  - "Côté Android, la CI compile la version publiée et joue le parcours complet du technicien sur un émulateur, face au vrai serveur"
  - "Limites connues écrites dans le README, dont une évaluation chiffrée du tri par IA (82 % de bonnes catégories par mots-clés, 62 à 63 % pour deux petits modèles locaux)"
testsAutomatises: 702
depot: triage
liens:
  code: https://github.com/mohamed-ali-akir/triage
captures:
  - src: ../../assets/projets/triage/file-des-tickets.png
    alt: "File des tickets du technicien : filtres, statut, priorité, catégorie et technicien de chaque ticket, les tickets à trier en premier"
  - src: ../../assets/projets/triage/suggestion-ia.png
    alt: "Ticket en attente de validation : suggestion de l'IA (catégorie, priorité, confiance) à accepter ou rejeter, tri du ticket et historique"
  - src: ../../assets/projets/triage/reponse-suggeree.png
    alt: "Brouillon de réponse rédigé par l'IA à partir de la base de connaissances, avec les articles utilisés"
  - src: ../../assets/projets/triage/tableau-de-bord.png
    alt: "Tableau de bord : délais moyens, tickets en retard, satisfaction et usage de l'IA"
  - src: ../../assets/projets/triage/mobile-mes-tickets.png
    alt: "Application Android du technicien : liste de ses tickets avec statut, priorité et retard"
  - src: ../../assets/projets/triage/mobile-detail-du-ticket.png
    alt: "Application Android du technicien : détail d'un ticket"
competences:
  - code: B1.2
    preuve: "Outil de gestion des incidents et des demandes d'assistance : tickets, priorités, statuts, délais et historique"
  - code: B1.4
    preuve: "Cahier des charges, journal de 91 décisions techniques et feuille de route, évolutions livrées par pull requests"
  - code: B1.5
    preuve: "Installation et mise en production documentées, commande qui refuse un déploiement mal configuré"
  - code: B2.1
    preuve: "Application Laravel et Livewire, API REST et application Android Kotlin qui l'utilise"
  - code: B2.3
    preuve: "Modèle de données documenté, MySQL ou MariaDB en production et SQLite pour les tests"
  - code: B3.1
    preuve: "Masquage des données avant l'IA, purge après 24 mois et droit à l'effacement"
  - code: B3.4
    preuve: "Limites de débit, verrouillage des tickets et journal de sécurité conservé 180 jours"
  - code: B3.5
    preuve: "Policies testées, double authentification, épinglage du certificat, audit de sécurité et tests d'injection de prompt"
en:
  type: Project carried out as part of the BTS SIO SLAM
  resume: Internal helpdesk for an SME. Employees report their IT incidents, an AI suggests a category, a priority and a reply, and a technician always approves before any action.
  besoin: In an SME with 50 to 200 employees, incidents come in by e-mail or phone, so nothing is tracked or prioritised. Every request needs to be tracked, sorted faster, with humans staying in control.
  fonctionnalites:
    - "Tickets with attached screenshots, discussion thread, internal notes and the employee's feedback once the ticket is resolved"
    - "State machine that rejects forbidden status changes, with a history of every change"
    - "AI-assisted triage: suggested category and priority, which the technician accepts, corrects or rejects; manual triage if the AI is down or disabled"
    - "Draft reply written from the knowledge base, citing the articles used, and flagging of tickets that seem to concern the same problem"
    - "Help centre: articles suggested to the employee while typing the ticket title"
    - "Dashboard: average response times, overdue tickets, satisfaction, AI usage, CSV export"
    - "Android app for technicians (Kotlin, Jetpack Compose): assigned tickets, status changes and replies, through a token-protected REST API"
  choixTechniques:
    - "A single entry point to modify a ticket (TicketWorkflow): it checks the state machine, locks the ticket, writes the history and sends notifications"
    - "The website, the mobile API and the demo data go through the same actions and the same Policies"
    - "The AI sits behind an interface (Claude, Ollama or a fake provider for tests), is called from a queue, and its answer is validated like user input"
    - "Technical decisions justified one by one in a log (91 decisions), based on a specification"
  securite:
    - "User, technician and administrator roles enforced by Policies and covered by tests"
    - "Two-factor authentication (TOTP) that can be required for support staff, temporary password to be replaced at first login"
    - "Rate limits on login, ticket creation, messages and the mobile API"
    - "Mobile token restricted to the technician's tickets, valid for 7 days, revoked when the password or role changes; Android release served over HTTPS with certificate pinning"
    - "Personal data masked before anything is sent to the AI, scheduled purge after 24 months, right to erasure in a single command"
    - "Security log (logins, failures, modified accounts) kept for 180 days, and a command that refuses a misconfigured deployment"
  qualite:
    - "702 Pest test cases (permissions, state machine, simulated AI triage, prompt injection, anonymisation, GDPR purge, mobile API) and 50 Kotlin tests"
    - "GitHub Actions CI on SQLite (PHP 8.3 and 8.4) and MySQL, with PHPStan level 6, Pint, composer audit and npm audit"
    - "On the Android side, CI builds the release version and runs the technician's full journey on an emulator, against the real server"
    - "Known limitations written in the README, including a measured evaluation of AI triage (82% correct categories with keywords, 62 to 63% for two small local models)"
  captures:
    - "Technician's ticket queue: filters, status, priority, category and technician for each ticket, tickets to triage first"
    - "Ticket awaiting approval: AI suggestion (category, priority, confidence) to accept or reject, ticket triage and history"
    - "Draft reply written by the AI from the knowledge base, with the articles used"
    - "Dashboard: average response times, overdue tickets, satisfaction and AI usage"
    - "Technician's Android app: list of their tickets with status, priority and delay"
    - "Technician's Android app: ticket details"
  preuves:
    B1.2: "Tool for managing incidents and support requests: tickets, priorities, statuses, response times and history"
    B1.4: "Specification, log of 91 technical decisions and roadmap, changes delivered through pull requests"
    B1.5: "Documented installation and production setup, command that refuses a misconfigured deployment"
    B2.1: "Laravel and Livewire application, REST API and the Kotlin Android app that uses it"
    B2.3: "Documented data model, MySQL or MariaDB in production and SQLite for tests"
    B3.1: "Data masked before the AI, purge after 24 months and right to erasure"
    B3.4: "Rate limits, ticket locking and security log kept for 180 days"
    B3.5: "Tested Policies, two-factor authentication, certificate pinning, security audit and prompt injection tests"
---
