// Page publique exigée par Google pour publier l'application (écran d'autorisation).
const PAGE = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Règles de confidentialité – MitchBI</title>
<style>body{font:17px/1.6 system-ui,sans-serif;max-width:42rem;margin:0 auto;padding:2rem 1.25rem;color:#1f2937;background:#fff}h1{font-size:1.6rem;line-height:1.25}h2{font-size:1.1rem;margin:1.6rem 0 .2rem}p{margin:.2rem 0}</style>
</head>
<body>
<h1>Règles de confidentialité – MitchBI</h1>
<p>MitchBI est un ensemble d'outils personnels, réservé à son propriétaire. Il n'est pas offert au public.</p>
<h2>Accès à Google</h2>
<p>Avec l'autorisation du propriétaire, les outils se connectent à son compte Google pour commander sa maison, connaître l'état de ses appareils et consulter ses propres données.</p>
<h2>Conservation</h2>
<p>Les accès et les données sont gardés sur les appareils du propriétaire et dans ses comptes infonuagiques. Ses questions à l'assistant sont traitées par Claude (Anthropic) pour obtenir une réponse.</p>
<h2>Partage</h2>
<p>Aucune donnée n'est vendue ni utilisée pour de la publicité.</p>
<h2>Retrait</h2>
<p>L'accès peut être retiré en tout temps dans les paramètres de sécurité du compte Google.</p>
<h2>Contact</h2>
<p>L'adresse d'assistance affichée sur la page d'autorisation de Google.</p>
</body>
</html>`;

module.exports = (req, res) => res.type('html').send(PAGE);
