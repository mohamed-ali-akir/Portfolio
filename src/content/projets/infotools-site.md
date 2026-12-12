---
titre: InfoTools · site vitrine
ordre: 7
phare: false
type: Atelier professionnel de 2e année (BTS SIO SLAM), mission 3 d'un projet en groupe, réalisée en binôme
resume: Site de présentation de la société InfoTools. Il affiche les produits phares lus dans la base du CRM et reçoit les demandes de rendez-vous, que le responsable affecte ensuite à un commercial.
besoin: Donner une présence en ligne à InfoTools et transformer les visiteurs en demandes de rendez-vous, en s'appuyant sur la même base de données que le CRM des commerciaux.
fonctionnalites:
  - "Présentation de l'entreprise et produits phares, avec les prix lus dans la base commune du CRM"
  - "Formulaire de demande de rendez-vous : la demande est enregistrée sans commercial, puis le responsable l'affecte depuis le CRM"
  - "Chaque demande déposée est inscrite dans le journal d'audit commun aux quatre applications du projet, avec l'adresse IP"
  - "Validation côté serveur de l'e-mail, du téléphone et du message, doublée d'une aide à la saisie en JavaScript"
  - "Installation et mise à jour en une commande, sans jamais effacer les données de la base du CRM"
stack: [Laravel 13, PHP 8.4, Blade, Tailwind CSS, JavaScript, SQLite, MySQL 8.4, Pest]
choixTechniques:
  - "Migrations du site copiées de celles du CRM : branché sur la base commune, le site n'ajoute que sa propre table"
  - "Demande et ligne du journal d'audit écrites dans une même transaction"
  - "SQLite tant que le serveur MySQL de la partie SISR n'existe pas, MySQL 8.4 déjà testé en CI"
securite:
  - "Validation serveur stricte, requêtes paramétrées d'Eloquent contre l'injection SQL, échappement Blade contre le XSS"
  - "Jeton CSRF, champ piège contre les robots et limite de 5 envois par minute"
  - "Statut et commercial imposés par le contrôleur : le visiteur ne peut pas les choisir (affectation de masse)"
  - "Compte MySQL du site limité à la lecture du catalogue et à l'insertion des demandes et du journal (moindre privilège)"
qualite:
  - "50 tests Pest, 133 assertions, sur SQLite et MySQL 8.4 ; couverture de 100 % du dossier app/ (exigence : 60 %)"
  - "CI GitHub Actions qui branche le site sur la base du vrai CRM et vérifie que seule la table du site est ajoutée, plus un test d'installation sous Windows"
  - "Documentation technique et utilisateur, plan et rapport de tests de sécurité, Gantt prévisionnel et réel, devis et comptes rendus de réunions"
testsAutomatises: 50
depot: InfotoolsSite
liens:
  code: https://github.com/mohamed-ali-akir/InfotoolsSite
captures:
  - src: ../../assets/projets/infotools-site/01-accueil.png
    alt: "Page d'accueil du site InfoTools : présentation, produits phares avec leurs prix et formulaire de demande de rendez-vous"
  - src: ../../assets/projets/infotools-site/02-fiche-produit.png
    alt: "Fiche du produit InfoTools CRM Pro avec son tarif indicatif et le bouton « Demander un rendez-vous »"
  - src: ../../assets/projets/infotools-site/03-formulaire-erreurs-js.png
    alt: "Formulaire de rendez-vous avec les messages d'erreur de l'aide à la saisie"
  - src: ../../assets/projets/infotools-site/05-demande-envoyee.png
    alt: "Confirmation après l'envoi d'une demande de rendez-vous"
competences:
  - code: B1.3
    preuve: "Site vitrine de l'entreprise, relié au catalogue du CRM et aux demandes de rendez-vous"
  - code: B1.4
    preuve: "Mission 3 d'un projet en groupe : Gantt prévisionnel et réel, devis, comptes rendus de réunions"
  - code: B2.1
    preuve: "Site Laravel en MVC avec formulaire validé côté serveur et côté navigateur"
  - code: B2.3
    preuve: "Base commune avec le CRM, table propre au site et requêtes d'analyse du journal d'audit"
  - code: B3.4
    preuve: "Journal d'audit des demandes déposées et compte MySQL limité au strict nécessaire"
  - code: B3.5
    preuve: "Plan de tests de sécurité exécuté : validation, injection SQL, XSS, CSRF, affectation de masse, limite de débit"
en:
  type: Second-year professional workshop (BTS SIO SLAM), mission 3 of a group project, carried out in a pair
  resume: Showcase website for the company InfoTools. It displays the featured products read from the CRM database and receives appointment requests, which the manager then assigns to a sales representative.
  besoin: Give InfoTools an online presence and turn visitors into appointment requests, using the same database as the sales representatives' CRM.
  fonctionnalites:
    - "Company presentation and featured products, with prices read from the CRM's shared database"
    - "Appointment request form: the request is saved without a sales representative, then the manager assigns it from the CRM"
    - "Each request is recorded in the audit log shared by the project's four applications, with the IP address"
    - "Server-side validation of the e-mail address, phone number and message, backed by input help in JavaScript"
    - "Installation and update in a single command, never erasing the data in the CRM's database"
  choixTechniques:
    - "Site migrations copied from the CRM's: connected to the shared database, the site only adds its own table"
    - "Request and audit log entry written in the same transaction"
    - "SQLite until the MySQL server from the SISR side exists, MySQL 8.4 already tested in CI"
  securite:
    - "Strict server-side validation, parameterised Eloquent queries against SQL injection, Blade escaping against XSS"
    - "CSRF token, honeypot field against bots and a limit of 5 submissions per minute"
    - "Status and sales representative set by the controller: visitors cannot choose them (mass assignment)"
    - "The site's MySQL account is limited to reading the catalogue and inserting requests and log entries (least privilege)"
  qualite:
    - "45 Pest tests, 116 assertions, on SQLite and MySQL 8.4; 100% coverage of the app/ folder (requirement: 60%)"
    - "GitHub Actions CI that connects the site to the real CRM's database and checks that only the site's table is added, plus an installation test on Windows"
    - "Technical and user documentation, security test plan and report, planned and actual Gantt chart, quote and meeting reports"
  captures:
    - "InfoTools website home page: presentation, featured products with their prices and appointment request form"
    - "InfoTools CRM Pro product page with its indicative price and the “Request an appointment” button"
    - "Appointment form with the input help's error messages"
    - "Confirmation after an appointment request has been sent"
  preuves:
    B1.3: "Company showcase website, connected to the CRM's catalogue and to appointment requests"
    B1.4: "Mission 3 of a group project: planned and actual Gantt chart, quote, meeting reports"
    B2.1: "Laravel MVC website with a form validated on the server and in the browser"
    B2.3: "Database shared with the CRM, table specific to the site and audit log analysis queries"
    B3.4: "Audit log of submitted requests and a MySQL account limited to what is strictly needed"
    B3.5: "Security test plan carried out: validation, SQL injection, XSS, CSRF, mass assignment, rate limiting"
---
