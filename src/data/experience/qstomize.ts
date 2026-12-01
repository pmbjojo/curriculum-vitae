import { defineJob, defineTask } from "@/schemas/experience";

export const qstomize = defineJob({
  title: "Ingénieur logiciel",
  department: "Systèmes d'Information",
  contract: "Prestation",
  website: "https://professionnels.renault.fr/qstomize.html",
  address: {
    institution: "Qstomize",
    street: "19 All. des Marronniers",
    city: "Heudebouville",
    state: "Eure",
    zip: "27400",
    country: "France",
  },
  dates: {
    start: new Date("2025-11-03"),
  },
  icon: "/qstomize.jpg",
  show: ["web", "pdf"],
  description: `
    Qstomize est une filiale du groupe Renault spécialisée dans la personnalisation de véhicules, à destination des particuliers comme des entreprises.
    Dans ce contexte, j'ai engagé la conteneurisation des applications et mis en place l'intégration continue.
    J'y suis référent technique de l'équipe de développement.
    J'ai travaillé principalement sur le développement de l'application ECOC, qui automatise les certificats de conformité européens des véhicules.
    Je prépare désormais la migration du système d'information vers le cloud Renault (GCP), prévue en 2027.
    Je suis également cyber champion de Qstomize : relais du réseau d'échange cyber du groupe Renault, je pilote le plan cyber 2027 de l'entreprise.
  `,
  tasks: [
    defineTask({
      title: "Automatisation des certificats de conformité européens (ECOC)",
      description: `
    Conception et développement d'un système métier critique dédié à la gestion des processus d'homologation et de conformité des véhicules modifiés.

    La plateforme centralise l'ensemble du cycle d'homologation : collecte des données techniques, validation des modifications, génération automatique des documents réglementaires (certificats de conformité, attestations), et suivi des dossiers à l'échelle européenne.

    Les données d'homologation sont transmises via le réseau européen EUCARIS sous forme de fichiers IVI (Initial Vehicle Information) au format XML, signés électroniquement par l'application.

    Une attention particulière a été portée à la résilience et à la fiabilité du système, afin de garantir une haute disponibilité et une traçabilité complète des opérations dans un contexte industriel et réglementaire exigeant.

    Le système s'appuie sur une architecture moderne orientée services, intégrant des workflows métier orchestrés pour automatiser les processus complexes et réduire les interventions manuelles.
  `,
      goal: "Digitaliser, fiabiliser et automatiser les processus d'homologation des véhicules modifiés afin d'assurer la conformité réglementaire européenne tout en améliorant la productivité opérationnelle.",
      roles: [
        "Conception de l'architecture applicative (vertical slices)",
        "Développement full stack (backend et interface utilisateur)",
        "Modélisation des processus métier d'homologation",
        "Mise en place de workflows longue durée et résilients",
        "Contribution aux choix techniques et à l'industrialisation du projet",
      ],
      results: [
        "Application déployée en production et utilisée pour l'homologation de l'ensemble des véhicules modifiés",
        "Réduction significative des tâches manuelles grâce à l'automatisation des processus et des documents",
        "Amélioration de la fiabilité et de la traçabilité des dossiers d'homologation",
        "Diminution des erreurs humaines dans la génération des certificats réglementaires",
        "Capacité à gérer des processus complexes multi-étapes à l'échelle européenne",
      ],
      skills: [
        {
          text: "Développement en **C#**/**.NET** et **Blazor** de l'application **ECOC**, qui génère les certificats de conformité européens de l'ensemble des véhicules modifiés par Qstomize (groupe Renault) et transmet les données d'homologation signées au réseau **EUCARIS**",
          show: ["pdf"],
        },
        {
          text: "Orchestration des processus d'homologation en workflows longue durée sur **Temporal.io** (reprises automatiques, gestion des erreurs, idempotence)",
          show: ["pdf"],
        },
      ],
      technologies: [
        ".NET Core 10",
        "Blazor",
        "Docker",
        "Aspire",
        "GitLab CI/CD",
        "Temporal.io",
        "EUCARIS",
      ],
      show: ["web", "pdf"],
    }),
    defineTask({
      title: "Référent technique de l'équipe de développement",
      description: `
    Référent technique d'une équipe de quatre développeurs, dont un alternant. Je porte les choix d'architecture et la stack .NET Core des applications, je relis le code de l'équipe et je rédige la documentation technique.

    J'ai accompagné la montée en compétence sur .NET Core et la conteneurisation d'un alternant et d'un développeur venant de NestJS/TypeScript.

    Je conseille également les responsables de domaine IT de Qstomize sur les sujets techniques.
  `,
      goal: "Donner à l'équipe une base technique commune et la rendre autonome sur la stack .NET Core.",
      roles: [
        "Choix d'architecture et de stack",
        "Revues de code",
        "Rédaction de documentation technique",
        "Onboarding et accompagnement des développeurs",
        "Conseil technique auprès des responsables de domaine IT",
      ],
      results: [
        "Alternant et développeur issu de NestJS opérationnels sur .NET Core",
      ],
      skills: [
        {
          text: "Référent technique d'une équipe de quatre développeurs : choix de l'architecture et de la stack **.NET Core**, revues de code, documentation et montée en compétence de l'équipe",
          show: ["pdf"],
        },
      ],
      technologies: [".NET Core", "Docker"],
      show: ["web", "pdf"],
    }),
    defineTask({
      title: "Adoption des agents IA dans l'équipe de développement",
      description: `
    À mon initiative, l'équipe de développement utilise GitHub Copilot (licence Business du groupe Renault) en mode agent, dans VS Code ou en ligne de commande sous WSL.

    Nous versionnons dans les dépôts Qstomize des fichiers d'instructions (AGENTS.md, copilot-instructions.md) et des skills partagées, pour que l'agent connaisse les conventions de chaque projet et que toute l'équipe en profite.

    Mon flux de travail s'appuie sur les skills de Matt Pocock : grill-me pour cadrer le besoin, to-spec pour rédiger la spécification, to-tickets pour la découper en tickets, puis implémentation par l'agent, revue avec code-review et ma propre relecture avant la merge request.
  `,
      goal: "Gagner en productivité avec l'IA tout en gardant la maîtrise du code produit.",
      roles: [
        "Proposition et adoption de GitHub Copilot dans l'équipe",
        "Rédaction des fichiers d'instructions et des skills partagées",
        "Mise en place d'un flux de travail avec agent",
      ],
      results: [],
      skills: [
        {
          text: "Adoption de **GitHub Copilot** dans l'équipe : fichiers d'instructions et skills partagées dans les dépôts, flux de travail avec agent, de la spécification à la revue de code",
          show: ["pdf"],
        },
      ],
      technologies: ["GitHub Copilot", "VS Code", "WSL"],
      show: ["web", "pdf"],
    }),
    defineTask({
      title:
        "Conteneurisation, intégration continue et authentification centralisée",
      description: `
    Migration d'applications .NET Framework vers .NET Core afin de garantir la portabilité multi-plateforme (Linux/Windows) et permettre leur conteneurisation.

    Conteneurisation des applications avec Docker : elles tournent aujourd'hui sur un nœud Docker unique. Des solutions d'orchestration (Docker Swarm, Kubernetes avec Talos) ont été étudiées, puis écartées au profit d'un passage direct sur GKE lors de la migration vers le cloud Renault.

    Implémentation de pipelines d'intégration continue avec GitLab pour automatiser les processus de build, test et déploiement.

    Déploiement de Keycloak et généralisation du SSO aux nouvelles applications, qu'elles soient développées en interne ou qu'il s'agisse d'outils (GitLab, Portainer…), en remplacement des mécanismes d'authentification propres à chaque application legacy.
  `,
      goal: "Industrialiser les déploiements, améliorer la résilience du système d'information et réduire les contraintes liées aux environnements legacy.",
      roles: [
        "Conteneurisation des applications",
        "Migration applicative vers .NET Core",
        "Pipelines CI avec GitLab",
        "Étude de solutions d'orchestration (Docker Swarm, Kubernetes)",
        "Mise en place de l'authentification centralisée (SSO)",
      ],
      results: [
        "Amélioration de la stabilité et de l'isolation des applications",
        "Standardisation des déploiements et des environnements",
      ],
      skills: [
        {
          text: "Migration d'applications **.NET Framework** vers **.NET Core** pour un déploiement multi-plateforme en conteneurs",
          show: [],
        },
        {
          text: "Déploiement de **Keycloak** et généralisation du **SSO** aux nouvelles applications et outils (GitLab, Portainer…), en remplacement des authentifications propres à chaque application legacy",
          show: ["pdf"],
        },
        {
          text: "Conteneurisation des applications avec **Docker** et étude de solutions d'orchestration (**Docker Swarm**, **Kubernetes**)",
          show: ["pdf"],
        },
        {
          text: "Industrialisation des déploiements avec des pipelines **CI/CD GitLab** et administration système **Linux**",
          show: ["pdf"],
        },
      ],
      technologies: [
        "Docker",
        "Docker Swarm",
        "Kubernetes",
        "Talos",
        "Keycloak",
        "GitLab CI/CD",
        ".NET Core",
        "Linux",
        "VMware vSphere",
        "HPE SimpliVity",
      ],
      show: ["web", "pdf"],
    }),
    defineTask({
      title: "Migration du système d'information vers le cloud Renault (GCP)",
      description: `
    Le cluster HPE SimpliVity hébergeant l'infrastructure de Qstomize n'étant pas renouvelé, l'ensemble du système d'information (bases de données, ERP, machines virtuelles, conteneurs Docker) migre en 2027 vers le cloud Renault sur Google Cloud Platform.

    Les applications seront déployées sur GKE. À cette occasion, leur stack technique passe de .NET/Blazor à Java/Angular afin de s'aligner sur les standards Renault sans y importer de code legacy ni de dette technique.

    Le projet est en phase de préparation : prise en main de la chaîne outillée du groupe Renault en vue de la migration des applications.
  `,
      goal: "Migrer le système d'information de Qstomize vers le cloud Renault en respectant les standards du groupe, sans reporter la dette technique existante.",
      roles: [
        "Préparation de la migration des applications",
        "Prise en main de l'outillage Renault",
      ],
      results: [],
      skills: [
        {
          text: "Préparation de la migration des applications et de l'infrastructure on-premise vers le cloud Renault (**GCP**)",
          show: ["pdf"],
        },
      ],
      technologies: [
        "GCP",
        "GKE",
        "GitLab",
        "Artifactory",
        "Wiz",
        "Okta (SSO/OIDC)",
        "HashiCorp Vault",
        "SonarQube",
        "Dependency-Track",
        "Apigee",
      ],
      show: ["web", "pdf"],
    }),
  ],
  technologies: [".NET Core", "Blazor", "Docker", "GitLab"],
  methodologies: ["Agile", "Vertical Slice Architecture"],
});
