import { builders } from './lexical'

const { p, h2, ul, ol, quote, table, block, doc } = builders()

/**
 * The launch articles. They were written with AI assistance and contain practical advice only, except
 * the invoice article (`hold`), which makes tax claims and stays in review until an accountant signs off.
 * No accountant or lawyer has checked any of them.
 */
export const samplePosts = [
  {
    key: 'whatsapp',
    author: 'youness',
    category: 'marketing',
    cover: 'contacts',
    publishedAt: '2026-09-22T09:00:00.000Z',
    title: 'WhatsApp Business : garder le contact sans fâcher vos clients',
    excerpt:
      'Vos clients lisent WhatsApp avant leurs e-mails. Voici comment en profiter sans passer pour un spammeur ni perdre leur confiance.',
    metaDescription:
      'Comment utiliser WhatsApp Business avec vos clients au Maroc : consentement, fréquence, messages utiles et erreurs à éviter.',
    targetKeyword: 'whatsapp business maroc',
    body: doc(
      p('Au Maroc, beaucoup de clients passent d’abord par WhatsApp : pour un devis, un horaire, une adresse. Pour une petite entreprise, c’est direct et pratique. Mais un client agacé bloque le numéro en deux secondes, et personne ne vous prévient.'),
      p('Pour garder ce canal ouvert, trois points sont à régler : la permission, la fréquence et l’organisation des réponses.'),
      h2('Demandez la permission avant le premier message'),
      p('Un client qui vous a donné son numéro pour une livraison n’a pas accepté de recevoir vos promotions. Demandez-lui simplement :'),
      quote('« Souhaitez-vous recevoir nos offres sur WhatsApp, une à deux fois par mois ? Vous pourrez arrêter à tout moment. »'),
      p('Gardez une trace de sa réponse. Une ligne dans votre fichier clients suffit : la date, et ce qu’il a accepté.'),
      block('callout', {
        kind: 'note',
        text: 'Au Maroc, la loi 09-08 encadre l’usage des données personnelles et la CNDP veille à son application. Faites vérifier votre pratique par votre conseil si vous envoyez des messages à grande échelle.',
      }),
      h2('Envoyez moins, mais envoyez utile'),
      p('Avant chaque envoi, posez-vous une question : ce message aide-t-il le client à faire quelque chose ? Si la réponse est non, ne l’envoyez pas.'),
      ul([
        '**Utile :** « Votre commande est prête, nous fermons à 19 h. »',
        '**Utile :** « Votre rendez-vous est demain à 10 h. Répondez 1 pour confirmer. »',
        '**Inutile :** « Bonjour ! Découvrez toutes nos offres incroyables !!! »',
      ]),
      h2('Organisez les réponses avant d’avoir un problème'),
      p('Tant qu’une seule personne répond depuis son téléphone, cela fonctionne. Dès que deux collègues partagent le numéro, des messages se perdent et le client répète sa demande. Trois habitudes règlent l’essentiel :'),
      ol([
        'Des réponses enregistrées pour les questions qui reviennent : horaires, adresse, tarifs.',
        'Une personne responsable de chaque conversation, pour que le client n’ait pas à se répéter.',
        'Un message d’absence clair, avec l’heure à laquelle vous répondrez.',
      ]),
      p('Cette organisation tient avec un téléphone et un peu de discipline. Elle ne suffit plus quand l’équipe grandit : la question devient alors [à quel moment quitter le tableur](/blog/tableur-ou-crm-a-quel-moment-faut-il-changer). Et si vos messages servent surtout à réclamer un règlement, commencez par [la méthode en trois messages](/blog/relancer-un-impaye-sans-facher-le-client-la-methode-en-trois-messages).'),
      block('faq', {
        items: [
          {
            id: 'e5f60718293a4b5c6d7e8f90',
            question: 'À quelle fréquence écrire à ses clients sur WhatsApp ?',
            answer: 'Pour des offres, une à deux fois par mois, si le client a accepté. Les messages liés à une commande ou à un rendez-vous partent quand ils sont utiles.',
          },
          {
            id: 'f60718293a4b5c6d7e8f90a1',
            question: 'À partir de quand faut-il un outil relié à WhatsApp ?',
            answer: 'Quand plusieurs personnes répondent aux mêmes clients, ou quand vous cherchez un ancien échange sans le retrouver. Avant cela, l’application et de bonnes habitudes suffisent.',
          },
        ],
      }),
      block('cta', {
        product: 'crm',
        title: 'Vos conversations WhatsApp, reliées à vos clients',
        text: 'Retrouvez l’historique de chaque client au même endroit, avec ses devis et ses factures.',
        buttonLabel: 'Découvrir CRM Bento',
      }),
    ),
  },
  {
    key: 'cabinet',
    author: 'youness',
    category: 'sante',
    cover: 'cabinet',
    publishedAt: '2026-10-06T09:00:00.000Z',
    title: 'Cabinet dentaire : comment réduire les rendez-vous manqués',
    excerpt:
      'Un fauteuil vide coûte cher et se voit rarement sur un tableur. Quatre habitudes simples pour que les patients viennent vraiment.',
    metaDescription:
      'Quatre habitudes simples pour réduire les rendez-vous manqués dans un cabinet dentaire ou d’orthodontie : rappels, confirmation et liste d’attente.',
    targetKeyword: 'rendez-vous manqués cabinet dentaire',
    body: doc(
      p('Un patient ne vient pas. Le fauteuil reste vide, l’équipe attend, et un autre patient aurait pu prendre le créneau. Souvent, il s’agit d’un oubli, ou d’un empêchement que personne n’a eu le temps de signaler.'),
      p('Quatre habitudes réduisent ces absences : rappeler au bon moment, rendre l’annulation facile, tenir une liste d’attente et regarder les chiffres une fois par mois.'),
      h2('Rappelez au bon moment, sur le bon canal'),
      p('Un rappel la veille sur WhatsApp arrive même quand personne ne peut décrocher, et le patient le retrouve au moment où il en a besoin. Pour un long traitement, ajoutez un rappel quelques jours avant. Les règles sont les mêmes que pour [tout message envoyé à un client](/blog/whatsapp-business-garder-le-contact-sans-facher-vos-clients) : la permission d’abord, et seulement des messages utiles.'),
      block('callout', {
        kind: 'note',
        text: 'Gardez le message neutre : le jour et l’heure, pas le motif du soin. Au Maroc, la loi 09-08 classe les données de santé parmi les données sensibles. En cas de doute sur vos pratiques, demandez conseil.',
      }),
      h2('Rendez l’annulation facile'),
      p('Un patient qui peut annuler d’un simple message le fait plus tôt, et le créneau peut encore servir.'),
      block('callout', {
        kind: 'tip',
        text: 'Terminez le rappel par une consigne claire : « Répondez 1 pour confirmer, 2 pour déplacer. » Votre accueil voit immédiatement où en est la journée.',
      }),
      h2('Gardez une liste d’attente'),
      p('Notez les patients qui préféreraient venir plus tôt. Quand un créneau se libère, votre accueil sait tout de suite qui appeler.'),
      h2('Regardez les chiffres une fois par mois'),
      p('Comptez les absences par jour et par type de soin. Vous verrez peut-être un créneau trop matinal, un traitement long où la motivation baisse, ou un rappel qui n’est pas parti.'),
      p('Ces habitudes ne feront pas disparaître toutes les absences. Elles vous disent lesquelles on peut éviter. Le même réflexe vaut pour le reste du cabinet : voyez [les cinq chiffres à regarder chaque lundi](/blog/les-cinq-chiffres-a-regarder-chaque-lundi-matin).'),
      block('faq', {
        items: [
          {
            id: '0718293a4b5c6d7e8f90a1b2',
            question: 'Quand envoyer le rappel d’un rendez-vous ?',
            answer: 'La veille. Pour un long traitement, ajoutez un premier rappel quelques jours avant, pour laisser le temps de déplacer le rendez-vous.',
          },
          {
            id: '18293a4b5c6d7e8f90a1b2c3',
            question: 'Que peut-on écrire dans un rappel envoyé sur WhatsApp ?',
            answer: 'Le nom du cabinet, le jour et l’heure. Laissez de côté le motif du soin et toute information médicale.',
          },
        ],
      }),
      block('cta', {
        product: 'orthoflow',
        title: 'Un CRM conçu pour les cabinets',
        text: 'OrthoFlow a été pensé pour le fonctionnement réel des cabinets d’orthodontie et dentaires.',
        buttonLabel: 'Découvrir OrthoFlow',
      }),
    ),
  },
  {
    key: 'relance',
    author: 'youness',
    category: 'tresorerie',
    cover: 'relance',
    publishedAt: '2026-10-14T09:00:00.000Z',
    title: 'Relancer un impayé sans fâcher le client : la méthode en trois messages',
    excerpt:
      'La plupart des retards ne sont pas de la mauvaise foi. Trois messages, envoyés au bon moment, suffisent souvent à se faire payer et à garder le client.',
    metaDescription:
      'Une méthode simple en trois messages pour relancer une facture impayée au Maroc sans abîmer la relation avec votre client. Modèles inclus.',
    targetKeyword: 'relancer facture impayée',
    body: doc(
      p('Personne n’aime réclamer son argent. Alors on attend, on se dit que le client va bien finir par payer, et la trésorerie en souffre.'),
      p('Le plus simple est de ne plus décider au cas par cas. Trois messages écrits à l’avance, envoyés à des dates fixes : vous n’avez plus à chercher vos mots, et le client sait à quoi s’attendre.'),
      h2('Premier message : le rappel amical'),
      p('À envoyer un ou deux jours après l’échéance. Partez du principe qu’il s’agit d’un oubli, parce que c’est souvent le cas.'),
      quote('« Bonjour Karim, petit rappel pour la facture F-0142 de 12 480 MAD, arrivée à échéance lundi. Dites-moi si vous avez besoin d’un nouvel exemplaire. Bonne journée. »'),
      h2('Deuxième message : la question directe'),
      p('Une semaine plus tard, sans réponse. Demandez une date plutôt qu’une explication.'),
      quote('« Bonjour Karim, la facture F-0142 reste ouverte de notre côté. Pouvez-vous me donner une date de règlement pour que je l’indique à notre comptabilité ? »'),
      h2('Troisième message : le cadre'),
      p('Après deux semaines ou plus. Restez courtois, mais précisez ce qui se passera ensuite. Proposez aussi une sortie, comme un paiement en deux fois.'),
      quote('« Bonjour Karim, sans règlement au 30, nous devrons suspendre les prochaines livraisons. Si un paiement en deux fois vous aide, je peux vous le proposer dès aujourd’hui. »'),
      block('callout', {
        kind: 'tip',
        text: 'Notez chaque relance à côté de la facture. Le jour où un dossier devient difficile, vous saurez exactement ce qui a été dit et quand.',
      }),
      h2('Évitez les retards dès le départ'),
      ul([
        'Indiquez la date d’échéance et le RIB sur chaque facture, bien en évidence.',
        'Envoyez la facture le jour même de la livraison, pas à la fin du mois.',
        'Pour une grosse commande, demandez un acompte.',
      ]),
      p('Cette méthode ne règle pas tout : si le client conteste la facture ou ne répond plus du tout, parlez-en à votre conseil. Pour les autres cas, l’important est de suivre le total chaque semaine, avec [les cinq chiffres du lundi](/blog/les-cinq-chiffres-a-regarder-chaque-lundi-matin). Et si vos relances vivent dans un fichier que personne ne met à jour, voyez [à quel moment quitter le tableur](/blog/tableur-ou-crm-a-quel-moment-faut-il-changer).'),
      block('faq', {
        items: [
          {
            id: 'a1b2c3d4e5f60718293a4b5c',
            question: 'Quand envoyer la première relance ?',
            answer: 'Un ou deux jours après la date d’échéance. Plus vous attendez, plus le sujet devient gênant pour les deux côtés.',
          },
          {
            id: 'b2c3d4e5f60718293a4b5c6d',
            question: 'Faut-il relancer par écrit ou par téléphone ?',
            answer: 'Commencez par écrit, pour garder une trace, puis appelez si le deuxième message reste sans réponse.',
          },
        ],
      }),
      block('cta', {
        product: 'crm',
        title: 'Ne laissez plus une facture sortir de votre radar',
        text: 'Suivez vos échéances et vos relances au même endroit que vos clients.',
        buttonLabel: 'Découvrir CRM Bento',
      }),
    ),
  },
  {
    key: 'facture',
    author: 'youness',
    // Tax content. It waits in the review queue until an accountant has checked it.
    hold: true,
    reviewNotes:
      'À faire valider par un comptable avant publication. Vérifier la liste des mentions avec l’article 145 du Code général des impôts, en particulier le numéro CNSS (usuel, mais à confirmer comme obligation), la règle de numérotation et l’usage de l’avoir. Les sources officielles n’ont pas pu être consultées lors de la rédaction.',
    category: 'facturation',
    cover: 'facture',
    publishedAt: '2026-10-22T09:00:00.000Z',
    title: 'Facture au Maroc : les mentions à ne pas oublier',
    excerpt:
      'ICE, identifiant fiscal, TVA, mode de paiement : la liste des informations à vérifier sur vos factures, et les erreurs que l’on voit le plus souvent.',
    metaDescription:
      'Les mentions à faire figurer sur une facture au Maroc : ICE, identifiant fiscal, numérotation, TVA et mode de paiement. La liste à vérifier.',
    targetKeyword: 'mentions obligatoires facture maroc',
    body: doc(
      p('Une facture incomplète, c’est un client qui la renvoie, un paiement qui prend du retard et parfois un problème lors d’un contrôle.'),
      p('Le plus simple est de vérifier votre modèle une fois, avec votre comptable, puis de ne plus y toucher. Voici la liste à passer en revue.'),
      block('callout', {
        kind: 'warning',
        text: 'Cette liste est un aide-mémoire, pas un avis juridique ou fiscal. Les règles évoluent : faites valider votre modèle par votre comptable.',
      }),
      h2('Ce qui identifie votre entreprise'),
      ul([
        'Raison sociale et adresse',
        'Identifiant commun de l’entreprise (**ICE**)',
        'Identifiant fiscal (IF), registre de commerce (RC), patente et numéro CNSS',
      ]),
      h2('Ce qui identifie la vente'),
      table([
        ['Mention', 'Exemple', 'Erreur fréquente'],
        ['Numéro de facture', 'F-2026-0142', 'Des trous dans la numérotation'],
        ['Date', '22/10/2026', 'Date de saisie au lieu de la date de vente'],
        ['Client', 'Raison sociale et ICE', 'ICE du client absent'],
        ['Désignation', '6 pièces de rechange', '« Divers » ou « prestation »'],
        ['Montants', 'HT, taux de TVA, TTC', 'TVA calculée sur le mauvais taux'],
        ['Paiement', 'Virement, 30 jours', 'Mode ou échéance oubliés'],
      ]),
      h2('Numérotez sans jamais revenir en arrière'),
      p('Les factures doivent se suivre, sans trou. Si une facture est erronée, ne la supprimez pas : établissez un avoir. L’erreur est fréquente avec les fichiers Excel copiés d’un mois sur l’autre.'),
      h2('Le plus simple : ne plus la refaire à la main'),
      p('Un logiciel remplit les mentions, calcule la TVA et numérote à votre place. Il ne vérifie pas pour autant que vos informations sont exactes : ce contrôle reste le vôtre. Si vous hésitez encore, lisez [à quel moment quitter le tableur](/blog/tableur-ou-crm-a-quel-moment-faut-il-changer). Et pour les factures déjà en retard, voyez [comment relancer un impayé](/blog/relancer-un-impaye-sans-facher-le-client-la-methode-en-trois-messages).'),
      block('cta', {
        product: 'core',
        title: 'Factures et devis, sans ressaisie',
        text: 'BentoCore ERP relie votre stock, votre caisse et votre facturation.',
        buttonLabel: 'Découvrir BentoCore ERP',
      }),
    ),
  },
  {
    key: 'chiffres',
    author: 'youness',
    category: 'pilotage',
    cover: 'pilotage',
    publishedAt: '2026-10-29T09:00:00.000Z',
    title: 'Les cinq chiffres à regarder chaque lundi matin',
    excerpt:
      'Pas besoin d’un tableau de bord compliqué pour piloter une petite entreprise. Cinq chiffres et dix minutes suffisent pour voir venir les problèmes.',
    metaDescription:
      'Cinq indicateurs simples à suivre chaque semaine pour piloter une PME : encaissements, devis, impayés, taux de conversion et trésorerie.',
    targetKeyword: 'indicateurs pme',
    body: doc(
      p('On découvre souvent un problème de trésorerie quand il est déjà là. Les signes étaient pourtant visibles plusieurs semaines plus tôt : des devis qui baissent, des factures qui restent ouvertes.'),
      p('Pour les voir à temps, regardez cinq chiffres, dix minutes, au même moment chaque semaine.'),
      h2('Les cinq chiffres'),
      ol([
        '**Les encaissements de la semaine.** L’argent réellement arrivé, et non le chiffre d’affaires facturé.',
        '**Les devis envoyés.** Ils annoncent vos ventes des prochaines semaines.',
        '**Les impayés.** Le montant total, et surtout celui qui dépasse 30 jours.',
        '**Le taux de conversion.** Sur dix devis, combien deviennent une vente ?',
        '**La trésorerie disponible.** Combien de semaines de charges pouvez-vous couvrir ?',
      ]),
      h2('Lisez la tendance, pas le chiffre'),
      p('Un chiffre isolé dit peu de choses. Regardez le sens : trois semaines de baisse des devis annoncent souvent un mois difficile, avant que le compte en banque ne le montre.'),
      block('callout', {
        kind: 'tip',
        text: 'Bloquez dix minutes le lundi à la même heure, et notez les cinq chiffres sur la même feuille. Au bout d’un mois, vous pourrez comparer.',
      }),
      h2('Que faire quand un chiffre décroche ?'),
      ul([
        'Moins de devis : relancez vos anciens clients avant de chercher de nouveaux prospects.',
        'Plus d’impayés : appliquez une [méthode de relance simple](/blog/relancer-un-impaye-sans-facher-le-client-la-methode-en-trois-messages).',
        'Moins de trésorerie : décalez une dépense et demandez des acomptes sur les grosses commandes.',
      ]),
      p('Ces cinq chiffres ne remplacent pas le travail de votre comptable : ils vous disent quand l’appeler. Et s’il vous faut une heure pour les réunir, regardez d’abord où se trouvent vos données : c’est le sujet de [Tableur ou CRM](/blog/tableur-ou-crm-a-quel-moment-faut-il-changer).'),
      block('faq', {
        items: [
          {
            id: '293a4b5c6d7e8f90a1b2c3d4',
            question: 'Faut-il un logiciel pour suivre ces indicateurs ?',
            answer: 'Pas pour commencer. Une feuille suffit. Un logiciel devient utile quand réunir les chiffres prend plus de temps que les lire.',
          },
          {
            id: '3a4b5c6d7e8f90a1b2c3d4e5',
            question: 'Pourquoi le lundi matin ?',
            answer: 'Le jour importe peu. Ce qui compte est de regarder les mêmes chiffres au même moment, pour pouvoir comparer d’une semaine à l’autre.',
          },
        ],
      }),
      block('cta', {
        product: 'bento212',
        title: 'Vos chiffres, sans les chercher',
        text: 'Bento212 réunit ventes, factures et équipes dans un seul espace de travail.',
        buttonLabel: 'Découvrir Bento212',
      }),
    ),
  },
  {
    key: 'tableur',
    author: 'achraf',
    category: 'clients',
    cover: 'clients',
    featured: true,
    publishedAt: '2026-11-03T09:00:00.000Z',
    title: 'Tableur ou CRM : à quel moment faut-il changer ?',
    excerpt:
      'Excel suffit largement au début. Voici les cinq signes concrets qui montrent que votre fichier clients commence à vous coûter des ventes.',
    metaDescription:
      'Tableur ou CRM ? Cinq signes concrets qui montrent qu’il est temps de quitter Excel, et comment changer sans tout casser dans votre PME.',
    targetKeyword: 'tableur ou crm',
    body: doc(
      p('Le fichier clients est déjà là, tout le monde sait l’ouvrir, et pour une entreprise qui démarre c’est souvent le bon choix. La question utile est donc : à quel moment commence-t-il à vous freiner ?'),
      p('La réponse dépend moins du nombre de clients que du nombre de personnes qui travaillent dans le fichier. Cinq signes permettent de le savoir.'),
      h2('Le tableur n’est pas le problème'),
      p('Tant qu’une seule personne suit quelques dizaines de clients, un fichier bien tenu fait le travail. Les ennuis commencent quand l’entreprise grandit et que le fichier, lui, ne change pas.'),
      h2('Cinq signes qu’il est temps de changer'),
      ol([
        '**Il existe plusieurs versions du fichier.** « Clients_final_v3 » circule sur WhatsApp, et personne ne sait laquelle est la bonne.',
        '**Vous oubliez des relances.** Un devis envoyé il y a dix jours n’a jamais été suivi, et vous l’apprenez trop tard.',
        '**Un départ fait peur.** Si un commercial s’en va, ses clients et son historique partent avec lui.',
        '**Vous ne savez pas répondre vite.** « Combien de devis ce mois-ci ? » demande une heure de travail.',
        '**Vous ressaisissez.** Le même client est tapé dans le devis, dans la facture et dans le fichier de suivi.',
      ]),
      block('callout', {
        kind: 'tip',
        text: 'Deux de ces signes suffisent pour commencer à regarder ailleurs. À partir de trois, faites le calcul : le temps perdu et les ventes oubliées pèsent souvent plus que le prix d’un logiciel.',
      }),
      h2('Ce qui change vraiment avec un CRM'),
      p('Un CRM est une base de données partagée. Chaque client y existe une seule fois, toute l’équipe travaille sur la même fiche, et vous décidez qui voit quoi. Un fichier envoyé sur WhatsApp, lui, reste dans le téléphone de chacun, y compris après un départ.'),
      table([
        ['Situation', 'Avec un tableur', 'Avec un CRM'],
        ['Un client appelle', 'Vous cherchez dans plusieurs fichiers', 'Sa fiche et son historique s’affichent'],
        ['Un devis attend', 'Il faut y penser', 'Un rappel arrive au bon moment'],
        ['Un collègue s’absente', 'Il faut retrouver son fichier', 'Toute l’équipe voit le dossier'],
        ['Le point du lundi', 'Une heure de calculs', 'Les chiffres sont déjà là'],
      ]),
      h2('Comment changer sans tout casser'),
      ul([
        '**Commencez petit.** Une seule équipe, un seul processus : par exemple, le suivi des devis.',
        '**Nettoyez d’abord.** Supprimez les doublons avant d’importer votre fichier, pas après.',
        '**Gardez Excel un mois.** Les deux outils peuvent cohabiter le temps que l’équipe prenne ses habitudes.',
        '**Montrez le gain tout de suite.** Une relance automatique qui aboutit convainc mieux qu’une formation.',
      ]),
      p('Un CRM ne range pas vos données à votre place : un fichier en désordre donne un CRM en désordre. Si vous ne savez pas par où commencer, prenez [le suivi des impayés](/blog/relancer-un-impaye-sans-facher-le-client-la-methode-en-trois-messages) ou [les cinq chiffres du lundi](/blog/les-cinq-chiffres-a-regarder-chaque-lundi-matin) : ce sont deux besoins simples, et le gain se voit vite.'),
      block('faq', {
        items: [
          {
            id: 'c3d4e5f60718293a4b5c6d7e',
            question: 'À partir de combien de clients faut-il un CRM ?',
            answer: 'Il n’y a pas de seuil précis. Dès que plusieurs personnes suivent les mêmes clients, ou que vous oubliez des relances, un CRM devient utile.',
          },
          {
            id: 'd4e5f60718293a4b5c6d7e8f',
            question: 'Peut-on importer un fichier Excel dans un CRM ?',
            answer: 'Oui, la plupart des CRM importent un fichier Excel ou CSV. Prenez le temps de le nettoyer avant, c’est ce qui fait la qualité du résultat.',
          },
        ],
      }),
      block('cta', {
        product: 'crm',
        title: 'Essayez avec vos vrais clients',
        text: 'CRM Bento réunit prospects, devis et factures, et s’adapte aux entreprises marocaines.',
        buttonLabel: 'Découvrir CRM Bento',
      }),
    ),
  },
  {
    key: 'odoo',
    author: 'achraf',
    category: 'pilotage',
    cover: 'odoo',
    publishedAt: '2026-12-20T09:00:00.000Z',
    title: 'Odoo Community ou Enterprise : ce que ça change au Maroc',
    excerpt:
      'Community est gratuit, Enterprise se paie par utilisateur. La différence se joue sur la comptabilité, les mises à jour et la personne qui s’en occupe.',
    metaDescription:
      'Odoo Community ou Enterprise ? Comptabilité, paie, WhatsApp, prix au Maroc et mises à jour : ce que chaque édition couvre, et les questions à poser.',
    targetKeyword: 'odoo community ou enterprise',
    body: doc(
      p('Vous regardez Odoo pour votre entreprise. Community est gratuit, Enterprise est payant, et les deux se ressemblent à l’écran. Puis votre comptable demande où se fait le rapprochement bancaire.'),
      p('La réponse courte : Community suffit si votre comptabilité se fait ailleurs et si quelqu’un s’occupe du serveur. Enterprise se justifie quand vous voulez la comptabilité dans le même outil, sans gérer vous-même les changements de version.'),
      h2('Odoo Community ou Enterprise : ce que chacun couvre'),
      p('Partez de ce que votre équipe fait chaque semaine, pas de la liste des modules.'),
      table([
        ['Votre besoin', 'Community', 'Enterprise'],
        ['Devis, ventes, achats, stock', 'Oui', 'Oui'],
        ['Factures et paiements', 'Oui', 'Oui'],
        ['Comptabilité complète, rapprochement bancaire', 'Non, sauf modules tiers', 'Oui'],
        ['Paie', 'Non, sauf modules tiers', 'Oui, à vérifier pour le Maroc'],
        ['Application WhatsApp d’Odoo', 'Non', 'Oui'],
        ['Application mobile', 'Non, navigateur seulement', 'Oui'],
        ['Support d’Odoo et changements de version', 'Non', 'Oui'],
      ]),
      p('Ce tableau reprend le [comparatif publié par Odoo](https://www.odoo.com/page/editions), lu le 20 décembre 2026. Les modules tiers sont notre ajout. Le plan comptable marocain et les taxes, eux, sont fournis dès Community.'),
      h2('Les modules gratuits remplacent-ils la comptabilité d’Enterprise ?'),
      p('En partie. Une association, l’OCA (Odoo Community Association), publie des modules gratuits pour le [rapprochement bancaire](https://github.com/OCA/account-reconcile), les [états financiers](https://github.com/OCA/account-financial-reporting) et une [base de paie](https://github.com/OCA/payroll).'),
      p('Vérifiez la version avant de compter dessus. Au 20 décembre 2026, nous les avons trouvés pour Odoo 19, mais pas encore pour Odoo 20.'),
      p('Pour le Maroc, il reste un vide : le [dépôt marocain de l’OCA](https://github.com/OCA/l10n-morocco) ne contient aucun module pour les versions 16 à 20. Les règles de paie (CNSS, AMO, IR) seraient donc à paramétrer ou à développer, puis à tenir à jour.'),
      h2('Combien coûte chaque édition pour dix personnes'),
      table([
        ['Édition', 'Première année', 'Chaque année suivante'],
        ['Community', '0 $ de licence', '0 $ de licence'],
        ['Enterprise, formule Standard', '870 $', '1 074 $'],
        ['Enterprise, formule Personnalisé', '1 608 $', '1 968 $'],
      ]),
      p('Le calcul part des [prix affichés pour le Maroc](https://www.odoo.com/fr_FR/pricing) le 20 décembre 2026, en paiement annuel, hors taxes et hors mise en place. La formule Personnalisé est nécessaire pour l’API, Odoo Studio, la gestion de plusieurs sociétés ou l’installation sur votre propre serveur.'),
      p('Avec Community, ajoutez le serveur, les sauvegardes et le temps de la personne qui les suit. Si personne n’en est chargé, la dépense arrive plus tard, le jour d’une panne.'),
      h2('Demandez qui fera les changements de version'),
      p('Odoo prend en charge chaque version majeure [pendant trois ans](https://www.odoo.com/documentation/master/administration/upgrade.html). Avec Enterprise, la mise à niveau de la base est comprise. Sur Odoo Online, elle est même obligatoire tous les deux ans.'),
      p('Avec Community, c’est à vous de l’organiser. Un projet libre, [OpenUpgrade](https://github.com/OCA/OpenUpgrade), fait une partie du travail, mais il faut quelqu’un pour le lancer, tester et corriger.'),
      block('callout', {
        kind: 'tip',
        text: 'Dans les deux éditions, un module développé pour vous doit être adapté à chaque nouvelle version. Moins vous en avez, plus le passage est simple.',
      }),
      h2('Peut-on commencer par Community et changer ensuite ?'),
      p('Oui. Odoo [décrit le passage](https://www.odoo.com/documentation/master/administration/on_premise/community_to_enterprise.html) : on sauvegarde la base, on installe Enterprise, puis on saisit le code d’abonnement. Ne le faites pas en même temps qu’un changement de version, car le service de mise à niveau d’Odoo ne couvre pas le changement d’édition.'),
      p('Si vous avez ajouté des modules tiers pour la comptabilité, prévoyez du temps : il faudra décider lesquels garder, et vérifier les soldes avant et après.'),
      h2('Cinq questions à envoyer avant de signer'),
      p('Copiez cette liste et envoyez-la à chaque prestataire, nous compris.'),
      ol([
        'Quelle édition et quelle version d’Odoo proposez-vous, et pourquoi ?',
        'Quels modules ne viennent pas d’Odoo, et qui les maintient ?',
        'Pouvez-vous nous montrer un rapprochement bancaire et un état de TVA avec nos propres chiffres ?',
        'Qui s’occupe des sauvegardes et des changements de version, et à quel prix chaque année ?',
        'Où sont hébergées nos données, et comment les récupère-t-on si nous partons ?',
      ]),
      h2('Ce que ce choix ne règle pas'),
      p('Le décret sur la facture électronique n’était pas publié au 20 décembre 2026 : personne ne peut vous garantir qu’une édition sera conforme. Nous n’avons pas pu vérifier non plus ce que la paie d’Enterprise couvre pour le Maroc. Demandez à voir un de vos bulletins refait dans l’outil.'),
      p('Pour les prix détaillés et l’hébergement, voyez [notre page sur Odoo au Maroc](https://bento212.com/integrateur-odoo-maroc). Si vous suivez encore vos clients dans Excel, commencez par [tableur ou CRM](/blog/tableur-ou-crm-a-quel-moment-faut-il-changer). Et pour savoir quels chiffres attendre de l’outil, prenez [les cinq chiffres du lundi](/blog/les-cinq-chiffres-a-regarder-chaque-lundi-matin).'),
      block('callout', {
        kind: 'note',
        text: 'Bento est indépendant d’Odoo et ne vend pas ses licences. Nous avons aussi notre propre ERP : gardez-le en tête en lisant nos conseils.',
      }),
      block('faq', {
        items: [
          {
            id: '293a4b5c6d7e8f90a1b2c3d4',
            question: 'Odoo Community est-il vraiment gratuit ?',
            answer: 'La licence, oui. Le serveur, les sauvegardes, la mise en place et les changements de version restent à payer ou à faire vous-même.',
          },
          {
            id: '3a4b5c6d7e8f90a1b2c3d4e5',
            question: 'Peut-on tenir une comptabilité marocaine avec Odoo Community ?',
            answer: 'En partie. Le plan comptable marocain est fourni, mais le rapprochement bancaire et les états financiers demandent des modules tiers. Voyez avec votre expert-comptable si le résultat lui convient avant de commencer.',
          },
          {
            id: '4b5c6d7e8f90a1b2c3d4e5f6',
            question: 'Peut-on relier WhatsApp à Odoo Community ?',
            answer: 'Pas avec l’application WhatsApp d’Odoo, réservée à Enterprise. Elle demande aussi un compte WhatsApp Business Platform, l’API de Meta.',
          },
        ],
      }),
      block('cta', {
        product: 'bento212',
        title: 'Vous hésitez entre les deux éditions ?',
        text: 'On regarde comment vous travaillez, puis on vous dit laquelle suffit. Le diagnostic est gratuit.',
        buttonLabel: 'Demander un diagnostic',
      }),
    ),
  },
  {
    key: 'marge',
    slug: 'savoir-combien-vous-gagnez',
    author: 'youness',
    category: 'pilotage',
    cover: 'pilotage',
    publishedAt: '2026-12-24T09:00:00.000Z',
    title: 'Vous savez combien vous vendez. Savez-vous combien vous gagnez ?',
    metaTitle: 'Savez-vous combien vous gagnez vraiment ?',
    excerpt:
      'Pourtant, la vraie question n’est pas « ai-je besoin d’un ERP ? ». C’est celle-ci : est-ce que vous savez vraiment combien vous gagnez ?',
    metaDescription:
      'Le prix de vente, tout le monde le connaît. Le coût réel d’un projet, presque personne. Pourquoi la marge reste une supposition, et ce qu’un ERP change.',
    targetKeyword: 'combien je gagne vraiment pme',
    body: doc(
      p('« Un ERP ? Non merci, je veux juste un CRM et un site web. » C’est la réponse que nous entendons le plus souvent quand nous parlons d’ERP à un dirigeant de PME. Et elle se comprend : un CRM, on voit tout de suite à quoi il sert. Un ERP paraît lourd, cher, réservé aux grandes entreprises.'),
      p('Pourtant, la vraie question n’est pas « ai-je besoin d’un ERP ? ». C’est celle-ci : **est-ce que vous savez vraiment combien vous gagnez ?**'),
      h2('Le prix de vente, tout le monde le connaît. Le coût, presque personne.'),
      p('Prenons un cabinet dentaire. Le dentiste sait exactement combien il facture une consultation, un détartrage ou une extraction. Mais si on lui demande combien lui coûte réellement cet acte, la réponse est presque toujours la même : il ne sait pas.'),
      p('Le prix a été fixé parce que c’est le prix du marché, parce que le confrère d’à côté pratique le même. Mais derrière chaque acte, il y a le temps de l’assistante, le matériel, les consommables, le loyer, les charges sociales, les impôts. Tant que ces coûts ne sont pas rattachés à l’acte, la marge réelle reste une supposition.'),
      p('C’est vrai pour toute entreprise de services. Un cabinet comptable doit savoir combien lui coûte, chaque mois, le dossier d’un client. Une société qui vend des projets doit savoir combien chaque projet lui coûte vraiment.'),
      h2('Vendu 12 000 MAD, gagné 1 100 MAD'),
      p('Imaginez un projet vendu 12 000 MAD. Une fois tous les coûts comptés, il peut ne laisser que 1 100 MAD de marge. Et l’on se demande alors : « On a l’impression de gagner beaucoup d’argent, pourquoi n’arrive-t-on pas à suivre nos dépenses ? » Tout simplement parce qu’on ne connaît pas ses dépenses.'),
      p('Pire : en acceptant toujours plus de projets et en baissant ses prix pour les décrocher, on croit se rendre service. En réalité, certains de ces projets coûtent plus qu’ils ne rapportent.'),
      h2('Le contrôle de gestion, c’est de là que vient l’ERP'),
      p('Connaître ses coûts, c’est le métier du contrôle de gestion. Un ERP le rend possible au quotidien : il ne se contente pas d’enregistrer ce qu’un projet rapporte, il retrouve aussi les centres de coûts qui y sont rattachés. La paie, les impôts, les fournitures, les achats : tout se rattache à un projet ou à un service.'),
      p('Un CRM vous aide à vendre. Un ERP vous dit si ce que vous vendez vous fait vraiment gagner de l’argent.'),
      p('Chez Bento, nous commençons toujours par un audit gratuit : nous observons comment votre entreprise fonctionne, nous remettons de l’ordre, puis nous vous proposons l’outil adapté, avec la formation et le suivi.'),
      p('**Vous voulez savoir combien vous gagnez vraiment ?** [Demandez votre audit gratuit.](https://bento212.com/audit)'),
      p('À lire aussi : [« Où en est ma marchandise ? » : la question à laquelle votre PME doit savoir répondre](/blog/ou-en-est-ma-marchandise) · [Paie, comptabilité, impôts : ce que vous coûtent vraiment les tâches répétitives](/blog/paie-comptabilite-impots-taches-repetitives)'),
      block('cta', {
        product: 'bento212',
        title: 'Demandez votre audit gratuit',
        buttonLabel: 'Découvrir Bento',
      }),
    ),
  },
  {
    key: 'commandes',
    slug: 'ou-en-est-ma-marchandise',
    author: 'youness',
    category: 'pilotage',
    cover: 'clients',
    publishedAt: '2026-12-24T09:01:00.000Z',
    title: '« Où en est ma marchandise ? » : la question à laquelle votre PME doit savoir répondre',
    metaTitle: 'Où en est ma marchandise ? Suivre ses commandes',
    excerpt:
      'Un client vous appelle : « Où en est ma marchandise ? » Combien de temps vous faut-il pour lui répondre ?',
    metaDescription:
      'Commande client, commande fournisseur, livraisons et stock reliés dans un ERP : de quoi répondre tout de suite au client qui demande où en est sa marchandise.',
    targetKeyword: 'suivi des commandes pme',
    body: doc(
      p('Un client vous appelle : « Où en est ma marchandise ? » Combien de temps vous faut-il pour lui répondre ? S’il faut ouvrir trois fichiers Excel, chercher dans une boîte mail et appeler un collègue, le problème ne vient pas de vos équipes. Il vient de vos informations, qui ne sont pas reliées entre elles.'),
      h2('Tout commence par le client'),
      p('Un nouveau client arrive. Ses informations légales, sa société et ses contacts sont enregistrés une seule fois, au même endroit. C’est le pipeline commercial, et c’est la source de tous vos projets.'),
      p('Vient ensuite la deuxième question : de quel type de projet s’agit-il ? Est-ce que l’on livre depuis le stock, ou faut-il commander pour le client ?'),
      h2('Une commande en appelle une autre'),
      p('Dans un ERP, chaque étape est liée à la précédente :'),
      ul([
        '**La commande client** : ce que le client a demandé, rattaché à sa fiche et à son projet.',
        '**La commande fournisseur** : ce qu’il faut acheter pour le livrer, rattaché à un fournisseur, à une marque et à la liste des articles que ce fournisseur nous livre.',
        '**Le suivi des livraisons et du stock** : ce qui est arrivé, et ce qui ne l’est pas encore.',
      ]),
      p('À la fin, vous avez un seul projet, avec toutes ses informations liées.'),
      h2('De la production à la douane'),
      p('Quand le client demande où en est sa commande, vous avez la réponse. Est-elle en douane ? Est-elle déjà dans votre stock ? Et si votre ERP est relié à vos fournisseurs par EDI, c’est-à-dire par un échange automatique de données, vous savez même où en est leur production.'),
      h2('Trois réponses qui changent tout'),
      p('Avec cette visibilité, vous savez :'),
      ul([
        'quand vous allez livrer ;',
        'quand vous allez être payé ;',
        'combien vous allez payer.',
      ]),
      p('Ce sont les informations les plus importantes pour savoir si ce que vous voyez aujourd’hui est une bulle prête à éclater, ou une entreprise qui se porte vraiment bien.'),
      p('Chez Bento, l’audit gratuit sert justement à cela : nous suivons le parcours de vos commandes, nous repérons où l’information se perd, puis nous vous proposons l’outil adapté.'),
      p('**Vous voulez savoir où se perdent vos informations ?** [Demandez votre audit gratuit.](https://bento212.com/audit)'),
      p('À lire aussi : [Vous savez combien vous vendez. Savez-vous combien vous gagnez ?](/blog/savoir-combien-vous-gagnez) · [Paie, comptabilité, impôts : ce que vous coûtent vraiment les tâches répétitives](/blog/paie-comptabilite-impots-taches-repetitives)'),
      block('cta', {
        product: 'bento212',
        title: 'Demandez votre audit gratuit',
        buttonLabel: 'Découvrir Bento',
      }),
    ),
  },
  {
    key: 'paie',
    slug: 'paie-comptabilite-impots-taches-repetitives',
    author: 'youness',
    category: 'pilotage',
    cover: 'pilotage',
    publishedAt: '2026-12-24T09:02:00.000Z',
    title: 'Paie, comptabilité, impôts : ce que vous coûtent vraiment les tâches répétitives',
    metaTitle: 'Paie, impôts : ce que coûtent les tâches répétitives',
    excerpt:
      'Chaque mois, les mêmes tâches reviennent : la paie, la comptabilité, les déclarations fiscales. Elles sont répétitives, pénibles, et personne ne peut les éviter.',
    metaDescription:
      'Paie, comptabilité, déclarations : faites à la main ou confiées à un prestataire, elles se paient. Avec un ERP, vous gardez vos propres chiffres pour vérifier.',
    targetKeyword: 'automatiser la paie maroc',
    body: doc(
      p('Chaque mois, les mêmes tâches reviennent : la paie, la comptabilité, les déclarations fiscales. Elles sont répétitives, pénibles, et personne ne peut les éviter. La vraie question est de savoir ce qu’elles vous coûtent.'),
      h2('Du temps ou de l’argent, et souvent les deux'),
      p('Faites à la main, ces tâches vous coûtent beaucoup de temps, et le temps, c’est de l’argent. Si vous ne les faites pas vous-même, vous avez deux possibilités :'),
      ul([
        'embaucher quelqu’un pour la paie, et une autre personne pour les impôts ;',
        'payer un cabinet externe pour s’en charger.',
      ]),
      p('Dans tous les cas, vous payez.'),
      h2('Le vrai problème : vous ne pouvez rien vérifier'),
      p('Confier sa paie ou ses déclarations à un prestataire est un choix raisonnable. Mais si vous n’avez aucun chiffre de votre côté, vous n’avez rien à lui opposer. Vous recevez un résultat, et vous l’acceptez.'),
      p('Avec vos propres données, la discussion change : vous pouvez comparer, poser une question précise et demander une correction.'),
      h2('Paramétrer une fois, calculer chaque mois'),
      p('Avec un ERP, ces éléments sont paramétrés au départ, puis calculés automatiquement. Chaque salarié a, au même endroit :'),
      ul([
        'sa grille de salaire ;',
        'son profil CNSS ;',
        'son assurance ;',
        'sa retraite CIMR.',
      ]),
      p('Le paramétrage doit être mis à jour quand un salaire ou une règle change, mais le calcul n’est plus à refaire à la main chaque mois.'),
      h2('Et la paie rejoint vos coûts'),
      p('Il y a un dernier avantage. Une paie calculée dans l’ERP est aussi un coût rattaché à vos projets et à vos services. C’est elle qui vous permet de savoir combien vous gagnez réellement, et pas seulement combien vous vendez.'),
      p('Chez Bento, nous regardons d’abord comment vous travaillez aujourd’hui, pendant un audit gratuit, avant de vous proposer un outil.'),
      p('**Vous voulez savoir ce que vous coûtent vos tâches répétitives ?** [Demandez votre audit gratuit.](https://bento212.com/audit)'),
      p('À lire aussi : [Vous savez combien vous vendez. Savez-vous combien vous gagnez ?](/blog/savoir-combien-vous-gagnez) · [« Où en est ma marchandise ? » : la question à laquelle votre PME doit savoir répondre](/blog/ou-en-est-ma-marchandise)'),
      block('cta', {
        product: 'bento212',
        title: 'Demandez votre audit gratuit',
        buttonLabel: 'Découvrir Bento',
      }),
    ),
  },
]

/** Who signs. Achraf: technology and AI. Youness: finance, processes and everything else. Copy from bento212.com.
 *  No photo yet: the blog shows initials until one is added in the admin. */
export const sampleAuthors = [
  {
    key: 'achraf',
    name: 'Achraf Ouajid',
    jobTitle: 'Co-fondateur · Ingénierie & produit',
    bio: 'Ingénieur logiciel full stack, expert en cybersécurité et en infrastructure cloud. Il a travaillé dans la fintech, la santé numérique et les médias. Dans ce carnet, il écrit sur la technologie et l’IA.',
  },
  {
    key: 'youness',
    name: 'Youness Nasrallah',
    jobTitle: 'Co-fondateur · Audit & solutions ERP',
    bio: 'Plus de 9 ans entre la finance et l’informatique : audit interne, contrôle de gestion, puis analyse métier ERP. Dans ce carnet, il écrit sur la finance, les processus et l’organisation.',
  },
] as const

const en = builders('ltr')
const ar = builders('rtl')

/** Shows the language links and hreflang working. Only loaded with SEED_TRANSLATIONS=1. */
export const sampleTranslations = {
  tableur: {
    en: {
      title: 'Spreadsheet or CRM: when is it time to switch?',
      excerpt:
        'Excel is plenty when you start out. Here are five concrete signs that your customer file has started costing you sales.',
      metaDescription:
        'Spreadsheet or CRM? Five concrete signs it is time to leave Excel behind, and how to switch without breaking anything in your business.',
      body: en.doc(
        en.p('Spreadsheets have a lot going for them: they are already installed, everyone can use them and they cost nothing. The real question is when they start holding you back.'),
        en.h2('Five signs it is time to switch'),
        en.ol([
          '**Several versions of the file exist.** Nobody knows which one is right.',
          '**You forget to follow up.** A quote sent ten days ago was never chased.',
          '**A resignation scares you.** When a salesperson leaves, their customers leave with them.',
          '**You cannot answer quickly.** “How many quotes this month?” takes an hour.',
          '**You retype everything.** The same customer goes into the quote, the invoice and the tracker.',
        ]),
        en.h2('How to switch without breaking anything'),
        en.ul(['Start small, with one team and one process.', 'Clean your file before importing it.', 'Keep Excel for a month while habits form.']),
      ),
    },
    ar: {
      title: 'جدول بيانات أم CRM: متى يحين وقت التغيير؟',
      excerpt: 'يكفي Excel تمامًا في البداية. إليك خمس علامات ملموسة تدل على أن ملف زبنائك بدأ يكلفك مبيعات.',
      metaDescription:
        'جدول بيانات أم CRM؟ خمس علامات ملموسة تدل على أن وقت مغادرة Excel قد حان، وكيف تنتقل دون أن تعطل عمل مقاولتك الصغيرة.',
      body: ar.doc(
        ar.p('لجداول البيانات مزايا كثيرة: فهي مثبتة مسبقًا، ويعرف الجميع استخدامها، ولا تكلف شيئًا. لكن السؤال الحقيقي هو: متى تبدأ في إعاقتك؟'),
        ar.h2('خمس علامات تدل على أن وقت التغيير قد حان'),
        ar.ol([
          '**توجد عدة نسخ من الملف.** ولا أحد يعرف أيها الصحيحة.',
          '**تنسى المتابعة.** عرض سعر أُرسل قبل عشرة أيام ولم يتابعه أحد.',
          '**تخشى رحيل موظف.** حين يغادر مندوب المبيعات، يغادر زبناؤه معه.',
          '**لا تستطيع الإجابة بسرعة.** «كم عرض سعر هذا الشهر؟» يتطلب ساعة من العمل.',
          '**تعيد إدخال البيانات.** الزبون نفسه يُكتب في العرض والفاتورة وملف المتابعة.',
        ]),
        ar.h2('كيف تنتقل دون تعطيل عملك'),
        ar.ul(['ابدأ صغيرًا، بفريق واحد وعملية واحدة.', 'نظّف ملفك قبل استيراده.', 'احتفظ بـ Excel لمدة شهر حتى تترسخ العادات الجديدة.']),
      ),
    },
  },
}

export const sampleCategories = [
  { key: 'clients', tone: 'clay', order: 10, fr: 'Clients', en: 'Customers', ar: 'الزبناء', description: 'Trouver, suivre et garder vos clients, avec ou sans CRM.' },
  { key: 'facturation', tone: 'copper', order: 20, fr: 'Facturation', en: 'Invoicing', ar: 'الفوترة', description: 'Des factures justes et envoyées à temps, sans ressaisie.' },
  { key: 'tresorerie', tone: 'green', order: 30, fr: 'Trésorerie', en: 'Cash flow', ar: 'الخزينة', description: 'Se faire payer à l’heure et voir venir les mois difficiles.' },
  { key: 'pilotage', tone: 'violet', order: 40, fr: 'Pilotage', en: 'Running the business', ar: 'التسيير', description: 'Les chiffres et les habitudes qui aident à décider.' },
  { key: 'marketing', tone: 'ochre', order: 50, fr: 'WhatsApp et marketing', en: 'WhatsApp and marketing', ar: 'واتساب والتسويق', description: 'Parler à vos clients là où ils vous lisent vraiment.' },
  { key: 'sante', tone: 'teal', order: 60, fr: 'Santé', en: 'Healthcare', ar: 'الصحة', description: 'Pour les cabinets dentaires et d’orthodontie.' },
]

export const sampleCovers = [
  { key: 'clients', file: 'clients.mp4', poster: 'clients-poster.png', alt: 'Une fiche client claire posée sur un long tableur qui défile.', altEn: 'A clean customer record resting on a long scrolling spreadsheet.', altAr: 'بطاقة زبون واضحة فوق جدول بيانات طويل يتحرك.' },
  { key: 'facture', file: 'facture.mp4', poster: 'facture-poster.png', alt: 'Une facture sur laquelle un tampon vient marquer « Payée ».', altEn: 'An invoice being stamped as paid.', altAr: 'فاتورة يُختم عليها بعبارة «مؤداة».' },
  { key: 'relance', file: 'relance.mp4', poster: 'relance-poster.png', alt: 'Une conversation courtoise au sujet d’une facture, qui se termine par un règlement.', altEn: 'A polite conversation about an invoice that ends with a payment.', altAr: 'محادثة مهذبة حول فاتورة تنتهي بالأداء.' },
  { key: 'pilotage', file: 'pilotage.mp4', poster: 'pilotage-poster.png', alt: 'Cinq indicateurs de gestion présentés comme les lignes d’un registre.', altEn: 'Five business figures shown like the rows of a ledger.', altAr: 'خمسة مؤشرات تسيير معروضة كأسطر في سجل.' },
  { key: 'cabinet', file: 'cabinet.png', alt: 'Un planning hebdomadaire de cabinet, avec des créneaux pleins, libres et annulés.', altEn: 'A weekly clinic schedule with full, free and cancelled slots.', altAr: 'جدول أسبوعي لعيادة، فيه مواعيد ممتلئة وفارغة وملغاة.' },
  { key: 'contacts', file: 'contacts.png', alt: 'Une liste de conversations clients bien rangée.', altEn: 'A tidy list of customer conversations.', altAr: 'قائمة مرتبة لمحادثات الزبناء.' },
  { key: 'odoo', file: 'odoo.png', alt: 'Deux listes de besoins côte à côte : Community en couvre une partie, Enterprise les couvre tous.', altEn: 'Two lists of needs side by side: Community covers some of them, Enterprise covers all of them.', altAr: 'قائمتان من الاحتياجات جنبًا إلى جنب: Community تغطي جزءًا منها، وEnterprise تغطيها كلها.' },
] as const
