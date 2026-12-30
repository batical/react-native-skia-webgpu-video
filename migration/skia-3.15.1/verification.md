# Pixel 8a · Skia 3.15.0 contre 3.15.1

**30 décembre 2026 · Android 17 · Release arm64 · WebGPU 0.30.0**
Comparaison entre la bibliothèque 0.3.1 et la candidate 0.3.2. [Mesures par essai et statuts](pixel-8a.csv).

**La cadence vidéo change peu.** À 60 Hz, avec 500 barres superposées, on gagne 0,83 image/s sur la source 4K60 et on perd 0,50 image/s en 1080p60. Les gains du moteur de rendu React ne se traduisent pas par une accélération générale de la vidéo. Garder la 0.3.1 comme référence de production tant que les échecs de lecture ne sont pas expliqués.

## Lecture

Médianes de trois passages de six secondes. Les FPS correspondent au nombre d’images vidéo distinctes dessinées divisé par six, démarrage compris. La taille indiquée est celle du média source. La surface d’aperçu fait 320 × 180. Ces compteurs ne vérifient pas la présentation physique de chaque image par Android. Le p95 est le délai sous lequel se situent 95 % des intervalles entre deux images distinctes après 0,5 s de chauffe. Un délai plus court indique une cadence plus régulière.

| Source et écran | FPS 0.3.1 | FPS 0.3.2 | p95 avant → après (ms) |
| --- | ---: | ---: | ---: |
| 1080p30 H.264 · 60 Hz | 29,83 | 29,83 | 37,74 → 37,20 |
| 1080p60 HEVC · 60 Hz | 59,00 | 59,00 | 21,78 → 21,38 |
| 1080p60 HEVC + 500 barres · 60 Hz | 59,33 | 58,83 | 21,38 → 20,44 |
| 4K30 H.264 · 60 Hz | 29,67 | 29,83 | 36,07 → 36,46 |
| 4K60 HEVC · 60 Hz | 58,83 | 58,83 | 20,02 → 19,96 |
| 4K60 HEVC + 500 barres · 60 Hz | 58,17 | 59,00 | 21,40 → 19,61 |
| 4K30 H.264 · 120 Hz | 30,00 | 30,00 | 35,36 → 35,39 |
| 4K60 HEVC · 120 Hz | 59,67 | 59,50 | 21,02 → 20,09 |
| 4K60 HEVC + 500 barres · 120 Hz | 59,67 | 59,67 | 21,32 → 20,14 |

Les tests à 60 images/s sans relecture des pixels exigent au moins 358 images distinctes sur 360. À 60 Hz, aucune des deux versions n’atteint ce seuil sur ces séries. Les 500 barres sont recréées à chaque mise à jour, dont 50 changent de hauteur. Ce scénario synthétique ne reproduit pas tout l’éditeur Frameburn.

Sur la source 4K60 avec les barres, les mises à jour React passent de 31,8 à 40,2 par seconde à 60 Hz et de 45,2 à 56,9 à 120 Hz. À 120 Hz, désactiver notre `PreviewFrameRateVote` donne également 59,67 FPS sur 3.15.1, avec un p95 de 22,45 ms contre 20,14 ms avec le vote. Le mécanisme reste actif dans la bibliothèque. Le réglage initial du téléphone a été restauré.

## Durée de l’export

Médiane de trois essais par version sauf indication contraire. Durée de l’appel à `exportVideoComposition()`, hors relecture et contrôle du fichier. Un écart négatif indique un export plus rapide avec la 0.3.2. Dans le profil `full`, la valeur correspond à `encodeMs`. Le profil `sync` la nomme `exportMs` et vérifie aussi les numéros d’image. Les mires et les vidéos ordinaires sont des charges distinctes.

| Entrée → sortie | Durée du clip | 0.3.1 | 0.3.2 | Écart |
| --- | ---: | ---: | ---: | ---: |
| 1080p30 → 1920 × 1080 H.264 | 6 s | 2,311 s | 2,293 s | −0,8 % |
| 1080p30 → 1920 × 1080 HEVC | 6 s | 2,268 s | 2,320 s | +2,3 % |
| Portrait → 1080 × 1920 H.264 | 6 s | 2,324 s | 2,278 s | −2,0 % |
| Portrait → 1080 × 1920 HEVC | 6 s | 2,282 s | 2,178 s | −4,6 % |
| Mire 1080p60 → 1080p30 H.264 | 6 s | 2,982 s | 3,102 s | +4,0 % |
| Mire 1080p60 → 1080p60 H.264 | 6 s | 4,343 s | 4,242 s | −2,3 % |
| Mire 4K30 H.264 → 1080p30 H.264 | 3 s | 1,861 s | 1,808 s | −2,8 % |
| Mire 4K60 HEVC → 1080p30 H.264 | 3 s | 1,969 s | 2,062 s | +4,7 % |
| Mire 4K30 HEVC → 4K30 H.264 | 3 s | 2,906 s | 2,927 s | +0,7 % |
| Mire 4K60 HEVC → 4K60 H.264 | 3 s | 3,170 s | 3,163 s | −0,2 % |
| Huit clips 4K successifs → 1080 × 1080, un essai | 12 s | 6,995 s | 6,974 s | −0,3 % |
| Trois clips 4K simultanés → 1080 × 1080 H.264, essais isolés | 5 s | 3,491 s | 3,492 s | +0,03 % |
| 4K30 → 3840 × 2160 H.264 | 30 s | 22,998 s | 23,013 s | +0,07 % |
| 4K30 → 3840 × 2160 HEVC | 30 s | 22,484 s | 22,172 s | −1,39 % |

Pour les 900 images des exports 4K longs, le débit reste à 39,1 images/s en H.264 et passe de 40,0 à 40,6 en HEVC. Chaque médiane combine le passage complet et deux reprises ciblées. Les 24 exports Full HD ordinaires en paysage et portrait à 30 images/s et 12 Mbit/s ont réussi, ainsi que les 12 exports des mires 1080p avec contrôle des images après décodage.

## Mémoire Android

Pics échantillonnés en Mio (1 048 576 octets) pour le processus de l’application. Le PSS répartit la mémoire partagée entre les processus. Les compteurs Android peuvent inclure des allocations graphiques absentes du RSS. Ils ne mesurent pas toute la mémoire GPU. Les pics peuvent inclure les opérations précédentes du même processus et manquer des pointes très brèves.

| Charge et série | PSS max 0.3.1 | PSS max 0.3.2 |
| --- | ---: | ---: |
| Lecture 1080p30 H.264, full | 257,9 | 251,4 |
| Lecture 4K30 H.264, full | 395,0 | 390,1 |
| 12 exports Full HD de 6 s par version | 388,6 | 390,6 |
| Export 4K H.264 de 30 s, full | 1 094,5 | 1 088,5 |
| Export 4K HEVC de 30 s, full | 1 082,8 | 1 088,3 |
| Trois clips 4K simultanés, trois essais isolés | 701,7 | 702,3 |
| Huit clips 4K chargés à la demande, full | 633,3 | 648,0 |
| Huit clips 4K préchargés, deux reprises | 1 252,4 | 1 255,6 |
| 300 exports consécutifs, soak | 461,9 | 467,7 |

Dans la suite complète, le pic sur trois clips simultanés passe de 800,0 à 1 170,3 Mio. Le maximum de la candidate est déjà présent au premier échantillon, juste après l’échec du préchargement de huit clips. Les trois reprises isolées par version ne reproduisent pas cet écart. L’ordre des opérations mérite donc un contrôle spécifique.

**Endurance.** Les 600 exports ont réussi. Pour chaque version, le même processus a exécuté trois blocs de 100 exports, soit 102 en 640 × 360, 99 en 720 × 1280 et 99 en 1920 × 1080.

| Mesure en Mio | 0.3.1 | 0.3.2 |
| --- | ---: | ---: |
| PSS après 100 exports | 207,3 | 206,2 |
| PSS après 200 exports | 207,7 | 216,6 |
| PSS après 300 exports | 216,2 | 215,0 |
| RSS maximal | 335,5 | 339,3 |
| Réservations internes maximales | 17,4 | 17,4 |

Les compteurs internes reviennent à zéro ressource et zéro octet réservé à la fin de chaque bloc. Aucune accumulation importante n’apparaît sur cette durée. Une fuite lente reste possible.

## Fiabilité et limites

| Plan initial | 0.3.1 | 0.3.2 |
| --- | ---: | ---: |
| full | 59 réussis, 4 échecs, 4 ignorés | 59 réussis, 4 échecs, 4 ignorés |
| smoke | 5/5 | 4/5 |
| interop, relecture des pixels GPU | réussi | réussi |
| sync, aperçus stricts | 9/26 | 6/26 |
| sync, exports | 15/16 | 16/16 |
| sync, couleurs | 2/2 | 2/2 |
| sync, rendus | 7/14 | 7/14 |

- Les deux versions dépassent les délais sur `seek-while-playing` et `long-montage-120-clips`. Le scénario `missing-file` reçoit une exception d’entrée-sortie inattendue. Les quatre cas ignorés concernent une LUT optionnelle et trois tests Core ML.
- Le quatrième échec de la suite complète concerne le fondu enchaîné avec préchargement en 0.3.1 et `4k-x8-eager` en 0.3.2. Ce dernier réussit les deux reprises sur chaque version. Dans le test court de la candidate, la lecture de `4k-x8-lazy-maxLongSide1280` échoue alors qu’elle réussit dans les deux suites complètes.
- Sur trois passages ciblés incluant le premier, `preview-30-split` (import et dessin séparés) passe de 2/3 réussites à 0/3. Les cas `preview-24` et `preview-30-rgba` passent chacun de 3/3 à 1/3. L’aperçu 4K30 H.264 passe de 2/3 à 1/3, le HEVC de 2/3 à 3/3. Les variations ne permettent pas d’attribuer tous les échecs à Skia.
- Le décalage d’une image sur `export-cut` en 0.3.1 disparaît aux deux reprises. Les écarts de rendu YUV/RGBA persistent sur les deux versions.

Le comparateur standard signale des échecs, notamment sur certains seuils mémoire. Une seule suite complète par version et trois essais sur les cas ciblés ne suffisent pas à établir un avantage statistique. La collecte externe ADB n’était active qu’en fin du premier passage sync de la 0.3.1, puis pendant celui de la candidate et les reprises. Le tableau mémoire utilise les relevés internes. Les essais portent sur un seul Pixel 8a. L’iPhone était indisponible.

**Décision proposée.** Conserver la 0.3.1 en production et examiner en priorité les pertes d’images de `preview-30-split` avant de publier la candidate.
