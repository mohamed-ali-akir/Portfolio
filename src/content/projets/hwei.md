---
titre: Hwei
ordre: 6
phare: false
type: Projet personnel
resume: Assistant personnel IA pour PC et iPhone. On l'appelle d'un raccourci clavier ou à la voix, et une équipe d'agents IA gère l'agenda, les mails, les tâches et le PC. Toute action qui touche le monde extérieur attend une confirmation.
besoin: Gérer agenda, mails, tâches et actions courantes sur le PC en langage naturel, sans laisser une IA agir seule ni payer pour les commandes du quotidien.
fonctionnalites:
  - "Agent chef qui comprend la demande, répond ou délègue à des agents spécialistes (tâches, agenda, mails, PC, mémoire)"
  - "Google Agenda et Gmail : résumé des non-lus, réponse dans le fil, ajout d'événements, toujours après confirmation"
  - "Tâches avec échéances et rappels, mémoire consultable et supprimable (recherche plein texte en français), brief du matin"
  - "IA locale et gratuite par défaut (Ollama), commandes courantes traitées sans IA par un routeur d'intentions ; Claude en option avec budget mensuel bloquant"
  - "Voix sur PC : « Hey Hwei », transcription locale par Whisper, réponses lues à voix haute"
  - "Application iPhone (SwiftUI) reliée au même serveur, avec dictée et Siri"
stack:
  [Java 25, Spring Boot 4, PostgreSQL, Flyway, Tauri 2 (Rust), React 19, TypeScript, Swift, SwiftUI, Ollama, OAuth 2.0]
choixTechniques:
  - "Backend Spring Boot, application PC en Tauri plutôt qu'Electron, application iPhone en SwiftUI : 9 décisions d'architecture documentées (ADR)"
  - "Réponses des agents suivies en direct par SSE"
  - "Agents testés contre un faux serveur Anthropic et un faux Google : la vraie boucle d'outils du SDK est exercée sans appel payant"
  - "Plan en trois versions (assistant PC, voix, iPhone), toutes trois réalisées"
securite:
  - "L'IA propose, l'humain valide : mail, événement ou action sur le PC passent par une carte de confirmation"
  - "Contenus externes (mails, agenda) présentés au modèle comme données non fiables, contre l'injection de prompt"
  - "Actions PC revérifiées contre une liste blanche locale et lancées sans interpréteur de commandes"
  - "API qui n'écoute qu'en local avec un jeton comparé en temps constant ; jeton Google chiffré en AES-256-GCM"
qualite:
  - "135 tests JUnit (sur un vrai PostgreSQL embarqué), 54 tests Vitest, 67 tests Rust et 14 tests Swift"
  - "CI GitHub Actions pour le backend, l'application PC et l'application iPhone, Dependabot"
  - "Limites connues écrites dans le README"
testsAutomatises: 270
depot: hwei
liens:
  code: https://github.com/mohamed-ali-akir/hwei
competences:
  - code: B1.4
    preuve: "Plan en trois versions livrées, 9 décisions d'architecture documentées"
  - code: B2.1
    preuve: "Backend Spring Boot, application PC Tauri (Rust, React) et application iPhone SwiftUI"
  - code: B2.3
    preuve: "PostgreSQL avec migrations Flyway et recherche plein texte en français"
  - code: B3.5
    preuve: "Validation humaine des actions, protection contre l'injection de prompt, liste blanche, secrets chiffrés"
en:
  type: Personal project
  resume: Personal AI assistant for PC and iPhone. It is called up with a keyboard shortcut or by voice, and a team of AI agents handles the calendar, e-mail, tasks and the PC. Any action that affects the outside world waits for confirmation.
  besoin: Manage calendar, e-mail, tasks and everyday PC actions in natural language, without letting an AI act on its own or paying for everyday commands.
  fonctionnalites:
    - "Lead agent that understands the request, answers or delegates to specialist agents (tasks, calendar, e-mail, PC, memory)"
    - "Google Calendar and Gmail: summary of unread messages, reply in the thread, adding events, always after confirmation"
    - "Tasks with due dates and reminders, memory that can be browsed and deleted (full-text search in French), morning briefing"
    - "Local, free AI by default (Ollama), common commands handled without AI by an intent router; Claude as an option with a blocking monthly budget"
    - "Voice on PC: “Hey Hwei”, local transcription by Whisper, answers read aloud"
    - "iPhone app (SwiftUI) connected to the same server, with dictation and Siri"
  choixTechniques:
    - "Spring Boot backend, PC app in Tauri rather than Electron, iPhone app in SwiftUI: 9 documented architecture decisions (ADR)"
    - "Agents' answers streamed live over SSE"
    - "Agents tested against a fake Anthropic server and a fake Google: the SDK's real tool loop is exercised without paid calls"
    - "Plan in three versions (PC assistant, voice, iPhone), all three delivered"
  securite:
    - "The AI proposes, the human approves: e-mails, events and PC actions go through a confirmation card"
    - "External content (e-mails, calendar) presented to the model as untrusted data, against prompt injection"
    - "PC actions re-checked against a local allowlist and launched without a command interpreter"
    - "API listening only locally, with a token compared in constant time; Google token encrypted with AES-256-GCM"
  qualite:
    - "135 JUnit tests (on a real embedded PostgreSQL), 54 Vitest tests, 67 Rust tests and 14 Swift tests"
    - "GitHub Actions CI for the backend, the PC app and the iPhone app, Dependabot"
    - "Known limitations written in the README"
  preuves:
    B1.4: "Plan in three delivered versions, 9 documented architecture decisions"
    B2.1: "Spring Boot backend, Tauri PC app (Rust, React) and SwiftUI iPhone app"
    B2.3: "PostgreSQL with Flyway migrations and full-text search in French"
    B3.5: "Human approval of actions, protection against prompt injection, allowlist, encrypted secrets"
---
