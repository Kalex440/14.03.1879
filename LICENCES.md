# Licences des éléments tiers

| Élément | Dossier | Licence |
|---|---|---|
| Police Fredoka | `polices/` | SIL Open Font License 1.1 |
| Police Nunito | `polices/` | SIL Open Font License 1.1 |
| Police Lora | `polices/` | SIL Open Font License 1.1 |
| Marked (affichage du Markdown) | `outils/marked.js` | MIT |
| KaTeX (formules) et ses polices | `outils/katex/` | MIT |
| Papangue, atome (dessins SVG) | `outils/papangue.js`, `index.html`, `app.js` | Dessins originaux du site |
| Décors des matières | `themes/` | Dessins originaux du site |
| pdf.js (lecture des PDF, Mozilla) | `outils/pdfjs/` (licence dans `LICENSE`) | Apache 2.0 |
| PeerJS (connexion entre navigateurs) | `outils/peerjs/` (licence dans `LICENSE`) | MIT |
| Profs animaux de la classe virtuelle | `classe/profs.js` | Dessins originaux du site |
| Icônes des matières | emojis du système | affichés par l'appareil, aucun fichier |

Aucun de ces éléments n'est chargé depuis un service extérieur. Exception : la partie « La nature et la justice » (dossier `nature-justice/`, reprise du site 25.05.1976) charge PeerJS (MIT) depuis unpkg.com, uniquement quand un élève lance « Jouer entre amis » ; la classe virtuelle (`classe/`) utilise une copie de ce module hébergée sur le site (`outils/peerjs/`). Ses images animées (`nature-justice/gif/`) viennent du site 25.05.1976 : origine à confirmer par Kendji.
- Décor « village cosy » (dossier cosy/ et themes/ : plage tropicale, petits habitants ronds, mascotte Ti Tangue, motifs, feuilles) : dessins originaux créés pour ce site, aucun élément repris d'un jeu vidéo.
- Podcasts « Le Journal des Révisions » (contenu/<matière>/podcasts/*.mp3 et leur texte .txt) : textes écrits pour ce site à partir des cours ; voix de synthèse Piper `fr_FR-siwis-medium` (rhasspy/piper, jeu de données SIWIS, licence CC BY 4.0, attribution : SIWIS French Speech Synthesis Database, Piper/rhasspy) ; jingle synthétisé pour ce site.
- Voix de Ti Kamé pour « Écouter » (contenu/voix/*.mp3, une phrase de cours par fichier, nommé par son empreinte) : même voix Piper `fr_FR-siwis-medium` (CC BY 4.0).
