/* Illustrations origami (style du logo) */
const ORI={"bateau": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"25,58 50,16 50,58\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,16 75,58 50,58\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"25,58 75,58 75,82 25,82\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"8,58 25,58 25,82\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"92,58 75,58 75,82\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "avion": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,10 12,78 44,68\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,10 88,78 56,68\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,10 44,68 50,90\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,10 56,68 50,90\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "cocotte": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"16,16 50,16 50,50\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"16,16 16,50 50,50\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,16 84,16 50,50\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"84,16 84,50 50,50\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"84,84 84,50 50,50\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"84,84 50,84 50,50\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"16,84 50,84 50,50\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"16,84 16,50 50,50\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "papillon": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,46 12,14 18,54\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,46 88,14 82,54\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 18,56 30,86\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 82,56 70,86\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,26 54,50 50,82 46,50\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"28\" x2=\"42\" y2=\"14\" stroke=\"#2f4161\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"28\" x2=\"58\" y2=\"14\" stroke=\"#2f4161\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></svg>", "grue": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,52 18,12 42,60\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 82,12 58,60\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"30,64 50,52 50,74\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"70,64 50,52 50,74\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"32,64 12,38 38,67\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"12,38 5,46 16,43\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"68,64 92,42 62,67\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "poisson": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"10,50 46,26 68,50\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"10,50 46,74 68,50\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"68,50 92,28 82,50\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"68,50 92,72 82,50\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"28\" cy=\"46\" r=\"3.2\" fill=\"#2f4161\"/></svg>", "moulin": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50.0,50.0 50.0,10.0 86.0,14.0\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50.0,50.0 90.0,50.0 86.0,86.0\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50.0,50.0 50.0,90.0 14.0,86.0\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50.0,50.0 10.0,50.0 14.0,14.0\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"4\" fill=\"#2f4161\"/></svg>", "maison": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"10,48 50,12 50,48\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,12 90,48 50,48\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"20,48 50,48 50,88 20,88\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,48 80,48 80,88 50,88\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"42,66 58,66 58,88 42,88\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "etoile": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,52 40.0,38.2 50.0,10.0\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 50.0,10.0 60.0,38.2\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 60.0,38.2 89.9,39.0\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 89.9,39.0 66.2,57.3\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 66.2,57.3 74.7,86.0\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 74.7,86.0 50.0,69.0\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 50.0,69.0 25.3,86.0\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 25.3,86.0 33.8,57.3\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 33.8,57.3 10.1,39.0\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,52 10.1,39.0 40.0,38.2\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "tulipe": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"22,18 40,34 50,62 28,54\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"40,34 50,12 60,34 50,62\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"60,34 78,18 72,54 50,62\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,92 50,66 74,60\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,92 50,70 30,72\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"62\" x2=\"50\" y2=\"92\" stroke=\"#c4520f\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "coeur": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"12,30 28,16 50,28 50,46\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"12,30 50,46 50,88 12,46\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"88,30 72,16 50,28 50,46\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"88,30 50,46 50,88 88,46\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "chat": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"16,38 24,10 44,38\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"84,38 76,10 56,38\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"16,38 50,38 50,86 22,70\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"84,38 50,38 50,86 78,70\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"36,62 64,62 50,86\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"36\" cy=\"50\" r=\"4.2\" fill=\"#2f4161\"/><circle cx=\"64\" cy=\"50\" r=\"4.2\" fill=\"#2f4161\"/><path d=\"M46 64 h8 l-4 5 z\" fill=\"#2f4161\"/><line x1=\"30\" y1=\"70\" x2=\"10\" y2=\"66\" stroke=\"#2f4161\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"74\" x2=\"12\" y2=\"78\" stroke=\"#2f4161\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"70\" x2=\"90\" y2=\"66\" stroke=\"#2f4161\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"74\" x2=\"88\" y2=\"78\" stroke=\"#2f4161\" stroke-width=\"1.6\"/></svg>", "fusee": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,6 38,32 50,32\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,6 62,32 50,32\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"38,32 50,32 50,72 38,72\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,32 62,32 62,72 50,72\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"38,50 22,80 38,72\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"62,50 78,80 62,72\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"42,74 58,74 50,94\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"46\" r=\"6\" fill=\"#d6e7fa\" stroke=\"#2f4161\" stroke-width=\"2.4\"/></svg>", "lotus": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,14 40,52 50,66\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,14 60,52 50,66\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"40,52 14,30 30,68 50,66\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"60,52 86,30 70,68 50,66\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"30,68 6,58 24,80 50,78\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"70,68 94,58 76,80 50,78\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"24,80 76,80 66,90 34,90\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "cygne": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"34,60 90,40 72,74\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"34,60 72,74 44,86\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"34,60 22,16 42,58\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"22,16 10,24 24,22\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"12,62 34,60 44,86\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"23\" cy=\"21\" r=\"3.2\" fill=\"#2f4161\"/></svg>", "grenouille": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,26 74,56 50,80\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,26 26,56 50,80\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"28,52 10,34 34,46\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"72,52 90,34 66,46\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"30,62 8,86 42,76\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"70,62 92,86 58,76\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"42\" cy=\"32\" r=\"4.2\" fill=\"#2f4161\"/><circle cx=\"58\" cy=\"32\" r=\"4.2\" fill=\"#2f4161\"/></svg>", "chapeau": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"12,70 50,14 50,70\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"50,14 88,70 50,70\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"30,44 50,14 50,44\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"8,70 92,70 86,86 14,86\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>", "couronne": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"18,62 12,22 38,62\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"38,62 50,16 62,62\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"62,62 88,22 82,62\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"18,62 82,62 82,84 18,84\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"73\" r=\"4\" fill=\"#fff\"/><circle cx=\"50\" cy=\"73\" r=\"4\" fill=\"#fff\"/><circle cx=\"70\" cy=\"73\" r=\"4\" fill=\"#fff\"/></svg>", "enveloppe": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"12,26 50,56 12,80\" fill=\"#f6a04d\" stroke=\"#f6a04d\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"88,26 50,56 88,80\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"12,80 50,50 88,80\" fill=\"#c4520f\" stroke=\"#c4520f\" stroke-width=\".6\" stroke-linejoin=\"round\"/><polygon points=\"12,26 88,26 50,58\" fill=\"#ffffff\" stroke=\"#ffffff\" stroke-width=\".6\" stroke-linejoin=\"round\"/></svg>"};
const oi=(k,c="")=>`<span class="ori ${c}">${ORI[k]||""}</span>`;

/* Illustrations origami de l'accueil (style papier, variante E3) */
const OR2={"CM1": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"6,34 36,38 50,46\" fill=\"#dc4a3d\" stroke=\"#dc4a3d\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"94,34 64,38 50,46\" fill=\"#b0332a\" stroke=\"#b0332a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"6,34 50,46 24,78\" fill=\"#ff9e93\" stroke=\"#ff9e93\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"94,34 50,46 76,78\" fill=\"#ffd1cc\" stroke=\"#ffd1cc\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"24,78 50,46 76,78\" fill=\"#f76d5f\" stroke=\"#f76d5f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"36,38 50,12 50,46\" fill=\"#ffd1cc\" stroke=\"#ffd1cc\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,12 64,38 50,46\" fill=\"#ff9e93\" stroke=\"#ff9e93\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "c": "#f76d5f", "d": "#b0332a"}, "CM2": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"50,10 16,46 28,62\" fill=\"#f7913a\" stroke=\"#f7913a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,10 84,46 72,62\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,10 28,62 50,62\" fill=\"#ffb46b\" stroke=\"#ffb46b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,10 50,62 72,62\" fill=\"#ffd9b0\" stroke=\"#ffd9b0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"18,28 25,20 32,30 26,38\" fill=\"#ffb46b\" stroke=\"#ffb46b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"82,28 75,20 68,30 74,38\" fill=\"#ffd9b0\" stroke=\"#ffd9b0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"18,62 82,62 86,72 14,72\" fill=\"#f7913a\" stroke=\"#f7913a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"14,72 86,72 92,80 8,80\" fill=\"#e2701b\" stroke=\"#e2701b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"14,72 2,84 28,84\" fill=\"#ffb46b\" stroke=\"#ffb46b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"86,72 98,84 72,84\" fill=\"#ffd9b0\" stroke=\"#ffd9b0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,62 14,54 20,68\" fill=\"#ffd9b0\" stroke=\"#ffd9b0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"72,62 86,54 80,68\" fill=\"#ffb46b\" stroke=\"#ffb46b\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"#1f2a3a\"/><circle cx=\"76\" cy=\"28\" r=\"3\" fill=\"#1f2a3a\"/></svg>", "c": "#f7913a", "d": "#b65413"}, "6e": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"24,54 30,16 32,50\" fill=\"#ec8a22\" stroke=\"#ec8a22\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"32,50 30,16 44,18 46,46\" fill=\"#ffe680\" stroke=\"#ffe680\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,4 44,6 44,18 30,18\" fill=\"#ffcd4d\" stroke=\"#ffcd4d\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,6 12,12 29,14\" fill=\"#c96b1a\" stroke=\"#c96b1a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,50 86,38 62,62\" fill=\"#ffcd4d\" stroke=\"#ffcd4d\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,50 62,62 38,80\" fill=\"#f9aa35\" stroke=\"#f9aa35\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"62,62 86,38 80,80\" fill=\"#ffe680\" stroke=\"#ffe680\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"38,80 62,62 80,80\" fill=\"#ec8a22\" stroke=\"#ec8a22\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"86,38 98,26 92,52\" fill=\"#f9aa35\" stroke=\"#f9aa35\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"58,80 62,94 68,80\" fill=\"#c96b1a\" stroke=\"#c96b1a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,96 64,96 62,90\" fill=\"#c96b1a\" stroke=\"#c96b1a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"11\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#f9aa35", "d": "#c96b1a"}, "5e": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"52,28 56,6 70,30\" fill=\"#7cc6f2\" stroke=\"#7cc6f2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"52,72 56,94 70,70\" fill=\"#47a6e0\" stroke=\"#47a6e0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"22,50 60,26 48,50\" fill=\"#b3e0fb\" stroke=\"#b3e0fb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"60,26 94,50 48,50\" fill=\"#e0f3ff\" stroke=\"#e0f3ff\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"22,50 48,50 60,74\" fill=\"#47a6e0\" stroke=\"#47a6e0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"48,50 94,50 60,74\" fill=\"#7cc6f2\" stroke=\"#7cc6f2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"4,28 22,50 13,50\" fill=\"#b3e0fb\" stroke=\"#b3e0fb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"4,72 22,50 13,50\" fill=\"#47a6e0\" stroke=\"#47a6e0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"82\" cy=\"46\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#7cc6f2", "d": "#2b82bd"}, "4e": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"24,30 18,8 40,30\" fill=\"#7090e2\" stroke=\"#7090e2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"76,30 82,8 60,30\" fill=\"#4868c8\" stroke=\"#4868c8\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"24,30 76,30 72,54 28,54\" fill=\"#d6e2ff\" stroke=\"#d6e2ff\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"20,52 36,56 32,90 16,72\" fill=\"#4868c8\" stroke=\"#4868c8\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"80,52 64,56 68,90 84,72\" fill=\"#7090e2\" stroke=\"#7090e2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"36,56 64,56 70,80 50,94 30,80\" fill=\"#a3b8f5\" stroke=\"#a3b8f5\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,66 50,74 60,66 60,70 50,78 40,70\" fill=\"#7090e2\" stroke=\"#7090e2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"46,46 54,46 50,56\" fill=\"#2f479c\" stroke=\"#2f479c\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"42\" r=\"8\" fill=\"#fff\"/><circle cx=\"62\" cy=\"42\" r=\"8\" fill=\"#fff\"/><circle cx=\"38\" cy=\"42\" r=\"3.6\" fill=\"#1f2a3a\"/><circle cx=\"62\" cy=\"42\" r=\"3.6\" fill=\"#1f2a3a\"/></svg>", "c": "#7090e2", "d": "#2f479c"}, "3e": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"36,58 10,8 52,50\" fill=\"#cfb0fb\" stroke=\"#cfb0fb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"36,58 10,8 30,56\" fill=\"#8c62d6\" stroke=\"#8c62d6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"52,50 78,2 66,58\" fill=\"#ecdcff\" stroke=\"#ecdcff\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"66,58 78,2 72,60\" fill=\"#ae86ef\" stroke=\"#ae86ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,58 52,50 50,76\" fill=\"#ae86ef\" stroke=\"#ae86ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"52,50 72,58 50,76\" fill=\"#cfb0fb\" stroke=\"#cfb0fb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,58 50,76 38,68\" fill=\"#8c62d6\" stroke=\"#8c62d6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"26,60 6,26 42,64\" fill=\"#ae86ef\" stroke=\"#ae86ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"6,26 0,38 15,32\" fill=\"#6c45b0\" stroke=\"#6c45b0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"66,56 98,30 70,68\" fill=\"#8c62d6\" stroke=\"#8c62d6\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "c": "#ae86ef", "d": "#6c45b0"}, "segpa5": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"36,24 66,24 60,62 42,56\" fill=\"#86e3d8\" stroke=\"#86e3d8\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"66,24 84,24 94,46 60,62\" fill=\"#c8f4ef\" stroke=\"#c8f4ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"60,62 94,46 84,80 64,80\" fill=\"#45c9bb\" stroke=\"#45c9bb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"42,56 60,62 64,80 48,80\" fill=\"#23a598\" stroke=\"#23a598\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"94,46 99,62 96,47\" fill=\"#137c73\" stroke=\"#137c73\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"48,78 52,96 60,96 60,78\" fill=\"#137c73\" stroke=\"#137c73\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"74,78 76,96 82,96 84,76\" fill=\"#23a598\" stroke=\"#23a598\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"14,30 28,24 28,60 20,58\" fill=\"#45c9bb\" stroke=\"#45c9bb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,22 46,22 44,58 28,60\" fill=\"#c8f4ef\" stroke=\"#c8f4ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"14,30 4,62 10,66 20,42\" fill=\"#23a598\" stroke=\"#23a598\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"36\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#45c9bb", "d": "#137c73"}, "brevet": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"30,8 52,8 54,20 40,22 30,16\" fill=\"#97e4ea\" stroke=\"#97e4ea\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"24,16 40,22 28,24\" fill=\"#52c7d3\" stroke=\"#52c7d3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,22 54,20 62,40 50,44\" fill=\"#d6f7f9\" stroke=\"#d6f7f9\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,44 62,40 98,46 70,56\" fill=\"#97e4ea\" stroke=\"#97e4ea\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"70,56 98,46 80,54\" fill=\"#2a9fb0\" stroke=\"#2a9fb0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,44 70,56 66,74 52,70\" fill=\"#52c7d3\" stroke=\"#52c7d3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,46 38,54 46,56\" fill=\"#2a9fb0\" stroke=\"#2a9fb0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"54,70 54,94 64,94 66,74\" fill=\"#18788a\" stroke=\"#18788a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"64,68 74,94 84,94 72,58\" fill=\"#2a9fb0\" stroke=\"#2a9fb0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"13\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#52c7d3", "d": "#18788a"}, "add": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"4,46 96,18 44,58\" fill=\"#c8f4ef\" stroke=\"#c8f4ef\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"4,46 44,58 40,64\" fill=\"#86e3d8\" stroke=\"#86e3d8\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"44,58 96,18 56,78\" fill=\"#45c9bb\" stroke=\"#45c9bb\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"44,58 56,78 48,66\" fill=\"#23a598\" stroke=\"#23a598\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "c": "#45c9bb", "d": "#137c73"}, "custom": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"6,58 40,30 50,54\" fill=\"#97e4ea\" stroke=\"#97e4ea\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,30 84,44 50,54\" fill=\"#d6f7f9\" stroke=\"#d6f7f9\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"6,58 50,54 24,74\" fill=\"#52c7d3\" stroke=\"#52c7d3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 84,44 70,70\" fill=\"#2a9fb0\" stroke=\"#2a9fb0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"24,74 50,54 70,70\" fill=\"#52c7d3\" stroke=\"#52c7d3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"84,44 98,22 90,46\" fill=\"#2a9fb0\" stroke=\"#2a9fb0\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"84,44 99,60 90,50\" fill=\"#18788a\" stroke=\"#18788a\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"76\" cy=\"48\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#52c7d3", "d": "#18788a"}, "chrono": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"44,54 68,4 60,42\" fill=\"#f9ab68\" stroke=\"#f9ab68\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"44,54 52,14 68,4\" fill=\"#ffe8d2\" stroke=\"#ffe8d2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,60 60,40 66,54 40,72\" fill=\"#ffcb9c\" stroke=\"#ffcb9c\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"60,40 72,30 80,40 66,54\" fill=\"#ffe8d2\" stroke=\"#ffe8d2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"78,35 99,30 79,40\" fill=\"#bf6a25\" stroke=\"#bf6a25\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,60 8,84 40,72\" fill=\"#e68b3f\" stroke=\"#e68b3f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"30,60 4,70 34,66\" fill=\"#f9ab68\" stroke=\"#f9ab68\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"70\" cy=\"38\" r=\"3.4\" fill=\"#1f2a3a\"/></svg>", "c": "#f9ab68", "d": "#bf6a25"}, "colo": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"50,46 10,10 30,30\" fill=\"#ffe0d6\" stroke=\"#ffe0d6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,46 30,30 16,54\" fill=\"#ffb8a3\" stroke=\"#ffb8a3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,46 90,10 70,30\" fill=\"#ffb8a3\" stroke=\"#ffb8a3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,46 70,30 84,54\" fill=\"#fb8f74\" stroke=\"#fb8f74\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,52 16,58 28,72\" fill=\"#fb8f74\" stroke=\"#fb8f74\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,52 28,72 34,90\" fill=\"#e66a4f\" stroke=\"#e66a4f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,52 84,58 72,72\" fill=\"#e66a4f\" stroke=\"#e66a4f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,52 72,72 66,90\" fill=\"#bd4c35\" stroke=\"#bd4c35\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,24 54,50 50,86 46,50\" fill=\"#bd4c35\" stroke=\"#bd4c35\" stroke-width=\".5\" stroke-linejoin=\"round\"/><path d=\"M50 26 L43 12 M50 26 L57 12\" stroke=\"#1f2a3a\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>", "c": "#fb8f74", "d": "#bd4c35"}, "prog": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"50,26 72,38 50,50\" fill=\"#ffd9e6\" stroke=\"#ffd9e6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"72,38 72,62 50,50\" fill=\"#f9a9c6\" stroke=\"#f9a9c6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"72,62 50,74 50,50\" fill=\"#ef77a3\" stroke=\"#ef77a3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,74 28,62 50,50\" fill=\"#d34e82\" stroke=\"#d34e82\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,62 28,38 50,50\" fill=\"#ef77a3\" stroke=\"#ef77a3\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,38 50,26 50,50\" fill=\"#f9a9c6\" stroke=\"#f9a9c6\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"42,28 50,6 58,28\" fill=\"#d34e82\" stroke=\"#d34e82\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,38 10,30 24,46\" fill=\"#a83563\" stroke=\"#a83563\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"72,38 90,30 76,46\" fill=\"#a83563\" stroke=\"#a83563\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"28,62 10,72 26,56\" fill=\"#a83563\" stroke=\"#a83563\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"72,62 90,72 74,56\" fill=\"#a83563\" stroke=\"#a83563\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"46,74 50,90 54,74\" fill=\"#a83563\" stroke=\"#a83563\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"47\" cy=\"16\" r=\"1.8\" fill=\"#1f2a3a\"/><circle cx=\"53\" cy=\"16\" r=\"1.8\" fill=\"#1f2a3a\"/></svg>", "c": "#ef77a3", "d": "#a83563"}, "bilan": {"s": "<svg aria-hidden=\"true\" viewBox=\"0 0 100 100\"><polygon points=\"38,6 62,6 66,22 34,22\" fill=\"#e68b3f\" stroke=\"#e68b3f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"34,22 66,22 78,80 50,94 22,80\" fill=\"#bf6a25\" stroke=\"#bf6a25\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,30 60,30 66,78 50,90 34,78\" fill=\"#ffe8d2\" stroke=\"#ffe8d2\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"56,14 70,18 58,20\" fill=\"#f9ab68\" stroke=\"#f9ab68\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"22,40 10,70 28,62\" fill=\"#e68b3f\" stroke=\"#e68b3f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"78,40 90,70 72,62\" fill=\"#e68b3f\" stroke=\"#e68b3f\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,92 48,98 36,98\" fill=\"#f9ab68\" stroke=\"#f9ab68\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"60,92 52,98 64,98\" fill=\"#f9ab68\" stroke=\"#f9ab68\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"14\" r=\"3\" fill=\"#1f2a3a\"/><circle cx=\"56\" cy=\"14\" r=\"3\" fill=\"#1f2a3a\"/><circle cx=\"44\" cy=\"14\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"56\" cy=\"14\" r=\"2.6\" fill=\"#fff\"/></svg>", "c": "#f9ab68", "d": "#bf6a25"}};

/* Origamis des domaines (couleurs de la classe via --o0…--o4) */
const ORD={"N": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,50 50,8 86,14\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 50,8 64,30\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 92,50 86,86\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 92,50 70,64\" style=\"fill:var(--o4);stroke:var(--o4)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 50,92 14,86\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 50,92 36,70\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 8,50 14,14\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,50 8,50 30,36\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"4\" fill=\"#5a4128\"/></svg>", "G": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"8,48 50,10 50,48\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,10 92,48 50,48\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"18,48 50,48 50,90 18,90\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,48 82,48 82,90 50,90\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,64 56,64 56,90 40,90\" style=\"fill:var(--o4);stroke:var(--o4)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"64,22 74,22 74,36 64,30\" style=\"fill:var(--o4);stroke:var(--o4)\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "E": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,54 39.4,39.4 50.0,10.0\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 50.0,10.0 60.6,39.4\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 60.6,39.4 91.8,40.4\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 91.8,40.4 67.1,59.6\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 67.1,59.6 75.9,89.6\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 75.9,89.6 50.0,72.0\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 50.0,72.0 24.1,89.6\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 24.1,89.6 32.9,59.6\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 32.9,59.6 8.2,40.4\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,54 8.2,40.4 39.4,39.4\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "D": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"50,92 50,64 76,58\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"50,92 50,68 28,70\" style=\"fill:var(--o4);stroke:var(--o4)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"20,16 40,32 50,62 26,54\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,32 50,10 60,32 50,62\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"60,32 80,16 74,54 50,62\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "P": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"12,32 28,16 50,30 50,48\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"12,32 50,48 50,90 12,48\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"88,32 72,16 50,30 50,48\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"88,32 50,48 50,90 88,48\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "F": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"10,86 10,70 40,46 46,60\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"40,46 70,22 76,36 46,60\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"70,22 92,8 90,22 76,36\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"10,86 46,60 76,36 90,22 90,86\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/></svg>", "I": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><polygon points=\"14,40 22,8 44,36\" style=\"fill:var(--o3);stroke:var(--o3)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"86,40 78,8 56,36\" style=\"fill:var(--o4);stroke:var(--o4)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"14,40 50,34 50,88 22,72\" style=\"fill:var(--o1);stroke:var(--o1)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"86,40 50,34 50,88 78,72\" style=\"fill:var(--o2);stroke:var(--o2)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><polygon points=\"36,64 64,64 50,88\" style=\"fill:var(--o0);stroke:var(--o0)\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"54\" r=\"4\" fill=\"#1f2a3a\"/><circle cx=\"62\" cy=\"54\" r=\"4\" fill=\"#1f2a3a\"/><path d=\"M46 68 h8 l-4 5z\" fill=\"#1f2a3a\"/></svg>"};
const CPAL={"chrono":["#ffe8d2","#ffcb9c","#f9ab68","#e68b3f","#a8581c"],"colo":["#ffe0d6","#ffb8a3","#fb8f74","#e66a4f","#b0442e"],"prog":["#ffd9e6","#f9a9c6","#ef77a3","#d34e82","#a83563"],"bilan":["#ffe8d2","#ffcb9c","#f9ab68","#e68b3f","#a8581c"],"aide":["#ffd9b0","#ffb46b","#f7913a","#e2701b","#a84c10"],"prof":["#d6e2ff","#a3b8f5","#7090e2","#4868c8","#2f479c"],"SEGPA":["#c8f4ef","#86e3d8","#45c9bb","#23a598","#137c73"],"CM1": ["#ffd1cc", "#ff9e93", "#f76d5f", "#dc4a3d", "#b0332a"], "CM2": ["#ffd9b0", "#ffb46b", "#f7913a", "#e2701b", "#b65413"], "6e": ["#ffe680", "#ffcd4d", "#f9aa35", "#ec8a22", "#c96b1a"], "5e": ["#e0f3ff", "#b3e0fb", "#7cc6f2", "#47a6e0", "#2b82bd"], "4e": ["#d6e2ff", "#a3b8f5", "#7090e2", "#4868c8", "#2f479c"], "3e": ["#ecdcff", "#cfb0fb", "#ae86ef", "#8c62d6", "#6c45b0"]};

"use strict";
/* ================= Math&Malin — cœur de l'application ================= */
const APP_VERSION="1.0";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const fmtN=x=>{const r=Math.round(x*100)/100;return String(r).replace(".",",")};
const PSEUDOS=Array.from({length:15},(_,i)=>"eleve"+String(i+1).padStart(2,"0"));

/* ---------- logo : le renard malin ---------- */
const FOX=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 10 L38 34 L20 50 Z" fill="#c4520f"/><path d="M88 10 L80 50 L62 34 Z" fill="#c4520f"/><path d="M20 50 L38 34 L50 44 Z" fill="#f08a2c"/><path d="M80 50 L62 34 L50 44 Z" fill="#e2701b"/><path d="M38 34 L62 34 L50 44 Z" fill="#f6a04d"/><path d="M20 50 L50 44 L50 70 Z" fill="#e2701b"/><path d="M80 50 L50 44 L50 70 Z" fill="#c4520f"/><path d="M20 50 L50 70 L50 92 Z" fill="#fff"/><path d="M80 50 L50 92 L50 70 Z" fill="#e8ecf2"/><circle cx="37" cy="53" r="3.6" fill="#1f2a3a"/><circle cx="63" cy="53" r="3.6" fill="#1f2a3a"/><circle cx="50" cy="88" r="4.5" fill="#1f2a3a"/></svg>`;

/* ---------- données des élèves (sur l'appareil) ---------- */
const Store={
 who(){try{return localStorage.getItem("mm_who")||""}catch(e){return ""}},
 setWho(p){try{localStorage.setItem("mm_who",p)}catch(e){}},
 load(p){try{return JSON.parse(localStorage.getItem("mm_u_"+String(p).toLowerCase()))||{}}catch(e){return {}}},
 save(p,d){try{localStorage.setItem("mm_u_"+String(p).toLowerCase(),JSON.stringify(d))}catch(e){}}
};
const GUEST="_invite";
let WHO=Store.who(),U=Store.load(WHO||GUEST);
function U0(){U.t=U.t||{};U.ch=U.ch||{};U.co=U.co||{};U.pr=U.pr||{};return U}
function saveU(){Store.save(WHO||GUEST,U)}
function themeState(id){U0();if(!U.t[id])U.t[id]={n1:null,n2:null,n3:null,rev:[],ld:false};return U.t[id]}
function themeBest(id){const s=(U.t||{})[id];if(!s)return null;const v=["n1","n2","n3"].map(k=>s[k]).filter(x=>x!==null&&x!==undefined);return v.length?Math.max(...v):null}
function starsOf(id){const s=(U.t||{})[id]||{};return ["n1","n2","n3"].filter(k=>s[k]!==null&&s[k]!==undefined&&s[k]>=60).length}

/* ---------- navigation ---------- */
const D=MM_DATA;
const DOMS={};D.domains.forEach(d=>DOMS[d.code]=d);
function go(h){if(location.hash===h)route();else location.hash=h}
function topBar(back){
 return `<div class="top">${back?`<button class="back" aria-label="Retour" onclick="history.length>1?history.back():go('#/')">←</button>`:""}<button class="logo" onclick="go('#/')" aria-label="Accueil Math&amp;Malin">${FOX}<span>Math<span class="amp">&amp;</span>Malin</span></button><span class="sp"></span>${WHO?`<button class="who" onclick="go('#/bilan')" title="Mon bilan">👤 ${esc(WHO)}</button>`:`<button class="who" onclick="go('#/login')">👤 Se connecter</button>`}</div>`}
function page(html,back=true){if(typeof draftClose==='function')draftClose();const calcWas=!!document.getElementById('calc');const TOOLS=/^#\/(t|g)\//.test(location.hash);document.body.innerHTML=topBar(back)+`<main id="main">${html}</main><footer class="app">Math&amp;Malin · application réalisée par Clément&nbsp;HENRY · <button onclick="go('#/prof')">Espace enseignant</button> · <button onclick="go('#/mentions')">Mentions légales</button></footer><div id="print"></div>`+(location.hash.startsWith("#/aide")?"":`<button class="fab" onclick="go('#/aide')" aria-label="Poser une question au renard"><span>${FOX}</span><b>Une question&nbsp;?</b></button>`)+(TOOLS?toolsBar():"");window.scrollTo(0,0);if(calcWas&&TOOLS)calcOpen()}
function setDomColor(c){document.documentElement.style.setProperty("--dc",c.color);document.documentElement.style.setProperty("--dcl",c.light||DLIGHT[c.code]||"#E8F0FB")}
function route(){
 const h=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);
 U0();
 switch(h[0]){
  case undefined:return viewHome();
  case "d":return viewDomain(h[1]);
  case "c":return viewClass(decodeURIComponent(h[1]||""),h[2]);
  case "g":return viewChap(h[1],h[2]);
  case "segpa":return viewSegpa();
  case "mentions":return viewMentions();
  case "pc":return viewParcours(h[1]);
  case "pi":return viewPcAdd(h.slice(1).join("/"));
  case "pcadd":return viewPcAdd();
  case "pcedit":return viewPcEdit(h[1]||"new");
  case "t":return viewTheme(h[1],h[2]);
  case "chrono":return viewChrono();
  case "colo":return h[1]?viewColoPlay(h[1],h[2]):viewColoList();
  case "prog":return h[1]?viewProgPlay(h[1]):viewProgList();
  case "bilan":return viewBilan();
  case "prof":return viewProf();
  case "login":return viewLogin();
  case "aide":return viewAide();
  case "imprimer":return viewPrintList();
  default:return viewHome();
 }
}
window.addEventListener("hashchange",route);

/* ---------- connexion ---------- */
function viewLogin(){
 page(`<div class="card"><h2>Se connecter avec mon pseudo</h2><p class="muted">Avec ton pseudo, ta progression est enregistrée à ton nom et tu peux envoyer ton code bilan à ton professeur.</p>
 <div class="pseudos">${PSEUDOS.map(p=>`<button onclick="login('${p}')"${p===WHO?' style="background:var(--bluel);border-color:var(--blue)"':""}>${p}</button>`).join("")}</div>
 <p class="muted" style="margin-top:14px">Un autre pseudo&nbsp;?</p><div class="row" style="margin-top:4px"><input class="txt" id="ps" maxlength="20" placeholder="ton pseudo" autocomplete="off" aria-label="Autre pseudo"><button class="btn" onclick="login($('#ps').value)">Entrer</button></div><p id="lerr" class="muted" style="color:var(--red)"></p>
 ${WHO?`<div class="row"><button class="btn sec" onclick="logout()">Me déconnecter</button></div>`:`<p class="muted" style="margin-top:14px">Sans pseudo, tu peux tout utiliser : ta progression reste sur cet appareil, en mode invité.</p>`}</div>`);
}
function mergeInto(dst,src){dst.t=dst.t||{};for(const id in (src.t||{})){const a=src.t[id],b=dst.t[id]||{n1:null,n2:null,n3:null,rev:[],ld:false};
  ["n1","n2","n3"].forEach(k=>{if(a[k]!==null&&a[k]!==undefined)b[k]=Math.max(b[k]??0,a[k])});b.rev=[...new Set([...(b.rev||[]),...(a.rev||[])])];b.ld=b.ld||a.ld;dst.t[id]=b}
 dst.ch=dst.ch||{};for(const k in (src.ch||{}))dst.ch[k]=Math.max(dst.ch[k]||0,src.ch[k]);
 dst.co=Object.assign({},src.co||{},dst.co||{});dst.ps=[...(dst.ps||[]),...(src.ps||[]).filter(p=>!(dst.ps||[]).some(q=>q.id===p.id))];dst.pr=Object.assign({},src.pr||{},dst.pr||{});return dst}
function login(p){p=String(p||"").trim().replace(/[^A-Za-zÀ-ÖØ-öø-ÿ0-9_-]/g,"").slice(0,20);if(!p){$("#lerr").textContent="Écris un pseudo (lettres et chiffres, sans espace).";return}
 const k=PSEUDOS.find(q=>q===p.toLowerCase());if(k)p=k;
 const wasGuest=!WHO,g=U;WHO=p;Store.setWho(p);U=Store.load(p);U0();
 if(wasGuest&&g&&(Object.keys(g.t||{}).length||Object.keys(g.ch||{}).length||Object.keys(g.co||{}).length||Object.keys(g.pr||{}).length||(g.ps||[]).length)){mergeInto(U,g);saveU();Store.save(GUEST,{})}
 go("#/")}
function logout(){WHO="";Store.setWho("");U=Store.load(GUEST);U0();go("#/")}

/* ---------- accueil ---------- */
const DICON={N:"3,5",G:"km",E:"△",P:"{ }"};
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
function okAsk(m){try{return confirm(m)}catch(e){return true}}
function ptile(key,title,sub,go_,big,a,n,fig){const o=OR2[key]||OR2.custom;const bar=n?`<div class="pbar"><i style="width:${a/n*100}%;background:${o.c}"></i></div>`:"";
 return `<button class="ptile${big?" c":""}" onclick="go('${go_}')"><span class="pi">${fig||o.s}</span><b style="${big?`color:${o.d}`:""}">${title}</b><small>${sub}</small>${bar}</button>`}
function viewHome(){
 setDomColor({color:"#1f5fae",light:"#E8F0FB"});
 const cls=CLASSES.map(c=>{const L=Object.values(CHAPS).filter(x=>x.cls===c.k),done=L.filter(x=>starsOf("g:"+x.id)>0).length;
  return ptile(c.k,c.n,`${done} / ${L.length} chapitres`,"#/c/"+c.k,1,done,L.length)});
 const nCo=Object.values(U.co).filter(x=>x.done).length,nPr=Object.keys(U.pr).length;
 const best=Object.values(U.ch).length?Math.max(...Object.values(U.ch)):0;
 page(`<div class="hero">${FOX}<div style="flex:1"><p class="kicker">Tout le programme de mathématiques cycle&nbsp;3 et cycle&nbsp;4</p><h1>${WHO?`Salut ${esc(WHO)}&nbsp;!`:"Bienvenue sur Math&amp;Malin&nbsp;!"}</h1><p>Choisis ta classe pour revoir les leçons et t'entraîner, ou lance une activité.</p></div></div>
 <div class="sect">Cycle 3</div><div class="ptiles c">${cls.slice(0,3).join("")}</div>
 <div class="sect">Cycle 4</div><div class="ptiles c">${cls.slice(3).join("")}</div>
 <div class="sect">Mes parcours</div><div class="ptiles">${pcAll().map(pcTile).join("")}${ptile("add","Ajouter un parcours","Avec le code donné par ton professeur","#/pcadd")}</div>
 <div class="sect">Activités</div><div class="ptiles">
  ${ptile("chrono","Défi calcul chrono",best?`Ton record : ${best} bonnes réponses`:"Choisis tes calculs et bats ton record","#/chrono")}
  ${ptile("colo","Coloriage magique",nCo?`${nCo} dessin${nCo>1?"s":""} terminé${nCo>1?"s":""}`:"Calcule pour trouver les couleurs","#/colo")}
  ${ptile("prog","Programmes de construction",nPr?`${nPr} programme${nPr>1?"s":""} réussi${nPr>1?"s":""}`:"Suis les étapes pour construire une figure","#/prog")}
  ${ptile("chrono","Demande au renard","Tu bloques ? Écris ta question","#/aide",0,0,0,FOX)}
  ${ptile("bilan","Mon bilan","Ta progression et ton code bilan","#/bilan")}
 </div>
 <div class="row" style="justify-content:center;margin-top:20px"><button class="btn sec sm" onclick="go('#/imprimer')">🖨️ Fiches à imprimer</button><button class="btn sec sm" onclick="go('#/login')">${WHO?"Changer de pseudo":"Me connecter"}</button></div>`,false);
}
function setSegTone(){setClassTone("SEGPA")}
function viewSegpa(){
 setSegTone();const P=CPAL.SEGPA;
 const tiles=D.domains.map(d=>{const n=d.themes.length,done=d.themes.filter(id=>starsOf(id)>0).length;
  return `<button class="ptile" onclick="go('#/d/${d.code}')"><span class="pi">${ORD[{N:"N",G:"G",E:"E",P:"I"}[d.code]]}</span><b style="color:${P[4]}">${d.name}</b><small>${done} / ${n} thèmes réussis</small><div class="pbar"><i style="width:${done/n*100}%;background:${P[2]}"></i></div></button>`}).join("");
 page(`${chead("SEGPA","Mon parcours","Parcours 5e SEGPA","Les 22 thèmes de l'année, avec leçon et exercices en 3&nbsp;niveaux.",OR2.segpa5.s)}<div class="ptiles">${tiles}</div>`);
}
/* ---------- domaine ---------- */
function viewDomain(code){
 const d=DOMS[code];if(!d)return go("#/");setSegTone();
 page(`${chead("SEGPA","Parcours 5e SEGPA",d.name,"Choisis un thème : leçon, puis exercices en 3&nbsp;niveaux.",ORD[{N:"N",G:"G",E:"E",P:"I"}[code]])}<div class="tl">${d.themes.map((id,i)=>{const t=D.themes[id],s=starsOf(id),b=themeBest(id);
  return `<button class="th" onclick="go('#/t/${id}')"><span class="num">${i+1}</span><span class="tx">${t.title}${b!==null?`<br><small class="muted">Meilleur score : ${Math.round(b)}&nbsp;%</small>`:""}</span><span class="st" aria-label="${s} étoile(s) sur 3">${"★".repeat(s)}<span class="o">${"★".repeat(3-s)}</span></span></button>`}).join("")}</div>`);
}

/* ---------- mentions légales ---------- */
function viewMentions(){setDomColor({color:"#2f4161",light:"#E8F0FB"});
 page(`<div class="card"><h1>Mentions légales</h1>
 <h2>Éditeur et responsable de la publication</h2><p>Math&amp;Malin est une application pédagogique gratuite, éditée à titre non professionnel et non commercial par Clément&nbsp;HENRY, professeur des écoles spécialisé.</p>
 <h2>Hébergement</h2><p>GitHub, Inc.<br>88 Colin P. Kelly Jr. Street, San Francisco, CA&nbsp;94107, États-Unis<br>Site&nbsp;: github.com</p>
 <h2>Données personnelles</h2><p>L'application ne demande ni nom, ni adresse e-mail, ni mot de passe. Les élèves utilisent un pseudo anonyme (eleve01 à eleve15) ou le mode invité.</p>
 <p>La progression est enregistrée uniquement dans le navigateur de l'appareil utilisé (stockage local). Aucune donnée n'est envoyée à un serveur. L'application n'utilise ni cookie publicitaire, ni outil de mesure d'audience, ni traceur.</p>
 <p>Les codes bilan sont transmis volontairement par l'élève à son professeur. Ils contiennent seulement le pseudo, la date et les résultats. Pour effacer toutes les données, il suffit de vider les données du site dans le navigateur.</p>
 <h2>Propriété intellectuelle</h2><p>Les contenus (leçons, exercices, illustrations, fiches) ont été créés pour Math&amp;Malin par Clément&nbsp;HENRY. Ils sont mis à disposition pour un usage pédagogique non commercial.</p>
 <p>Les contenus suivent les programmes officiels de mathématiques des cycles&nbsp;3 et&nbsp;4 (ministère de l'Éducation nationale). La police Lexend est distribuée sous licence SIL Open Font License.</p></div>`)}

/* ================= Outils pour les chapitres générés (programme complet) ================= */
const NB=" ",NNB=" ";
/* écriture française d'un nombre : 12 345,6 */
function fr(x,dec=3){if(typeof x==="string")return x;let s=(Math.round(x*10**dec)/10**dec).toFixed(dec);if(s.includes("."))s=s.replace(/\.?0+$/,"");if(s==="-0")s="0";
 let [i,d]=s.split(".");const neg=i.startsWith("-");if(neg)i=i.slice(1);i=i.replace(/\B(?=(\d{3})+(?!\d))/g,NNB);return (neg?"−":"")+i+(d?","+d:"")}
const ri=(a,b)=>rnd(a,b);
const rd=(a,b,dec)=>Math.round((a+Math.random()*(b-a))*10**dec)/10**dec;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
/* constructeurs de questions */
const UNITS="cm²|cm³|m²|dm²|mm²|dm³|km/h|cm|mm|dm|km|m|kg|mg|g|t|mL|cL|dL|hL|L|€|°C|°|h|min|s|%|ans|élèves|points|cartes|pas";
const NBU=new RegExp("(\\d) ("+UNITS+")(?![\\wÀ-ÿ²³/-])","g");
function nbU(t){return String(t).split(/(<svg[\s\S]*?<\/svg>)/).map((p,i)=>i%2?p:p.replace(NBU,"$1\u00a0$2")).join("")}
function In(q,ans,o={}){q=nbU(q);o.why&&(o.why=nbU(o.why));return {type:"input",q,answers:(Array.isArray(ans)?ans:[ans]).map(a=>typeof a==="number"?fr(a):String(a)),why:o.why||"",hint:o.hint||"",tag:o.tag||"",unit:o.unit||"",kb:o.kb,show:o.show}}
function Qc(q,opts,good,o={}){q=nbU(q);o.why&&(o.why=nbU(o.why));const idx=opts.map((_,i)=>i),sh=o.keep?idx:shuffle(idx);return {type:"qcm",q,options:sh.map(i=>opts[i]),answer:sh.indexOf(good),why:o.why||"",hint:o.hint||"",tag:o.tag||"",svg:o.svg,show:o.show||opts[good]}}
function Vf(q,v,o={}){q=nbU(q);o.why&&(o.why=nbU(o.why));return {type:"vf",q,answer:v,why:o.why||"",hint:o.hint||"",tag:o.tag||""}}
/* distracteurs numériques distincts */
function distract(good,cands){const out=[];cands.forEach(c=>{const v=fr(c);if(v!==fr(good)&&!out.includes(v)&&out.length<3)out.push(v)});let k=1;while(out.length<3){const v=fr(good+k*(k%2?1:-1)*(Math.abs(good)>=10?10:1));if(v!==fr(good)&&!out.includes(v))out.push(v);k++}return out}
function Qn(q,good,cands,o={}){const opts=[fr(good),...distract(good,cands)];return Qc(q,opts,0,o)}
/* ---------- dessins SVG ---------- */
const SV=(w,h,b,lab="figure")=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${lab}" font-family="Lexend,Arial">${b}</svg>`;
function svgFracBar(n,d,col="#1f5fae"){const W=Math.min(360,d*40),w=W/d;let s="";for(let i=0;i<d;i++)s+=`<rect x="${4+i*w}" y="4" width="${w}" height="44" fill="${i<n?col:"#fff"}" stroke="#1f2a3a" stroke-width="2"/>`;return SV(W+8,52,s,`${n} parts coloriées sur ${d}`)}
function svgFracDisc(n,d,col="#e2701b"){const R=56,c=60;let s="";for(let i=0;i<d;i++){const a0=-Math.PI/2+i*2*Math.PI/d,a1=a0+2*Math.PI/d;const p=(a)=>`${(c+R*Math.cos(a)).toFixed(1)},${(c+R*Math.sin(a)).toFixed(1)}`;
 s+=d===1?`<circle cx="${c}" cy="${c}" r="${R}" fill="${i<n?col:"#fff"}" stroke="#1f2a3a" stroke-width="2"/>`:`<path d="M${c},${c} L${p(a0)} A${R},${R} 0 0 1 ${p(a1)} Z" fill="${i<n?col:"#fff"}" stroke="#1f2a3a" stroke-width="2"/>`}return SV(120,120,s,`disque partagé en ${d}, ${n} parts coloriées`)}
function svgLine(a,b,step,marks,lab){/* droite graduée de a à b, graduations tous les step, marks:[{v,t}] */const W=520,x=v=>20+(v-a)/(b-a)*(W-40);let s=`<line x1="10" y1="40" x2="${W-6}" y2="40" stroke="#1f2a3a" stroke-width="2.5"/><path d="M${W-12} 34 L${W-2} 40 L${W-12} 46" fill="none" stroke="#1f2a3a" stroke-width="2.5"/>`;
 const n=Math.round((b-a)/step);for(let i=0;i<=n;i++){const v=a+i*step,big=lab(v);s+=`<line x1="${x(v)}" y1="${big?28:33}" x2="${x(v)}" y2="${big?52:47}" stroke="#1f2a3a" stroke-width="${big?2.5:1.5}"/>`;if(big)s+=`<text x="${x(v)}" y="72" font-size="15" text-anchor="middle" fill="#1f2a3a">${big===true?fr(v):big}</text>`}
 (marks||[]).forEach(m=>{s+=`<circle cx="${x(m.v)}" cy="40" r="6" fill="#d92d20"/><text x="${x(m.v)}" y="20" font-size="17" font-weight="700" text-anchor="middle" fill="#d92d20">${m.t}</text>`});return SV(W,80,s,"droite graduée")}
function svgClock(h,m,s_=null){const c=80,R=72;let s=`<circle cx="${c}" cy="${c}" r="${R}" fill="#fff" stroke="#1f2a3a" stroke-width="4"/>`;
 for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?R-6:R-12;s+=`<line x1="${c+r1*Math.sin(a)}" y1="${c-r1*Math.cos(a)}" x2="${c+(R-2)*Math.sin(a)}" y2="${c-(R-2)*Math.cos(a)}" stroke="#1f2a3a" stroke-width="${i%5?1:2.5}"/>`}
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=`<text x="${c+(R-24)*Math.sin(a)}" y="${c-(R-24)*Math.cos(a)+5}" font-size="14" text-anchor="middle" fill="#1f2a3a">${i}</text>`}
 const ah=((h%12)+m/60)*Math.PI/6,am=m*Math.PI/30;s+=`<line x1="${c}" y1="${c}" x2="${c+38*Math.sin(ah)}" y2="${c-38*Math.cos(ah)}" stroke="#1f2a3a" stroke-width="7" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${c+58*Math.sin(am)}" y2="${c-58*Math.cos(am)}" stroke="#e2701b" stroke-width="4" stroke-linecap="round"/>`;
 if(s_!==null){const as=s_*Math.PI/30;s+=`<line x1="${c}" y1="${c}" x2="${c+62*Math.sin(as)}" y2="${c-62*Math.cos(as)}" stroke="#d92d20" stroke-width="1.5"/>`}
 return SV(160,160,s+`<circle cx="${c}" cy="${c}" r="5" fill="#1f2a3a"/>`,"horloge")}
function svgAngle(deg,rot=0){const W=380,H=175,ox=190,oy=160,L=165;const r0=rot*Math.PI/180,a=(deg+rot)*Math.PI/180;
 const P=t=>[ox+L*Math.cos(t),oy-L*Math.sin(t)];const [x1,y1]=P(r0),[x2,y2]=P(a);
 let s=`<line x1="${ox}" y1="${oy}" x2="${x1}" y2="${y1}" stroke="#1f2a3a" stroke-width="3"/><line x1="${ox}" y1="${oy}" x2="${x2}" y2="${y2}" stroke="#1f2a3a" stroke-width="3"/><circle cx="${ox}" cy="${oy}" r="4" fill="#1f2a3a"/>`;
 if(deg===90){const u=[Math.cos(r0),-Math.sin(r0)],v=[Math.cos(a),-Math.sin(a)],k=18;s+=`<path d="M${ox+u[0]*k} ${oy+u[1]*k} L${ox+(u[0]+v[0])*k} ${oy+(u[1]+v[1])*k} L${ox+v[0]*k} ${oy+v[1]*k}" fill="none" stroke="#e2701b" stroke-width="2.5"/>`}
 else{const r=36;s+=`<path d="M${ox+r*Math.cos(r0)} ${oy-r*Math.sin(r0)} A${r} ${r} 0 ${deg>180?1:0} 0 ${ox+r*Math.cos(a)} ${oy-r*Math.sin(a)}" fill="none" stroke="#e2701b" stroke-width="3"/>`}
 return SV(W,H,s,"angle")}
function svgGridShape(cells,cols,rows,col="#1f5fae",S=26){let s="";for(let x=0;x<=cols;x++)s+=`<line x1="${x*S+2}" y1="2" x2="${x*S+2}" y2="${rows*S+2}" stroke="#d5dbe3"/>`;for(let y=0;y<=rows;y++)s+=`<line x1="2" y1="${y*S+2}" x2="${cols*S+2}" y2="${y*S+2}" stroke="#d5dbe3"/>`;
 cells.forEach(([x,y])=>s+=`<rect x="${x*S+2}" y="${y*S+2}" width="${S}" height="${S}" fill="${col}" fill-opacity=".75" stroke="${col}"/>`);return SV(cols*S+4,rows*S+4,s,"figure sur quadrillage")}
function randomPoly(n,cols,rows){/* forme connexe de n carreaux */const set=new Set([`${Math.floor(cols/2)},${Math.floor(rows/2)}`]);while(set.size<n){const a=[...set];const [x,y]=pick(a).split(",").map(Number);const [dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1]]);const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<cols&&Y<rows)set.add(`${X},${Y}`)}return [...set].map(k=>k.split(",").map(Number))}
function svgBars(labels,vals,unit="",max=null){const W=Math.max(300,labels.length*70+60),H=220,M=max||Math.ceil(Math.max(...vals)/5)*5||5,st=M<=10?1:M<=20?2:M<=50?5:M<=100?10:Math.ceil(M/50)*5;const y=v=>180-v/M*150;
 let s="";for(let v=0;v<=M;v+=st){s+=`<line x1="44" y1="${y(v)}" x2="${W-10}" y2="${y(v)}" stroke="#e3e8ef"/><text x="38" y="${y(v)+5}" font-size="13" text-anchor="end" fill="#5a6472">${fr(v)}</text>`}
 labels.forEach((l,i)=>{const x=60+i*70;s+=`<rect x="${x}" y="${y(vals[i])}" width="40" height="${180-y(vals[i])}" fill="#1f5fae" rx="3"/><text x="${x+20}" y="200" font-size="13" text-anchor="middle" fill="#1f2a3a">${l}</text>`});
 s+=`<line x1="44" y1="180" x2="${W-10}" y2="180" stroke="#1f2a3a" stroke-width="2"/>`+(unit?`<text x="6" y="16" font-size="12" fill="#5a6472">${unit}</text>`:"");return SV(W,210,s,"diagramme en barres")}
function svgPie(parts,cols=["#1f5fae","#e2701b","#2e8540","#d6457a"]){/* parts: [{l,v}] en fractions du total */const c=90,R=80;let a0=-Math.PI/2,s="";const T=parts.reduce((t,p)=>t+p.v,0);
 parts.forEach((p,i)=>{const a1=a0+p.v/T*2*Math.PI;const P=a=>`${(c+R*Math.cos(a)).toFixed(1)},${(c+R*Math.sin(a)).toFixed(1)}`;s+=`<path d="M${c},${c} L${P(a0)} A${R},${R} 0 ${a1-a0>Math.PI?1:0} 1 ${P(a1)} Z" fill="${cols[i%4]}" stroke="#fff" stroke-width="2"/>`;
  const am=(a0+a1)/2;s+=`<text x="${c+R*.6*Math.cos(am)}" y="${c+R*.6*Math.sin(am)+5}" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">${p.l}</text>`;a0=a1});return SV(180,180,s,"diagramme circulaire")}
function svgIso(H){/* H : hauteurs [y][x], colonnes de cubes, vue en perspective */const n=H.length,m=H[0].length,S=24;const P=(x,y,z)=>[200+(x-y)*S*0.87,60+(x+y)*S*0.5-z*S];let s="";
 const face=(pts,f)=>`<polygon points="${pts.map(p=>p.join(",")).join(" ")}" fill="${f}" stroke="#1f2a3a" stroke-width="1.2"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<m;x++)for(let z=0;z<H[y][x];z++){const t=[P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],l=[P(x,y+1,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x,y+1,z)],r=[P(x+1,y,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x+1,y,z)];s+=face(l,"#9ec5f0")+face(r,"#5f97d6")+face(t,"#d6e7fa")}
 return SV(400,260,s,"assemblage de cubes")}
/* patron : vérifie s'il se plie en cube (même algorithme que les parcours) */
function foldCube(cells){const S=new Set(cells.map(c=>c.join())),idx={};cells.forEach((c,i)=>idx[c.join()]=i);let st=[[cells[0],{D:"D",U:"U",N:"N",S:"S",E:"E",W:"W"}]],res={0:"D"},seen=new Set([cells[0].join()]);
 while(st.length){const [[x,y],o]=st.pop();for(const [dx,dy,r] of [[1,0,"E"],[-1,0,"W"],[0,1,"S"],[0,-1,"N"]]){const c=[x+dx,y+dy],k=c.join();if(!S.has(k)||seen.has(k))continue;const n={...o};
  if(r==="E")[n.D,n.E,n.U,n.W]=[o.E,o.U,o.W,o.D];if(r==="W")[n.D,n.W,n.U,n.E]=[o.W,o.U,o.E,o.D];if(r==="S")[n.D,n.S,n.U,n.N]=[o.S,o.U,o.N,o.D];if(r==="N")[n.D,n.N,n.U,n.S]=[o.N,o.U,o.S,o.D];
  seen.add(k);res[idx[k]]=n.D;st.push([c,n])}}return Object.keys(res).length===6&&new Set(Object.values(res)).size===6}
function svgNet(cells,S=26,col="#cfe3fb"){const mx=Math.max(...cells.map(c=>c[0]))+1,my=Math.max(...cells.map(c=>c[1]))+1;return SV(mx*S+4,my*S+4,cells.map(([x,y])=>`<rect x="${x*S+2}" y="${y*S+2}" width="${S}" height="${S}" fill="${col}" stroke="#1f2a3a" stroke-width="2"/>`).join(""),"patron")}
function randomHexomino(){const set=new Set(["0,0"]);while(set.size<6){const [x,y]=pick([...set]).split(",").map(Number);const [dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1]]);set.add(`${x+dx},${y+dy}`)}
 let c=[...set].map(k=>k.split(",").map(Number));const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-mx,y-my])}
/* quadrillage de déplacement (pensée informatique) */
function svgMoveGrid(cols,rows,start,dirArrow,S=34){let s="";const L="ABCDEFGH";for(let x=0;x<cols;x++)s+=`<text x="${30+x*S+S/2}" y="18" font-size="13" text-anchor="middle" fill="#5a6472">${L[x]}</text>`;for(let y=0;y<rows;y++)s+=`<text x="16" y="${24+y*S+S/2+4}" font-size="13" text-anchor="middle" fill="#5a6472">${y+1}</text>`;
 for(let x=0;x<cols;x++)for(let y=0;y<rows;y++)s+=`<rect x="${30+x*S}" y="${24+y*S}" width="${S}" height="${S}" fill="#fff" stroke="#c9d1dc"/>`;
 const cx=30+start[0]*S+S/2,cy=24+start[1]*S+S/2;s+=`<circle cx="${cx}" cy="${cy}" r="12" fill="#e2701b"/><text x="${cx}" y="${cy+5}" font-size="14" text-anchor="middle" fill="#fff" font-weight="700">${dirArrow||""}</text>`;return SV(36+cols*S,30+rows*S,s,"quadrillage")}
/* texte avec mots cachés : [[mot]] → zone à découvrir */
const RV=s=>s.replace(/\[\[(.+?)\]\]/g,'<span class="rv">$1</span>');
function lessonHTML(title,secs){return `<div class="card"><h1>${title}</h1>${secs.map((s,i)=>`<h2 style="margin-top:${i?16:6}px"><span class="n">${i+1}</span>${s[0]}</h2>${RV(s[1])}`).join("")}</div>`}
const EX=s=>`<div class="ex" style="margin-top:8px">${s}</div>`;
const KEY=s=>`<div class="key" style="margin:8px 0">${s}</div>`;

/* ================= Programme complet : chapitres du cycle 3 (CM1, CM2, 6e) ================= */
const CLASSES=[{k:"CM1",o:"bateau",n:"CM1",cyc:3},{k:"CM2",o:"avion",n:"CM2",cyc:3},{k:"6e",o:"cocotte",n:"6e",cyc:3},{k:"5e",o:"poisson",n:"5e",cyc:4},{k:"4e",o:"papillon",n:"4e",cyc:4},{k:"3e",o:"grue",n:"3e",cyc:4}];
const GDOM={N:{o:"moulin",n:"Nombres et calculs",c:"#1f5fae",l:"#E8F0FB",i:"3,5"},G:{o:"maison",n:"Grandeurs et mesures",c:"#2e8540",l:"#E6F4EA",i:"km"},E:{o:"etoile",n:"Espace et géométrie",c:"#6a3fc1",l:"#EFE9FB",i:"△"},D:{o:"tulipe",n:"Données et probabilités",c:"#d6457a",l:"#FCE4EE",i:"📊"},P:{o:"coeur",n:"Proportionnalité",c:"#e2701b",l:"#FFF1E2",i:"×k"},I:{o:"chat",n:"Pensée informatique",c:"#0b7a86",l:"#E3F3F5",i:"{ }"}};
const CHAPS={};
function CHAP(id,cls,dom,title,secs,lv){CHAPS[id]={id,cls,dom,title,lesson:lessonHTML(title,secs),lv}}
/* ---------- générateurs réutilisables ---------- */
const RANGS=["unités","dizaines","centaines","unités de mille","dizaines de mille","centaines de mille","unités de millions","dizaines de millions","centaines de millions"];
const RANG1=["unité","dizaine","centaine","unité de mille","dizaine de mille","centaine de mille","unité de millions","dizaine de millions","centaine de millions"];
function gChiffreRang(maxD){return ()=>{const nd=ri(4,maxD);let n=ri(10**(nd-1),10**nd-1);const s=String(n);const p=ri(0,nd-1);const dig=s[nd-1-p];
 return In(`Dans le nombre <b>${fr(n)}</b>, quel est le chiffre des <b>${RANGS[p]}</b>&nbsp;?`,dig,{why:`On lit les rangs de droite à gauche : unités, dizaines, centaines… Le chiffre des ${RANGS[p]} est ${dig}.`,hint:"Pars de la droite : le dernier chiffre est celui des unités.",tag:"Valeur des chiffres"})}}
function gDecomp(maxD){return ()=>{const nd=ri(4,maxD);const parts=[];let n=0;for(let p=nd-1;p>=0;p--){const d=p===nd-1?ri(1,9):ri(0,9);n+=d*10**p;if(d)parts.push(`${d} ${d>1?RANGS[p]:RANG1[p]}`)}
 return In(`Écris en chiffres le nombre formé de : ${parts.join(", ")}.`,n,{why:`On place chaque chiffre à son rang et on met des 0 dans les rangs vides : ${fr(n)}.`,hint:"Écris un chiffre par rang, des plus grands aux plus petits, et pense aux zéros.",tag:"Écrire un nombre"})}}
function gCompEnt(maxD){return ()=>{const nd=ri(4,maxD);let a=ri(10**(nd-1),10**nd-1),b=a;while(b===a){b=Math.random()<.5?a+ri(-99,99)*10**ri(0,2):ri(10**(nd-1),10**nd-1)}b=Math.max(10**(nd-2),b);
 return Qc(`Complète : ${fr(a)} … ${fr(b)}`,["&lt;","&gt;","="],a<b?0:a>b?1:2,{keep:1,why:`On compare d'abord le nombre de chiffres, puis les chiffres de gauche à droite.`,tag:"Comparer"})}}
function gRangerEnt(maxD){return ()=>{const nd=ri(4,maxD);const base=ri(10**(nd-1),10**nd-10**(nd-2));const S=new Set([base]);while(S.size<4)S.add(base+pick([1,-1])*ri(1,9)*10**ri(0,nd-2));const L=[...S];const asc=Math.random()<.5;const sorted=L.slice().sort((x,y)=>asc?x-y:y-x);
 return Qc(`Quel est le <b>${asc?"plus petit":"plus grand"}</b> de ces nombres&nbsp;? ${shuffle(L).map(fr).join(" ; ")}`,L.map(fr),L.indexOf(sorted[0]),{why:`${fr(sorted[0])} est le ${asc?"plus petit":"plus grand"} : on compare les chiffres de gauche à droite.`,tag:"Ranger"})}}
function gMultiple(){return ()=>{const k=pick([2,5,10,3,4,9]);const n=ri(20,999);const yes=n%k===0;return Vf(`<b>${fr(n)}</b> est un multiple de <b>${k}</b>.`,yes,{why:yes?`${fr(n)} = ${k} × ${n/k}.`:`${fr(n)} n'est pas dans la table de ${k} : la division ne tombe pas juste (reste ${n%k}).`,hint:k===2?"Un multiple de 2 se termine par 0, 2, 4, 6 ou 8.":k===5?"Un multiple de 5 se termine par 0 ou 5.":k===10?"Un multiple de 10 se termine par 0.":"Essaie de diviser : le reste doit être 0.",tag:"Multiples"})}}
function gFracLire(maxD){return ()=>{const d=ri(2,maxD),n=ri(1,d-1);const sv=Math.random()<.5?svgFracBar(n,d):svgFracDisc(n,d);
 return Qc(`Quelle fraction de la figure est coloriée&nbsp;?<br>${sv}`,[`${n}/${d}`,`${d}/${n}`,`${d-n}/${d}`,`${n}/${d+1}`].filter((v,i,a)=>a.indexOf(v)===i),0,{why:`La figure est partagée en ${d} parts égales et ${n} sont coloriées : ${n}/${d}.`,hint:"En bas : le nombre de parts en tout. En haut : le nombre de parts coloriées.",tag:"Lire une fraction"})}}
function gFracSup1(){return ()=>{const d=ri(2,10),e=ri(1,4),r=ri(1,d-1),n=e*d+r;return Math.random()<.5?In(`${n}/${d} = … + ${r}/${d}. Quel est le nombre entier manquant&nbsp;?`,e,{why:`${n}/${d} = ${e*d}/${d} + ${r}/${d} = ${e} + ${r}/${d}.`,hint:`Combien de fois ${d}/${d} (= 1) y a-t-il dans ${n}/${d} ?`,tag:"Fractions supérieures à 1"}):In(`${e} + ${r}/${d} = …/${d}. Quel est le numérateur&nbsp;?`,n,{why:`${e} = ${e*d}/${d}, donc ${e} + ${r}/${d} = ${n}/${d}.`,hint:`1 = ${d}/${d}.`,tag:"Fractions supérieures à 1"})}}
function gFracComp(){return ()=>{const d=ri(3,12);let a=ri(1,2*d),b=ri(1,2*d);while(b===a)b=ri(1,2*d);
 return Qc(`Complète : ${a}/${d} … ${b}/${d}`,["&lt;","&gt;"],a<b?0:1,{keep:1,why:`Même dénominateur : on compare les numérateurs, ${a} ${a<b?"&lt;":"&gt;"} ${b}.`,tag:"Comparer des fractions"})}}
function gFracUnite(){return ()=>{const d=ri(2,12),n=ri(1,2*d);const v=n>d;return Qc(`${n}/${d} est…`,["plus petit que 1","égal à 1","plus grand que 1"],n<d?0:n===d?1:2,{keep:1,why:`On compare le numérateur ${n} et le dénominateur ${d}.`,tag:"Comparer à 1"})}}
function gFracAdd(opMix){return ()=>{const d=ri(3,12),a=ri(1,d),b=ri(1,d);const sub=opMix&&Math.random()<.5&&a!==b;const [x,y]=sub?[Math.max(a,b),Math.min(a,b)]:[a,b];
 return In(`${x}/${d} ${sub?"−":"+"} ${y}/${d} = …/${d}`,sub?x-y:x+y,{why:`Même dénominateur : on ${sub?"soustrait":"additionne"} les numérateurs et on garde ${d}.`,hint:"On ne touche pas au dénominateur.",tag:"Calculer avec des fractions"})}}
function gFracQte(unit){return ()=>{const d=pick([2,3,4,5,10]),k=ri(2,12),n=unit?1:ri(1,d-1),q=d*k;const ctx=pick(["billes","cartes","élèves","km","€","stickers"]);
 return In(`Calcule ${n===1?"":n+" "}${n===1?["","","la moitié","le tiers","le quart","le cinquième"][d]||"1/"+d:`${n}/${d}`} de ${q} ${ctx}.`,n*k,{why:`${q} ÷ ${d} = ${k}${n>1?`, puis ${k} × ${n} = ${n*k}`:""}.`,hint:`Partage d'abord ${q} en ${d} parts égales.`,tag:"Fraction d'une quantité",unit:ctx})}}
function gFracDec(){return ()=>{const t=pick([10,100,1000]),n=t===10?ri(1,99):t===100?ri(1,999):ri(1,9999);const v=n/t;
 return Math.random()<.5?In(`Écris ${n}/${t === 1000 ? "1 000" : t} avec une virgule.`,v,{why:`${n}/${t} : le dernier chiffre est celui des ${t===10?"dixièmes":t===100?"centièmes":"millièmes"}.`,hint:`Il faut ${String(t).length-1} chiffre(s) après la virgule.`,tag:"Fraction décimale"}):In(`${fr(v)} = …/${t===1000?"1 000":t}`,n,{why:`${fr(v)} = ${n}/${t}.`,hint:`Il y a ${String(t).length-1} chiffre(s) après la virgule.`,tag:"Fraction décimale"})}}
function gPartieEnt(){return ()=>{const v=rd(1,99,2);return Math.random()<.5?In(`Quelle est la partie entière de ${fr(v)}&nbsp;?`,Math.floor(v),{why:"C'est le nombre avant la virgule.",tag:"Partie entière"}):In(`Arrondis ${fr(v)} à l'unité.`,Math.round(v),{why:`On regarde le chiffre des dixièmes : ${Math.floor(v*10)%10} ${Math.floor(v*10)%10>=5?"≥ 5, on arrondit au-dessus":"< 5, on garde la partie entière"}.`,hint:"Regarde le premier chiffre après la virgule.",tag:"Arrondi"})}}
function gArrondi(){return ()=>{const v=rd(1,99,3);const k=pick([0,1,2]);const r=Math.round(v*10**k)/10**k;return In(`Arrondis ${fr(v)} ${["à l'unité","au dixième","au centième"][k]}.`,r,{why:`On regarde le chiffre juste après le rang demandé : s'il est 5 ou plus, on arrondit au-dessus. Réponse : ${fr(r)}.`,hint:"Regarde le chiffre qui suit le rang demandé.",tag:"Arrondi"})}}
function gCompDec(dec){return ()=>{const a=rd(1,20,dec);let b;do{b=Math.random()<.5?Math.round((a+pick([-1,1])*pick([0.1,0.01,0.001].slice(0,dec))*ri(1,9))*1000)/1000:rd(1,20,ri(1,dec))}while(b===a||b<=0);
 return Qc(`Complète : ${fr(a)} … ${fr(b)}`,["&lt;","&gt;"],a<b?0:1,{keep:1,why:`On compare les parties entières, puis les dixièmes, centièmes… (on peut ajouter des zéros : ${a.toFixed(dec).replace(".",",")} et ${b.toFixed(dec).replace(".",",")}).`,hint:"Ajoute des zéros pour avoir le même nombre de chiffres après la virgule.",tag:"Comparer des décimaux"})}}
function gRangerDec(dec){return ()=>{const base=ri(2,9);const L=[...new Set([base+rd(0,0.9,dec),base+rd(0,0.9,1),base+rd(0,0.99,Math.min(dec,2)),base+rd(0,0.9,dec)].map(x=>Math.round(x*1000)/1000))];while(L.length<4)L.push(base+L.length/10+0.05);const asc=Math.random()<.5,s=L.slice().sort((x,y)=>asc?x-y:y-x);
 return Qc(`Quel est le <b>${asc?"plus petit":"plus grand"}</b> nombre&nbsp;?`,L.map(v=>fr(v)),L.indexOf(s[0]),{why:`Même partie entière : on compare les dixièmes, puis les centièmes… Réponse : ${fr(s[0])}.`,tag:"Ranger des décimaux"})}}
function gEncadrer(dec){return ()=>{const v=rd(1,50,dec+1);const k=pick(dec>=1?[0,1]:[0]);const lo=Math.floor(v*10**k)/10**k,hi=Math.round((lo+1/10**k)*1000)/1000;
 return In(`Encadre ${fr(v)} ${k?"au dixième":"à l'unité"} : … &lt; ${fr(v)} &lt; ${fr(hi)}`,lo,{why:`${fr(lo)} &lt; ${fr(v)} &lt; ${fr(hi)}.`,hint:k?"Garde un seul chiffre après la virgule.":"Garde la partie entière.",tag:"Encadrer"})}}
function gDroiteDec(){return ()=>{const a=ri(1,8),k=ri(1,9);const v=a+k/10;return In(`Quel nombre est repéré par le point rouge&nbsp;?<br>${svgLine(a,a+1,0.1,[{v,t:"?"}],x=>Math.abs(x-Math.round(x))<1e-9?true:Math.abs(x-a-0.5)<1e-9?"":false)}`,v,{why:`L'unité est partagée en 10 : chaque petit trait vaut 0,1. Le point est à ${k} petits traits de ${a}.`,hint:"Combien vaut un petit intervalle ?",tag:"Droite graduée"})}}
function gMental(kinds){return ()=>{const k=pick(kinds);switch(k){
 case "p9":{const a=ri(20,500),b=pick([9,19,29,39,8,18,28]);return In(`${fr(a)} + ${b} = …`,a+b,{why:`+ ${b} c'est + ${b+(b%10===9?1:2)} puis − ${b%10===9?1:2}.`,hint:`Ajoute ${b+(b%10===9?1:2)}, puis enlève ${b%10===9?1:2}.`,tag:"Calcul mental"})}
 case "m9":{const b=pick([9,19,29,8,18]),a=ri(b+20,600);return In(`${fr(a)} − ${b} = …`,a-b,{why:`− ${b} c'est − ${b+(b%10===9?1:2)} puis + ${b%10===9?1:2}.`,tag:"Calcul mental"})}
 case "x10e":{const a=ri(2,999),p=pick([10,100,1000]);return In(`${fr(a)} × ${fr(p)} = …`,a*p,{why:"Chaque chiffre avance d'un rang par zéro : on écrit des zéros à droite d'un nombre entier.",tag:"× 10, 100, 1 000"})}
 case "x10d":{const a=rd(0.1,99,2),p=pick([10,100,1000]);return In(`${fr(a)} × ${fr(p)} = …`,a*p,{why:`Chaque chiffre avance de ${String(p).length-1} rang(s) vers la gauche.`,hint:"Déplace les chiffres, pas la virgule ! Ajoute des zéros si besoin.",tag:"× 10, 100, 1 000"})}
 case "d10d":{const a=ri(1,9999)/pick([1,10]),p=pick([10,100,1000]);return In(`${fr(a)} ÷ ${fr(p)} = …`,a/p,{why:`Chaque chiffre recule de ${String(p).length-1} rang(s) vers la droite.`,tag:"÷ 10, 100, 1 000"})}
 case "x5":{const a=ri(4,98)*(Math.random()<.5?1:1);return In(`${a} × 5 = …`,a*5,{why:`× 5 c'est × 10 puis ÷ 2 : ${a*10} ÷ 2 = ${a*5}.`,hint:"Multiplie par 10, puis prends la moitié.",tag:"Calcul mental"})}
 case "x4":{const a=ri(6,60),m=pick([4,8]);return In(`${a} × ${m} = …`,a*m,{why:`× ${m} c'est ${m===4?"doubler deux fois":"doubler trois fois"}.`,hint:"Prends le double, puis encore le double…",tag:"Calcul mental"})}
 case "x50":{const a=rd(1,40,1);return In(`${fr(a)} × 50 = …`,a*50,{why:"× 50 c'est × 100 puis ÷ 2.",tag:"Calcul mental"})}
 case "dbl":{const a=Math.random()<.5?ri(11,99)/1:rd(1,50,1);const half=Math.random()<.5;return half?In(`La moitié de ${fr(a*2)} = …`,a,{tag:"Doubles et moitiés",why:`${fr(a)} + ${fr(a)} = ${fr(2*a)}.`}):In(`Le double de ${fr(a)} = …`,2*a,{tag:"Doubles et moitiés",why:`${fr(a)} + ${fr(a)} = ${fr(2*a)}.`})}
 case "d4":{const a=4*ri(5,60),m=pick([4,8]);const A=m===8?8*ri(5,40):a;return In(`${A} ÷ ${m} = …`,A/m,{why:`÷ ${m} c'est prendre la moitié ${m===4?"deux":"trois"} fois.`,tag:"Calcul mental"})}
 case "tab":{const a=ri(2,9),b=ri(2,10);return In(`${a} × ${b} = …`,a*b,{tag:"Tables",why:`Table de ${a}.`})}
 case "dist":{const a=ri(3,9),b=ri(11,29);return In(`${a} × ${b} = …`,a*b,{why:`${a} × ${b} = ${a} × ${b-b%10} + ${a} × ${b%10} = ${a*(b-b%10)} + ${a*(b%10)}.`,hint:`Décompose ${b} en ${b-b%10} + ${b%10}.`,tag:"Distributivité"})}
 case "adddec":{const a=rd(0.1,9.9,1),b=rd(0.1,9.9,1);return In(`${fr(a)} + ${fr(b)} = …`,a+b,{why:"J'ajoute les unités, puis les dixièmes (10 dixièmes = 1 unité).",tag:"Calcul mental"})}
 case "x01":{const a=ri(2,999)/pick([1,10]),p=pick([0.1,0.01,0.001]);return In(`${fr(a)} × ${fr(p)} = …`,a*p,{why:`Multiplier par ${fr(p)}, c'est diviser par ${fr(1/p)}.`,hint:`× ${fr(p)} = ÷ ${fr(1/p)}.`,tag:"× 0,1 ; 0,01 ; 0,001"})}
 }}}
function gPose(kind){return ()=>{switch(kind){
 case "add":{const a=rd(10,999,2),b=rd(1,99,ri(1,2));return In(`Pose et calcule : ${fr(a)} + ${fr(b)}`,a+b,{why:"J'aligne les virgules, je complète avec des zéros, et je calcule de droite à gauche.",hint:"Aligne les virgules les unes sous les autres.",tag:"Addition posée"})}
 case "sub":{const a=rd(50,999,2),b=rd(1,49,ri(1,2));return In(`Pose et calcule : ${fr(a)} − ${fr(b)}`,a-b,{why:"J'aligne les virgules, j'ajoute des zéros et je n'oublie pas les retenues.",hint:"Aligne les virgules.",tag:"Soustraction posée"})}
 case "mul":{const a=ri(12,999),b=ri(12,99);return In(`Pose et calcule : ${fr(a)} × ${b}`,a*b,{why:`${fr(a)} × ${b%10} + ${fr(a)} × ${b-b%10} = ${fr(a*(b%10))} + ${fr(a*(b-b%10))}.`,hint:"Multiplie par les unités, puis par les dizaines (avec un zéro).",tag:"Multiplication posée"})}
 case "muld":{const a=rd(1,99,ri(1,2)),b=ri(2,9);return In(`Pose et calcule : ${fr(a)} × ${b}`,a*b,{why:"Je calcule comme avec des entiers, puis je place la virgule : autant de chiffres après la virgule que dans le nombre décimal.",tag:"Multiplication d'un décimal"})}
 case "muldd":{const a=rd(0.1,20,1),b=rd(0.1,9,1);return In(`Calcule : ${fr(a)} × ${fr(b)}`,a*b,{why:"Je multiplie sans les virgules, puis je compte le nombre total de chiffres après la virgule dans les deux facteurs.",hint:"Compte les chiffres après la virgule dans les deux nombres.",tag:"Produit de décimaux"})}
 case "diveu":{const b=ri(2,9),q=ri(12,250),r=ri(0,b-1),a=b*q+r;const askR=Math.random()<.4;return In(`Division euclidienne de ${fr(a)} par ${b} : quel est le ${askR?"reste":"quotient"}&nbsp;?`,askR?r:q,{why:`${fr(a)} = ${b} × ${q} + ${r}, et ${r} &lt; ${b}.`,hint:`Cherche le plus grand nombre de fois que ${b} va dans ${fr(a)}.`,tag:"Division euclidienne"})}
 case "diveu2":{const b=ri(11,60),q=ri(3,40),r=ri(0,b-1),a=b*q+r;const askR=Math.random()<.4;return In(`Division euclidienne de ${fr(a)} par ${b} : quel est le ${askR?"reste":"quotient"}&nbsp;?`,askR?r:q,{why:`${fr(a)} = ${b} × ${q} + ${r}, et ${r} &lt; ${b}.`,tag:"Division euclidienne"})}
 case "divdec":{const b=ri(2,9),q=rd(1,50,2),a=Math.round(b*q*100)/100;return In(`Calcule : ${fr(a)} ÷ ${b}`,a/b,{why:`${fr(a/b)} × ${b} = ${fr(a)}.`,hint:"Pose la division ; quand tu passes la virgule du dividende, mets la virgule au quotient.",tag:"Division décimale"})}
 case "par":{const a=ri(2,9),b=ri(2,9),c=ri(2,9),f=pick([0,1,2]);const e=f===0?[`(${a} + ${b}) × ${c}`,(a+b)*c]:f===1?[`${a} + ${b} × ${c}`,a+b*c]:[`${a*10} − (${b} + ${c})`,a*10-(b+c)];return In(`Calcule : ${e[0]}`,e[1],{why:"On calcule d'abord ce qui est entre parenthèses, puis les multiplications, puis les additions et soustractions.",hint:"Priorité : parenthèses, puis ×, puis + et −.",tag:"Parenthèses et priorités"})}
 case "ordre":{const a=ri(11,99)*pick([1,10]),b=ri(11,99);const e=a*b,r=Math.round(a/10)*10*Math.round(b/10)*10;const o=[e,e*10,Math.round(e/10)];return Qc(`Quel est le résultat le plus proche de ${fr(a)} × ${b} (sans poser l'opération)&nbsp;?`,[fr(r),fr(r*10),fr(r/10)],0,{why:`J'arrondis : ${fr(Math.round(a/10)*10)} × ${Math.round(b/10)*10} = ${fr(r)}.`,tag:"Ordre de grandeur"})}
}}}
const PRENOMS=["Inès","Noah","Jade","Malik","Lina","Yanis","Sami","Léa","Tom","Aya"];
function gProbleme(lvl){return ()=>{const P=pick(PRENOMS),k=ri(0,lvl>=2?6:3);switch(k){
 case 0:{const a=ri(120,900),b=ri(50,400);return In(`${P} a ${a} points dans un jeu. ${P} gagne encore ${b} points. Combien de points a ${P} maintenant&nbsp;?`,a+b,{why:`On ajoute : ${a} + ${b} = ${a+b}.`,tag:"Problème additif",unit:"points"})}
 case 1:{const t=ri(300,900),b=ri(80,t-100);return In(`Un collège a ${t} élèves. ${b} sont demi-pensionnaires. Combien ne le sont pas&nbsp;?`,t-b,{why:`Partie inconnue : ${t} − ${b} = ${t-b}.`,tag:"Problème additif",unit:"élèves"})}
 case 2:{const n=ri(3,12),p=ri(4,25);return In(`Un ticket de cinéma coûte ${p} €. Combien coûtent ${n} tickets&nbsp;?`,n*p,{why:`${n} fois ${p} : ${n} × ${p} = ${n*p}.`,tag:"Problème multiplicatif",unit:"€"})}
 case 3:{const n=ri(3,9),q=ri(4,15);return In(`${n*q} cartes sont partagées équitablement entre ${n} joueurs. Combien chaque joueur reçoit-il de cartes&nbsp;?`,q,{why:`${n*q} ÷ ${n} = ${q}.`,tag:"Partage",unit:"cartes"})}
 case 4:{const a=ri(4,30),k=ri(2,5);return In(`${P} a ${a} jeux. ${pick(PRENOMS.filter(x=>x!==P))} en a ${k} fois plus. Combien en a-t-il (ou elle)&nbsp;?`,a*k,{why:`« ${k} fois plus » : ${a} × ${k} = ${a*k}.`,tag:"Comparaison multiplicative",unit:"jeux"})}
 case 5:{const n=ri(3,8),p=ri(6,20),pay=Math.ceil(n*p/10)*10+pick([0,10,20]);return In(`${P} achète ${n} mangas à ${p} € et paie avec ${pay} €. Combien lui rend-on&nbsp;?`,pay-n*p,{why:`Prix : ${n} × ${p} = ${n*p} €. Rendu : ${pay} − ${n*p} = ${pay-n*p} €.`,hint:"Calcule d'abord le prix total.",tag:"Problème en deux étapes",unit:"€"})}
 case 6:{const b=ri(20,60),c=ri(3,9),bus=Math.ceil(c*b/50);const tot=c*b;return In(`${c} classes de ${b} élèves partent en sortie. Un car a 50 places. Combien faut-il de cars au minimum&nbsp;?`,Math.ceil(tot/50),{why:`${c} × ${b} = ${tot} élèves. ${tot} ÷ 50 = ${Math.floor(tot/50)} reste ${tot%50} : il faut ${Math.ceil(tot/50)} cars${tot%50?" (un car de plus pour les élèves qui restent)":""}.`,hint:"Attention au reste : personne ne doit rester à pied !",tag:"Problème en deux étapes",unit:"cars"})}
}}}
function gTrou(){return ()=>{const a=ri(3,9),b=ri(3,9),p=a*b,t=ri(p+10,p+200);const f=pick([0,1,2]);if(f===0)return In(`Complète : ${t} − … = ${a} × ${b}`,t-p,{why:`${a} × ${b} = ${p}, donc ${t} − ${t-p} = ${p}.`,hint:`Calcule d'abord ${a} × ${b}.`,tag:"Égalité à trous"});
 if(f===1)return In(`Complète : … × ${a} = ${p}`,b,{why:`${b} × ${a} = ${p}.`,tag:"Égalité à trous"});return In(`Complète : ${a*10} + … = ${b} × 20`,b*20-a*10>0?b*20-a*10:0,{why:`${b} × 20 = ${b*20}.`,tag:"Égalité à trous"})}}
function gSuite(){return ()=>{const a=ri(1,30),r=pick([2,3,4,5,7,9,11,25]),mul=Math.random()<.25;const L=mul?[a,a*2,a*4,a*8]:[a,a+r,a+2*r,a+3*r];const next=mul?a*16:a+4*r;
 return In(`Trouve le nombre suivant : ${L.map(fr).join(" ; ")} ; …`,next,{why:mul?"Chaque nombre est le double du précédent.":`On ajoute ${r} à chaque fois.`,hint:"Calcule l'écart entre deux nombres qui se suivent.",tag:"Suites"})}}
function gMotif(){return ()=>{const s=ri(2,4),k=ri(2,5),n=ri(5,10);return In(`Un motif est fait d'allumettes : étape 1 → ${s+k} allumettes, étape 2 → ${s+2*k}, étape 3 → ${s+3*k}. Combien en faut-il à l'étape ${n}&nbsp;?`,s+n*k,{why:`On ajoute ${k} allumettes à chaque étape : ${s} + ${n} × ${k} = ${s+n*k}.`,hint:`Combien d'allumettes en plus à chaque étape ?`,tag:"Motifs évolutifs"})}}
function gProgCalc(){return ()=>{const x=ri(2,12),a=ri(2,9),b=ri(1,20);const kind=Math.random()<.5;return In(`Programme de calcul : je choisis ${x}, je ${kind?`le multiplie par ${a}`:`lui ajoute ${b}`}, puis je ${kind?`ajoute ${b}`:`multiplie le résultat par ${a}`}. Quel est le résultat&nbsp;?`,kind?x*a+b:(x+b)*a,{why:kind?`${x} × ${a} = ${x*a}, puis + ${b} = ${x*a+b}.`:`${x} + ${b} = ${x+b}, puis × ${a} = ${(x+b)*a}.`,tag:"Programme de calcul"})}}
/* grandeurs */
const ULONG=["km","hm","dam","m","dm","cm","mm"],UMASS=["t","q","kg","hg","dag","g","dg","cg","mg"],UCONT=["hL","daL","L","dL","cL","mL"];
function conv(units,list){return ()=>{const from=ri(0,list.length-1);let to=ri(0,list.length-1);while(to===from)to=ri(0,list.length-1);const iF=units.indexOf(list[from]),iT=units.indexOf(list[to]);const v=Math.random()<.5?ri(1,99):rd(0.1,99,1);const r=v*10**(iT-iF);
 if(r<0.001||r>10**7)return conv(units,list)();return In(`Convertis : ${fr(v)} ${list[from]} = … ${list[to]}`,r,{why:`De ${list[from]} à ${list[to]}, on ${iT>iF?"multiplie":"divise"} par ${fr(10**Math.abs(iT-iF))} (${Math.abs(iT-iF)} colonne${Math.abs(iT-iF)>1?"s":""} dans le tableau).`,hint:"Utilise le tableau de conversion : un chiffre par colonne.",tag:"Conversions",unit:list[to]})}}
function gPerimPoly(){return ()=>{const n=ri(3,6),s=Array.from({length:n},()=>ri(2,15));return In(`Un polygone a des côtés de ${s.join(" cm, ")} cm. Quel est son périmètre&nbsp;?`,s.reduce((a,b)=>a+b),{why:`J'additionne toutes les longueurs : ${s.join(" + ")}.`,tag:"Périmètre",unit:"cm"})}}
function gPerimRect(){return ()=>{const L=ri(4,30),l=ri(2,L-1),sq=Math.random()<.3;return sq?In(`Quel est le périmètre d'un carré de ${L} cm de côté&nbsp;?`,4*L,{why:`${L} × 4 = ${4*L} cm.`,tag:"Périmètre",unit:"cm"}):In(`Quel est le périmètre d'un rectangle de ${L} cm sur ${l} cm&nbsp;?`,2*(L+l),{why:`(${L} + ${l}) × 2 = ${2*(L+l)} cm.`,hint:"(longueur + largeur) × 2",tag:"Périmètre",unit:"cm"})}}
function gAireCarreaux(){return ()=>{const n=ri(6,16),c=randomPoly(n,8,6);return In(`Chaque carreau mesure 1 cm². Quelle est l'aire de la figure&nbsp;?<br>${svgGridShape(c,8,6)}`,n,{why:`Je compte les carreaux : ${n}.`,hint:"Compte les carreaux un par un, en barrant ceux que tu as comptés.",tag:"Aires",unit:"cm²"})}}
function gAireRect(){return ()=>{const L=ri(3,20),l=ri(2,12),sq=Math.random()<.3;return sq?In(`Quelle est l'aire d'un carré de ${l} cm de côté&nbsp;?`,l*l,{why:`${l} × ${l} = ${l*l} cm².`,tag:"Aires",unit:"cm²"}):In(`Quelle est l'aire d'un rectangle de ${L} m sur ${l} m&nbsp;?`,L*l,{why:`longueur × largeur = ${L} × ${l} = ${L*l} m².`,hint:"Aire du rectangle = longueur × largeur.",tag:"Aires",unit:"m²"})}}
function gConvAire(){return ()=>{const U=["m²","dm²","cm²","mm²"];const f=ri(0,2),t=f+1;const v=ri(1,90);return Math.random()<.5?In(`Convertis : ${v} ${U[f]} = … ${U[t]}`,v*100,{why:`1 ${U[f]} = 100 ${U[t]}.`,hint:"Pour les aires, on passe d'une unité à la suivante en multipliant par 100.",tag:"Conversions d'aires",unit:U[t]}):In(`Convertis : ${v*100} ${U[t]} = … ${U[f]}`,v,{why:`100 ${U[t]} = 1 ${U[f]}.`,tag:"Conversions d'aires",unit:U[f]})}}
function gAngleType(){return ()=>{const d=pick([ri(20,80),90,ri(100,170)]);return Qc(`Cet angle est…<br>${svgAngle(d,ri(0,40))}`,["aigu","droit","obtus"],d<90?0:d===90?1:2,{keep:1,why:d<90?"Il est plus petit qu'un angle droit : il est aigu.":d===90?"C'est un angle droit (90°).":"Il est plus grand qu'un angle droit : il est obtus.",hint:"Compare-le avec le coin d'une équerre (angle droit).",tag:"Les angles"})}}
function gAngleMesure(){return ()=>{const d=10*ri(2,17);const c=[...new Set([d+30,d-30,180-d,d+60,d-50].filter(x=>x>0&&x<180&&x!==d))].slice(0,3);return Qc(`Estime la mesure de cet angle.<br>${svgAngle(d,ri(0,30))}`,[d,...c].map(x=>x+"°"),0,{why:`Il mesure ${d}°. Un angle droit mesure 90°, un angle plat 180°.`,hint:"Compare avec 90° (angle droit).",tag:"Mesurer un angle"})}}
function gHeure(sec){return ()=>{const h=ri(1,12),m=5*ri(0,11);return In(`Quelle heure indique l'horloge (le matin)&nbsp;? Écris sous la forme 8 h 25.<br>${svgClock(h,m)}`,[`${h} h ${String(m).padStart(2,"0")}`,`${h} h ${m}`,`${h}h${String(m).padStart(2,"0")}`,`${h}:${String(m).padStart(2,"0")}`],{why:`La petite aiguille indique ${h} h, la grande ${m} minutes.`,hint:"Petite aiguille : les heures. Grande aiguille : les minutes (chaque chiffre = 5 min).",tag:"Lire l'heure",kb:"text"})}}
function gDuree(){return ()=>{const h1=ri(8,15),m1=5*ri(0,11),d=5*ri(5,40);const t=h1*60+m1+d;const h2=Math.floor(t/60),m2=t%60;const hh=Math.floor(d/60),mm=d%60;
 return In(`Un film commence à ${h1} h ${String(m1).padStart(2,"0")} et finit à ${h2} h ${String(m2).padStart(2,"0")}. Combien de minutes dure-t-il&nbsp;?`,d,{why:`Je fais des bonds : de ${h1} h ${String(m1).padStart(2,"0")} à ${h1+1} h il y a ${60-m1} min… Total : ${d} min${hh?` = ${hh} h ${mm} min`:""}.`,hint:"Avance jusqu'à l'heure ronde, puis compte les heures et les minutes restantes.",tag:"Durées",unit:"min"})}}
function gConvTemps(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const h=ri(1,5);return In(`${h} h = … min`,h*60,{why:`1 h = 60 min, donc ${h} × 60 = ${h*60}.`,tag:"Convertir des durées",unit:"min"})}
 if(k===1){const m=ri(61,250);return In(`${m} min = … h … min. Combien d'heures entières&nbsp;?`,Math.floor(m/60),{why:`${m} = ${Math.floor(m/60)} × 60 + ${m%60} : ${Math.floor(m/60)} h ${m%60} min.`,tag:"Convertir des durées",unit:"h"})}
 if(k===2){const m=ri(2,10);return In(`${m} min = … s`,m*60,{why:"1 min = 60 s.",tag:"Convertir des durées",unit:"s"})}const j=ri(2,6);return In(`${j} jours = … h`,j*24,{why:"1 jour = 24 h.",tag:"Convertir des durées",unit:"h"})}}
/* géométrie */
function gPerpPar(){return ()=>{const t=pick([0,1,2]);const ang=t===0?90:t===1?0:ri(30,60);const rot=ri(0,60);const L=150;const c=[190,90];
 const d1=a=>[c[0]-L*Math.cos(a*Math.PI/180),c[1]+L*Math.sin(a*Math.PI/180),c[0]+L*Math.cos(a*Math.PI/180),c[1]-L*Math.sin(a*Math.PI/180)];
 let s="";const A=d1(rot);s+=`<line x1="${A[0]}" y1="${A[1]}" x2="${A[2]}" y2="${A[3]}" stroke="#1f5fae" stroke-width="3"/>`;
 if(t===1){const off=40,nx=Math.sin(rot*Math.PI/180)*off,ny=Math.cos(rot*Math.PI/180)*off;s+=`<line x1="${A[0]+nx}" y1="${A[1]+ny}" x2="${A[2]+nx}" y2="${A[3]+ny}" stroke="#e2701b" stroke-width="3"/>`}else{const B=d1(rot+ang);s+=`<line x1="${B[0]}" y1="${B[1]}" x2="${B[2]}" y2="${B[3]}" stroke="#e2701b" stroke-width="3"/>`;if(t===0){const u=[Math.cos(rot*Math.PI/180),-Math.sin(rot*Math.PI/180)],v=[Math.cos((rot+90)*Math.PI/180),-Math.sin((rot+90)*Math.PI/180)],k=14;s+=`<path d="M${c[0]+u[0]*k} ${c[1]+u[1]*k} L${c[0]+(u[0]+v[0])*k} ${c[1]+(u[1]+v[1])*k} L${c[0]+v[0]*k} ${c[1]+v[1]*k}" fill="none" stroke="#1f2a3a" stroke-width="2"/>`}}
 return Qc(`Les deux droites sont…<br>${SV(380,180,s,"deux droites")}`,["perpendiculaires","parallèles","sécantes, sans angle droit"],t,{keep:1,why:["Elles se coupent en formant un angle droit.","Elles ne se coupent jamais.","Elles se coupent, mais pas à angle droit."][t],hint:"Cherche le codage de l'angle droit, ou imagine les droites prolongées.",tag:"Droites"})}}
function gCercle(){return ()=>{const r=rd(1,12,ri(0,1));const k=pick([0,1,2]);if(k===0)return In(`Un cercle a un rayon de ${fr(r)} cm. Quel est son diamètre&nbsp;?`,2*r,{why:"diamètre = 2 × rayon",tag:"Le cercle",unit:"cm"});
 if(k===1)return In(`Un cercle a un diamètre de ${fr(2*r)} cm. Quel est son rayon&nbsp;?`,r,{why:"rayon = diamètre ÷ 2",tag:"Le cercle",unit:"cm"});const d=rd(0.5,15,1);return Qc(`Cercle de centre O et de rayon ${fr(r)} cm. OM = ${fr(d)} cm. Le point M est…`,["à l'intérieur du cercle","sur le cercle","à l'extérieur du cercle"],d<r?0:d===r?1:2,{keep:1,why:`On compare OM = ${fr(d)} cm et le rayon ${fr(r)} cm.`,tag:"Distance au centre"})}}
const SOLIDES=[["cube","6 faces carrées identiques"],["pavé droit","6 faces rectangulaires"],["pyramide","une base polygonale et des faces triangulaires qui se rejoignent en un sommet"],["prisme droit","deux bases polygonales identiques et des faces latérales rectangulaires"],["cylindre","deux disques et une surface courbe"],["cône","un disque et une surface courbe qui finit en pointe"],["boule","aucune face plane : elle est toute ronde"]];
function gSolide2(){return ()=>{const i=ri(0,SOLIDES.length-1),others=shuffle(SOLIDES.filter((_,j)=>j!==i)).slice(0,3);return Qc(`Quel solide a ${SOLIDES[i][1]}&nbsp;?`,[SOLIDES[i][0],...others.map(s=>s[0])],0,{why:`C'est ${["cube","pavé droit","prisme droit","cylindre","cône"].includes(SOLIDES[i][0])?"le":"la"} ${SOLIDES[i][0]}.`,tag:"Les solides"})}}
function gFacesSolide(){return ()=>{const t=pick([["cube",6,12,8],["pavé droit",6,12,8],["pyramide à base carrée",5,8,5],["pyramide à base triangulaire",4,6,4],["prisme droit à base triangulaire",5,9,6]]);const k=ri(0,2);return In(`Combien de ${["faces","arêtes","sommets"][k]} a un ${t[0]}&nbsp;?`,t[1+k],{why:`${t[0]} : ${t[1]} faces, ${t[2]} arêtes, ${t[3]} sommets.`,hint:"Dessine-le ou imagine-le, et compte sans oublier les faces cachées.",tag:"Faces, arêtes, sommets"})}}
const CROSS_=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];
function gPatron(){return ()=>{const want=Math.random()<.5;let c=randomHexomino(),ok=foldCube(c),tries=0;while(ok!==want&&tries<200){c=randomHexomino();ok=foldCube(c);tries++}
 return Vf(`Cette figure est-elle un patron du cube&nbsp;?<br>${svgNet(c)}`,ok,{why:ok?"Une fois pliée, chaque carré devient une face différente du cube.":"En pliant, deux carrés se superposent ou il manque une face.",hint:"Plie la figure dans ta tête, à partir d'un carré du milieu.",tag:"Patrons du cube"})}}
function gCubes(){return ()=>{const n=ri(2,3),m=ri(2,3);const H=Array.from({length:n},(_,y)=>Array.from({length:m},(_,x)=>ri(1,3)));for(let y=0;y<n;y++)for(let x=0;x<m;x++){if(y>0)H[y][x]=Math.min(H[y][x],H[y-1][x]);if(x>0)H[y][x]=Math.min(H[y][x],H[y][x-1])}
 const tot=H.flat().reduce((a,b)=>a+b,0);return In(`Combien de petits cubes faut-il pour construire cet assemblage (les cubes cachés sont posés sous ceux du dessus)&nbsp;?<br>${svgIso(H)}`,tot,{why:`Je compte colonne par colonne : ${H.flat().join(" + ")} = ${tot}.`,hint:"Compte la hauteur de chaque pile de cubes.",tag:"Vision dans l'espace",unit:"cubes"})}}
function gSymCells(){return ()=>{const cols=8,rows=6,ax=4;const set=randomPoly(ri(4,7),4,6).map(([x,y])=>[x,y]);const fixed=set,exp=set.map(([x,y])=>[2*ax-1-x,y]);
 return {type:"cells",q:"Colorie le symétrique de la figure bleue par rapport à l'axe rouge.",cols,rows,fixed,expected:exp,axes:[{x:ax}],why:"Chaque case est reportée à la même distance de l'axe, de l'autre côté.",hint:"Compte les cases entre chaque case bleue et l'axe.",tag:"Symétrie axiale"}}}
function gMilieu(){return ()=>{const a=ri(0,20),L=2*ri(2,10);return In(`Sur une droite graduée, A est à ${a} et B à ${a+L}. Où est le milieu de [AB]&nbsp;?`,a+L/2,{why:`AB = ${L}, la moitié est ${L/2} : ${a} + ${L/2} = ${a+L/2}.`,tag:"Milieu d'un segment"})}}
function gMediatrice(){return ()=>{const k=pick([0,1,2,3]);const T=[["La médiatrice d'un segment est perpendiculaire à ce segment.",true],["La médiatrice d'un segment passe par son milieu.",true],["Un point de la médiatrice de [AB] est à la même distance de A et de B.",true],["La médiatrice d'un segment passe toujours par une de ses extrémités.",false],["Si MA = MB, alors M est sur la médiatrice de [AB].",true],["La médiatrice de [AB] est parallèle à (AB).",false]];const t=pick(T);return Vf(t[0],t[1],{why:"La médiatrice de [AB] est la droite perpendiculaire à [AB] qui passe par son milieu. Tous ses points sont à égale distance de A et de B.",tag:"Médiatrice"})}}
function gBissectrice(){return ()=>{const a=2*ri(10,85);return In(`La bissectrice d'un angle de ${a}° le partage en deux angles. Combien mesure chacun&nbsp;?`,a/2,{why:`${a} ÷ 2 = ${a/2}°.`,tag:"Bissectrice",unit:"°"})}}
function gTriangle(){return ()=>{const T=[["Un triangle qui a 2 côtés de même longueur est…","isocèle",["équilatéral","rectangle","quelconque"]],["Un triangle qui a 3 côtés de même longueur est…","équilatéral",["isocèle seulement","rectangle","quelconque"]],["Un triangle qui a un angle droit est…","rectangle",["isocèle","équilatéral","obtus"]],["Dans un triangle équilatéral, chaque angle mesure…","60°",["90°","45°","180°"]],["Un triangle ABC avec AB = AC est isocèle en…","A",["B","C","aucun sommet"]],["Les médiatrices des trois côtés d'un triangle…","se coupent en un même point",["sont parallèles","ne se coupent jamais","sont toujours confondues"]],["Le centre du cercle circonscrit à un triangle est…","le point de rencontre des médiatrices",["le milieu d'un côté, toujours","un sommet du triangle","n'importe quel point"]],["Dans un triangle rectangle, le côté opposé à l'angle droit s'appelle…","l'hypoténuse",["la médiatrice","le diamètre","la bissectrice"]],["Un triangle peut-il avoir deux angles droits ?","non, jamais",["oui, toujours","oui, s'il est isocèle","oui, s'il est grand"]]];const t=pick(T);return Qc(t[0],[t[1],...t[2]],0,{why:`Réponse : ${t[1]}.`,tag:"Triangles"})}}
/* données et probabilités */
function gBarres(){return ()=>{const L=shuffle(["Foot","Basket","Hand","Tennis","Judo","Danse"]).slice(0,4),V=L.map(()=>ri(2,12));const k=ri(0,2);const i=ri(0,3);
 if(k===0)return In(`Combien d'élèves ont choisi <b>${L[i]}</b>&nbsp;?<br>${svgBars(L,V,"élèves")}`,V[i],{why:"Je lis la hauteur de la barre sur l'axe vertical.",tag:"Diagramme en barres",unit:"élèves"});
 if(k===1){const m=V.indexOf(Math.max(...V));if(V.filter(v=>v===V[m]).length>1)return gBarres()();return Qc(`Quel sport a été le plus choisi&nbsp;?<br>${svgBars(L,V,"élèves")}`,L,m,{keep:1,why:"C'est la barre la plus haute.",tag:"Diagramme en barres"})}
 return In(`Combien d'élèves ont répondu en tout&nbsp;?<br>${svgBars(L,V,"élèves")}`,V.reduce((a,b)=>a+b),{why:`J'additionne : ${V.join(" + ")}.`,tag:"Diagramme en barres",unit:"élèves"})}}
function gTableau(){return ()=>{const J=["Lundi","Mardi","Mercredi","Jeudi"],V=J.map(()=>rd(0.5,4,1));const i=ri(0,3);const t=`<table class="dt"><tr><th>Jour</th>${J.map(j=>`<th>${j}</th>`).join("")}</tr><tr><th>Temps d'écran (h)</th>${V.map(v=>`<td>${fr(v)}</td>`).join("")}</tr></table>`;
 return Math.random()<.5?In(`Quel est le temps d'écran du ${J[i].toLowerCase()}&nbsp;?${t}`,V[i],{why:"Je croise la ligne et la colonne.",tag:"Lire un tableau",unit:"h"}):In(`Quel est le temps d'écran total sur les 4 jours&nbsp;?${t}`,V.reduce((a,b)=>a+b),{why:`${V.map(fr).join(" + ")}.`,tag:"Lire un tableau",unit:"h"})}}
function gCertain(){return ()=>{const T=[["On lance un dé à 6 faces. Obtenir 7.","impossible"],["On lance un dé à 6 faces. Obtenir un nombre plus petit que 7.","certain"],["On lance une pièce. Obtenir pile.","possible"],["On tire une carte dans un jeu. Tirer un as.","possible"],["Dans un sac de billes toutes rouges, tirer une bille rouge.","certain"],["Dans un sac de billes toutes bleues, tirer une bille verte.","impossible"],["Il pleuvra demain.","possible"]];const t=pick(T);return Qc(t[0]+" Cet événement est…",["certain","possible","impossible"],["certain","possible","impossible"].indexOf(t[1]),{keep:1,why:"Certain : il arrive à coup sûr. Impossible : il ne peut pas arriver. Possible : il peut arriver ou non.",tag:"Hasard"})}}
function gChances(asFrac){return ()=>{const r=ri(1,8),b=ri(1,8),v=ri(0,5),T=r+b+v;const c=pick([["rouges",r],["bleues",b],["vertes",v]].filter(x=>x[1]>0));
 return asFrac?Qc(`Un sac contient ${r} billes rouges, ${b} bleues${v?` et ${v} vertes`:""}. On tire une bille au hasard. Quelle est la probabilité de tirer une bille ${c[0].slice(0,-1)}&nbsp;?`,[`${c[1]}/${T}`,`${T}/${c[1]}`,`${c[1]}/${T-c[1]}`,`1/${T}`].filter((x,i,a)=>a.indexOf(x)===i),0,{why:`${c[1]} issues favorables sur ${T} issues possibles : ${c[1]}/${T}.`,tag:"Probabilités"})
 :In(`Un sac contient ${r} billes rouges, ${b} bleues${v?` et ${v} vertes`:""}. On tire une bille au hasard. On a … chances sur ${T} de tirer une bille ${c[0].slice(0,-1)}.`,c[1],{why:`Il y a ${c[1]} billes ${c[0]} sur ${T} billes.`,tag:"Probabilités"})}}
/* proportionnalité et pourcentages */
function gPropor(lvl){return ()=>{const p=ri(2,15),a=ri(2,6),b=ri(7,12);const k=ri(0,lvl>=2?3:1);const P=pick(["tee-shirts","places de concert","jeux","livres"]);
 if(k===0)return In(`${a} ${P} coûtent ${a*p} €. Combien coûtent ${b} ${P}&nbsp;?`,b*p,{why:`1 coûte ${a*p} ÷ ${a} = ${p} €, donc ${b} coûtent ${b} × ${p} = ${b*p} €.`,hint:"Cherche d'abord le prix d'un seul.",tag:"Proportionnalité",unit:"€"});
 if(k===1){const n=pick([2,8,12]);return In(`Pour 4 personnes, il faut ${a*100} g de pâtes. Combien en faut-il pour ${n} personnes&nbsp;?`,a*25*n,{why:`Pour ${n} personnes : ${a*100} × ${n} ÷ 4 = ${a*25*n} g.`,hint:n===2?"C'est la moitié.":n===8?"C'est le double.":"C'est le triple.",tag:"Proportionnalité",unit:"g"})}
 if(k===2){const x=ri(2,9),y=ri(10,20);return In(`Tableau de proportionnalité : 1 → ${p} ; ${x} → … Complète.`,x*p,{why:`On multiplie par ${p} : ${x} × ${p} = ${x*p}.`,tag:"Tableau de proportionnalité"})}
 const a2=ri(2,5);return Vf(`${a2} cahiers coûtent ${a2*p} € et ${a2*2} cahiers coûtent ${a2*2*p+ri(1,3)} €. Le prix est-il proportionnel au nombre de cahiers&nbsp;?`,false,{why:`Si c'était proportionnel, ${a2*2} cahiers coûteraient le double : ${a2*2*p} €.`,tag:"Reconnaître la proportionnalité"})}}
function gPourcent(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const q=pick([10,20,25,50,75]),v=pick([20,40,60,80,100,120,200]);return In(`Calcule ${q} % de ${v}.`,q*v/100,{why:`${q} % de ${v} = ${v} × ${q} ÷ 100 = ${fr(q*v/100)}.`,hint:q===50?"50 % c'est la moitié.":q===25?"25 % c'est le quart.":q===10?"10 % c'est diviser par 10.":"Calcule 1 %, puis multiplie.",tag:"Pourcentages"})}
 if(k===1){const t=pick([20,25,40,50]),p=ri(1,t-1)*(100/t)%1===0?ri(1,t-1):t/2;return In(`Dans une classe de ${t} élèves, ${p} font du sport en club. Quel pourcentage cela représente-t-il&nbsp;?`,p/t*100,{why:`${p}/${t} = ${fr(p/t*100)}/100 = ${fr(p/t*100)} %.`,hint:`Transforme la fraction ${p}/${t} en fraction sur 100.`,tag:"Pourcentages",unit:"%"})}
 if(k===2){const p=pick([10,20,25,50]);return Qc(`${p} % correspond à la fraction…`,[...new Set(["1/"+(100/p),p+"/10","1/"+p,"100/"+p,p+"/1000","10/"+p])].filter((x,i)=>i===0||x!=="1/"+(100/p)).slice(0,4),0,{why:`${p} % = ${p}/100 = 1/${100/p}.`,tag:"Pourcentages"})}
 const pr=pick([20,40,60,80,120]),r=pick([10,25,50]);return In(`Un jeu coûte ${pr} €. Il est soldé à −${r} %. Combien coûte-t-il après la réduction&nbsp;?`,pr-pr*r/100,{why:`Réduction : ${r} % de ${pr} = ${fr(pr*r/100)} €. Nouveau prix : ${pr} − ${fr(pr*r/100)} = ${fr(pr-pr*r/100)} €.`,hint:"Calcule d'abord le montant de la réduction.",tag:"Pourcentages",unit:"€"})}}
function gEchelle(){return ()=>{const e=pick([100,1000,10000,100000]),c=ri(2,15);return In(`Sur un plan à l'échelle 1/${fr(e)}, deux points sont à ${c} cm. Quelle est la distance réelle en cm&nbsp;?`,c*e,{why:`1 cm sur le plan = ${fr(e)} cm en vrai : ${c} × ${fr(e)} = ${fr(c*e)} cm.`,tag:"Échelles",unit:"cm"})}}
/* pensée informatique */
const DIRS={"↑":[0,-1],"→":[1,0],"↓":[0,1],"←":[-1,0]};
function gDeplacement(withLoop){return ()=>{const cols=7,rows=6;let x=ri(1,5),y=ri(1,4);const sx=x,sy=y;const moves=[];let tries=0;while(moves.length<ri(4,6)&&tries<100){tries++;const d=pick(Object.keys(DIRS)),n=ri(1,2);const X=x+DIRS[d][0]*n,Y=y+DIRS[d][1]*n;if(X<0||Y<0||X>=cols||Y>=rows)continue;moves.push([d,n]);x=X;y=Y}
 const prog=moves.map(([d,n])=>`<span class="mv">${n}&nbsp;${d}</span>`).join(" ");const ans="ABCDEFG"[x]+(y+1);return In(`Le robot part de la case orange (${"ABCDEFG"[sx]}${sy+1}) et suit le programme : ${prog}. Sur quelle case arrive-t-il&nbsp;? (exemple : C4)<br>${svgMoveGrid(cols,rows,[sx,sy])}`,[ans,ans.toLowerCase()],{why:`Il arrive en ${ans}.`,hint:"Suis les flèches une par une avec ton doigt.",tag:"Déplacements",kb:"text"})}}
function gBoucle(){return ()=>{const n=ri(3,8),a=ri(10,60);const k=pick([0,1,2]);if(k===0)return In(`Un lutin exécute : <b>répéter ${n} fois [ avancer de ${a} pas ]</b>. De combien de pas avance-t-il en tout&nbsp;?`,n*a,{why:`${n} × ${a} = ${n*a}.`,tag:"Boucles",unit:"pas"});
 if(k===1){const s=pick([3,4,5,6,8]);return In(`Pour tracer un polygone régulier à ${s} côtés, de combien de degrés le lutin doit-il tourner à chaque coin&nbsp;?`,360/s,{why:`360 ÷ ${s} = ${360/s}°.`,tag:"Boucles",unit:"°"})}
 const v=ri(0,10),b=ri(2,5);return In(`Variable score = ${v}. On exécute : <b>répéter ${n} fois [ ajouter ${b} à score ]</b>. Combien vaut score à la fin&nbsp;?`,v+n*b,{why:`${v} + ${n} × ${b} = ${v+n*b}.`,tag:"Variables et boucles"})}}
function gCondition(){return ()=>{const s=ri(0,20),t=ri(5,15);return Qc(`<b>si</b> score &gt; ${t} <b>alors</b> dire « Bravo » <b>sinon</b> dire « Encore ». Avec score = ${s}, le lutin dit…`,["Bravo","Encore"],s>t?0:1,{keep:1,why:`${s} &gt; ${t} est ${s>t?"vrai":"faux"}.`,tag:"Conditions"})}}

function gPropLin(){return ()=>{const p=ri(2,9),a=ri(2,6),b=ri(2,6);const P=pick(["bouteilles d'eau","paquets de cartes","places de bus","crêpes"]);const u=pick(["€","g","min"]);
 return In(`${a} ${P} → ${a*p} ${u}. ${b} ${P} → ${b*p} ${u}. Combien pour ${a+b} ${P}&nbsp;?`,(a+b)*p,{why:`${a+b} = ${a} + ${b}, donc ${a*p} + ${b*p} = ${(a+b)*p} ${u}.`,hint:`${a+b}, c'est ${a} + ${b}.`,tag:"Proportionnalité",unit:u})}}
function gPerimDisque(){return ()=>{const d=ri(2,20),r=Math.random()<.5;return In(`Calcule le périmètre d'un cercle de ${r?"rayon":"diamètre"} ${r?d:2*d} cm. Prends π ≈ 3,14 et arrondis au dixième.`,Math.round(2*d*3.14*10)/10,{why:`Périmètre = π × diamètre ≈ 3,14 × ${2*d} = ${fr(2*d*3.14)} cm.`,hint:"Périmètre du cercle = π × diamètre (= 2 × π × rayon).",tag:"Périmètre du cercle",unit:"cm"})}}
function gVolume(){return ()=>{const a=ri(2,8),b=ri(2,6),c=ri(2,5);return In(`Un pavé droit est formé de cubes de 1 cm³ : ${a} cubes en longueur, ${b} en largeur et ${c} en hauteur. Quel est son volume&nbsp;?`,a*b*c,{why:`${a} × ${b} = ${a*b} cubes par couche, × ${c} couches = ${a*b*c} cm³.`,hint:"Compte les cubes d'une couche, puis multiplie par le nombre de couches.",tag:"Volumes",unit:"cm³"})}}
function gAngleCalc(){return ()=>{const k=pick([0,1,2]);if(k===0){const a=ri(10,80);return In(`Un angle droit est partagé en deux angles. L'un mesure ${a}°. Combien mesure l'autre&nbsp;?`,90-a,{why:`90 − ${a} = ${90-a}°.`,tag:"Calculer un angle",unit:"°"})}
 if(k===1){const a=ri(20,160);return In(`Un angle plat (180°) est partagé en deux. L'un mesure ${a}°. Combien mesure l'autre&nbsp;?`,180-a,{why:`180 − ${a} = ${180-a}°.`,tag:"Calculer un angle",unit:"°"})}
 const a=ri(30,80),b=ri(30,80);return In(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième&nbsp;?`,180-a-b,{why:`La somme des angles d'un triangle vaut 180° : 180 − ${a} − ${b} = ${180-a-b}°.`,tag:"Angles du triangle",unit:"°"})}}
function gFracEgal(){return ()=>{const d=ri(2,9),n=ri(1,d-1),k=ri(2,6);return Math.random()<.5?In(`Complète : ${n}/${d} = …/${d*k}`,n*k,{why:`On a multiplié le dénominateur par ${k}, on multiplie aussi le numérateur : ${n} × ${k} = ${n*k}.`,hint:`Par combien a-t-on multiplié ${d} ?`,tag:"Fractions égales"}):In(`Complète : ${n*k}/${d*k} = …/${d}`,n,{why:`On divise le numérateur et le dénominateur par ${k}.`,tag:"Fractions égales"})}}
function gFracEnt(){return ()=>{const d=ri(2,9),n=ri(1,2*d),e=ri(2,9);return In(`Calcule : ${e} × ${n}/${d} = …/${d}`,e*n,{why:`${e} × ${n}/${d} = ${e*n}/${d}.`,hint:"On multiplie le numérateur par l'entier.",tag:"Fraction × entier"})}}
function gQuotient(){return ()=>{const d=pick([2,4,5,8,10]),n=ri(1,4*d);return In(`Écris ${n}/${d} sous forme décimale.`,n/d,{why:`${n}/${d} = ${n} ÷ ${d} = ${fr(n/d)}.`,hint:"Une fraction est un quotient : divise le numérateur par le dénominateur.",tag:"Fraction-quotient"})}}
function gFreq(){return ()=>{const n=pick([20,50,100]),k=ri(1,n-1);return In(`On lance ${n} fois une pièce et on obtient ${k} fois « pile ». Quelle est la fréquence de « pile » (en écriture décimale)&nbsp;?`,k/n,{why:`${k}/${n} = ${fr(k/n)}. Plus on fait de lancers, plus la fréquence se rapproche de la probabilité 0,5.`,tag:"Fréquence"})}}
function gProbaEchelle(){return ()=>{const T=[["Tirer un nombre pair avec un dé à 6 faces",0.5],["Obtenir 7 avec un dé à 6 faces",0],["Tirer un roi dans un jeu de 52 cartes",4/52],["Obtenir un nombre de 1 à 6 avec un dé à 6 faces",1],["Obtenir 6 avec un dé à 6 faces",1/6]];const t=pick(T);const o=["0","1/6","1/13","1/2","1"];const g=t[1]===0?0:t[1]===1/6?1:t[1]===4/52?2:t[1]===.5?3:4;return Qc(`${t[0]}. Quelle est la probabilité&nbsp;?`,o,g,{keep:1,why:"Probabilité = nombre d'issues favorables ÷ nombre d'issues possibles. Elle est toujours entre 0 (impossible) et 1 (certain).",tag:"Probabilités"})}}

/* ================= Liste des chapitres du cycle 3 ================= */
/* ---------- CM1 ---------- */
CHAP("cm1-entiers","CM1","N","Les nombres entiers jusqu'à 999 999",[
 ["Lire et écrire un nombre","On groupe les chiffres par [[classes]] de 3 : la classe des [[mille]] et la classe des [[unités]]. On laisse un petit espace entre deux classes."+EX("<b>482 375</b> se lit : quatre-cent-quatre-vingt-deux-mille-trois-cent-soixante-quinze.")],
 ["La valeur des chiffres","Dans 482 375, le chiffre 8 est le chiffre des [[dizaines de mille]]. Le nombre de dizaines de mille est 48."+KEY("De droite à gauche : unités, dizaines, centaines, unités de mille, dizaines de mille, centaines de mille.")],
 ["Comparer et ranger","Le nombre qui a le plus de chiffres est le plus [[grand]]. S'ils ont autant de chiffres, on compare de [[gauche]] à droite. Signes : &lt; (plus petit que), &gt; (plus grand que)."],
 ["Les multiples","Un multiple de 2 se termine par [[0, 2, 4, 6 ou 8]]. Un multiple de 5 se termine par [[0 ou 5]]. Un multiple de 10 se termine par [[0]]."]],
 [["Valeur des chiffres, écrire un nombre",[gChiffreRang(6),gDecomp(5)]],["Comparer, ranger, multiples",[gCompEnt(6),gRangerEnt(6),gMultiple()]],["Tout mélangé, nombres plus grands",[gChiffreRang(6),gDecomp(6),gCompEnt(6),gRangerEnt(6),gMultiple()]]]);
CHAP("cm1-fractions","CM1","N","Les fractions",[
 ["Lire une fraction","Dans 3/5, le [[dénominateur]] 5 indique en combien de parts égales on partage l'unité. Le [[numérateur]] 3 indique combien de parts on prend."+`<div class="ex">${svgFracBar(3,5)}</div>`],
 ["Comparer à 1","Si le numérateur est plus petit que le dénominateur, la fraction est [[plus petite que 1]]. 7/4 = 4/4 + 3/4 = [[1 + 3/4]]."],
 ["Calculer","Avec le même dénominateur : 2/7 + 3/7 = [[5/7]]. On ajoute les numérateurs, on garde le dénominateur."],
 ["Fraction d'une quantité","Le quart de 20 : 20 ÷ 4 = [[5]]. Les 3/4 de 20 : 5 × 3 = [[15]]."]],
 [["Lire une fraction, comparer à 1",[gFracLire(8),gFracUnite()]],["Comparer, additionner",[gFracComp(),gFracAdd(false),gFracSup1()]],["Calculer, fraction d'une quantité",[gFracAdd(true),gFracQte(false),gFracSup1(),gFracComp()]]]);
CHAP("cm1-decimaux","CM1","N","Les nombres décimaux (dixièmes, centièmes)",[
 ["Fractions décimales","1 dixième = 1/10 = [[0,1]]. 1 centième = 1/100 = [[0,01]]. 23/100 = 0,23."],
 ["La virgule","Dans 15,37 : 15 est la [[partie entière]], 3 est le chiffre des [[dixièmes]], 7 celui des [[centièmes]]."],
 ["Comparer","Pour comparer 2,5 et 2,47, on écrit 2,50 et 2,47 : 2,50 &gt; 2,47. Attention : 2,5 est [[plus grand]] que 2,47 !"]],
 [["Fractions décimales, partie entière",[gFracDec(),gPartieEnt()]],["Droite graduée, comparer",[gDroiteDec(),gCompDec(2)]],["Ranger, arrondir, encadrer",[gRangerDec(2),gEncadrer(0),gPartieEnt(),gCompDec(2)]]]);
CHAP("cm1-calcul","CM1","N","Calcul mental et opérations",[
 ["Astuces de calcul mental","+ 9, c'est [[+ 10 − 1]]. × 5, c'est [[× 10 puis ÷ 2]]. × 4, c'est doubler [[deux]] fois."],
 ["× 10, 100, 1 000","Pour multiplier un entier par 100, on écrit [[deux zéros]] à droite : 37 × 100 = 3 700."],
 ["Opérations posées","Dans une addition ou une soustraction, on aligne les [[unités]]. La division euclidienne : 47 = 6 × 7 + [[5]] (le reste est plus petit que le diviseur)."],
 ["Les parenthèses","On calcule d'abord [[entre parenthèses]] : (4 + 3) × 2 = 14."]],
 [["Calcul mental",[gMental(["p9","m9","x10e","tab"])]],["Astuces et parenthèses",[gMental(["x5","x4","dist"]),gPose("par")]],["Opérations posées",[gPose("mul"),gPose("diveu"),gPose("add")]]]);
CHAP("cm1-problemes","CM1","N","Résoudre des problèmes",[
 ["Méthode","1. Je lis et je repère la [[question]]. 2. Je cherche les informations utiles. 3. Je choisis l'[[opération]]. 4. Je réponds par une [[phrase]]."],
 ["Choisir l'opération","Ajouter, réunir : [[addition]]. Chercher ce qui reste ou l'écart : [[soustraction]]. Plusieurs fois la même quantité : [[multiplication]]. Partager en parts égales : [[division]]."]],
 [["Une étape",[gProbleme(1)]],["Une ou deux étapes",[gProbleme(2)]],["Deux étapes",[gProbleme(2)]]]);
CHAP("cm1-algebre","CM1","N","Égalités à trous, suites et programmes de calcul",[
 ["Égalité à trous","Dans 7 × … = 56, le nombre manquant est [[8]] car 7 × 8 = 56."],
 ["Suites","2 ; 5 ; 8 ; 11… On ajoute [[3]] à chaque fois : le suivant est 14."],
 ["Programme de calcul","Je choisis 5, je multiplie par 3, j'ajoute 2 : 5 × 3 = 15, 15 + 2 = [[17]]."]],
 [["Égalités à trous",[gTrou()]],["Suites",[gSuite(),gTrou()]],["Programmes de calcul",[gProgCalc(),gSuite(),gTrou()]]]);
CHAP("cm1-longueurs","CM1","G","Longueurs et périmètre",[
 ["Les unités","km, hm, dam, [[m]], dm, cm, mm. 1 km = [[1 000]] m ; 1 m = [[100]] cm ; 1 cm = 10 mm."+KEY("Dans le tableau de conversion, on écrit un chiffre par colonne.")],
 ["Le périmètre","Le périmètre est la longueur du [[contour]] d'une figure. Rectangle : ([[longueur + largeur]]) × 2. Carré : côté × 4."]],
 [["Conversions de longueurs",[conv(ULONG,["km","m","cm","mm"])]],["Périmètres",[gPerimPoly(),gPerimRect()]],["Tout mélangé",[conv(ULONG,ULONG),gPerimRect(),gPerimPoly()]]]);
CHAP("cm1-masses","CM1","G","Masses et contenances",[
 ["Les masses","t, q, [[kg]], hg, dag, [[g]], dg, cg, mg. 1 kg = [[1 000]] g ; 1 t = 1 000 kg."],
 ["Les contenances","hL, daL, [[L]], dL, cL, mL. 1 L = [[100]] cL = 1 000 mL."]],
 [["Masses",[conv(UMASS,["t","kg","g","mg"])]],["Contenances",[conv(UCONT,["hL","L","dL","cL","mL"])]],["Masses et contenances",[conv(UMASS,UMASS),conv(UCONT,UCONT)]]]);
CHAP("cm1-aires","CM1","G","Les aires",[
 ["L'aire","L'aire est la mesure de la [[surface]] d'une figure. On peut la mesurer en comptant des [[carreaux]] identiques."],
 ["Aire et périmètre","Deux figures peuvent avoir la même aire et des [[périmètres]] différents."]],
 [["Compter les carreaux",[gAireCarreaux()]],["Aire et périmètre",[gAireCarreaux(),gPerimRect()]],["Rectangles",[gAireRect(),gAireCarreaux()]]]);
CHAP("cm1-angles","CM1","G","Les angles",[
 ["Vocabulaire","Un angle est formé par deux [[demi-droites]] de même origine : le [[sommet]]."],
 ["Types d'angles","Angle droit : comme le coin de l'[[équerre]]. Plus petit : angle [[aigu]]. Plus grand : angle [[obtus]]."]],
 [["Reconnaître un angle droit",[gAngleType()]],["Aigu, droit, obtus",[gAngleType()]],["Comparer et estimer",[gAngleType(),gAngleMesure()]]]);
CHAP("cm1-heures","CM1","G","Heures et durées",[
 ["Lire l'heure","La petite aiguille indique les [[heures]], la grande aiguille les [[minutes]]."+`<div class="ex">${svgClock(3,40)}<br>Il est 3 h 40 (ou 15 h 40).</div>`],
 ["Les durées","1 h = [[60]] min ; 1 jour = [[24]] h. Pour calculer une durée, on avance par [[bonds]] jusqu'aux heures rondes."]],
 [["Lire l'heure",[gHeure()]],["Convertir",[gConvTemps(),gHeure()]],["Calculer une durée",[gDuree(),gConvTemps()]]]);
CHAP("cm1-droites","CM1","E","Droites perpendiculaires et parallèles",[
 ["Perpendiculaires","Deux droites perpendiculaires se coupent en formant un [[angle droit]]. On les trace avec l'[[équerre]]."],
 ["Parallèles","Deux droites parallèles ne se [[coupent]] jamais. L'écart entre elles est toujours le [[même]]."]],
 [["Reconnaître",[gPerpPar()]],["Reconnaître (droites inclinées)",[gPerpPar()]],["Vrai ou faux",[gPerpPar(),gMediatrice()].slice(0,1)]]);
CHAP("cm1-cercle","CM1","E","Le cercle",[
 ["Vocabulaire","Tous les points du cercle sont à la même distance du [[centre]]. Cette distance est le [[rayon]]."],
 ["Diamètre","Le diamètre traverse le cercle en passant par le centre : diamètre = [[2 × rayon]]."]],
 [["Rayon et diamètre",[gCercle()]],["Intérieur ou extérieur ?",[gCercle()]],["Tout mélangé",[gCercle()]]]);
CHAP("cm1-solides","CM1","E","Les solides et les patrons",[
 ["Les solides","Un solide a des [[faces]], des [[arêtes]] (les segments où deux faces se touchent) et des [[sommets]]."+KEY("Cube : 6 faces carrées. Pavé droit : 6 faces rectangulaires. Pyramide : des faces triangulaires qui se rejoignent au sommet.")],
 ["Les patrons","Un patron est une figure à plat qui, une fois [[pliée]], forme le solide. Le cube a [[11]] patrons différents."]],
 [["Reconnaître les solides",[gSolide2()]],["Faces, arêtes, sommets",[gFacesSolide(),gSolide2()]],["Patrons du cube",[gPatron()]]]);
CHAP("cm1-donnees","CM1","D","Tableaux et diagrammes",[
 ["Lire un tableau","On croise une [[ligne]] et une [[colonne]] pour trouver une information."],
 ["Diagramme en barres","La hauteur de chaque barre se lit sur l'[[axe vertical]]. La barre la plus haute correspond au plus [[grand]] effectif."]],
 [["Lire un tableau",[gTableau()]],["Lire un diagramme",[gBarres()]],["Tableaux et diagrammes",[gTableau(),gBarres()]]]);
CHAP("cm1-hasard","CM1","D","Le hasard",[
 ["Vocabulaire","Un événement peut être [[certain]] (il arrive toujours), [[impossible]] (il n'arrive jamais) ou [[possible]]."],
 ["Les issues","Quand on lance un dé à 6 faces, il y a [[6]] issues possibles, qui ont toutes la même chance d'arriver."]],
 [["Certain, possible, impossible",[gCertain()]],["Compter les chances",[gChances(false)]],["Tout mélangé",[gCertain(),gChances(false)]]]);
CHAP("cm1-propor","CM1","P","Problèmes de proportionnalité",[
 ["Reconnaître","Si 1 ticket coûte 4 €, 2 tickets coûtent [[8]] €, 3 tickets coûtent [[12]] €. Le prix est proportionnel au nombre de tickets."],
 ["Raisonner","Si on achète 2 fois plus, on paie [[2 fois plus]]. Prix de 5 + prix de 3 = prix de [[8]]."]],
 [["Prix d'un objet",[gPropor(1)]],["Additionner les quantités",[gPropLin(),gPropor(1)]],["Problèmes variés",[gPropor(2),gPropLin()]]]);
CHAP("cm1-deplacements","CM1","I","Se repérer et se déplacer",[
 ["Coder une case","Une case se repère par une [[lettre]] (colonne) et un [[nombre]] (ligne) : B3."],
 ["Un programme","Un programme est une suite d'[[instructions]] qu'on exécute dans l'ordre. « 2 → » veut dire : avancer de [[2]] cases vers la droite."]],
 [["Suivre un programme",[gDeplacement()]],["Programmes plus longs",[gDeplacement()]],["Boucles",[gBoucle()]]]);
/* ---------- CM2 ---------- */
CHAP("cm2-entiers","CM2","N","Les grands nombres (jusqu'au milliard)",[
 ["Les classes","Classe des [[millions]], classe des mille, classe des unités. 25 304 000 se lit : vingt-cinq-millions-trois-cent-quatre-mille."],
 ["Comparer","On compare le [[nombre de chiffres]], puis les chiffres de [[gauche]] à droite."]],
 [["Valeur des chiffres",[gChiffreRang(9)]],["Écrire en chiffres",[gDecomp(9),gChiffreRang(9)]],["Comparer, ranger",[gCompEnt(9),gRangerEnt(9)]]]);
CHAP("cm2-fractions","CM2","N","Fractions",[
 ["Fraction et unité","5/3 = 3/3 + 2/3 = [[1 + 2/3]]."],
 ["Calculer","4/9 + 3/9 = [[7/9]]. 3 × 2/5 = [[6/5]]."],
 ["Fraction d'une quantité","Les 2/3 de 30 : 30 ÷ 3 = 10, puis 10 × 2 = [[20]]."]],
 [["Lire, comparer",[gFracLire(10),gFracComp(),gFracUnite()]],["Calculer",[gFracAdd(true),gFracEnt(),gFracSup1()]],["Fraction d'une quantité",[gFracQte(false),gFracAdd(true)]]]);
CHAP("cm2-decimaux","CM2","N","Nombres décimaux (jusqu'aux millièmes)",[
 ["Les rangs","Après la virgule : [[dixièmes]], [[centièmes]], [[millièmes]]. 1/1 000 = 0,001."],
 ["Comparer","3,4 &gt; 3,389 car 4 dixièmes &gt; [[3]] dixièmes."],
 ["Arrondir","Arrondi de 7,68 à l'unité : [[8]] (car 6 dixièmes ≥ 5)."]],
 [["Écritures",[gFracDec(),gDroiteDec()]],["Comparer, ranger",[gCompDec(3),gRangerDec(3)]],["Encadrer, arrondir",[gEncadrer(1),gArrondi()]]]);
CHAP("cm2-calcul","CM2","N","Calcul mental et opérations",[
 ["Calcul mental","× 50, c'est [[× 100 puis ÷ 2]]. ÷ 4, c'est prendre la [[moitié]] deux fois."],
 ["× et ÷ par 10, 100, 1 000","Les chiffres [[changent de rang]] : 3,45 × 100 = 345 ; 27 ÷ 10 = 2,7."],
 ["Division décimale","Quand on abaisse le chiffre des dixièmes, on place la [[virgule]] au quotient."]],
 [["Calcul mental",[gMental(["dbl","x50","d4","x5"])]],["× et ÷ par 10, 100, 1 000",[gMental(["x10d","d10d"])]],["Opérations",[gPose("muld"),gPose("divdec"),gPose("diveu2"),gPose("par")]]]);
CHAP("cm2-problemes","CM2","N","Problèmes et motifs",[
 ["Méthode","Je repère la [[question]], les données utiles, puis je fais un schéma si besoin."],
 ["Motifs","Dans un motif qui grandit, on cherche ce qu'on [[ajoute]] à chaque étape."]],
 [["Problèmes",[gProbleme(2)]],["Motifs et suites",[gMotif(),gSuite()]],["Programmes de calcul",[gProgCalc(),gMotif(),gProbleme(2)]]]);
CHAP("cm2-conversions","CM2","G","Conversions de mesures",[
 ["Le tableau","Pour les longueurs, masses et contenances, on passe d'une unité à la suivante en multipliant ou divisant par [[10]]."+KEY("km hm dam m dm cm mm — kg hg dag g dg cg mg — hL daL L dL cL mL")]],
 [["Longueurs",[conv(ULONG,ULONG)]],["Masses",[conv(UMASS,UMASS)]],["Contenances et mélange",[conv(UCONT,UCONT),conv(ULONG,ULONG),conv(UMASS,UMASS)]]]);
CHAP("cm2-aires","CM2","G","Aires du carré et du rectangle",[
 ["Formules","Aire du rectangle = [[longueur × largeur]]. Aire du carré = [[côté × côté]]."],
 ["Unités","cm², dm², m². 1 m² = [[100]] dm² ; 1 dm² = 100 cm²."]],
 [["Compter les carreaux",[gAireCarreaux()]],["Formules",[gAireRect()]],["Conversions d'aires",[gConvAire(),gAireRect()]]]);
CHAP("cm2-angles","CM2","G","Mesurer les angles",[
 ["L'unité","Un angle se mesure en [[degrés]] (°) avec un [[rapporteur]]. Angle droit : [[90°]]. Angle plat : 180°."],
 ["Calculer","Si un angle droit est partagé en deux angles, et que l'un mesure 30°, l'autre mesure [[60°]]."]],
 [["Aigu, droit, obtus",[gAngleType()]],["Estimer une mesure",[gAngleMesure()]],["Calculer",[gAngleCalc(),gBissectrice()]]]);
CHAP("cm2-durees","CM2","G","Durées",[
 ["Les unités","1 min = [[60]] s ; 1 h = 60 min ; 1 jour = 24 h."],
 ["Calculer","Un trajet de 9 h 45 à 11 h 10 : 15 min + 1 h + 10 min = [[1 h 25 min]]."]],
 [["Convertir",[gConvTemps()]],["Calculer une durée",[gDuree()]],["Tout mélangé",[gDuree(),gConvTemps(),gHeure()]]]);
CHAP("cm2-geometrie","CM2","E","Droites, cercles et figures",[
 ["Droites","Perpendiculaires : angle [[droit]]. Parallèles : ne se coupent [[jamais]]."],
 ["Le cercle","Rayon = distance du [[centre]] à un point du cercle. Diamètre = 2 × rayon."],
 ["Les triangles","Isocèle : [[2]] côtés égaux. Équilatéral : [[3]] côtés égaux. Rectangle : un angle droit."]],
 [["Droites",[gPerpPar()]],["Cercle",[gCercle()]],["Triangles",[gTriangle(),gCercle(),gPerpPar()]]]);
CHAP("cm2-symetrie","CM2","E","La symétrie axiale",[
 ["Le principe","Deux figures sont symétriques si elles se [[superposent]] par pliage le long de l'[[axe]]."],
 ["Sur quadrillage","Chaque point et son symétrique sont à la même [[distance]] de l'axe."]],
 [["Compléter une figure",[gSymCells()]],["Figures plus grandes",[gSymCells()]],["Encore plus",[gSymCells()]]]);
CHAP("cm2-espace","CM2","E","Solides, patrons et assemblages de cubes",[
 ["Faces, arêtes, sommets","Un cube a [[6]] faces, [[12]] arêtes et [[8]] sommets."],
 ["Assemblages","Pour compter les cubes, on compte la [[hauteur]] de chaque pile, sans oublier les cubes cachés."]],
 [["Solides",[gFacesSolide(),gSolide2()]],["Patrons",[gPatron()]],["Assemblages de cubes",[gCubes()]]]);
CHAP("cm2-donnees","CM2","D","Données et probabilités",[
 ["Diagrammes","Diagramme en [[barres]], diagramme [[circulaire]] (un « camembert »)."],
 ["Probabilités","Un sac contient 3 billes rouges et 5 bleues. On a [[3]] chances sur [[8]] de tirer une rouge."]],
 [["Diagrammes",[gBarres(),gTableau()]],["Chances",[gChances(false),gCertain()]],["Tout mélangé",[gBarres(),gChances(false)]]]);
CHAP("cm2-propor","CM2","P","Proportionnalité",[
 ["Reconnaître","Une situation est proportionnelle si, quand une quantité est multipliée par 2, l'autre est aussi [[multipliée par 2]]."],
 ["Résoudre","Pour 3 crêpes il faut 60 g de farine. Pour 6 crêpes : [[120]] g. Pour 9 crêpes : 60 + 120 = [[180]] g."]],
 [["Problèmes simples",[gPropor(1)]],["Linéarité",[gPropLin(),gPropor(2)]],["Est-ce proportionnel ?",[gPropor(2),gPropLin()]]]);
CHAP("cm2-algo","CM2","I","Algorithmes : boucles et conditions",[
 ["La boucle","« répéter 4 fois [avancer de 50, tourner de 90°] » trace un [[carré]]."],
 ["La condition","« [[si]] … alors … [[sinon]] … » : le programme choisit selon que la condition est vraie ou fausse."]],
 [["Déplacements",[gDeplacement()]],["Boucles",[gBoucle()]],["Conditions",[gCondition(),gBoucle()]]]);
/* ---------- 6e ---------- */
CHAP("6-entiers-dec","6e","N","Nombres entiers et décimaux",[
 ["Écritures d'un décimal","3,47 = 3 + 4/10 + 7/100 = 347/100 = [[3 + 47/100]] (nombre mixte)."],
 ["Repérer","Sur une droite graduée, chaque point a une [[abscisse]]."],
 ["Comparer et ranger","On compare chiffre à chiffre en partant de la [[gauche]]. Croissant : du plus [[petit]] au plus grand."]],
 [["Écritures",[gFracDec(),gChiffreRang(9),gPartieEnt()]],["Droite graduée",[gDroiteDec(),gCompDec(3)]],["Ranger",[gRangerDec(3),gCompDec(3)]]]);
CHAP("6-arrondis","6e","N","Arrondis, encadrements, ordres de grandeur",[
 ["Encadrer","4 &lt; 4,37 &lt; 5 (à l'unité) ; [[4,3]] &lt; 4,37 &lt; 4,4 (au dixième)."],
 ["Arrondir","L'arrondi est la valeur la plus [[proche]]. Arrondi de 4,37 au dixième : [[4,4]]."],
 ["Ordre de grandeur","Pour vérifier un résultat, on calcule avec des nombres [[arrondis]] : 48 × 21 ≈ 50 × 20 = 1 000."]],
 [["Encadrer",[gEncadrer(1)]],["Arrondir",[gArrondi()]],["Ordres de grandeur",[gPose("ordre"),gArrondi()]]]);
CHAP("6-calcul","6e","N","Multiplier des décimaux",[
 ["× 0,1 ; 0,01 ; 0,001","Multiplier par 0,1, c'est [[diviser par 10]]."],
 ["Produit de décimaux","2,4 × 1,3 : je calcule 24 × 13 = 312, puis je place la virgule : il y a [[2]] chiffres après la virgule dans les facteurs, donc [[3,12]]."],
 ["Priorités","× et ÷ sont prioritaires sur [[+ et −]]."]],
 [["× par 10, 100, 0,1…",[gMental(["x10d","d10d","x01"])]],["Produits",[gPose("muld"),gPose("muldd")]],["Priorités",[gPose("par"),gMental(["dist"])]]]);
CHAP("6-divisions","6e","N","Divisions",[
 ["Division euclidienne","a = b × q + r avec r &lt; [[b]]. 87 = 6 × 14 + [[3]]."],
 ["Division décimale","On peut continuer la division après la virgule en ajoutant des [[zéros]]."],
 ["Multiples et diviseurs","Si la division de a par b tombe juste (reste 0), a est un [[multiple]] de b."]],
 [["Division euclidienne",[gPose("diveu"),gPose("diveu2")]],["Division décimale",[gPose("divdec")]],["Multiples",[gMultiple(),gPose("diveu2")]]]);
CHAP("6-fractions","6e","N","Les fractions",[
 ["Fraction-quotient","a/b est le nombre qui, multiplié par b, donne [[a]]. 7/4 = 7 ÷ 4 = [[1,75]]."],
 ["Fractions égales","On peut multiplier ou diviser le numérateur et le dénominateur par le [[même]] nombre : 2/3 = 8/12."],
 ["Calculer","2/7 + 4/7 = 6/7 ; 5 × 2/3 = [[10/3]]."]],
 [["Écritures",[gQuotient(),gFracSup1(),gFracLire(12)]],["Fractions égales, comparer",[gFracEgal(),gFracComp()]],["Calculer",[gFracAdd(true),gFracEnt(),gFracQte(false)]]]);
CHAP("6-pourcentages","6e","N","Les pourcentages",[
 ["Définition","25 % signifie [[25 sur 100]] : 25 % = 25/100 = 0,25."],
 ["Appliquer","10 % de 80 = 80 × 10 ÷ 100 = [[8]]. 50 % = la [[moitié]] ; 25 % = le [[quart]]."],
 ["Proportion","12 élèves sur 20 : 12/20 = 60/100 = [[60 %]]."]],
 [["Sens d'un pourcentage",[gPourcent()]],["Appliquer",[gPourcent()]],["Soldes et proportions",[gPourcent()]]]);
CHAP("6-algebre","6e","N","Suites, motifs et programmes de calcul",[
 ["Motifs","Si on ajoute 3 allumettes à chaque étape, à l'étape n il en faut « départ + n × [[3]] »."],
 ["Programmes","Un programme de calcul enchaîne des [[opérations]] sur un nombre choisi."]],
 [["Suites",[gSuite()]],["Motifs",[gMotif()]],["Programmes et égalités",[gProgCalc(),gTrou(),gMotif()]]]);
CHAP("6-perimetres","6e","G","Périmètres (et cercle)",[
 ["Polygones","Le périmètre d'un polygone est la [[somme]] des longueurs de ses côtés."],
 ["Cercle","Périmètre du cercle = [[π × diamètre]] ≈ 3,14 × diamètre. Le périmètre est [[proportionnel]] au diamètre."]],
 [["Polygones",[gPerimPoly(),gPerimRect()]],["Cercles",[gPerimDisque()]],["Conversions et périmètres",[conv(ULONG,ULONG),gPerimDisque(),gPerimRect()]]]);
CHAP("6-aires","6e","G","Aires",[
 ["Formules","Rectangle : [[L × l]]. Carré : côté × côté."],
 ["Unités","Pour les aires, on passe d'une unité à la suivante en multipliant par [[100]] : 1 m² = 100 dm²."]],
 [["Compter, calculer",[gAireCarreaux(),gAireRect()]],["Conversions",[gConvAire()]],["Problèmes",[gAireRect(),gConvAire()]]]);
CHAP("6-volumes","6e","G","Volumes",[
 ["L'unité","Le cm³ est le volume d'un [[cube]] de 1 cm de côté."],
 ["Compter","Volume d'un pavé : nombre de cubes d'une [[couche]] × nombre de couches."]],
 [["Assemblages",[gCubes()]],["Pavés droits",[gVolume()]],["Tout mélangé",[gVolume(),gCubes()]]]);
CHAP("6-angles","6e","G","Angles",[
 ["Mesurer","On place le centre du rapporteur sur le [[sommet]] et le zéro sur un côté."],
 ["Calculer","La somme des angles d'un triangle vaut [[180°]]."]],
 [["Estimer",[gAngleMesure(),gAngleType()]],["Calculer",[gAngleCalc()]],["Bissectrice",[gBissectrice(),gAngleCalc()]]]);
CHAP("6-durees","6e","G","Durées",[
 ["Conversions","1 h = 60 min = [[3 600]] s. 2,5 h = [[2 h 30 min]]."],
 ["Calculs","Pour additionner des durées, on regroupe 60 min en [[1 h]]."]],
 [["Convertir",[gConvTemps()]],["Calculer",[gDuree()]],["Tout mélangé",[gDuree(),gConvTemps()]]]);
CHAP("6-cercle","6e","E","Distance, milieu et cercle",[
 ["Distance et milieu","Le milieu I de [AB] est sur [AB] et IA = IB = [[AB ÷ 2]]."],
 ["Cercle et disque","Le cercle de centre O et de rayon r est formé des points à la distance [[r]] de O. Le disque contient aussi les points [[intérieurs]]."],
 ["Corde","Une corde relie deux points du cercle. Le diamètre est la plus [[longue]] corde."]],
 [["Milieu",[gMilieu()]],["Cercle",[gCercle()]],["Tout mélangé",[gMilieu(),gCercle()]]]);
CHAP("6-mediatrice","6e","E","Médiatrice et bissectrice",[
 ["Médiatrice","La médiatrice de [AB] est la droite [[perpendiculaire]] à [AB] passant par son [[milieu]]."],
 ["Propriété","Tout point de la médiatrice est à égale [[distance]] de A et de B."],
 ["Bissectrice","La bissectrice partage un angle en deux angles de même [[mesure]]."]],
 [["Médiatrice",[gMediatrice()]],["Bissectrice",[gBissectrice()]],["Tout mélangé",[gMediatrice(),gBissectrice()]]]);
CHAP("6-triangles","6e","E","Triangles",[
 ["Triangles particuliers","Isocèle : 2 côtés égaux. Équilatéral : 3 côtés égaux. Rectangle : un angle [[droit]]."],
 ["Cercle circonscrit","Les trois médiatrices d'un triangle se coupent en un point : le centre du cercle [[circonscrit]]."],
 ["Angles","Somme des angles : [[180°]]."]],
 [["Reconnaître",[gTriangle()]],["Angles",[gAngleCalc()]],["Médiatrices",[gMediatrice(),gTriangle()]]]);
CHAP("6-symetrie","6e","E","Symétrie axiale",[
 ["Définition","Le symétrique de A par rapport à la droite d est A' tel que d est la [[médiatrice]] de [AA']."],
 ["Propriétés","La symétrie conserve les [[longueurs]], les angles et les aires."]],
 [["Sur quadrillage",[gSymCells()]],["Encore",[gSymCells()]],["Avec la médiatrice",[gSymCells(),gMediatrice()]]]);
CHAP("6-espace","6e","E","Vision dans l'espace",[
 ["Patrons","Un patron du cube a [[6]] faces carrées."],
 ["Assemblages","Compte les cubes [[cachés]] sous ceux qu'on voit."]],
 [["Solides",[gFacesSolide()]],["Patrons",[gPatron()]],["Assemblages",[gCubes()]]]);
CHAP("6-donnees","6e","D","Données et probabilités",[
 ["Données","Un tableau permet d'organiser des [[données]] ; un diagramme permet de les comparer."],
 ["Probabilité","Probabilité = issues [[favorables]] ÷ issues possibles. Elle est comprise entre [[0]] et [[1]]."],
 ["Fréquence","Si on répète beaucoup une expérience, la fréquence se rapproche de la [[probabilité]]."]],
 [["Lire des données",[gTableau(),gBarres()]],["Probabilités",[gChances(true),gProbaEchelle()]],["Fréquences",[gFreq(),gChances(true)]]]);
CHAP("6-propor","6e","P","Proportionnalité",[
 ["Définition","Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en [[multipliant]] toujours par le même nombre."],
 ["Procédures","Passage par l'[[unité]], linéarité (additionner ou multiplier les colonnes), tableau."]],
 [["Problèmes",[gPropor(2)]],["Tableaux",[gPropor(2),gPropLin()]],["Reconnaître",[gPropor(2)]]]);
CHAP("6-echelles","6e","P","Échelles",[
 ["Définition","Une échelle 1/1 000 signifie que 1 cm sur le plan représente [[1 000]] cm en réalité."]],
 [["Calculer une distance",[gEchelle()]],["Échelles et conversions",[gEchelle(),conv(ULONG,ULONG)]],["Problèmes",[gEchelle(),gPropor(2)]]]);
CHAP("6-algo","6e","I","Algorithmique",[
 ["Instructions","Un programme = des instructions exécutées dans l'[[ordre]]."],
 ["Boucles et conditions","Une [[boucle]] répète des instructions. Une [[condition]] permet de choisir."],
 ["Variables","Une [[variable]] est une boîte qui contient une valeur qui peut changer (score, vies…)."]],
 [["Déplacements",[gDeplacement()]],["Boucles et variables",[gBoucle()]],["Conditions",[gCondition(),gBoucle()]]]);

/* ================= Programme complet : cycle 4 (5e, 4e, 3e) ================= */
GDOM.F={o:"coeur",n:"Proportionnalité, fonctions",c:"#e2701b",l:"#FFF1E2",i:"f(x)"};
const rs=v=>fr(v);                                   /* relatif écrit avec − */
const pz=v=>v<0?`(${fr(v)})`:fr(v);                   /* relatif entre parenthèses s'il est négatif */
const ansV=v=>{const a=fr(v);return [a,a.replace("−","-")]};
function lin(a,b,x="x"){/* écrit ax + b */let s=a===0?"":a===1?x:a===-1?"−"+x:fr(a)+x;if(b)s+=s?(b>0?" + ":" − ")+fr(Math.abs(b)):fr(b);return s||"0"}
const ansE=s=>[s,s.replace(/−/g,"-"),s.replace(/\s/g,"")];
function frac(n,d){const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?fr(n):`${n<0?"−":""}${Math.abs(n)}/${d}`}
const ansF=(n,d)=>{const f=frac(n,d);const out=[f,f.replace("−","-")];if(d!==0&&Math.abs(n/d*1000-Math.round(n/d*1000))<1e-9){out.push(fr(n/d))}return out};
/* ---------- repère ---------- */
function svgRepere(R,items,lab="repère"){const S=Math.min(26,300/(2*R)),W=2*R*S+40,o=W/2;const X=x=>o+x*S,Y=y=>o-y*S;let s="";
 for(let i=-R;i<=R;i++){s+=`<line x1="${X(i)}" y1="${Y(-R)}" x2="${X(i)}" y2="${Y(R)}" stroke="#e3e8ef"/><line x1="${X(-R)}" y1="${Y(i)}" x2="${X(R)}" y2="${Y(i)}" stroke="#e3e8ef"/>`}
 s+=`<line x1="${X(-R)}" y1="${Y(0)}" x2="${X(R)+6}" y2="${Y(0)}" stroke="#1f2a3a" stroke-width="2"/><line x1="${X(0)}" y1="${Y(-R)}" x2="${X(0)}" y2="${Y(R)-6}" stroke="#1f2a3a" stroke-width="2"/>`;
 for(let i=-R;i<=R;i++)if(i&&i%(R>6?2:1)===0){s+=`<text x="${X(i)}" y="${Y(0)+15}" font-size="11" text-anchor="middle" fill="#5a6472">${fr(i)}</text><text x="${X(0)-5}" y="${Y(i)+4}" font-size="11" text-anchor="end" fill="#5a6472">${fr(i)}</text>`}
 s+=`<text x="${X(0)-5}" y="${Y(0)+15}" font-size="11" text-anchor="end" fill="#5a6472">0</text>`;
 items.forEach(it=>{if(it.line){const [a,b]=it.line;const x1=-R,x2=R;s+=`<line x1="${X(x1)}" y1="${Y(a*x1+b)}" x2="${X(x2)}" y2="${Y(a*x2+b)}" stroke="${it.c||"#1f5fae"}" stroke-width="3" clip-path="url(#rc)"/>`}
  else s+=`<circle cx="${X(it.x)}" cy="${Y(it.y)}" r="5.5" fill="#d92d20"/><text x="${X(it.x)+8}" y="${Y(it.y)-8}" font-size="16" font-weight="700" fill="#d92d20">${it.t}</text>`});
 return `<svg viewBox="0 0 ${W} ${W}" width="${W}" style="max-width:100%;height:auto" role="img" aria-label="${lab}" font-family="Lexend,Arial"><defs><clipPath id="rc"><rect x="${X(-R)}" y="${Y(R)}" width="${2*R*S}" height="${2*R*S}"/></clipPath></defs>${s}</svg>`}
/* triangle schématique : P = 3 points [x,y] (repère écran 0-300), lab = noms, sides = textes sur [P0P1],[P1P2],[P2P0], right = indice de l'angle droit */
function svgTri(P,lab,sides,right=-1,extra=""){let s=`<polygon points="${P.map(p=>p.join(",")).join(" ")}" fill="#E8F0FB" stroke="#1f2a3a" stroke-width="2.5"/>`;
 const c=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
 if(right>=0){const A=P[right],B=P[(right+1)%3],C2=P[(right+2)%3],u=[(B[0]-A[0]),(B[1]-A[1])],v=[(C2[0]-A[0]),(C2[1]-A[1])],nu=Math.hypot(...u),nv=Math.hypot(...v),k=14;
  s+=`<path d="M${A[0]+u[0]/nu*k} ${A[1]+u[1]/nu*k} l${v[0]/nv*k} ${v[1]/nv*k} l${-u[0]/nu*k} ${-u[1]/nu*k}" fill="none" stroke="#1f2a3a" stroke-width="2"/>`}
 P.forEach((p,i)=>{const d=[p[0]-c[0],p[1]-c[1]],n=Math.hypot(...d);s+=`<text x="${p[0]+d[0]/n*16}" y="${p[1]+d[1]/n*16+5}" font-size="17" font-weight="700" text-anchor="middle" fill="#1f2a3a">${lab[i]}</text>`});
 sides.forEach((t,i)=>{if(!t)return;const a=P[i],b=P[(i+1)%3],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=[m[0]-c[0],m[1]-c[1]],n=Math.hypot(...d);const ux=d[0]/n,uy=d[1]/n;s+=`<text x="${m[0]+ux*12}" y="${m[1]+uy*16+5}" font-size="15" text-anchor="${ux<-.3?"end":ux>.3?"start":"middle"}" fill="#c4520f" font-weight="700">${t}</text>`});
 return SV(360,260,`<g transform="translate(30,26)">${s}${extra}</g>`,"triangle")}
/* ================= générateurs 5e ================= */
function gPrio(){return ()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(2,6);const F=[[`${a} + ${b} × ${c}`,a+b*c],[`${a*c} − ${b} × ${c} + ${d}`,a*c-b*c+d],[`${a*b} ÷ ${b} + ${c} × ${d}`,a+c*d],[`(${a} + ${b}) × ${c} − ${d}`,(a+b)*c-d],[`${c} × (${a+b} − ${b}) + ${d}`,c*a+d],[`${a+10} − ${a} × 2 + ${c}`,a+10-2*a+c]].filter(x=>x[1]>=0);const t=pick(F);
 return In(`Calcule : ${t[0]}`,t[1],{why:"Ordre : parenthèses, puis × et ÷ (de gauche à droite), puis + et − (de gauche à droite).",hint:"Commence par les parenthèses, puis les multiplications et divisions.",tag:"Priorités opératoires"})}}
function gDistrib(){return ()=>{const k=ri(2,9),a=ri(11,99),b=pick([99,101,98,102,19,21]);return Math.random()<.5?In(`Calcule astucieusement : ${k} × ${b}`,k*b,{why:`${k} × ${b} = ${k} × ${Math.round(b/10)*10} ${b<Math.round(b/10)*10?"−":"+"} ${k} × ${Math.abs(b-Math.round(b/10)*10)}.`,hint:`Écris ${b} = ${Math.round(b/10)*10} ${b<Math.round(b/10)*10?"−":"+"} ${Math.abs(b-Math.round(b/10)*10)}.`,tag:"Distributivité"}):In(`Calcule : ${k} × ${a} + ${k} × ${100-a}`,k*100,{why:`${k} × (${a} + ${100-a}) = ${k} × 100.`,hint:"Factorise par le nombre commun.",tag:"Distributivité"})}}
function gDivisib(){return ()=>{const k=pick([2,3,5,9,10]);let n=ri(100,9999);if(Math.random()<.5)n=n-n%k;const ok=n%k===0;return Vf(`${fr(n)} est divisible par ${k}.`,ok,{why:k===3||k===9?`Somme des chiffres : ${String(n).split("").join(" + ")} = ${String(n).split("").reduce((a,b)=>a+ +b,0)}, ${ok?"":"pas "}dans la table de ${k}.`:`Regarde le chiffre des unités : ${n%10}.`,hint:k===3||k===9?`Un nombre est divisible par ${k} si la somme de ses chiffres est divisible par ${k}.`:"Regarde le dernier chiffre.",tag:"Critères de divisibilité"})}}
const PREM=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
function gPremier(){return ()=>{if(Math.random()<.5){const n=ri(2,99);const p=PREM.includes(n);return Vf(`${n} est un nombre premier.`,p,{why:p?`${n} n'a que deux diviseurs : 1 et ${n}.`:`${n} a d'autres diviseurs que 1 et lui-même (par exemple ${[2,3,5,7].find(d=>n%d===0&&n!==d)||1}).`,tag:"Nombres premiers"})}
 const a=pick([2,3,5,7]),b=pick([2,3,5,7,11]),n=a*b*pick([1,2,3]);const ds=[];for(let d=1;d<=n;d++)if(n%d===0)ds.push(d);return In(`Combien le nombre ${n} a-t-il de diviseurs&nbsp;?`,ds.length,{why:`Diviseurs de ${n} : ${ds.join(" ; ")}.`,hint:"Cherche les paires de nombres dont le produit fait "+n+".",tag:"Diviseurs"})}}
function gRelDef(){return ()=>{const k=pick([0,1,2,3]);const a=ri(-20,20)||-7;if(k===0)return In(`Quel est l'opposé de ${fr(a)}&nbsp;?`,ansV(-a),{why:"Deux nombres opposés ont la même distance à zéro mais des signes contraires.",tag:"Opposé"});
 if(k===1){let b=a;while(b===a)b=ri(-20,20);return Qc(`Complète : ${fr(a)} … ${fr(b)}`,["&lt;","&gt;"],a<b?0:1,{keep:1,why:"Sur une droite graduée, le plus petit est le plus à gauche. Entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro.",tag:"Comparer des relatifs"})}
 if(k===2){const L=[...new Map([a,ri(-15,15),ri(-15,15),-ri(1,15),rd(-9,9,1)].map(v=>[fr(v),v])).values()].slice(0,4);const s=L.slice().sort((x,y)=>x-y);return Qc(`Quel est le plus petit nombre&nbsp;?`,L.map(fr),L.indexOf(s[0]),{why:`${fr(s[0])} est le plus à gauche sur la droite graduée.`,tag:"Ranger des relatifs"})}
 const v=ri(-5,5)||2;return In(`Quelle est l'abscisse du point rouge&nbsp;?<br>${svgLine(-6,6,1,[{v,t:"?"}],x=>x%2===0)}`,ansV(v),{why:`Le point est à ${Math.abs(v)} unité(s) ${v<0?"à gauche":"à droite"} de zéro.`,tag:"Droite graduée"})}}
function gRelAdd(dec){return ()=>{const R=()=>dec&&Math.random()<.4?rd(-9,9,1):ri(-15,15)||3;const a=R(),b=R(),k=pick([0,1,2]);
 if(k===0)return In(`Calcule : ${fr(a)} + ${pz(b)}`,ansV(a+b),{why:Math.sign(a)===Math.sign(b)?"Même signe : on ajoute les distances à zéro et on garde le signe.":"Signes contraires : on soustrait les distances à zéro et on prend le signe de celui qui a la plus grande distance à zéro.",hint:"Pense à des gains (+) et des pertes (−).",tag:"Addition de relatifs"});
 if(k===1)return In(`Calcule : ${fr(a)} − ${pz(b)}`,ansV(a-b),{why:`Soustraire un nombre, c'est ajouter son opposé : ${fr(a)} + ${pz(-b)} = ${fr(a-b)}.`,hint:"Soustraire, c'est ajouter l'opposé.",tag:"Soustraction de relatifs"});
 const c=R();return In(`Calcule : ${fr(a)} + ${pz(b)} − ${pz(c)}`,ansV(a+b-c),{why:`On transforme les soustractions en additions, puis on regroupe positifs et négatifs.`,tag:"Enchaîner des calculs"})}}
function gTemp(){return ()=>{const t1=ri(-12,8),d=ri(3,15);const up=Math.random()<.5;return In(`Le matin il fait ${fr(t1)} °C. La température ${up?"monte":"baisse"} de ${d} °C. Quelle température fait-il ensuite&nbsp;?`,ansV(up?t1+d:t1-d),{why:`${fr(t1)} ${up?"+":"−"} ${d} = ${fr(up?t1+d:t1-d)} °C.`,tag:"Problèmes avec des relatifs",unit:"°C"})}}
function gFracComp5(){return ()=>{const d=ri(2,6),k=ri(2,4),D=d*k,a=ri(1,2*d),b=ri(1,2*D);if(a*k===b)return gFracComp5()();return Qc(`Complète : ${a}/${d} … ${b}/${D}`,["&lt;","&gt;"],a*k<b?0:1,{keep:1,why:`${a}/${d} = ${a*k}/${D}. On compare ${a*k}/${D} et ${b}/${D}.`,hint:`Écris ${a}/${d} avec le dénominateur ${D}.`,tag:"Comparer des fractions"})}}
function gFracAdd5(sub){return ()=>{const d=ri(2,6),k=ri(2,4),D=d*k,a=ri(1,d),b=ri(1,D);const s=sub&&Math.random()<.5&&a*k>b;const n=s?a*k-b:a*k+b;
 return In(`Calcule et donne le résultat sous forme de fraction : ${a}/${d} ${s?"−":"+"} ${b}/${D}`,ansF(n,D).concat([`${n}/${D}`]),{why:`${a}/${d} = ${a*k}/${D}, donc ${a*k}/${D} ${s?"−":"+"} ${b}/${D} = ${n}/${D}${gcd(n,D)>1?` = ${frac(n,D)}`:""}.`,hint:"Mets d'abord les deux fractions au même dénominateur.",tag:"Additionner des fractions"})}}
function gCarres(){return ()=>{const k=pick([0,1,2,3]);const n=ri(0,12);if(k===0)return In(`${n}² = …`,n*n,{why:`${n}² = ${n} × ${n} = ${n*n}.`,hint:"Le carré d'un nombre, c'est ce nombre multiplié par lui-même.",tag:"Carrés"});
 if(k===1){const c=ri(1,5);return In(`${c}³ = …`,c**3,{why:`${c}³ = ${c} × ${c} × ${c}.`,tag:"Cubes"})}
 if(k===2){const a=ri(2,6),b=ri(1,9);return In(`Calcule : ${a}² + ${b} × 3`,a*a+3*b,{why:`${a}² = ${a*a}, puis ${a*a} + ${3*b}.`,hint:"Les puissances se calculent avant les multiplications.",tag:"Expressions avec puissances"})}
 return Qc(`Quel nombre est un carré parfait&nbsp;?`,[pick([16,25,36,49,64,81,100,121,144]),pick([18,27,50,60,72]),pick([20,30,45,90]),pick([12,24,48,98])].map(String),0,{why:"Un carré parfait est le carré d'un entier.",tag:"Carrés"})}}
function gSubst(){return ()=>{const x=ri(-4,6),a=ri(2,9),b=ri(-9,9)||4;const k=pick([0,1,2]);if(k===0)return In(`Calcule ${lin(a,b)} pour x = ${fr(x)}.`,ansV(a*x+b),{why:`On remplace x par ${pz(x)} : ${a} × ${pz(x)} ${b<0?"−":"+"} ${Math.abs(b)} = ${fr(a*x+b)}.`,hint:`${a}x signifie ${a} × x.`,tag:"Substitution"});
 if(k===1){const y=ri(1,6);return In(`Calcule x² + ${a}x pour x = ${y}.`,y*y+a*y,{why:`${y}² + ${a} × ${y} = ${y*y} + ${a*y}.`,tag:"Substitution"})}
 const L=ri(2,12),l=ri(1,L);return In(`Le périmètre d'un rectangle est P = 2 × (L + l). Calcule P pour L = ${L} et l = ${l}.`,2*(L+l),{why:`2 × (${L} + ${l}) = ${2*(L+l)}.`,tag:"Formules"})}}
function gReduire(){return ()=>{const a=ri(-9,9)||2,b=ri(-9,9)||3,c=ri(-9,9)||1,d=ri(-9,9)||5;const k=pick([0,1]);if(k===0){const r=lin(a+c,b+d);return In(`Réduis : ${lin(a,b)} + ${lin(c,d).startsWith("−")?"("+lin(c,d)+")":lin(c,d)}`,ansE(r),{why:`On regroupe les x : ${fr(a)} + ${pz(c)} = ${fr(a+c)}, puis les nombres : ${fr(b)} + ${pz(d)} = ${fr(b+d)}.`,hint:"Regroupe les termes en x, puis les nombres seuls.",tag:"Réduire",kb:"text"})}
 const k2=ri(2,6),p=ri(1,9),m=Math.random()<.5;const r=lin(k2,m?-k2*p:k2*p);return In(`Développe : ${k2}(x ${m?"−":"+"} ${p})`,ansE(r),{why:`${k2} × x ${m?"−":"+"} ${k2} × ${p} = ${r}.`,hint:"k(a + b) = ka + kb.",tag:"Développer",kb:"text"})}}
function gEq5(){return ()=>{const x=ri(1,20),a=ri(2,9),b=ri(2,30);return Math.random()<.5?In(`Résous : x + ${b} = ${x+b}. x = ?`,x,{why:`x = ${x+b} − ${b} = ${x}.`,hint:"Pour trouver x, fais l'opération inverse : soustrais.",tag:"Équations"}):In(`Résous : ${a}x = ${a*x}. x = ?`,x,{why:`x = ${a*x} ÷ ${a} = ${x}.`,hint:"Pour trouver x, divise.",tag:"Équations"})}}
function gCoord(neg=true){return ()=>{const R=5,x=ri(neg?-R:0,R),y=ri(neg?-R:0,R);const P=pick(["A","B","M","K"]);
 if(Math.random()<.5){const ans=[`(${x};${y})`,`(${x},${y})`,`${x};${y}`,`(${x} ; ${y})`];return In(`Quelles sont les coordonnées du point ${P}&nbsp;? Écris (x ; y).<br>${svgRepere(R,[{x,y,t:P}])}`,ans,{why:`On lit l'abscisse sur l'axe horizontal (${fr(x)}), puis l'ordonnée sur l'axe vertical (${fr(y)}).`,hint:"D'abord l'abscisse (horizontal), puis l'ordonnée (vertical).",tag:"Repérage",kb:"text",show:`(${fr(x)} ; ${fr(y)})`})}
 const Q=[{x,y,t:"A"},{x:y,y:x,t:"B"},{x:-x||1,y,t:"C"}];if(new Set(Q.map(q=>q.x+","+q.y)).size<3)return gCoord(neg)();return Qc(`Quel point a pour coordonnées (${fr(x)} ; ${fr(y)})&nbsp;?<br>${svgRepere(R,Q)}`,["A","B","C"],0,{keep:1,why:"Abscisse d'abord, puis ordonnée.",tag:"Repérage"})}}
function gSymCentre(){return ()=>{const cols=10,rows=8,cx=5,cy=4;const set=randomPoly(ri(4,6),5,4).map(([x,y])=>[x,y]);const exp=set.map(([x,y])=>[2*cx-1-x,2*cy-1-y]);
 return {type:"cells",q:"Colorie le symétrique de la figure bleue par rapport au point rouge (demi-tour).",cols,rows,fixed:set,expected:exp,axes:[{pt:[cx,cy]}],why:"Chaque case est envoyée de l'autre côté du centre, à la même distance (demi-tour).",hint:"Fais tourner la figure d'un demi-tour autour du point rouge.",tag:"Symétrie centrale"}}}
function gTranslation(){return ()=>{const cols=11,rows=8;const set=randomPoly(ri(4,6),4,4);const dx=ri(3,6),dy=pick([-3,-2,0,2,3]);const fx=set.map(([x,y])=>[x,y+(dy<0?3:0)]);const exp=fx.map(([x,y])=>[x+dx,y+dy]);if(exp.some(([x,y])=>x>=cols||y<0||y>=rows))return gTranslation()();
 const a=fx[0];return {type:"cells",q:"Colorie l'image de la figure bleue par la translation qui suit la flèche rouge.",cols,rows,fixed:fx,expected:exp,axes:[{vec:[a[0]+.5,a[1]+.5,a[0]+dx+.5,a[1]+dy+.5]}],why:`Chaque case se déplace de ${dx} carreaux vers la droite${dy?` et ${Math.abs(dy)} ${dy>0?"vers le bas":"vers le haut"}`:""}.`,hint:"Toutes les cases glissent de la même façon que la flèche.",tag:"Translation"}}}
function gAngles5(){return ()=>{const k=pick([0,1,2,3]);const a=ri(25,80);if(k===0)return In(`Deux angles opposés par le sommet. L'un mesure ${a}°. Combien mesure l'autre&nbsp;?`,a,{why:"Deux angles opposés par le sommet ont la même mesure.",tag:"Angles",unit:"°"});
 if(k===1)return In(`Deux angles adjacents forment un angle plat. L'un mesure ${a+50}°. Combien mesure l'autre&nbsp;?`,130-a,{why:`180 − ${a+50} = ${130-a}°.`,tag:"Angles",unit:"°"});
 if(k===2)return Vf(`Deux droites parallèles coupées par une sécante forment des angles alternes-internes de même mesure.`,true,{why:"Si les droites sont parallèles, les angles alternes-internes (et correspondants) sont égaux.",tag:"Angles et parallèles"});
 const b=ri(25,80);return In(`Dans un triangle isocèle, l'angle au sommet principal mesure ${180-2*b}°. Combien mesure chaque angle à la base&nbsp;?`,b,{why:`(180 − ${180-2*b}) ÷ 2 = ${b}°.`,hint:"Les deux angles à la base sont égaux, et la somme fait 180°.",tag:"Angles du triangle",unit:"°"})}}
function gTriangle5(){return ()=>{const k=pick([0,1,2]);if(k===0){const b=ri(3,15),h=ri(2,12);return In(`Calcule l'aire d'un triangle de base ${b} cm et de hauteur ${h} cm.`,b*h/2,{why:`(base × hauteur) ÷ 2 = (${b} × ${h}) ÷ 2 = ${fr(b*h/2)} cm².`,hint:"Aire du triangle = base × hauteur ÷ 2.",tag:"Aire du triangle",unit:"cm²"})}
 if(k===1){const a=ri(2,10),b=ri(2,10),c=Math.random()<.5?ri(Math.abs(a-b)+1,a+b-1):a+b+ri(1,4);return Vf(`On peut construire un triangle de côtés ${a} cm, ${b} cm et ${c} cm.`,c<a+b&&c>Math.abs(a-b),{why:"Chaque côté doit être plus petit que la somme des deux autres (inégalité triangulaire).",tag:"Inégalité triangulaire"})}
 const T=[["La hauteur issue de A est la droite passant par A et…","perpendiculaire au côté opposé",["parallèle au côté opposé","passant par le milieu du côté opposé","partageant l'angle en deux"]],["La médiane issue de A passe par A et par…","le milieu du côté opposé",["le pied de la hauteur","le centre du cercle circonscrit","le sommet B"]],["Les trois hauteurs d'un triangle sont…","concourantes",["parallèles","de même longueur","toujours à l'intérieur"]]];const t=pick(T);return Qc(t[0],[t[1],...t[2]],0,{why:`Réponse : ${t[1]}.`,tag:"Droites du triangle"})}}
function gParallelo(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const b=ri(3,15),h=ri(2,10);return In(`Calcule l'aire d'un parallélogramme de base ${b} cm et de hauteur ${h} cm.`,b*h,{why:`base × hauteur = ${b*h} cm².`,tag:"Aire du parallélogramme",unit:"cm²"})}
 const T=[["Un parallélogramme dont les diagonales ont la même longueur est…","un rectangle",["un losange","un trapèze","quelconque"]],["Un parallélogramme dont les diagonales sont perpendiculaires est…","un losange",["un rectangle","un trapèze","quelconque"]],["Les diagonales d'un parallélogramme…","se coupent en leur milieu",["sont toujours perpendiculaires","sont toujours de même longueur","ne se coupent pas"]],["Un parallélogramme qui a un angle droit est…","un rectangle",["un losange","un carré, toujours","un trapèze"]],["Un parallélogramme qui a deux côtés consécutifs de même longueur est…","un losange",["un rectangle","un trapèze","un cerf-volant"]]];const t=pick(T);return Qc(t[0],[t[1],...t[2]],0,{why:`Réponse : ${t[1]}.`,tag:"Parallélogrammes"})}}
function gVolume5(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const a=ri(2,10),b=ri(2,8),c=ri(2,6);return In(`Volume d'un pavé droit de ${a} cm × ${b} cm × ${c} cm&nbsp;?`,a*b*c,{why:`${a} × ${b} × ${c} = ${a*b*c} cm³.`,tag:"Volumes",unit:"cm³"})}
 if(k===1){const a=ri(2,9);return In(`Volume d'un cube de ${a} cm d'arête&nbsp;?`,a**3,{why:`${a}³ = ${a**3} cm³.`,tag:"Volumes",unit:"cm³"})}
 if(k===2){const B=ri(5,40),h=ri(2,12);return In(`Un prisme droit a une base d'aire ${B} cm² et une hauteur de ${h} cm. Quel est son volume&nbsp;?`,B*h,{why:`Aire de la base × hauteur = ${B} × ${h}.`,hint:"V = aire de la base × hauteur.",tag:"Volumes",unit:"cm³"})}
 const v=ri(1,9);return In(`${v} L = … cm³`,v*1000,{why:"1 L = 1 dm³ = 1 000 cm³.",tag:"Unités de volume",unit:"cm³"})}}
function gMoyenne(){return ()=>{const n=ri(4,6);const L=Array.from({length:n},()=>ri(4,20));const s=L.reduce((a,b)=>a+b,0);const m=Math.round(s/n*10)/10;return In(`Notes : ${L.join(" ; ")}. Calcule la moyenne (arrondie au dixième si besoin).`,m,{why:`Somme : ${s}. ${s} ÷ ${n} ≈ ${fr(m)}.`,hint:"Additionne toutes les valeurs, puis divise par le nombre de valeurs.",tag:"Moyenne"})}}
function gFreq5(){return ()=>{const t=pick([20,25,40,50]),e=ri(1,t-1);const k=Math.random()<.5;return k?In(`Sur ${t} élèves, ${e} viennent à vélo. Quelle est la fréquence en pourcentage&nbsp;?`,e/t*100,{why:`${e}/${t} = ${fr(e/t)} = ${fr(e/t*100)} %.`,tag:"Fréquences",unit:"%"}):In(`Sur ${t} élèves, ${e} viennent à vélo. Quelle est la fréquence en écriture décimale&nbsp;?`,e/t,{why:`${e} ÷ ${t} = ${fr(e/t)}.`,tag:"Fréquences"})}}
function gProba5(){return ()=>{const k=pick([0,1,2]);if(k===0)return gChances(true)();if(k===1)return gProbaEchelle()();const n=pick([6,8,10,12,20]);const p=ri(1,n-1);return In(`On tourne une roue de ${n} secteurs égaux, dont ${p} sont jaunes. Quelle est la probabilité d'obtenir jaune (fraction)&nbsp;?`,ansF(p,n).concat([`${p}/${n}`]),{why:`${p} issues favorables sur ${n} : ${p}/${n}${gcd(p,n)>1?` = ${frac(p,n)}`:""}.`,tag:"Probabilités"})}}
function gCoef(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const p=rd(1.2,4.5,1),q=rd(1,5,1);return In(`Les tomates coûtent ${fr(p)} € le kg. Combien coûtent ${fr(q)} kg&nbsp;?`,Math.round(p*q*100)/100,{why:`${fr(p)} × ${fr(q)} = ${fr(Math.round(p*q*100)/100)} €.`,tag:"Coefficient de proportionnalité",unit:"€"})}
 if(k===1){const v=pick([30,40,50,60,80,90]),t=pick([0.5,1.5,2,2.5,3]);return In(`Une voiture roule à ${v} km/h pendant ${fr(t)} h. Quelle distance parcourt-elle&nbsp;?`,v*t,{why:`d = v × t = ${v} × ${fr(t)} = ${fr(v*t)} km.`,hint:"Distance = vitesse × durée.",tag:"Vitesse moyenne",unit:"km"})}
 if(k===2){const c=ri(2,9),x=[1,2,3,5].map(i=>i*ri(1,3));const lie=Math.random()<.5;const y=x.map((v,i)=>v*c+(lie&&i===3?ri(1,3):0));return Vf(`Ce tableau est-il un tableau de proportionnalité&nbsp;?<table class="dt"><tr>${x.map(v=>`<td>${v}</td>`).join("")}</tr><tr>${y.map(v=>`<td>${v}</td>`).join("")}</tr></table>`,!lie,{why:lie?`Les quotients ne sont pas tous égaux (${y[3]} ÷ ${x[3]} ≠ ${c}).`:`On multiplie toujours par ${c}.`,hint:"Calcule les quotients ligne 2 ÷ ligne 1.",tag:"Reconnaître la proportionnalité"})}
 const T=[["Alexis",6],["Chloé",12],["Salma",3],["Djibril",3]];const tot=24;const i=ri(0,3);return In(`Élection des délégués : Alexis 6 voix, Chloé 12, Salma 3, Djibril 3 (24 votants). Quel pourcentage des voix a obtenu ${T[i][0]}&nbsp;?`,T[i][1]/tot*100,{why:`${T[i][1]}/24 = ${fr(T[i][1]/24*100)} %.`,tag:"Pourcentages",unit:"%"})}}
function gGraphPropor(){return ()=>{const prop=Math.random()<.5,a=pick([0.5,1,2]),b=prop?0:pick([1,2,-1]);return Vf(`Ce graphique représente-t-il une situation de proportionnalité&nbsp;?<br>${svgRepere(5,[{line:[a,b]}])}`,prop,{why:prop?"Les points sont alignés avec l'origine du repère.":"La droite ne passe pas par l'origine : ce n'est pas une situation de proportionnalité.",hint:"Une situation de proportionnalité est représentée par des points alignés avec l'origine.",tag:"Graphique et proportionnalité"})}}
function gFonction5(){return ()=>{const a=ri(2,6),b=ri(1,10),x=ri(0,10);const k=pick([0,1]);if(k===0)return In(`Le prix d'une course de taxi est P = ${a} × d + ${b} (d en km). Combien coûte une course de ${x} km&nbsp;?`,a*x+b,{why:`${a} × ${x} + ${b} = ${a*x+b} €.`,tag:"En fonction de",unit:"€"});
 const x0=ri(-3,3);return In(`Tableau de valeurs de y = ${lin(a,-b)}. Pour x = ${fr(x0)}, combien vaut y&nbsp;?`,ansV(a*x0-b),{why:`${a} × ${pz(x0)} − ${b} = ${fr(a*x0-b)}.`,tag:"Tableau de valeurs"})}}
/* ---------- pensée informatique (cycle 4) ---------- */
function gScratch(lvl){return ()=>{const k=pick(lvl>=2?[0,1,2,3]:[0,1,2]);
 if(k===0){const x=ri(0,10),n=ri(3,8),a=ri(2,9);return In(`<div class="blk"><span>mettre <b>score</b> à ${x}</span><span>répéter ${n} fois</span><span class="in">ajouter ${a} à <b>score</b></span><span>dire <b>score</b></span></div>Que dit le lutin&nbsp;?`,x+n*a,{why:`${x} + ${n} × ${a} = ${x+n*a}.`,tag:"Variables et boucles"})}
 if(k===1){const x=ri(1,20),t=ri(5,15);return Qc(`<div class="blk"><span>demander un nombre : réponse = ${x}</span><span>si réponse &gt; ${t} alors</span><span class="in">dire « Gagné »</span><span>sinon</span><span class="in">dire « Perdu »</span></div>Que dit le lutin&nbsp;?`,["Gagné","Perdu"],x>t?0:1,{keep:1,why:`${x} &gt; ${t} est ${x>t?"vrai":"faux"}.`,tag:"Conditions"})}
 if(k===2){const s=pick([3,4,5,6,8,10]);return In(`Pour tracer un polygone régulier à ${s} côtés avec <b>répéter ${s} fois [avancer de 50 ; tourner de … degrés]</b>, de combien faut-il tourner&nbsp;?`,360/s,{why:`360 ÷ ${s} = ${fr(360/s)}°.`,tag:"Boucles et géométrie",unit:"°"})}
 const n=ri(3,6);let x=1;for(let i=0;i<n;i++)x*=2;return In(`<div class="blk"><span>mettre <b>x</b> à 1</span><span>répéter ${n} fois</span><span class="in">mettre <b>x</b> à <b>x</b> × 2</span><span>dire <b>x</b></span></div>Que dit le lutin&nbsp;?`,x,{why:`1 → 2 → 4 → … : 2 puissance ${n} = ${x}.`,tag:"Variables et boucles"})}}
/* ================= générateurs 4e ================= */
function gRelMul(){return ()=>{const a=ri(-12,12)||-3,b=ri(-12,12)||4,k=pick([0,1,2]);if(k===0)return In(`Calcule : ${fr(a)} × ${pz(b)}`,ansV(a*b),{why:"Règle des signes : deux signes identiques donnent +, deux signes différents donnent −.",hint:"Compte les signes « moins ».",tag:"Multiplier des relatifs"});
 if(k===1){const q=ri(-9,9)||2;return In(`Calcule : ${fr(a*q)} ÷ ${pz(a)}`,ansV(q),{why:`${fr(a)} × ${pz(q)} = ${fr(a*q)}.`,tag:"Diviser des relatifs"})}
 const c=ri(-5,5)||-2;return In(`Calcule : ${fr(a)} × ${pz(c)} − ${pz(b)}`,ansV(a*c-b),{why:`${fr(a)} × ${pz(c)} = ${fr(a*c)}, puis ${fr(a*c)} − ${pz(b)} = ${fr(a*c-b)}.`,tag:"Enchaîner des opérations"})}}
function gFrac4(){return ()=>{const k=pick([0,1,2,3,4]);const a=ri(1,9),b=ri(2,9),c=ri(1,9),d=ri(2,9);
 if(k===0){const g=ri(2,6),n=ri(1,9),m=ri(2,9);if(gcd(n,m)>1)return gFrac4()();return In(`Simplifie au maximum : ${n*g}/${m*g}`,ansF(n,m),{why:`On divise numérateur et dénominateur par ${g}.`,hint:"Cherche un diviseur commun.",tag:"Simplifier"})}
 if(k===1)return In(`Calcule : ${a}/${b} × ${c}/${d} (résultat simplifié)`,ansF(a*c,b*d),{why:`On multiplie les numérateurs et les dénominateurs : ${a*c}/${b*d}${gcd(a*c,b*d)>1?" = "+frac(a*c,b*d):""}.`,tag:"Produit de fractions"});
 if(k===2)return In(`Quel est l'inverse de ${a}/${b}&nbsp;?`,ansF(b,a),{why:`L'inverse de a/b est b/a : ${a}/${b} × ${b}/${a} = 1.`,tag:"Inverse"});
 if(k===3)return In(`Calcule : ${a}/${b} ÷ ${c}/${d} (résultat simplifié)`,ansF(a*d,b*c),{why:`Diviser par ${c}/${d}, c'est multiplier par ${d}/${c} : ${a*d}/${b*c}.`,hint:"Diviser par une fraction, c'est multiplier par son inverse.",tag:"Division de fractions"});
 const q=b*ri(2,10);return In(`Calcule les ${a}/${b} de ${q}.`,a*q/b,{why:`${q} ÷ ${b} × ${a} = ${fr(a*q/b)}.`,tag:"Fraction d'un nombre"})}}
function gPuiss4(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const a=ri(2,5),n=ri(2,4);return In(`${pz(-a)}${["","","²","³","⁴"][n]} = …`,ansV((-a)**n),{why:`${n} facteurs égaux à ${pz(-a)} : le résultat est ${n%2?"négatif":"positif"}.`,tag:"Puissances"})}
 if(k===1){const n=ri(2,7),m=ri(2,6);return In(`Écris sous la forme d'une seule puissance : 10<sup>${n}</sup> × 10<sup>${m}</sup>. Quel est l'exposant&nbsp;?`,n+m,{why:`10<sup>${n}</sup> × 10<sup>${m}</sup> = 10<sup>${n+m}</sup> (on additionne les exposants).`,tag:"Puissances de 10"})}
 if(k===2){const n=ri(2,6);return In(`10<sup>${n}</sup> = …`,10**n,{why:`1 suivi de ${n} zéros.`,tag:"Puissances de 10"})}
 const a=ri(2,4),n=ri(2,3),m=ri(2,3);return In(`${a}<sup>${n}</sup> × ${a}<sup>${m}</sup> = ${a}<sup>…</sup> Quel est l'exposant&nbsp;?`,n+m,{why:`aⁿ × aᵐ = aⁿ⁺ᵐ.`,tag:"Puissances"})}}
function gRacine(){return ()=>{const k=pick([0,1,2]);if(k===0){const n=ri(1,15);return In(`√${n*n} = …`,n,{why:`${n}² = ${n*n}.`,hint:"Quel nombre positif, au carré, donne ce nombre ?",tag:"Racine carrée"})}
 if(k===1){const n=ri(2,140);const r=Math.floor(Math.sqrt(n));if(r*r===n)return gRacine()();return In(`Encadre √${n} entre deux entiers consécutifs : … &lt; √${n} &lt; ${r+1}`,r,{why:`${r}² = ${r*r} &lt; ${n} &lt; ${(r+1)**2} = ${r+1}².`,tag:"Encadrer une racine"})}
 const c=ri(2,12);return In(`Un carré a une aire de ${c*c} cm². Quelle est la longueur de son côté&nbsp;?`,c,{why:`√${c*c} = ${c}.`,tag:"Racine carrée",unit:"cm"})}}
function gDev4(){return ()=>{const k=pick([0,1,2]);const a=ri(2,7),b=ri(1,9),c=ri(1,9);if(k===0){const r=lin(a,a*b);return In(`Développe : ${a}(x + ${b})`,ansE(r),{why:`${a} × x + ${a} × ${b}.`,tag:"Développer",kb:"text"})}
 if(k===1){const r=lin(-a,a*b);return In(`Développe : −${a}(x − ${b})`,ansE(r),{why:`−${a} × x − ${a} × (−${b}) = ${r}.`,hint:"Attention aux signes : −a × (−b) = +ab.",tag:"Développer",kb:"text"})}
 return In(`Factorise : ${a}x + ${a*c}. Écris sous la forme ${a}(x + …). Quel nombre manque&nbsp;?`,c,{why:`${a}x + ${a*c} = ${a}(x + ${c}).`,tag:"Factoriser"})}}
function gEq4(){return ()=>{const x=ri(-9,12),a=ri(2,9),b=ri(-15,15)||5;const c=a*x+b;if(Math.random()<.7)return In(`Résous : ${lin(a,b)} = ${fr(c)}. x = ?`,ansV(x),{why:`${a}x = ${fr(c)} ${b<0?"+":"−"} ${Math.abs(b)} = ${fr(a*x)}, donc x = ${fr(a*x)} ÷ ${a} = ${fr(x)}.`,hint:"Isole d'abord ax, puis divise.",tag:"Équations"});
 const c2=ri(1,a-1),d=a*x+b-c2*x;return In(`Résous : ${lin(a,b)} = ${lin(c2,d)}. x = ?`,ansV(x),{why:`${a-c2}x = ${fr(d)} − ${pz(b)}, donc x = ${fr(x)}.`,hint:"Regroupe les x d'un côté et les nombres de l'autre.",tag:"Équations"})}}
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20]];
function triPts(a,b){/* triangle rectangle en A, AB = a (horizontal), AC = b (vertical) */const s=Math.min(260/a,180/b)*.95;return [[20,200],[20+a*s,200],[20,200-b*s]]}
function gPytha(){return ()=>{const k=pick([0,1,2,3]);const [a,b,c]=pick(TRIP);const L=pick([["A","B","C"],["R","S","T"],["E","F","G"]]);
 if(k===0)return In(`Le triangle ${L.join("")} est rectangle en ${L[0]}. ${L[0]+L[1]} = ${a} cm et ${L[0]+L[2]} = ${b} cm. Calcule ${L[1]+L[2]}.<br>${svgTri(triPts(a,b),L,[a+" cm","?",b+" cm"],0)}`,c,{why:`${L[1]+L[2]}² = ${a}² + ${b}² = ${a*a+b*b}, donc ${L[1]+L[2]} = √${c*c} = ${c} cm.`,hint:"Dans un triangle rectangle, hypoténuse² = somme des carrés des deux autres côtés.",tag:"Théorème de Pythagore",unit:"cm"});
 if(k===1)return In(`Le triangle ${L.join("")} est rectangle en ${L[0]}. ${L[1]+L[2]} = ${c} cm et ${L[0]+L[1]} = ${a} cm. Calcule ${L[0]+L[2]}.<br>${svgTri(triPts(a,b),L,[a+" cm",c+" cm","?"],0)}`,b,{why:`${L[0]+L[2]}² = ${c}² − ${a}² = ${c*c-a*a}, donc ${L[0]+L[2]} = ${b} cm.`,hint:"Pour un côté de l'angle droit : hypoténuse² − autre côté².",tag:"Théorème de Pythagore",unit:"cm"});
 if(k===2){const x=ri(2,9),y=ri(2,9);const h=Math.round(Math.sqrt(x*x+y*y)*10)/10;return In(`Triangle rectangle : les côtés de l'angle droit mesurent ${x} cm et ${y} cm. Calcule l'hypoténuse, arrondie au dixième.`,h,{why:`√(${x*x} + ${y*y}) = √${x*x+y*y} ≈ ${fr(h)} cm.`,tag:"Théorème de Pythagore",unit:"cm"})}
 const ok=Math.random()<.5,cc=ok?c:c+pick([1,-1]);return Vf(`Un triangle a des côtés de ${a} cm, ${b} cm et ${cc} cm. Il est rectangle.`,ok,{why:`${cc}² = ${cc*cc} et ${a}² + ${b}² = ${a*a+b*b} : ${ok?"égalité vérifiée (réciproque de Pythagore)":"pas d'égalité, il n'est pas rectangle"}.`,hint:"Compare le carré du plus grand côté avec la somme des carrés des deux autres.",tag:"Réciproque de Pythagore"})}}
function gMilieux(){return ()=>{const L=ri(4,20);return Math.random()<.5?In(`Dans le triangle ABC, I est le milieu de [AB] et J le milieu de [AC]. BC = ${L} cm. Combien mesure IJ&nbsp;?`,L/2,{why:"La droite des milieux : IJ = BC ÷ 2, et (IJ) est parallèle à (BC).",tag:"Droite des milieux",unit:"cm"}):Qc(`I et J sont les milieux de [AB] et [AC]. Alors (IJ) est…`,["parallèle à (BC)","perpendiculaire à (BC)","sécante à (BC) en son milieu"],0,{why:"Théorème de la droite des milieux.",tag:"Droite des milieux"})}}
function gVol4(){return ()=>{const k=pick([0,1,2]);const r=ri(1,6),h=ri(2,12);if(k===0){const B=3*ri(3,20);return In(`Une pyramide a une base d'aire ${B} cm² et une hauteur de ${h} cm. Quel est son volume&nbsp;?`,B*h/3,{why:`V = B × h ÷ 3 = ${B} × ${h} ÷ 3.`,hint:"Volume de la pyramide = aire de la base × hauteur ÷ 3.",tag:"Volume de la pyramide",unit:"cm³"})}
 if(k===1){const v=Math.round(Math.PI*r*r*h*10)/10;return In(`Volume d'un cylindre de rayon ${r} cm et de hauteur ${h} cm, arrondi au dixième (π de la calculatrice)&nbsp;?`,[fr(v),fr(Math.round(3.14*r*r*h*10)/10)],{why:`V = π × r² × h = π × ${r*r} × ${h} ≈ ${fr(v)} cm³.`,tag:"Volume du cylindre",unit:"cm³"})}
 const v=Math.round(Math.PI*r*r*h/3*10)/10;return In(`Volume d'un cône de rayon ${r} cm et de hauteur ${h} cm, arrondi au dixième&nbsp;?`,[fr(v),fr(Math.round(3.14*r*r*h/3*10)/10)],{why:`V = π × r² × h ÷ 3 ≈ ${fr(v)} cm³.`,tag:"Volume du cône",unit:"cm³"})}}
function gCercleRect(){return ()=>{const d=2*ri(3,10);return Math.random()<.5?In(`ABC est rectangle en A et BC = ${d} cm. Quel est le rayon de son cercle circonscrit&nbsp;?`,d/2,{why:"Le centre du cercle circonscrit d'un triangle rectangle est le milieu de l'hypoténuse : rayon = BC ÷ 2.",tag:"Triangle rectangle et cercle",unit:"cm"}):Vf(`Si un point M est sur le cercle de diamètre [AB] (M ≠ A, B), alors le triangle AMB est rectangle en M.`,true,{why:"Un triangle inscrit dans un demi-cercle, dont un côté est un diamètre, est rectangle.",tag:"Triangle rectangle et cercle"})}}
function gStats4(){return ()=>{const n=pick([5,7,6,8]);const L=Array.from({length:n},()=>ri(2,20));const s=L.slice().sort((a,b)=>a-b);const k=pick([0,1,2]);
 if(k===0){const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;return In(`Série : ${L.join(" ; ")}. Quelle est la médiane&nbsp;?`,med,{why:`Rangée : ${s.join(" ; ")}. ${n%2?`La valeur du milieu est ${med}.`:`Médiane = (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${fr(med)}.`}`,hint:"Range d'abord les valeurs dans l'ordre croissant.",tag:"Médiane"})}
 if(k===1)return In(`Série : ${L.join(" ; ")}. Quelle est l'étendue&nbsp;?`,s[n-1]-s[0],{why:`${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}.`,hint:"Étendue = plus grande valeur − plus petite valeur.",tag:"Étendue"});
 const v=[8,10,12,15],e=v.map(()=>ri(1,6));const tot=e.reduce((a,b)=>a+b,0),m=Math.round(v.reduce((a,x,i)=>a+x*e[i],0)/tot*10)/10;
 return In(`Calcule la moyenne pondérée (arrondie au dixième) :<table class="dt"><tr><th>Note</th>${v.map(x=>`<td>${x}</td>`).join("")}</tr><tr><th>Effectif</th>${e.map(x=>`<td>${x}</td>`).join("")}</tr></table>`,m,{why:`(${v.map((x,i)=>`${x}×${e[i]}`).join(" + ")}) ÷ ${tot} ≈ ${fr(m)}.`,hint:"Multiplie chaque note par son effectif, additionne, puis divise par l'effectif total.",tag:"Moyenne pondérée"})}}
function gProba4(){return ()=>{const k=pick([0,1,2]);if(k===0){const p=pick([0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.6,0.7]);return In(`La probabilité qu'un événement A se réalise est ${fr(p)}. Quelle est la probabilité de l'événement contraire « non A »&nbsp;?`,1-p,{why:`P(non A) = 1 − ${fr(p)} = ${fr(1-p)}.`,tag:"Événement contraire"})}
 if(k===1){const s=ri(2,12);let f=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b===s)f++;return In(`On lance deux dés à 6 faces et on additionne. Probabilité d'obtenir ${s} (fraction simplifiée)&nbsp;?`,ansF(f,36).concat([`${f}/36`]),{why:`Il y a 36 issues (tableau 6 × 6), dont ${f} donnent ${s} : ${f}/36${gcd(f,36)>1?" = "+frac(f,36):""}.`,hint:"Fais un tableau à double entrée des 36 issues.",tag:"Deux épreuves"})}
 return In(`On lance deux pièces. Quelle est la probabilité d'obtenir deux fois « pile » (fraction)&nbsp;?`,ansF(1,4).concat(["0,25"]),{why:"Issues : PP, PF, FP, FF. Une seule est favorable : 1/4.",tag:"Deux épreuves"})}}
function gPct4(){return ()=>{const k=pick([0,1,2,3]);const t=pick([5,10,15,20,25,30,40,50]);const v=pick([40,60,80,120,150,200,250]);
 if(k===0)return In(`Augmenter de ${t} %, c'est multiplier par…`,1+t/100,{why:`1 + ${t}/100 = ${fr(1+t/100)}.`,tag:"Coefficient multiplicateur"});
 if(k===1)return In(`Diminuer de ${t} %, c'est multiplier par…`,1-t/100,{why:`1 − ${t}/100 = ${fr(1-t/100)}.`,tag:"Coefficient multiplicateur"});
 if(k===2)return In(`Un prix de ${v} € augmente de ${t} %. Quel est le nouveau prix&nbsp;?`,v*(1+t/100),{why:`${v} × ${fr(1+t/100)} = ${fr(v*(1+t/100))} €.`,tag:"Évolutions en pourcentage",unit:"€"});
 return In(`Une paire de baskets à ${v} € est soldée à −${t} %. Quel est le prix soldé&nbsp;?`,v*(1-t/100),{why:`${v} × ${fr(1-t/100)} = ${fr(v*(1-t/100))} €.`,tag:"Évolutions en pourcentage",unit:"€"})}}
function gRatio(){return ()=>{const k=pick([0,1,2]);if(k===0){const a=ri(1,5),b=ri(1,5),u=ri(5,30);if(a===b)return gRatio()();return In(`On partage ${(a+b)*u} € entre Léa et Tom selon le ratio ${a} : ${b}. Combien reçoit Léa&nbsp;?`,a*u,{why:`${a+b} parts : 1 part = ${(a+b)*u} ÷ ${a+b} = ${u} €. Léa : ${a} × ${u} = ${a*u} €.`,hint:"Compte le nombre total de parts.",tag:"Partage proportionnel",unit:"€"})}
 if(k===1){const a=ri(2,9),b=ri(2,9),c=a*ri(2,6);return In(`Quatrième proportionnelle : ${a} → ${b} ; ${c} → … Complète.`,b*c/a,{why:`${b} × ${c} ÷ ${a} = ${fr(b*c/a)}.`,hint:"Utilise le produit en croix ou le coefficient.",tag:"Quatrième proportionnelle"})}
 const d=pick([100,150,200,300]),t=pick([2,2.5,3,4]);return In(`Un TGV parcourt ${d*t} km en ${fr(t)} h. Quelle est sa vitesse moyenne&nbsp;?`,d,{why:`v = d ÷ t = ${d*t} ÷ ${fr(t)} = ${d} km/h.`,tag:"Grandeurs quotients",unit:"km/h"})}}
function gProgCalc4(){return ()=>{const a=ri(2,6),b=ri(1,9),x=ri(-5,9);const k=pick([0,1,2]);if(k===0)return In(`Programme : choisir un nombre, le multiplier par ${a}, ajouter ${b}, puis mettre au carré. Résultat avec ${fr(x)}&nbsp;?`,(a*x+b)**2,{why:`${a} × ${pz(x)} + ${b} = ${fr(a*x+b)}, puis ${pz(a*x+b)}² = ${(a*x+b)**2}.`,tag:"Programme de calcul"});
 if(k===1){const r=a*x+b;return In(`Programme : multiplier par ${a}, puis ajouter ${b}. On obtient ${fr(r)}. Quel nombre a-t-on choisi&nbsp;?`,ansV(x),{why:`On remonte : ${fr(r)} − ${b} = ${fr(r-b)}, puis ÷ ${a} = ${fr(x)}.`,hint:"Fais les opérations inverses dans l'ordre inverse.",tag:"Remonter un programme"})}
 const r=lin(a,a*b);return In(`Programme : choisir x, ajouter ${b}, multiplier par ${a}. Écris le résultat en fonction de x, développé.`,ansE(r),{why:`${a}(x + ${b}) = ${r}.`,tag:"Programme et expression",kb:"text"})}}
/* ================= générateurs 3e ================= */
function gIrred(){return ()=>{const k=pick([0,1,2]);if(k===0){const p=pick(PREM.slice(0,6)),q=pick(PREM.slice(0,8)),r=pick([2,3,5]);const n=p*q*r;const f=[];let m=n,d=2;while(m>1){while(m%d===0){f.push(d);m/=d}d++}
 return In(`Décompose ${n} en produit de facteurs premiers. Quel est le plus grand facteur premier&nbsp;?`,Math.max(...f),{why:`${n} = ${f.join(" × ")}.`,hint:"Divise successivement par 2, 3, 5, 7…",tag:"Facteurs premiers"})}
 if(k===1){const g=pick([6,12,14,15,18,21,24]),n=ri(2,9),m=ri(2,11);if(gcd(n,m)!==1)return gIrred()();return In(`Rends irréductible : ${n*g}/${m*g}`,ansF(n,m),{why:`On divise par ${g} (le plus grand diviseur commun) : ${n}/${m}.`,hint:"Décompose numérateur et dénominateur en facteurs premiers.",tag:"Fraction irréductible"})}
 const a=ri(1,5),b=ri(2,6),c=ri(1,5),d=ri(2,6);return In(`Calcule et donne le résultat irréductible : ${a}/${b} + ${c}/${d}`,ansF(a*d+c*b,b*d),{why:`${a}/${b} + ${c}/${d} = ${a*d+c*b}/${b*d}${gcd(a*d+c*b,b*d)>1?" = "+frac(a*d+c*b,b*d):""}.`,hint:"Réduis au même dénominateur.",tag:"Calculs de fractions"})}}
function gPuiss3(){return ()=>{const k=pick([0,1,2,3]);if(k===0){const n=ri(1,4);return In(`10<sup>−${n}</sup> = … (écriture décimale)`,10**-n,{why:`10<sup>−${n}</sup> = 1/10<sup>${n}</sup> = ${fr(10**-n,6)}.`,tag:"Exposants négatifs"})}
 if(k===1){const m=rd(1,9.9,ri(1,2)),e=ri(3,8);return In(`Écris ${fr(m*10**e,0)} en notation scientifique : ${fr(m)} × 10<sup>…</sup> Quel est l'exposant&nbsp;?`,e,{why:`On place la virgule après le premier chiffre non nul : ${fr(m)} × 10<sup>${e}</sup>.`,tag:"Notation scientifique"})}
 if(k===2){const m=ri(11,99),e=ri(2,5);return In(`Écris ${fr(m/10**(e+1),6)} = ${fr(m/10)} × 10<sup>…</sup> Quel est l'exposant (avec son signe)&nbsp;?`,ansV(-e),{why:`On déplace la virgule de ${e} rangs vers la droite : exposant −${e}.`,tag:"Notation scientifique"})}
 const a=ri(2,7),b=ri(-5,-1),c=ri(1,6);return In(`10<sup>${a}</sup> × 10<sup>(${b})</sup> ÷ 10<sup>${c}</sup> = 10<sup>…</sup> Quel est l'exposant&nbsp;?`,ansV(a+b-c),{why:`${a} + (${b}) − ${c} = ${a+b-c}.`,tag:"Calculs de puissances"})}}
function gLitt3(){return ()=>{const a=ri(1,6),b=ri(1,9),k=pick([0,1,2,3]);
 if(k===0){const r=`x² + ${a+b}x + ${a*b}`;return In(`Développe et réduis : (x + ${a})(x + ${b})`,ansE(r).concat(ansE(`x²+${a+b}x+${a*b}`),[`x^2+${a+b}x+${a*b}`]),{why:`x × x + ${b}x + ${a}x + ${a*b} = ${r}.`,hint:"Double distributivité : chaque terme de la 1re parenthèse multiplie chaque terme de la 2e.",tag:"Double distributivité",kb:"text"})}
 if(k===1){const r=`x² + ${2*a}x + ${a*a}`;return In(`Développe : (x + ${a})²`,ansE(r).concat([`x^2+${2*a}x+${a*a}`]),{why:`(a + b)² = a² + 2ab + b² : ${r}.`,tag:"Identités remarquables",kb:"text"})}
 if(k===2){const r=`x² − ${a*a}`;return In(`Développe : (x − ${a})(x + ${a})`,ansE(r).concat([`x^2-${a*a}`]),{why:`(a − b)(a + b) = a² − b².`,tag:"Identités remarquables",kb:"text"})}
 const x1=ri(-9,9),x2=ri(-9,9);if(x1===x2)return gLitt3()();const s=[x1,x2].sort((p,q)=>p-q);return In(`Résous l'équation produit nul (x ${x1<0?"+":"−"} ${Math.abs(x1)})(x ${x2<0?"+":"−"} ${Math.abs(x2)}) = 0. Donne la plus petite solution.`,ansV(s[0]),{why:`Un produit est nul si l'un des facteurs est nul : x = ${fr(x1)} ou x = ${fr(x2)}.`,tag:"Équation produit nul"})}}
function gThales(){return ()=>{const k=ri(2,4),AM=ri(2,6),AN=ri(2,6),MN=ri(2,7);const AB=AM*k,AC=AN*k,BC=MN*k;const ask=pick([0,1,2]);
 const P=[[150,10],[10,210],[300,210]],m=t=>[P[0][0]+(P[1][0]-P[0][0])/k,P[0][1]+(P[1][1]-P[0][1])/k],n=[P[0][0]+(P[2][0]-P[0][0])/k,P[0][1]+(P[2][1]-P[0][1])/k],M=m();
 const ex=`<line x1="${M[0]}" y1="${M[1]}" x2="${n[0]}" y2="${n[1]}" stroke="#1f5fae" stroke-width="2.5"/><circle cx="${M[0]}" cy="${M[1]}" r="3.5"/><circle cx="${n[0]}" cy="${n[1]}" r="3.5"/><text x="${M[0]-16}" y="${M[1]}" font-size="16" font-weight="700">M</text><text x="${n[0]+6}" y="${n[1]}" font-size="16" font-weight="700">N</text>`;
 const data=[[`AM = ${AM}`,`AB = ${AB}`,`AN = ${AN}`,`AC = ?`,AC],[`AM = ${AM}`,`AB = ${AB}`,`BC = ${BC}`,`MN = ?`,MN],[`AN = ${AN}`,`AC = ${AC}`,`MN = ${MN}`,`BC = ?`,BC]][ask];
 return In(`(MN) // (BC), M ∈ [AB], N ∈ [AC]. On sait : ${data.slice(0,3).join(" cm, ")} cm. Calcule ${data[3].slice(0,2)}.<br>${svgTri(P,["A","B","C"],[],-1,ex)}`,data[4],{why:`Théorème de Thalès : AM/AB = AN/AC = MN/BC = 1/${k}. Donc ${data[3].slice(0,2)} = ${data[4]} cm.`,hint:"Écris l'égalité des trois rapports AM/AB = AN/AC = MN/BC, puis utilise le produit en croix.",tag:"Théorème de Thalès",unit:"cm"})}}
function gTrigo(){return ()=>{const ang=ri(20,70),h=ri(4,15);const k=pick([0,1,2,3]);const r=v=>Math.round(v*10)/10;const rad=ang*Math.PI/180;
 if(k===0)return In(`ABC rectangle en A, angle ABC = ${ang}°, BC = ${h} cm. Calcule AB (arrondi au dixième).`,r(h*Math.cos(rad)),{why:`cos(ABC) = AB/BC, donc AB = ${h} × cos(${ang}°) ≈ ${fr(r(h*Math.cos(rad)))} cm.`,hint:"CAH : cos = adjacent ÷ hypoténuse.",tag:"Cosinus",unit:"cm"});
 if(k===1)return In(`ABC rectangle en A, angle ABC = ${ang}°, BC = ${h} cm. Calcule AC (arrondi au dixième).`,r(h*Math.sin(rad)),{why:`sin(ABC) = AC/BC, donc AC = ${h} × sin(${ang}°) ≈ ${fr(r(h*Math.sin(rad)))} cm.`,hint:"SOH : sin = opposé ÷ hypoténuse.",tag:"Sinus",unit:"cm"});
 if(k===2)return In(`ABC rectangle en A, angle ABC = ${ang}°, AB = ${h} cm. Calcule AC (arrondi au dixième).`,r(h*Math.tan(rad)),{why:`tan(ABC) = AC/AB, donc AC = ${h} × tan(${ang}°) ≈ ${fr(r(h*Math.tan(rad)))} cm.`,hint:"TOA : tan = opposé ÷ adjacent.",tag:"Tangente",unit:"cm"});
 const a=ri(3,9),b=ri(3,9);const t=Math.round(Math.atan(b/a)*180/Math.PI);return In(`ABC rectangle en A, AB = ${a} cm et AC = ${b} cm. Mesure de l'angle ABC, arrondie au degré&nbsp;?`,t,{why:`tan(ABC) = ${b}/${a}, donc ABC = arctan(${b}/${a}) ≈ ${t}°.`,tag:"Calculer un angle",unit:"°"})}}
function gEspace3(){return ()=>{const k=pick([0,1,2,3]);const r=ri(1,9);if(k===0){const v=Math.round(4/3*Math.PI*r**3*10)/10;return In(`Volume d'une boule de rayon ${r} cm, arrondi au dixième&nbsp;?`,[fr(v),fr(Math.round(4/3*3.14*r**3*10)/10)],{why:`V = 4/3 × π × r³ ≈ ${fr(v)} cm³.`,tag:"Volume de la boule",unit:"cm³"})}
 if(k===1){const c=ri(2,4);const kk=pick(["aires","volumes"]);return In(`On agrandit une figure en multipliant les longueurs par ${c}. Par combien sont multipliés les ${kk}&nbsp;?`,kk==="aires"?c*c:c**3,{why:`Longueurs × k, aires × k², volumes × k³.`,tag:"Agrandissement et réduction"})}
 if(k===2){const T=[["La section d'un pavé droit par un plan parallèle à une face est…","un rectangle",["un triangle","un cercle","un trapèze"]],["La section d'une boule par un plan est…","un disque",["un carré","un rectangle","un triangle"]],["La section d'un cylindre par un plan perpendiculaire à son axe est…","un disque",["un rectangle","un triangle","un losange"]],["La section d'un cylindre par un plan parallèle à son axe est…","un rectangle",["un disque","un triangle","une ellipse"]]];const t=pick(T);return Qc(t[0],[t[1],...t[2]],0,{why:`Réponse : ${t[1]}.`,tag:"Sections de solides"})}
 const v=Math.round(4*Math.PI*r*r*10)/10;return In(`Aire d'une sphère de rayon ${r} cm, arrondie au dixième&nbsp;?`,[fr(v),fr(Math.round(4*3.14*r*r*10)/10)],{why:`A = 4 × π × r² ≈ ${fr(v)} cm².`,tag:"Aire de la sphère",unit:"cm²"})}}
function gVect(){return ()=>{const T=[["Si ABDC est un parallélogramme, alors…","AB→ = CD→",["AB→ = DC→","AC→ = DB→","AB→ = BA→"]],["La relation de Chasles dit que AB→ + BC→ = …","AC→",["CA→","BA→","0→"]],["Le vecteur opposé à AB→ est…","BA→",["AB→","AA→","2AB→"]],["AB→ + BA→ = …","le vecteur nul",["2AB→","AA→ + 2AB→","BA→"]]];if(Math.random()<.5)return gTranslation()();const t=pick(T);return Qc(t[0],[t[1],...t[2]],0,{why:`Réponse : ${t[1]}.`,tag:"Vecteurs"})}}
function gStats3(){return ()=>{const n=pick([8,9,11,12]);const L=Array.from({length:n},()=>ri(1,20)).sort((a,b)=>a-b);const k=pick([0,1,2]);
 if(k===0){const q=L[Math.ceil(n/4)-1];return In(`Série rangée : ${L.join(" ; ")}. Quel est le premier quartile Q1&nbsp;?`,q,{why:`Q1 est la plus petite valeur telle qu'au moins 25 % des valeurs lui soient inférieures ou égales : rang ${Math.ceil(n/4)} sur ${n}, soit ${q}.`,hint:`Calcule ${n} × 1/4 et arrondis à l'entier supérieur pour avoir le rang.`,tag:"Quartiles"})}
 if(k===1){const q=L[Math.ceil(3*n/4)-1];return In(`Série rangée : ${L.join(" ; ")}. Quel est le troisième quartile Q3&nbsp;?`,q,{why:`Rang ${Math.ceil(3*n/4)} sur ${n} : Q3 = ${q}.`,hint:`Calcule ${n} × 3/4 et arrondis à l'entier supérieur.`,tag:"Quartiles"})}
 const e=[ri(1,5),ri(1,5),ri(1,5),ri(1,5)];const i=ri(1,3);return In(`Effectifs : ${e.join(" ; ")}. Quel est l'effectif cumulé croissant de la ${i+1}e valeur&nbsp;?`,e.slice(0,i+1).reduce((a,b)=>a+b,0),{why:`${e.slice(0,i+1).join(" + ")}.`,tag:"Effectifs cumulés"})}}
function gProba3(){return ()=>{const a=pick([0.2,0.3,0.4,0.5]),b=pick([0.3,0.4,0.5]),i=pick([0.1,0.2]);if(Math.random()<.5)return In(`P(A) = ${fr(a)}, P(B) = ${fr(b)}, P(A ∩ B) = ${fr(i)}. Calcule P(A ∪ B).`,Math.round((a+b-i)*100)/100,{why:`P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${fr(a+b-i)}.`,tag:"Réunion d'événements"});
 return Qc(`On lance un dé 10 000 fois. La fréquence d'apparition du 6 sera probablement…`,["proche de 1/6","exactement 1/6","proche de 1/2","égale à 0"],0,{why:"Quand on répète beaucoup une expérience, la fréquence se stabilise autour de la probabilité.",tag:"Fréquence et probabilité"})}}
function gFonction3(){return ()=>{const a=ri(-4,4)||2,b=ri(-6,6),x=ri(-4,4),k=pick([0,1,2,3,4]);
 if(k===0)return In(`f(x) = ${lin(a,b)}. Calcule f(${fr(x)}).`,ansV(a*x+b),{why:`f(${fr(x)}) = ${a} × ${pz(x)} ${b<0?"−":"+"} ${Math.abs(b)} = ${fr(a*x+b)}.`,tag:"Image d'un nombre"});
 if(k===1){const y=a*x;return In(`g est la fonction linéaire g(x) = ${fr(a)}x. Quel est l'antécédent de ${fr(y)}&nbsp;?`,ansV(x),{why:`${fr(a)}x = ${fr(y)} donc x = ${fr(x)}.`,tag:"Antécédent"})}
 if(k===2){const a2=pick([-2,-1,1,2]),b2=ri(-3,3);return In(`Lis sur le graphique : quelle est l'ordonnée à l'origine b de la fonction affine représentée&nbsp;?<br>${svgRepere(5,[{line:[a2,b2]}])}`,ansV(b2),{why:`La droite coupe l'axe vertical en ${fr(b2)}.`,hint:"Regarde où la droite coupe l'axe des ordonnées.",tag:"Fonction affine"})}
 if(k===3){const a2=pick([-2,-1,1,2,3]),b2=ri(-2,2);return In(`Lis sur le graphique le coefficient directeur a de la droite.<br>${svgRepere(5,[{line:[a2,b2]}])}`,ansV(a2),{why:`Quand x augmente de 1, y ${a2>0?"augmente":"diminue"} de ${Math.abs(a2)} : a = ${fr(a2)}.`,hint:"Avance de 1 carreau vers la droite et compte de combien la droite monte ou descend.",tag:"Fonction affine"})}
 return Qc(`Quelle fonction est linéaire&nbsp;?`,[`f(x) = ${ri(2,9)}x`,`f(x) = ${ri(2,9)}x + ${ri(1,9)}`,`f(x) = x² + 1`,`f(x) = ${ri(2,9)}`],0,{why:"Une fonction linéaire s'écrit f(x) = ax.",tag:"Fonction linéaire"})}}
function gEvol3(){return ()=>{const t1=pick([10,20,25,50]),t2=pick([10,20,25,50]);const c=(1+t1/100)*(1-t2/100);return Math.random()<.5?In(`Un prix augmente de ${t1} % puis baisse de ${t2} %. Par quel coefficient a-t-il été multiplié en tout&nbsp;?`,Math.round(c*10000)/10000,{why:`${fr(1+t1/100)} × ${fr(1-t2/100)} = ${fr(c,4)}.`,hint:"Multiplie les deux coefficients multiplicateurs.",tag:"Évolutions successives"}):gRatio()()}}
function gAlgo3(){return ()=>{if(Math.random()<.5)return gScratch(2)();const n=ri(3,6),a=ri(1,4);let s=0;for(let i=1;i<=n;i++)s+=i*a;return In(`<div class="blk"><span>mettre <b>s</b> à 0</span><span>pour <b>i</b> allant de 1 à ${n}</span><span class="in">ajouter ${a} × <b>i</b> à <b>s</b></span><span>dire <b>s</b></span></div>Que dit le lutin&nbsp;?`,s,{why:`${Array.from({length:n},(_,i)=>a*(i+1)).join(" + ")} = ${s}.`,tag:"Boucle avec compteur"})}}

/* ================= Liste des chapitres du cycle 4 ================= */
/* ---------- 5e ---------- */
CHAP("5-priorites","5e","N","Priorités opératoires et distributivité",[
 ["Les priorités","On calcule d'abord [[entre parenthèses]], puis les [[multiplications et divisions]], enfin les additions et soustractions, de gauche à droite."+EX("5 + 3 × 4 = 5 + 12 = 17")],
 ["Vocabulaire","Le résultat d'une addition est une [[somme]] (ses nombres sont des termes). Le résultat d'une multiplication est un [[produit]] (ses nombres sont des facteurs)."],
 ["Distributivité","k × (a + b) = [[k × a + k × b]]. Exemple : 7 × 102 = 7 × 100 + 7 × 2 = 714."]],
 [["Priorités",[gPrio(),gPose("par")]],["Distributivité",[gDistrib()]],["Tout mélangé",[gPrio(),gDistrib()]]]);
CHAP("5-divisibilite","5e","N","Multiples, diviseurs et nombres premiers",[
 ["Multiples et diviseurs","Si 24 = 6 × 4, alors 24 est un [[multiple]] de 6, et 6 est un [[diviseur]] de 24."],
 ["Critères","Divisible par 3 : la [[somme des chiffres]] est dans la table de 3. Par 9 : la somme des chiffres est dans la table de 9. Par 5 : se termine par [[0 ou 5]]."],
 ["Nombres premiers","Un nombre premier a exactement [[deux]] diviseurs : 1 et lui-même. 2, 3, 5, 7, 11, 13…"]],
 [["Critères de divisibilité",[gDivisib()]],["Division euclidienne",[gPose("diveu2"),gDivisib()]],["Nombres premiers et diviseurs",[gPremier(),gDivisib()]]]);
CHAP("5-relatifs","5e","N","Les nombres relatifs",[
 ["Définition","Un nombre relatif a un [[signe]] (+ ou −) et une distance à zéro. −3 est un nombre [[négatif]]."],
 ["Opposés","−5 et 5 sont [[opposés]] : même distance à zéro, signes contraires."],
 ["Comparer","Entre deux négatifs, le plus petit est celui qui a la plus [[grande]] distance à zéro : −8 &lt; −3."]],
 [["Opposé, droite graduée",[gRelDef()]],["Comparer, ranger",[gRelDef()]],["Problèmes",[gTemp(),gRelDef()]]]);
CHAP("5-relatifs-calc","5e","N","Additionner et soustraire des relatifs",[
 ["Addition","Même signe : on [[ajoute]] les distances à zéro et on garde le signe. Signes contraires : on [[soustrait]] les distances à zéro et on prend le signe du plus éloigné de zéro."+EX("(−7) + (+3) = −4 ; (−2) + (−5) = −7")],
 ["Soustraction","Soustraire un nombre, c'est ajouter son [[opposé]] : 4 − (−6) = 4 + 6 = 10."]],
 [["Additions",[gRelAdd(false)]],["Soustractions et enchaînements",[gRelAdd(false)]],["Décimaux relatifs, problèmes",[gRelAdd(true),gTemp()]]]);
CHAP("5-fractions","5e","N","Fractions : comparer et additionner",[
 ["Fractions égales","On peut multiplier numérateur et dénominateur par le [[même nombre]] : 2/3 = 10/15."],
 ["Comparer","On met les fractions au [[même dénominateur]], puis on compare les numérateurs."],
 ["Additionner","1/4 + 3/8 = 2/8 + 3/8 = [[5/8]]."]],
 [["Fractions égales",[gFracEgal(),gFracSup1()]],["Comparer",[gFracComp5(),gFracComp()]],["Additionner, soustraire",[gFracAdd5(true),gFracQte(false)]]]);
CHAP("5-puissances","5e","N","Carrés et cubes",[
 ["Notation","5² = 5 × 5 = [[25]] (« 5 au carré »). 2³ = 2 × 2 × 2 = [[8]] (« 2 au cube »)."],
 ["À connaître","Les carrés de 0 à 12 : 0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, [[144]]. 10³ = 1 000."],
 ["Priorité","Une puissance se calcule [[avant]] une multiplication : 3 × 2² = 3 × 4 = 12."]],
 [["Carrés",[gCarres()]],["Carrés et cubes",[gCarres()]],["Expressions",[gCarres(),gSubst()]]]);
CHAP("5-litteral","5e","N","Calcul littéral",[
 ["Expressions","3x signifie [[3 × x]]. Pour calculer 3x + 2 quand x = 4, on [[remplace]] x par 4 : 3 × 4 + 2 = 14."],
 ["Réduire","3x + 5x = [[8x]]. On regroupe les termes en x entre eux, les nombres entre eux."],
 ["Développer","3(x + 4) = [[3x + 12]]."]],
 [["Substitution",[gSubst()]],["Réduire",[gReduire()]],["Développer",[gReduire(),gSubst()]]]);
CHAP("5-equations","5e","N","Premières équations",[
 ["L'inconnue","Dans x + 7 = 12, la lettre x est l'[[inconnue]]. La résoudre, c'est trouver x."],
 ["Opérations inverses","x + 7 = 12 → x = 12 [[− 7]] = 5. 4x = 28 → x = 28 [[÷ 4]] = 7."]],
 [["x + b = c",[gEq5()]],["ax = c",[gEq5()]],["Égalités à trous et équations",[gEq5(),gTrou()]]]);
CHAP("5-reperage","5e","E","Repérage dans le plan",[
 ["Le repère","Un point est repéré par deux nombres : son [[abscisse]] (axe horizontal) puis son [[ordonnée]] (axe vertical)."+EX("A(3 ; −2) : 3 vers la droite, 2 vers le bas.")]],
 [["Lire des coordonnées positives",[gCoord(false)]],["Lire des coordonnées",[gCoord(true)]],["Placer et lire",[gCoord(true)]]]);
CHAP("5-symcentrale","5e","E","Symétrie centrale (demi-tour)",[
 ["Définition","Le symétrique de A par rapport à O est A' tel que O est le [[milieu]] de [AA']. C'est un [[demi-tour]] autour de O."],
 ["Propriétés","La symétrie centrale conserve les [[longueurs]], les angles et les aires. Une droite a pour image une droite [[parallèle]]."]],
 [["Sur quadrillage",[gSymCentre()]],["Encore",[gSymCentre()]],["Axiale ou centrale ?",[gSymCentre(),gSymCells()]]]);
CHAP("5-angles","5e","E","Angles et parallélisme",[
 ["Angles particuliers","Deux angles [[opposés par le sommet]] ont la même mesure."],
 ["Parallèles et sécante","Si deux droites sont parallèles, les angles [[alternes-internes]] et correspondants sont égaux."],
 ["Triangle","La somme des angles d'un triangle vaut [[180°]]."]],
 [["Angles opposés, supplémentaires",[gAngles5()]],["Angles du triangle",[gAngleCalc(),gAngles5()]],["Tout mélangé",[gAngles5(),gAngleCalc()]]]);
CHAP("5-triangles","5e","E","Triangles : construction, aire, droites remarquables",[
 ["Inégalité triangulaire","Dans un triangle, chaque côté est plus [[petit]] que la somme des deux autres."],
 ["Aire","Aire du triangle = [[base × hauteur ÷ 2]]."],
 ["Hauteurs et médianes","Une hauteur passe par un sommet et est [[perpendiculaire]] au côté opposé. Une médiane passe par un sommet et le [[milieu]] du côté opposé."]],
 [["Construire ?",[gTriangle5()]],["Aires",[gTriangle5()]],["Droites remarquables",[gTriangle5(),gTriangle()]]]);
CHAP("5-parallelogrammes","5e","E","Parallélogrammes",[
 ["Définition","Un parallélogramme est un quadrilatère dont les côtés opposés sont [[parallèles]]."],
 ["Propriétés","Ses diagonales se coupent en leur [[milieu]]. Ses côtés opposés ont la même longueur."],
 ["Particuliers","Rectangle : diagonales de même [[longueur]]. Losange : diagonales [[perpendiculaires]]. Carré : les deux."],
 ["Aire","Aire du parallélogramme = [[base × hauteur]]."]],
 [["Propriétés",[gParallelo()]],["Parallélogrammes particuliers",[gParallelo()]],["Aires",[gParallelo(),gTriangle5()]]]);
CHAP("5-volumes","5e","E","Volumes : pavé, cube, prisme",[
 ["Formules","Pavé : [[L × l × h]]. Cube : c × c × c. Prisme droit : [[aire de la base × hauteur]]."],
 ["Unités","1 dm³ = [[1 L]] = 1 000 cm³."]],
 [["Pavé et cube",[gVolume5(),gCubes()]],["Prisme droit",[gVolume5()]],["Unités",[gVolume5(),gConvAire()]]]);
CHAP("5-stats","5e","D","Statistiques",[
 ["Effectifs et fréquences","Fréquence = [[effectif ÷ effectif total]]. Elle peut s'écrire en pourcentage."],
 ["Moyenne","Moyenne = [[somme des valeurs ÷ nombre de valeurs]]."]],
 [["Lire des données",[gBarres(),gTableau()]],["Fréquences",[gFreq5()]],["Moyenne",[gMoyenne(),gFreq5()]]]);
CHAP("5-probas","5e","D","Probabilités",[
 ["Vocabulaire","Une expérience [[aléatoire]] a plusieurs issues possibles. Un [[événement]] est un ensemble d'issues."],
 ["Équiprobabilité","Si toutes les issues ont la même chance : P = issues favorables ÷ [[issues possibles]]. « Une chance sur 4 » : P = 1/4."]],
 [["Certain, possible, impossible",[gCertain(),gProbaEchelle()]],["Calculer une probabilité",[gProba5()]],["Fréquences et probabilités",[gProba5(),gFreq()]]]);
CHAP("5-propor","5e","F","Proportionnalité et pourcentages",[
 ["Coefficient","Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant par un même nombre : le [[coefficient de proportionnalité]]."],
 ["Vitesse","Distance = [[vitesse × durée]]."],
 ["Graphique","Une situation de proportionnalité est représentée par des points [[alignés avec l'origine]]."]],
 [["Coefficient, tableaux",[gCoef(),gPropor(2)]],["Pourcentages",[gPourcent(),gCoef()]],["Graphiques",[gGraphPropor(),gCoef()]]]);
CHAP("5-fonctions","5e","F","En fonction de…",[
 ["Formule","Le prix P d'une course de taxi dépend de la distance d : P est une [[fonction]] de d, par exemple P = 2 × d + 4."],
 ["Tableau de valeurs","On remplace la variable par chaque valeur et on [[calcule]]."]],
 [["Formules",[gFonction5()]],["Tableaux de valeurs",[gFonction5(),gSubst()]],["Graphiques",[gGraphPropor(),gFonction5()]]]);
CHAP("5-algo","5e","I","Algorithmique et programmation",[
 ["Variable","Une [[variable]] stocke une valeur qui peut changer (score, vies, temps…)."],
 ["Boucle et condition","« [[répéter]] n fois » répète des instructions. « [[si]] … alors … sinon » choisit selon une condition."]],
 [["Boucles",[gScratch(1)]],["Conditions",[gScratch(1),gCondition()]],["Programmes",[gScratch(2)]]]);
/* ---------- 4e ---------- */
CHAP("4-relatifs","4e","N","Multiplier et diviser des relatifs",[
 ["Règle des signes","(+) × (+) = [[+]] ; (−) × (−) = [[+]] ; (+) × (−) = [[−]]. Même règle pour la division."+EX("(−4) × (−5) = 20 ; (−36) ÷ 9 = −4")],
 ["Plusieurs facteurs","Un produit est positif si le nombre de facteurs négatifs est [[pair]]."]],
 [["Produits",[gRelMul()]],["Quotients",[gRelMul()]],["Enchaînements",[gRelMul(),gRelAdd(true)]]]);
CHAP("4-fractions","4e","N","Calculs avec les fractions",[
 ["Simplifier","On divise numérateur et dénominateur par un [[diviseur commun]] : 12/18 = 2/3."],
 ["Multiplier","a/b × c/d = [[(a × c)/(b × d)]]. Prendre une fraction d'un nombre, c'est [[multiplier]]."],
 ["Diviser","L'inverse de a/b est [[b/a]]. Diviser par une fraction, c'est multiplier par son inverse."]],
 [["Simplifier, fraction d'un nombre",[gFrac4()]],["Produits et inverses",[gFrac4()]],["Divisions",[gFrac4(),gFracAdd5(true)]]]);
CHAP("4-puissances","4e","N","Puissances",[
 ["Définition","aⁿ = a × a × … × a ([[n facteurs]]). (−2)³ = [[−8]]."],
 ["Puissances de 10","10⁵ = 100 000. 10ⁿ × 10ᵐ = 10 puissance [[n + m]]."]],
 [["Calculer",[gPuiss4()]],["Puissances de 10",[gPuiss4()]],["Problèmes",[gPuiss4(),gCarres()]]]);
CHAP("4-racine","4e","N","Racine carrée",[
 ["Définition","√a est le nombre [[positif]] dont le carré est a : √49 = [[7]]."],
 ["Encadrer","Comme 25 &lt; 30 &lt; 36, on a [[5]] &lt; √30 &lt; 6."]],
 [["Carrés parfaits",[gRacine(),gCarres()]],["Encadrer",[gRacine()]],["Problèmes",[gRacine()]]]);
CHAP("4-litteral","4e","N","Développer et factoriser",[
 ["Distributivité","k(a + b) = [[ka + kb]]. Attention aux signes : −2(x − 3) = −2x [[+ 6]]."],
 ["Factoriser","5x + 15 = [[5(x + 3)]] : on fait apparaître le facteur commun."]],
 [["Développer",[gDev4()]],["Réduire et développer",[gDev4(),gReduire()]],["Factoriser",[gDev4()]]]);
CHAP("4-equations","4e","N","Équations du premier degré",[
 ["Méthode","On peut ajouter, soustraire, multiplier ou diviser les deux membres par un [[même nombre]] (non nul pour × et ÷)."+EX("3x + 5 = 20 → 3x = 15 → x = 5")],
 ["Vérifier","On [[remplace]] x par la solution trouvée dans l'équation de départ."]],
 [["ax + b = c",[gEq4()]],["Inconnue des deux côtés",[gEq4()]],["Problèmes",[gEq4(),gProgCalc4()]]]);
CHAP("4-pythagore","4e","E","Théorème de Pythagore",[
 ["Le théorème","Si ABC est rectangle en A, alors BC² = [[AB² + AC²]]. [BC] est l'[[hypoténuse]] (le plus grand côté, en face de l'angle droit)."],
 ["La réciproque","Si BC² = AB² + AC², alors le triangle est [[rectangle]] en A."]],
 [["Calculer l'hypoténuse",[gPytha()]],["Calculer un côté",[gPytha()]],["Réciproque",[gPytha()]]]);
CHAP("4-triangles","4e","E","Droite des milieux et cercle circonscrit",[
 ["Droite des milieux","La droite qui passe par les milieux de deux côtés est [[parallèle]] au troisième côté, et le segment mesure la [[moitié]] du troisième côté."],
 ["Triangle rectangle","Le centre du cercle circonscrit d'un triangle rectangle est le [[milieu de l'hypoténuse]]."]],
 [["Droite des milieux",[gMilieux()]],["Cercle circonscrit",[gCercleRect()]],["Tout mélangé",[gMilieux(),gCercleRect(),gTriangle()]]]);
CHAP("4-transformations","4e","E","Translations et repérage",[
 ["Translation","Une translation fait [[glisser]] une figure selon une direction, un sens et une longueur (une flèche)."],
 ["Repérage","Un point du plan a des coordonnées (x ; y), qui peuvent être [[négatives]]."]],
 [["Translations",[gTranslation()]],["Symétries et translations",[gTranslation(),gSymCentre()]],["Repérage",[gCoord(true)]]]);
CHAP("4-volumes","4e","E","Pyramide, cône, cylindre",[
 ["Formules","Cylindre : [[π × r² × h]]. Pyramide et cône : [[aire de la base × hauteur ÷ 3]]."]],
 [["Pyramide",[gVol4()]],["Cylindre et cône",[gVol4()]],["Tout mélangé",[gVol4(),gVolume5()]]]);
CHAP("4-stats","4e","D","Moyenne, médiane, étendue",[
 ["Moyenne pondérée","On multiplie chaque valeur par son [[effectif]], on additionne, puis on divise par l'effectif total."],
 ["Médiane","La médiane partage la série rangée en deux groupes de même [[effectif]]."],
 ["Étendue","Étendue = plus grande valeur [[−]] plus petite valeur."]],
 [["Médiane et étendue",[gStats4()]],["Moyennes",[gStats4(),gMoyenne()]],["Tout mélangé",[gStats4()]]]);
CHAP("4-probas","4e","D","Probabilités",[
 ["Événement contraire","P(non A) = [[1 − P(A)]]."],
 ["Deux épreuves","Pour deux dés, on fait un [[tableau]] à double entrée : 36 issues."]],
 [["Événement contraire",[gProba4()]],["Deux épreuves",[gProba4()]],["Tout mélangé",[gProba4(),gProba5()]]]);
CHAP("4-pourcentages","4e","F","Pourcentages et évolutions",[
 ["Coefficient multiplicateur","Augmenter de 20 %, c'est multiplier par [[1,2]]. Diminuer de 20 %, c'est multiplier par [[0,8]]."]],
 [["Coefficients",[gPct4()]],["Calculer un nouveau prix",[gPct4()]],["Problèmes",[gPct4(),gPourcent()]]]);
CHAP("4-ratios","4e","F","Ratios, quatrième proportionnelle, vitesses",[
 ["Ratio","Partager selon le ratio 2 : 3, c'est faire [[5]] parts égales : 2 pour l'un, 3 pour l'autre."],
 ["Produit en croix","Si a/b = c/x, alors x = [[b × c ÷ a]]."],
 ["Grandeur quotient","Vitesse = [[distance ÷ durée]] (en km/h)."]],
 [["Partage proportionnel",[gRatio()]],["Quatrième proportionnelle",[gRatio()]],["Vitesses",[gRatio(),gCoef()]]]);
CHAP("4-fonctions","4e","F","Programmes de calcul et formules",[
 ["Programme de calcul","On applique les étapes dans l'ordre. Pour retrouver le nombre de départ, on fait les opérations [[inverses]] dans l'ordre inverse."],
 ["Formule","Un programme de calcul peut s'écrire avec une [[lettre]] : 3(x + 2)."]],
 [["Appliquer",[gProgCalc4()]],["Remonter",[gProgCalc4()]],["Écrire une expression",[gProgCalc4(),gDev4()]]]);
CHAP("4-algo","4e","I","Algorithmique",[
 ["Boucles","Une boucle [[répète]] des instructions. Une variable peut changer à chaque tour."],
 ["Conditions","« si … alors … sinon » : le programme fait un [[choix]]."]],
 [["Variables et boucles",[gScratch(2)]],["Conditions",[gScratch(2),gCondition()]],["Programmes",[gScratch(2),gAlgo3()]]]);
/* ---------- 3e ---------- */
CHAP("3-arithmetique","3e","N","Nombres premiers et fractions irréductibles",[
 ["Décomposition","Tout entier se décompose en produit de facteurs [[premiers]] : 60 = 2 × 2 × 3 × 5."],
 ["Fraction irréductible","Une fraction est irréductible quand numérateur et dénominateur n'ont pas d'autre [[diviseur commun]] que 1."]],
 [["Nombres premiers",[gPremier(),gIrred()]],["Fractions irréductibles",[gIrred()]],["Calculs de fractions",[gIrred(),gFrac4()]]]);
CHAP("3-puissances","3e","N","Puissances et notation scientifique",[
 ["Exposants négatifs","10⁻³ = 1/10³ = [[0,001]]."],
 ["Notation scientifique","a × 10ⁿ avec 1 ≤ a &lt; [[10]] : 45 000 = 4,5 × 10⁴."]],
 [["Exposants négatifs",[gPuiss3()]],["Notation scientifique",[gPuiss3()]],["Calculs",[gPuiss3(),gPuiss4()]]]);
CHAP("3-litteral","3e","N","Calcul littéral et équations produit nul",[
 ["Double distributivité","(a + b)(c + d) = [[ac + ad + bc + bd]]."],
 ["Identités","(a + b)² = a² + [[2ab]] + b² ; (a − b)(a + b) = [[a² − b²]]."],
 ["Produit nul","Un produit est nul si l'un de ses [[facteurs]] est nul."]],
 [["Double distributivité",[gLitt3()]],["Identités remarquables",[gLitt3()]],["Équations",[gLitt3(),gEq4()]]]);
CHAP("3-racine","3e","N","Racines carrées",[
 ["Rappel","√a × √a = [[a]] (pour a positif)."],
 ["Problèmes","La longueur du côté d'un carré d'aire A est [[√A]]."]],
 [["Calculer",[gRacine()]],["Encadrer",[gRacine()]],["Avec Pythagore",[gRacine(),gPytha()]]]);
CHAP("3-thales","3e","E","Théorème de Thalès",[
 ["Le théorème","Si M ∈ (AB), N ∈ (AC) et (MN) // (BC), alors AM/AB = [[AN/AC]] = MN/BC."],
 ["La réciproque","Si AM/AB = AN/AC (points dans le même ordre), alors (MN) et (BC) sont [[parallèles]]."]],
 [["Calculer une longueur",[gThales()]],["Encore",[gThales()]],["Avec Pythagore",[gThales(),gPytha()]]]);
CHAP("3-trigo","3e","E","Trigonométrie",[
 ["Dans un triangle rectangle","cos = [[adjacent ÷ hypoténuse]] ; sin = [[opposé ÷ hypoténuse]] ; tan = [[opposé ÷ adjacent]]."+KEY("Moyen mnémotechnique : CAH SOH TOA")]],
 [["Cosinus",[gTrigo()]],["Sinus et tangente",[gTrigo()]],["Calculer un angle",[gTrigo()]]]);
CHAP("3-espace","3e","E","Sphère, boule, agrandissement",[
 ["Boule","Volume = [[4/3 × π × r³]]. Aire de la sphère = 4 × π × r²."],
 ["Sections","La section d'une boule par un plan est un [[disque]]."],
 ["Agrandissement","Si les longueurs sont multipliées par k, les aires sont multipliées par [[k²]] et les volumes par [[k³]]."]],
 [["Boule et sphère",[gEspace3()]],["Sections",[gEspace3()]],["Agrandissements",[gEspace3(),gVol4()]]]);
CHAP("3-vecteurs","3e","E","Translations et vecteurs",[
 ["Vecteur","La translation qui envoie A sur B est associée au vecteur [[AB→]]."],
 ["Chasles","AB→ + BC→ = [[AC→]]."]],
 [["Translations",[gTranslation()]],["Vecteurs",[gVect()]],["Tout mélangé",[gVect(),gSymCentre()]]]);
CHAP("3-stats","3e","D","Statistiques : quartiles",[
 ["Quartiles","Q1 : au moins [[25 %]] des valeurs sont inférieures ou égales. Q3 : au moins [[75 %]]."],
 ["Effectifs cumulés","On ajoute les effectifs au fur et à mesure."]],
 [["Médiane, étendue",[gStats4()]],["Quartiles",[gStats3()]],["Tout mélangé",[gStats3(),gStats4()]]]);
CHAP("3-probas","3e","D","Probabilités",[
 ["Réunion","P(A ∪ B) = P(A) + P(B) − [[P(A ∩ B)]]."],
 ["Loi des grands nombres","Quand on répète beaucoup une expérience, la fréquence se rapproche de la [[probabilité]]."]],
 [["Calculer",[gProba3(),gProba4()]],["Réunion",[gProba3()]],["Tout mélangé",[gProba3(),gProba4()]]]);
CHAP("3-fonctions","3e","F","Fonctions linéaires et affines",[
 ["Vocabulaire","Si f(3) = 7, 7 est l'[[image]] de 3 et 3 est un [[antécédent]] de 7."],
 ["Linéaire et affine","Linéaire : f(x) = ax (droite passant par l'[[origine]]). Affine : f(x) = ax + b. a est le coefficient directeur, b l'ordonnée à l'origine."]],
 [["Images",[gFonction3()]],["Antécédents",[gFonction3()]],["Lire un graphique",[gFonction3()]]]);
CHAP("3-proportion","3e","F","Ratios et évolutions successives",[
 ["Évolutions successives","Une hausse de 10 % puis une baisse de 10 % : × 1,1 × 0,9 = [[× 0,99]]. Ce n'est pas un retour au prix de départ !"],
 ["Ratios","On partage selon un ratio en comptant le nombre total de [[parts]]."]],
 [["Ratios",[gRatio()]],["Évolutions",[gEvol3(),gPct4()]],["Problèmes",[gEvol3(),gRatio(),gPct4()]]]);
CHAP("3-algo","3e","I","Algorithmique",[
 ["Boucle « pour »","« pour i allant de 1 à 5 » répète 5 fois, et la variable i prend les valeurs [[1, 2, 3, 4, 5]]."]],
 [["Variables",[gAlgo3()]],["Boucles",[gAlgo3()]],["Programmes",[gAlgo3(),gScratch(2)]]]);

/* ================= Base de connaissances du renard (aide par mots-clés) ================= */
/* k : mots-clés [texte, poids]. Un mot-clé de plusieurs mots doit apparaître tel quel (accents et pluriels ignorés). */
const KB=[
/* ---- Nombres et calculs ---- */
{id:"decimal",t:"Les nombres décimaux",th:"nc1-decimaux",k:[["nombre decimal",3],["decimal",2],["virgule",2],["partie entiere",3],["partie decimale",3],["chiffre apres la virgule",3]],
 r:`Un <b>nombre décimal</b> a une virgule. Avant la virgule : la <b>partie entière</b>. Après la virgule : la <b>partie décimale</b>.`,ex:`Dans <b>24,99</b> : la partie entière est 24, la partie décimale est 99.`},
{id:"rang",t:"Dixièmes, centièmes, millièmes",th:"nc1-decimaux",k:[["dixieme",3],["centieme",3],["millieme",3],["tableau de numeration",3],["rang",2],["valeur du chiffre",3],["chiffre des",2],["unite",1],["dizaine",2],["centaine",2]],
 r:`Après la virgule, le 1<sup>er</sup> chiffre est le chiffre des <b>dixièmes</b>, le 2<sup>e</sup> celui des <b>centièmes</b>, le 3<sup>e</sup> celui des <b>millièmes</b>.`,ex:`Dans <b>347,256</b> : 2 est le chiffre des dixièmes, 5 des centièmes, 6 des millièmes.`},
{id:"fraction",t:"Fractions décimales et écritures d'un nombre",th:"nc2-ecritures",k:[["fraction",3],["numerateur",3],["denominateur",3],["sur 10",2],["sur 100",2],["ecriture",1],["decomposition",3],["decomposer",2],["en lettre",2]],
 r:`Une <b>fraction décimale</b> a 10, 100 ou 1 000 en bas. Un même nombre peut s'écrire de plusieurs façons.`,ex:`<b>2,5</b> = 2 + 0,5 = 25/10 = « deux virgule cinq ». Et 35/100 = 0,35.`},
{id:"comparer",t:"Comparer et ranger des décimaux",th:"nc3-comparer",k:[["comparer",3],["comparaison",3],["plus grand",2],["plus petit",2],["ranger",3],["ordre croissant",3],["ordre decroissant",3],["croissant",2],["decroissant",2],["superieur",2],["inferieur",2],["le plus grand",2]],
 r:`1) Je compare d'abord les <b>parties entières</b>. 2) Si elles sont égales, je compare chiffre par chiffre après la virgule : dixièmes, puis centièmes… Astuce : j'ajoute des zéros pour avoir autant de chiffres.`,ex:`3,5 et 3,45 → 3,50 et 3,45 → 50 &gt; 45, donc <b>3,5 &gt; 3,45</b>.`},
{id:"encadrer",t:"Encadrer et placer sur une droite graduée",th:"nc3-comparer",k:[["encadrer",3],["encadrement",3],["droite graduee",3],["graduation",3],["placer un nombre",2],["intercaler",3],["entre deux nombre",2]],
 r:`Encadrer, c'est trouver un nombre juste avant et un juste après. Sur une droite graduée, je compte la valeur d'un petit intervalle.`,ex:`3 &lt; <b>3,45</b> &lt; 4 (à l'unité) · 3,4 &lt; <b>3,45</b> &lt; 3,5 (au dixième).`},
{id:"probleme",t:"Choisir l'opération dans un problème",th:"nc4-problemes",k:[["probleme",3],["quelle operation",3],["enonce",2],["mot indice",2],["choisir l operation",3]],
 r:`Je lis le problème deux fois et je cherche ce que demande la question. <b>+</b> : ajouter, au total · <b>−</b> : il reste, la différence · <b>×</b> : plusieurs fois, chaque · <b>÷</b> : partager, chacun.`,ex:`4 places de cinéma à 8 € chacune → <b>4 × 8 = 32 €</b>.`},
{id:"addition",t:"Additionner des décimaux",th:"nc5-strategies",k:[["addition",3],["additionner",3],["ajouter",2],["somme",1],["poser",1],["aligner",2],["retenue",3],["plus",1]],
 r:`Pour poser une addition de décimaux, j'<b>aligne les virgules</b> les unes sous les autres. Je complète avec des zéros si besoin, et je n'oublie pas les retenues.`,ex:`12,5 + 3,75 → 12,50 + 3,75 = <b>16,25</b>.`},
{id:"soustraction",t:"Soustraire",th:"nc5-strategies",k:[["soustraction",3],["soustraire",3],["enlever",2],["difference",2],["retirer",2],["moins",1],["il reste",2]],
 r:`Pour une soustraction posée, j'aligne les virgules et j'écris le plus grand nombre en haut. On peut aussi « compter en avançant » du petit nombre jusqu'au grand.`,ex:`20 − 13,60 → de 13,60 à 14 : 0,40 ; de 14 à 20 : 6 → <b>6,40</b>.`},
{id:"multiplication",t:"Multiplier",th:"nc5-strategies",k:[["multiplication",3],["multiplier",3],["fois",2],["produit",2],["table de multiplication",3],["table",1]],
 r:`Multiplier, c'est additionner plusieurs fois le même nombre. Je peux décomposer pour calculer de tête.`,ex:`25 × 7 × 4 = (25 × 4) × 7 = <b>700</b> · 6 × 12 = 6 × 10 + 6 × 2 = <b>72</b>.`,act:["#/chrono","S'entraîner aux tables (défi chrono)"]},
{id:"x10",t:"Multiplier ou diviser par 10, 100, 1 000",th:"nc5-strategies",k:[["par 10",4],["par 100",4],["par 1000",4],["fois 10",4],["fois 100",4],["ajouter un zero",3],["deplacer la virgule",3]],
 r:`× 10 : chaque chiffre avance de <b>1 rang vers la gauche</b> (× 100 : 2 rangs, × 1 000 : 3 rangs). ÷ 10 : chaque chiffre recule d'un rang vers la droite.`,ex:`4,5 × 10 = <b>45</b> · 3,2 × 100 = <b>320</b> · 56 ÷ 10 = <b>5,6</b>.`},
{id:"division",t:"Diviser, partager",th:"nc4-problemes",k:[["division",3],["diviser",3],["partager",3],["partage",3],["quotient",3],["reste",2],["chacun",2]],
 r:`Diviser, c'est <b>partager en parts égales</b>. Je cherche « combien de fois » le diviseur va dans le nombre. Les tables de multiplication m'aident.`,ex:`24 cartes pour 4 joueurs → 24 ÷ 4 = <b>6 cartes chacun</b>, car 4 × 6 = 24.`},
{id:"mental",t:"Calcul mental et astuces",th:"nc5-strategies",k:[["calcul mental",3],["astuce",3],["de tete",3],["complement",3],["arrondi",3],["arrondir",3],["ordre de grandeur",3],["estimer",3],["estimation",3]],
 r:`Astuces : les <b>compléments</b> à 10 et à 100, <b>décomposer</b> un nombre, <b>regrouper</b> les nombres qui vont bien ensemble, <b>arrondir</b> pour estimer.`,ex:`38 + 25 = 38 + 20 + 5 = <b>63</b> · 19,90 € ≈ 20 €.`,act:["#/chrono","Faire un défi calcul chrono"]},
{id:"donnees",t:"Lire un tableau ou un graphique",th:"nc6-donnees",k:[["graphique",3],["diagramme",3],["barre",2],["lire un tableau",3],["donnee",2],["axe",1],["baton",2]],
 r:`Dans un tableau, je <b>croise la ligne et la colonne</b>. Dans un diagramme en barres, plus la barre est haute, plus la valeur est grande : je lis la valeur sur l'axe de gauche.`,ex:`Ligne « mercredi », colonne « temps d'écran » → <b>4 h</b>.`},
/* ---- Grandeurs et mesures ---- */
{id:"conv-long",t:"Convertir des longueurs",th:"gm1-conversions",k:[["convertir",2],["conversion",2],["km",2],["hm",2],["dam",2],["dm",2],["cm",2],["mm",2],["metre",2],["kilometre",3],["centimetre",3],["millimetre",3],["tableau de conversion",3],["en m",1],["en cm",1]],
 r:`Tableau : <b>km · hm · dam · m · dm · cm · mm</b>. Chaque colonne vaut 10 fois moins que celle de gauche. J'écris le chiffre des unités dans la colonne de départ, un chiffre par colonne, puis je lis dans la nouvelle unité.`,ex:`1 km = 1 000 m · 1 m = 100 cm · <b>3,45 m = 345 cm</b>.`},
{id:"conv-masse",t:"Convertir des masses et des contenances",th:"gm1-conversions",k:[["masse",3],["poids",3],["gramme",3],["kilogramme",3],["kg",3],["litre",4],["contenance",3],["cl",3],["ml",3],["dl",3],["en g",2],["convertir",2]],
 r:`Masses : <b>kg · hg · dag · g</b>. Contenances : <b>L · dL · cL · mL</b>. On convertit avec le tableau, comme pour les longueurs.`,ex:`1 kg = 1 000 g · 1 L = 100 cL = 1 000 mL · <b>1,5 L = 150 cL</b>.`},
{id:"multi-unites",t:"Problème avec des unités différentes",th:"gm2-problemes-unites",k:[["meme unite",3],["unite differente",3],["plusieurs unite",3],["unites differentes",3],["m et cm",3],["kg et g",3]],
 r:`Règle d'or : avant de calculer, je <b>convertis tout dans la même unité</b> (en général celle de la question).`,ex:`2 m + 50 cm → 200 cm + 50 cm = <b>250 cm</b>. (Et pas 52 !)`},
{id:"propor",t:"La proportionnalité",th:"gm3-proportionnalite",k:[["proportionnel",3],["proportionnalite",3],["coefficient",3],["recette",2],["tableau de proportionnalite",3],["regle de trois",3],["pour une personne",2],["double",1],["triple",2],["moitie",1]],
 r:`Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en <b>multipliant toujours par le même nombre</b> (le coefficient). Je peux aussi utiliser le double, le triple, ou ajouter deux colonnes.`,ex:`1 place = 8 € → 3 places = 3 × 8 = <b>24 €</b> · 5 places = <b>40 €</b>.`},
{id:"perimetre",t:"Le périmètre",th:"gm4-perimetres",k:[["perimetre",4],["tour",2],["contour",3],["longueur du tour",3],["faire le tour",3]],
 r:`Le <b>périmètre</b>, c'est la <b>longueur du tour</b> d'une figure. J'additionne les longueurs de tous les côtés, dans la même unité.`,ex:`Triangle de côtés 3 cm, 4 cm, 5 cm → 3 + 4 + 5 = <b>12 cm</b>.`},
{id:"perim-rect",t:"Périmètre d'un rectangle",th:"gm4-perimetres",k:[["perimetre",4],["rectangle",3],["longueur",1],["largeur",2]],need:["perimetre","rectangle"],
 r:`Périmètre du rectangle = longueur + largeur + longueur + largeur = <b>(longueur + largeur) × 2</b>.`,ex:`Rectangle de 5 cm sur 3 cm → (5 + 3) × 2 = 8 × 2 = <b>16 cm</b>.`},
{id:"perim-carre",t:"Périmètre d'un carré",th:"gm4-perimetres",k:[["perimetre",4],["carre",3],["cote",1]],need:["perimetre","carre"],
 r:`Un carré a 4 côtés égaux : périmètre = <b>côté × 4</b>.`,ex:`Carré de 6 cm de côté → 6 × 4 = <b>24 cm</b>.`},
{id:"aire",t:"Périmètre ou aire ?",th:"gm4-perimetres",k:[["aire",4],["surface",3],["carreau",1]],
 r:`Attention à ne pas confondre : le <b>périmètre</b> est la longueur du tour (en cm, m…). L'<b>aire</b> est la place occupée à l'intérieur : on peut la compter en carreaux.`,ex:`Rectangle de 4 carreaux sur 3 : périmètre = 14 côtés de carreau, aire = 4 × 3 = <b>12 carreaux</b>.`},
{id:"monnaie",t:"Payer et rendre la monnaie",th:"gm5-achats",k:[["rendre la monnaie",4],["monnaie",3],["prix",2],["euro",2],["payer",3],["rendu",3],["rend",2],["billet",2],["piece",2],["centime",3],["acheter",2],["achat",2],["total a payer",3]],
 r:`1 € = 100 centimes. Prix total : j'additionne (ou je multiplie si le même article revient). Pour rendre la monnaie, je <b>pars du prix et j'avance</b> jusqu'à la somme donnée.`,ex:`13,60 € payés avec 20 € → 13,60 → 14 (+ 0,40) → 20 (+ 6) → on rend <b>6,40 €</b>.`},
{id:"duree",t:"Calculer une durée",th:"gm6-durees",k:[["duree",4],["combien de temps",4],["horaire",3],["heure",2],["minute",2],["seconde",2],["commence",1],["fini",1],["finit",1],["dure",2]],
 r:`Un <b>horaire</b> dit un moment (20 h 45), une <b>durée</b> dit combien de temps ça dure (1 h 50 min). Pour calculer une durée, je fais des <b>bonds</b> jusqu'aux heures rondes.`,ex:`14 h 35 → 15 h (+ 25 min) → 16 h (+ 1 h) → 16 h 10 (+ 10 min) = <b>1 h 35 min</b>.`},
{id:"conv-temps",t:"Convertir des heures et des minutes",th:"gm6-durees",k:[["heure en minute",4],["minute en heure",4],["convertir",2],["heure",1],["minute",1],["60 minute",3],["demi heure",3],["quart d heure",3],["lire l heure",3],["aiguille",3],["horloge",3]],
 r:`<b>1 h = 60 min</b> · 1 min = 60 s · une demi-heure = 30 min · un quart d'heure = 15 min. Attention : on ne compte pas jusqu'à 100 mais jusqu'à 60 !`,ex:`90 min = 60 min + 30 min = <b>1 h 30 min</b> · 2 h = <b>120 min</b>.`},
/* ---- Espace et géométrie ---- */
{id:"quadri",t:"Les quadrilatères particuliers",th:"eg1-quadrilateres",k:[["quadrilatere",4],["carre",2],["rectangle",2],["losange",3],["parallelogramme",3],["4 cote",2],["quatre cote",2]],
 r:`<b>Rectangle</b> : 4 angles droits. <b>Carré</b> : 4 angles droits et 4 côtés égaux. <b>Losange</b> : 4 côtés égaux. <b>Parallélogramme</b> : côtés opposés parallèles et de même longueur.`,ex:`Un écran de téléphone est un rectangle. Un carré est aussi un rectangle et un losange.`,act:["#/prog","Construire des quadrilatères (programmes de construction)"]},
{id:"codage",t:"Lire le codage d'une figure",th:"eg1-quadrilateres",k:[["codage",4],["coder",3],["petit carre",3],["petit trait",3],["meme longueur",2],["angle droit",2]],
 r:`Le <b>petit carré</b> dans un coin veut dire : angle droit. Des <b>petits traits identiques</b> sur des côtés veulent dire : même longueur.`,ex:`4 petits carrés et 4 traits identiques → c'est un carré.`},
{id:"paralleles",t:"Droites parallèles",th:"eg2-paralleles-perpendiculaires",k:[["parallele",4],["//",3],["ne se coupent pas",3],["ne se croisent pas",3]],
 r:`Deux droites <b>parallèles</b> ne se coupent jamais, même si on les prolonge. On écrit (d1) // (d2). Deux droites perpendiculaires à une même droite sont parallèles.`,ex:`Les deux rails d'un train sont parallèles.`,act:["#/prog/parallelo","Construire un parallélogramme"]},
{id:"perpendiculaires",t:"Droites perpendiculaires",th:"eg2-paralleles-perpendiculaires",k:[["perpendiculaire",4],["equerre",3],["angle droit",2],["⊥",3]],
 r:`Deux droites <b>perpendiculaires</b> se coupent en formant un <b>angle droit</b>. On le vérifie avec l'équerre. On écrit (d1) ⊥ (d2).`,ex:`Pour tracer : je pose un côté de l'angle droit de l'équerre sur la droite, je glisse jusqu'au point, je trace le long de l'autre côté.`},
{id:"symetrie",t:"La symétrie axiale",th:"eg3-symetrie",k:[["symetrie",4],["symetrique",4],["axe",3],["miroir",2],["plier",2],["pliage",3]],
 r:`Deux figures sont symétriques si elles se <b>superposent par pliage</b> le long de l'axe. Chaque point et son symétrique sont à la <b>même distance de l'axe</b>, de chaque côté.`,ex:`A est à 3 carreaux de l'axe → A' est aussi à <b>3 carreaux</b>, de l'autre côté.`},
{id:"cercle",t:"Le cercle : centre, rayon, diamètre",th:"eg4-cercle",k:[["cercle",4],["rayon",3],["diametre",3],["centre",2],["compas",3],["rond",2]],
 r:`Le <b>rayon</b> relie le centre à un point du cercle. Le <b>diamètre</b> passe par le centre : <b>diamètre = rayon × 2</b> et rayon = diamètre ÷ 2. Pour tracer, j'écarte le compas de la longueur du rayon.`,ex:`Rayon 4 cm → diamètre <b>8 cm</b> · diamètre 10 cm → rayon <b>5 cm</b>.`,act:["#/prog/cible","Tracer des cercles (programme « La cible »)"]},
{id:"patron",t:"Les patrons du cube",th:"eg5-patrons-cube",k:[["patron",4],["cube",2],["plier",1],["face opposee",4],["un de",2],["des a jouer",3]],
 r:`Un <b>patron</b> est une figure à plat qu'on plie pour fabriquer un solide. Un patron du cube a <b>6 carrés</b> et, une fois plié, aucune face ne se superpose. Les faces opposées ne se touchent pas sur le patron.`,ex:`Sur un dé, deux faces opposées font toujours 7 : 1 et 6, 2 et 5, 3 et 4.`},
{id:"solides",t:"Les solides : faces, arêtes, sommets",th:"eg6-figures-solides",k:[["solide",4],["face",2],["arete",4],["sommet",3],["pave",3],["cylindre",3],["cone",3],["pyramide",3],["boule",2],["sphere",3],["cube",1]],
 r:`<b>Face</b> : surface plate. <b>Arête</b> : segment où deux faces se rencontrent. <b>Sommet</b> : point où des arêtes se rejoignent. Cube et pavé : 6 faces, 12 arêtes, 8 sommets.`,ex:`Pyramide à base carrée : 5 faces, 8 arêtes, 5 sommets.`},
{id:"construction",t:"Suivre un programme de construction",th:"eg2-paralleles-perpendiculaires",k:[["programme de construction",4],["construire",3],["tracer",2],["quadrillage",2],["carreaux",1]],
 r:`Je lis une étape à la fois. Je compte les carreaux à partir du point indiqué. Je vérifie chaque tracé avant de passer à la suite.`,ex:`« Place B à 6 carreaux à droite de A » → je pars de A et je compte 6 carreaux vers la droite.`,act:["#/prog","Ouvrir les programmes de construction"]},
/* ---- Programmation et tableur ---- */
{id:"boucle",t:"Les boucles",th:"pt1-boucles",k:[["boucle",4],["repeter",4],["scratch",3],["lutin",3],["script",3],["bloc",2],["programmer",2],["programme",1]],
 r:`Quand des instructions se répètent, on les met <b>dans une boucle</b> « répéter … fois ». Le script est plus court et plus facile à modifier.`,ex:`Carré : répéter <b>4</b> fois (avancer de 60, tourner de 90°).`},
{id:"angle-poly",t:"Tracer un polygone avec Scratch",th:"pt1-boucles",k:[["tourner",3],["degre",3],["360",3],["polygone",3],["hexagone",3],["triangle",1],["pentagone",3]],need:[],
 r:`Pour une figure à <b>n côtés égaux</b> : répéter n fois (avancer, tourner de <b>360 ÷ n</b> degrés).`,ex:`Triangle : 360 ÷ 3 = <b>120°</b> · hexagone : 360 ÷ 6 = <b>60°</b>.`},
{id:"condition",t:"Les conditions",th:"pt2-conditions",k:[["condition",4],["si alors",4],["sinon",4],["vrai ou faux",3],["vrai",1],["faux",1]],
 r:`Une condition est une question dont la réponse est <b>vrai ou faux</b>. Si c'est vrai, le programme fait le bloc « alors ». Si c'est faux, il fait le bloc « sinon ».`,ex:`Si score &gt; 10 alors « Bravo ! » sinon « Essaie encore ». Attention : 10 &gt; 10 est faux.`},
{id:"tableur",t:"Le tableur et les formules",th:"pt3-tableur-somme-moyenne",k:[["tableur",4],["cellule",3],["formule",3],["excel",3],["calc",2],["colonne",2],["ligne",1]],
 r:`Une <b>cellule</b> est repérée par sa colonne (lettre) et sa ligne (nombre) : B3. Une <b>formule commence toujours par =</b>.`,ex:`=SOMME(B2:B6) additionne toutes les cellules de B2 à B6.`},
{id:"moyenne",t:"Calculer une moyenne",th:"pt3-tableur-somme-moyenne",k:[["moyenne",4],["=moyenne",4]],
 r:`Moyenne = <b>somme des valeurs ÷ nombre de valeurs</b>. Dans le tableur : =MOYENNE(B2:B6).`,ex:`Notes 12, 8 et 16 → (12 + 8 + 16) ÷ 3 = 36 ÷ 3 = <b>12</b>.`},
{id:"trier",t:"Organiser et trier des données",th:"pt4-organiser-donnees",k:[["trier",4],["tri",3],["ordre alphabetique",4],["organiser",3]],
 r:`Une <b>ligne</b> = un élément, une <b>colonne</b> = une information, les <b>titres</b> sur la première ligne. Trier, c'est ranger les lignes (alphabétique, croissant ou décroissant).`,ex:`Croissant : du plus petit au plus grand. Décroissant : du plus grand au plus petit.`},
/* ---- Activités et appli ---- */
{id:"tables",t:"Apprendre ses tables",k:[["table de multiplication",4],["tables",3],["apprendre mes table",4]],
 r:`Le meilleur moyen : s'entraîner un peu tous les jours. Commence par les tables de 2, 5 et 10, puis ajoute les autres.`,ex:`Astuce : 9 × 7 = 10 × 7 − 7 = <b>63</b>.`,act:["#/chrono","Lancer un défi chrono sur les tables"]},
{id:"coloriage",t:"Le coloriage magique",k:[["coloriage",4],["colorier",3],["couleur",2],["dessin",2]],
 r:`Touche une case, calcule le résultat, puis choisis la couleur qui correspond à ce résultat dans la légende.`,ex:`Si 7 × 8 = 56 et que « 56 → bleu », la case est bleue.`,act:["#/colo","Ouvrir les coloriages magiques"]},
{id:"bilan",t:"Mon pseudo et mon code bilan",k:[["pseudo",4],["code bilan",4],["bilan",3],["connecter",3],["connexion",3],["progression",2]],
 r:`Connecte-toi avec ton pseudo (bouton « Se connecter » en haut). Dans « Mon bilan », copie ton code et envoie-le à ton professeur par l'ENT.`,ex:``,act:["#/bilan","Ouvrir mon bilan"]}
];
const KB_HI=["bonjour","salut","coucou","hello","merci","cc"];

/* ================= Leçons et exercices (repris des parcours Éléa) ================= */
const DLIGHT={N:"#E8F0FB",G:"#E6F4EA",E:"#EFE9FB",P:"#E3F3F5"};
let TID=null,DATA=null,ST=null,RUN=null,TR="";
const norm=s=>String(s).trim().toLowerCase().replace(/[−–]/g,"-").replace(/[×*]/g,"x").replace(/\s+/g,"").replace(/\./g,",").replace(/^,/,"0,").replace(/,$/,"");
function stripZeros(s){if(s.includes(",")){s=s.replace(/0+$/,"").replace(/,$/,"")}return s.replace(/^0+(?=\d)/,"")}
function same(a,b){return stripZeros(norm(a))===stripZeros(norm(b))}
function viewTheme(id,sub){
 DATA=D.themes[id];if(!DATA)return go("#/");TID=id;TR="#/t/"+id;ST=themeState(id);
 const d=DOMS[DATA.dom];setClassTone("SEGPA");
 const idx=d.themes.indexOf(id)+1;
 page(`${chead("SEGPA",`5e SEGPA · ${d.name} · thème&nbsp;${idx}`,`${DATA.title}`,"",ORD[{N:"N",G:"G",E:"E",P:"I"}[d.code]])}
 <nav class="tnav" id="tnav"><button data-v="lecon">Leçon</button><button data-v="n1">Niveau 1</button><button data-v="n2">Niveau 2</button><button data-v="n3">Niveau 3</button></nav><div id="zone"></div>`);
 $$("#tnav button").forEach(b=>b.onclick=()=>go(TR+(b.dataset.v==="lecon"?"":"/"+b.dataset.v)));
 if(sub&&/^n[123]$/.test(sub)&&ST.ld)startLevel(sub);else showLesson();
}
function navOn(v){$$("#tnav button").forEach(b=>{const k=b.dataset.v;b.classList.toggle("on",k===v);if(k!=="lecon"){b.disabled=!ST.ld;b.title=ST.ld?"":"Découvre toute la leçon pour débloquer les exercices";
 b.innerHTML=`Niveau ${k[1]}`+(ST[k]!==null&&ST[k]!==undefined?` <span class="ok">${Math.round(ST[k])}&nbsp;%</span>`:"")}})}
function zones(){return $$("[data-z]")}
function updLock(){const z=zones(),n=z.length,k=z.filter(e=>ST.rev.includes(e.dataset.z)).length;const lb=$("#lock");if(!lb)return;
 const done=ST.ld||k>=n;
 if(done&&!ST.ld){ST.ld=true;saveU();navOn("lecon")}
 lb.className="lockbar"+(done?" done":"");
 lb.innerHTML=done?`<b style="color:var(--green)">Leçon terminée : les exercices sont débloqués.</b><div class="bar"><i style="width:100%"></i></div>`:`<b style="color:#7A3B00">Mots à découvrir : ${k} / ${n}</b><div class="bar"><i style="width:${n?k/n*100:0}%"></i></div><span style="font-size:14px;color:var(--gray)">Clique sur chaque case « ? » pour débloquer les exercices.</span>`;
 $$(".lv .btn").forEach(b=>{b.disabled=!done;b.textContent=done?"Commencer":"Verrouillé"})}
function showLesson(){
 navOn("lecon");
 $("#zone").innerHTML='<div class="lockbar" id="lock" role="status"></div>'+DATA.lesson+`<div class="card"><h2><span class="n">▶</span>À toi de t'entraîner</h2><p>Choisis ton niveau. Commence par le niveau 1 si tu n'es pas encore sûr de toi.</p><div class="levels">${[1,2,3].map(i=>`<div class="lv"><div class="stars">${"★".repeat(i)}${"☆".repeat(3-i)}</div><b>Niveau ${i}</b><span style="font-size:15px;color:var(--gray)">${DATA.levels["n"+i].desc}</span>${ST["n"+i]!==null&&ST["n"+i]!==undefined?`<span style="font-size:14px;font-weight:700;color:var(--green)">Meilleur score : ${Math.round(ST["n"+i])}&nbsp;%</span>`:""}<button class="btn" onclick="go('${TR}/n${i}')">Commencer</button></div>`).join("")}</div></div>`;
 let zi=0;
 $$("#zone .rv").forEach(sp=>{const id="r"+(zi++);const word=sp.innerHTML;
  const show=()=>{const t=document.createElement("span");t.className="rvd";t.dataset.z=id;t.innerHTML=word;return t};
  if(ST.ld||ST.rev.includes(id)){sp.replaceWith(show());return}
  const b=document.createElement("button");b.className="rv";b.dataset.z=id;b.innerHTML=word;b.setAttribute("aria-label","Mot caché : clique pour le découvrir");
  b.onclick=()=>{b.replaceWith(show());if(!ST.rev.includes(id)){ST.rev.push(id);saveU()}updLock()};sp.replaceWith(b)});
 $$("#zone .digits").forEach(box=>{const info=box.nextElementSibling;box.querySelectorAll("button").forEach(b=>{
  b.onclick=()=>{box.querySelectorAll("button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel","seen");if(info)info.textContent=b.dataset.info}})});
 updLock();
}
function startLevel(k){if(!ST.ld){showLesson();return}RUN={L:k,I:0,PTS:0,TRY:0,qs:DATA.levels[k].gen?genQs(DATA.levels[k].gen,8):shuffle(DATA.levels[k].questions)};navOn(k);renderQ()}
function renderQ(){
 const qs=RUN.qs;if(RUN.I>=qs.length)return endLevel();
 const q=qs[RUN.I],L=RUN.L;RUN.TRY=0;
 let body="";
 if(q.type==="input")body=`<div class="row"><label class="sr" for="a">Ta réponse</label><input id="a" class="ans" inputmode="${q.kb||"decimal"}" autocapitalize="off" spellcheck="false" autocomplete="off">${q.unit?`<b style="font-size:20px">${q.unit}</b>`:""}<button class="btn" id="v">Valider</button></div>`;
 if(q.type==="qcm"||q.type==="vf"){const opts=q.type==="vf"?["Vrai","Faux"]:q.options;body=`<div class="opts${q.svg?" svgopts":""}">${opts.map((o,i)=>`<button data-i="${i}">${o}</button>`).join("")}</div>`}
 if(q.type==="table")body=`<div style="overflow-x:auto"><table class="num"><thead><tr>${q.cols.map(c=>c===","?`<th class="c">,</th>`:`<th class="${["dixièmes","centièmes","millièmes"].includes(c)?"d":""}">${c}</th>`).join("")}</tr></thead><tbody><tr>${q.cols.map((c,i)=>c===","?`<td class="c">,</td>`:`<td><input data-i="${i}" inputmode="numeric" maxlength="1" aria-label="${c}"></td>`).join("")}</tr></tbody></table></div><div class="row"><button class="btn" id="v">Valider</button></div>`;
 if(q.type==="cells"){const C=30,W=q.cols*C,H=q.rows*C;let cells="";for(let y=0;y<q.rows;y++)for(let x=0;x<q.cols;x++){const f=q.fixed.some(p=>p[0]===x&&p[1]===y);cells+=`<button data-x="${x}" data-y="${y}" class="${f?"fx":""}" ${f?'tabindex="-1" aria-label="case déjà coloriée"':'aria-label="case '+(x+1)+' '+(y+1)+'"'}></button>`}
  let ax="";(q.axes||[]).forEach(a=>{if(a.x!==undefined)ax+=`<line x1="${a.x*C+1.5}" y1="0" x2="${a.x*C+1.5}" y2="${H+3}" stroke="#B42318" stroke-width="3" stroke-dasharray="8 5"/>`;if(a.y!==undefined)ax+=`<line x1="0" y1="${a.y*C+1.5}" x2="${W+3}" y2="${a.y*C+1.5}" stroke="#B42318" stroke-width="3" stroke-dasharray="8 5"/>`;if(a.pt)ax+=`<circle cx="${a.pt[0]*C+1.5}" cy="${a.pt[1]*C+1.5}" r="6" fill="#B42318"/>`;if(a.vec){const [x1,y1,x2,y2]=a.vec.map(v=>v*C+1.5);ax+=`<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#B42318"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#B42318" stroke-width="3.5" marker-end="url(#ah)"/>`}if(a.diag)ax+=`<line x1="1.5" y1="1.5" x2="${Math.min(W,H)+1.5}" y2="${Math.min(W,H)+1.5}" stroke="#B42318" stroke-width="3" stroke-dasharray="8 5"/>`});
  body=`<div style="overflow-x:auto"><div class="cgrid"><div class="g" style="grid-template-columns:repeat(${q.cols},30px)">${cells}</div><svg width="${W+3}" height="${H+3}">${ax}</svg></div></div><div class="row"><button class="btn sec" id="clr">Effacer</button><button class="btn" id="v">Valider</button></div>`}
 if(q.type==="multi")body=`<div class="opts ${q.svg?"svgopts":""}">${q.options.map((o,i)=>`<button class="chk" data-i="${i}" aria-pressed="false">${o}</button>`).join("")}</div><div class="row"><button class="btn" id="v">Valider</button></div>`;
 $("#zone").innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="color:var(--ora)">Niveau ${L[1]} <span class="stars" style="font-size:18px">${"★".repeat(+L[1])}</span></b><span style="font-size:15px;color:var(--gray)">Question ${RUN.I+1} / ${qs.length}</span></div><div class="prog"><i style="width:${RUN.I/qs.length*100}%"></i></div>${q.tag?`<span class="tag">${q.tag}</span>`:""}<div class="q">${q.q}</div>${body}<div class="fb" id="fb" role="status"></div><div class="row" id="nx" style="display:none"><button class="btn" id="next">${RUN.I+1<qs.length?"Question suivante":"Voir mon score"} →</button></div></div>`;
 window.scrollTo(0,0);
 if(q.type==="input"){const a=$("#a");a.focus({preventScroll:true});a.onkeydown=e=>{if(e.key==="Enter")$("#v").click()};$("#v").onclick=()=>{if(!a.value.trim()){fb("hint","Écris une réponse avant de valider.");return}check(q.answers.some(x=>same(a.value,x)),()=>{a.value="";a.focus()})}}
 if(q.type==="qcm"||q.type==="vf"){const good=q.type==="vf"?(q.answer?0:1):q.answer;$$(".opts button").forEach(b=>b.onclick=()=>{if(b.disabled)return;const ok=+b.dataset.i===good;b.classList.add(ok?"good":"bad");if(!ok)b.disabled=true;check(ok,null,()=>{$$(".opts button").forEach(x=>{x.disabled=true;if(+x.dataset.i===good)x.classList.add("good")})})})}
 if(q.type==="cells"){const bt=$$(".cgrid .g button:not(.fx)");bt.forEach(b=>b.onclick=()=>{if(b.disabled)return;b.classList.toggle("on")});
  $("#clr").onclick=()=>bt.forEach(b=>b.classList.remove("on"));
  const key=(x,y)=>x+","+y,exp=new Set(q.expected.map(p=>key(p[0],p[1])));
  $("#v").onclick=()=>{const on=new Set(bt.filter(b=>b.classList.contains("on")).map(b=>key(+b.dataset.x,+b.dataset.y)));
   if(!on.size){fb("hint","Colorie des cases avant de valider.");return}
   const ok=on.size===exp.size&&[...exp].every(k=>on.has(k));
   check(ok,null,()=>{bt.forEach(b=>{const k=key(+b.dataset.x,+b.dataset.y);b.disabled=true;if(exp.has(k)){b.classList.remove("on");b.classList.add(on.has(k)?"ok":"miss")}})})}}
 if(q.type==="multi"){const bt=$$(".opts button");bt.forEach(b=>b.onclick=()=>{if(b.disabled)return;b.classList.toggle("sel");b.setAttribute("aria-pressed",b.classList.contains("sel"))});
  const exp=new Set(q.answer);
  $("#v").onclick=()=>{const sel=new Set(bt.filter(b=>b.classList.contains("sel")).map(b=>+b.dataset.i));if(!sel.size){fb("hint","Coche au moins une réponse.");return}
   const ok=sel.size===exp.size&&[...exp].every(i=>sel.has(i));
   check(ok,null,()=>{bt.forEach(b=>{b.disabled=true;const i=+b.dataset.i;b.classList.remove("good","bad");if(exp.has(i))b.classList.add("good");else if(b.classList.contains("sel"))b.classList.add("bad")})})}}
 if(q.type==="table"){const ins=$$("table.num input");ins[0]&&ins[0].focus({preventScroll:true});$("#v").onclick=()=>{const ok=ins.every(inp=>norm(inp.value)===norm(q.digits[+inp.dataset.i]||""));check(ok,null,()=>{ins.forEach(inp=>{inp.value=q.digits[+inp.dataset.i]||"";inp.disabled=true})})}}
}
function fb(cls,html){const f=$("#fb");f.className="fb "+cls;f.innerHTML=html}
function check(ok,retry,reveal){
 const q=RUN.qs[RUN.I];RUN.TRY++;
 if(ok){RUN.PTS+=RUN.TRY===1?1:0.5;fb("ok",`<b>Bravo !</b> ${q.why||""}`);qDone();return}
 if(RUN.TRY===1){fb("hint",`<b>Pas encore.</b> ${q.hint||"Relis bien la question et réessaie."}`);retry&&retry();return}
 fb("ko",`<b>La bonne réponse :</b> ${q.show||(q.answers?q.answers[0]:"")}${q.unit?" "+q.unit:""}. ${q.why||""}`);reveal&&reveal();qDone();
}
function qDone(){$$("#v").forEach(b=>b.disabled=true);$$("input.ans").forEach(a=>a.disabled=true);$("#nx").style.display="flex";$("#next").onclick=()=>{RUN.I++;renderQ()};$("#next").focus({preventScroll:true})}
function endLevel(){
 const L=RUN.L,n=RUN.qs.length,pct=RUN.PTS/n*100;
 ST[L]=Math.max(ST[L]??0,pct);saveU();navOn(L);
 const msg=pct>=80?"Excellent travail ! Tu peux passer au niveau suivant.":pct>=60?"Bon travail ! Encore un peu d'entraînement et ce sera parfait.":"Relis la leçon, puis recommence ce niveau. Tu vas progresser !";
 const nextL=L!=="n3"&&pct>=60?`<button class="btn" onclick="go('${TR}/n${+L[1]+1}')">Niveau ${+L[1]+1} →</button>`:"";
 $("#zone").innerHTML=`<div class="card" style="text-align:center"><div class="stars">${"★".repeat(+L[1])}</div><h1>Niveau ${L[1]} terminé</h1><div class="score">${RUN.PTS%1?RUN.PTS.toFixed(1).replace(".",","):RUN.PTS} / ${n}</div><p style="margin-top:8px">${msg}</p><p style="font-size:14px;color:var(--gray)">1 point si tu réussis du premier coup, ½ point au deuxième essai. ${DATA.levels[L].gen?"Les questions sont nouvelles à chaque fois.":"Les questions changent d'ordre à chaque fois."}</p><div class="row" style="justify-content:center"><button class="btn sec" onclick="startLevel('${L}')">Recommencer</button><button class="btn sec" onclick="go('${TR}')">Revoir la leçon</button>${nextL}</div></div>`;
}

/* ---------- chapitres générés (programme complet) ---------- */
function genQs(gens,n){const out=[],seen=new Set();let k=0,g=shuffle(gens);while(out.length<n&&k<n*12){const f=g[k%g.length];k++;let q;try{q=f()}catch(e){console.error(e);continue}const key=q.q+(q.fixed?JSON.stringify(q.fixed):"");if(!q||seen.has(key))continue;seen.add(key);out.push(q)}k=0;while(out.length<n&&k<n*4){const q=g[k%g.length]();k++;if(q)out.push(q)}return out}
function chapData(id){const c=CHAPS[id];if(!c)return null;const lv={};c.lv.forEach((l,i)=>lv["n"+(i+1)]={desc:l[0],gen:l[1]});return {title:c.title,dom:c.dom,cls:c.cls,lesson:c.lesson,levels:lv}}
function setClassTone(cls){const P=CPAL[cls];if(!P)return;const r=document.documentElement.style;P.forEach((c,i)=>r.setProperty("--o"+i,c));setDomColor({color:P[4],light:P[0]})}
function chead(cls,kick,title,txt,fig){const P=CPAL[cls]||CPAL.CM1;
 return `<div class="chead" style="--hc:${P[4]};--hl:${P[0]}"><span class="cho">${fig}</span><div><p class="kick">${kick}</p><h1>${title}</h1>${txt?`<p>${txt}</p>`:""}</div></div>`}
function viewChap(id,sub){
 DATA=chapData(id);if(!DATA)return go("#/");TID="g:"+id;TR="#/g/"+id;ST=themeState(TID);
 const d=GDOM[DATA.dom];setClassTone(DATA.cls);
 const list=Object.values(CHAPS).filter(c=>c.cls===DATA.cls&&c.dom===DATA.dom),idx=list.findIndex(c=>c.id===id)+1;
 page(`${chead(DATA.cls,`${DATA.cls} · ${d.n} · chapitre&nbsp;${idx}`,DATA.title,"",ORD[DATA.dom])}
 <nav class="tnav" id="tnav"><button data-v="lecon">Leçon</button><button data-v="n1">Niveau 1</button><button data-v="n2">Niveau 2</button><button data-v="n3">Niveau 3</button></nav><div id="zone"></div>`);
 $$("#tnav button").forEach(b=>b.onclick=()=>go(TR+(b.dataset.v==="lecon"?"":"/"+b.dataset.v)));
 if(sub&&/^n[123]$/.test(sub)&&ST.ld)startLevel(sub);else showLesson();
}
/* page d'une classe : domaines */
function viewClass(cls,dom){
 const C=CLASSES.find(c=>c.k===cls);if(!C)return go("#/");
 const chs=Object.values(CHAPS).filter(c=>c.cls===cls);setClassTone(cls);const P=CPAL[cls];
 if(dom&&GDOM[dom]){const d=GDOM[dom];const L=chs.filter(c=>c.dom===dom);
  page(`${chead(cls,`${C.n} · cycle ${C.cyc}`,d.n,"Choisis un chapitre : leçon, puis exercices en 3&nbsp;niveaux (nouveaux à chaque fois).",ORD[dom])}<div class="tl">${L.map((c,i)=>{const s=starsOf("g:"+c.id),b=themeBest("g:"+c.id);
   return `<button class="th" onclick="go('#/g/${c.id}')"><span class="num">${i+1}</span><span class="tx">${c.title}${b!==null?`<br><small class="muted">Meilleur score : ${Math.round(b)}&nbsp;%</small>`:""}</span><span class="st" aria-label="${s} étoile(s) sur 3">${"★".repeat(s)}<span class="o">${"★".repeat(3-s)}</span></span></button>`}).join("")}</div>${segLinks(cls,dom)}`);return}
 const doms=Object.keys(GDOM).filter(k=>chs.some(c=>c.dom===k));
 page(`${chead(cls,`Cycle ${C.cyc}`,`Mathématiques ${C.n}`,"Choisis un domaine du programme.",OR2[cls].s)}<div class="ptiles">${doms.map(k=>{const d=GDOM[k],L=chs.filter(c=>c.dom===k),done=L.filter(c=>starsOf("g:"+c.id)>0).length;
  return `<button class="ptile" onclick="go('#/c/${cls}/${k}')"><span class="pi">${ORD[k]}</span><b style="color:${P[4]}">${d.n}</b><small>${done} / ${L.length} chapitre${L.length>1?"s":""} réussi${L.length>1?"s":""}</small><div class="pbar"><i style="width:${done/L.length*100}%;background:${P[2]}"></i></div></button>`}).join("")}</div>`);
}
/* thèmes du parcours SEGPA repris en 5e générale */
const SEG5={N:["nc4-problemes","nc5-strategies"],E:["eg1-quadrilateres"],D:["nc6-donnees","pt3-tableur-somme-moyenne","pt4-organiser-donnees"],F:["gm3-proportionnalite","gm5-achats"],I:["pt1-boucles","pt2-conditions"]};
function segLinks(cls,dom){if(cls!=="5e"||!SEG5[dom])return "";const L=SEG5[dom].filter(id=>D.themes[id]);if(!L.length)return "";
 return `<div class="sect segl">Aussi dans le parcours 5e SEGPA</div><div class="tl">${L.map(id=>{const s=starsOf(id);return `<button class="th" onclick="go('#/t/${id}')"><span class="num">S</span><span class="tx">${D.themes[id].title}</span><span class="st">${"★".repeat(s)}<span class="o">${"★".repeat(3-s)}</span></span></button>`}).join("")}</div>`}

/* ================= Défi calcul chrono ================= */
const OPS=[
 {k:"add",n:"Additions",ex:"37 + 25"},
 {k:"sub",n:"Soustractions",ex:"64 − 28"},
 {k:"mul",n:"Tables de multiplication",ex:"7 × 8"},
 {k:"div",n:"Divisions des tables",ex:"56 ÷ 8"},
 {k:"p10",n:"× et ÷ par 10, 100, 1 000",ex:"3,5 × 100"},
 {k:"cpl",n:"Compléments à 10, 100",ex:"63 + ? = 100"},
 {k:"dec",n:"Décimaux + et −",ex:"2,4 + 1,8"},
 {k:"dbl",n:"Doubles et moitiés",ex:"double de 35"}];
let CH={ops:["add","mul"],tables:[2,3,4,5,6,7,8,9],dur:60};
try{const s=JSON.parse(LS.get("mm_chcfg"));if(s&&s.ops)CH=s}catch(e){}
function chKey(){return CH.ops.slice().sort().join("+")+(CH.ops.some(o=>o==="mul"||o==="div")?"|t"+CH.tables.join(""):"")+"|"+CH.dur}
const dec1=x=>Math.round(x*10)/10;
function genCalc(){
 const k=pick(CH.ops),T=CH.tables.length?CH.tables:[2,3,4,5,6,7,8,9];
 switch(k){
  case "add":{const a=rnd(11,79),b=rnd(5,99-a);return {q:`${a} + ${b}`,a:a+b}}
  case "sub":{const a=rnd(20,99),b=rnd(5,a-3);return {q:`${a} − ${b}`,a:a-b}}
  case "mul":{const a=pick(T),b=rnd(2,10);return Math.random()<.5?{q:`${a} × ${b}`,a:a*b}:{q:`${b} × ${a}`,a:a*b}}
  case "div":{const a=pick(T),b=rnd(2,10);return {q:`${a*b} ÷ ${a}`,a:b}}
  case "p10":{const p=pick([10,100,1000]),x=pick([rnd(2,99)/10,rnd(1,9),rnd(11,99)/100]);
   if(Math.random()<.6)return {q:`${fmtN(x)} × ${p===1000?"1 000":p}`,a:Math.round(x*p*1000)/1000};
   const y=rnd(2,999);return {q:`${y} ÷ ${p===1000?"1 000":p}`,a:y/p}}
  case "cpl":{if(Math.random()<.5){const a=rnd(1,9);return {q:`${a} + ? = 10`,a:10-a}}const a=rnd(11,89);return {q:`${a} + ? = 100`,a:100-a}}
  case "dec":{const a=dec1(rnd(10,89)/10),b=dec1(rnd(5,59)/10);return Math.random()<.5||b>a?{q:`${fmtN(a)} + ${fmtN(b)}`,a:dec1(a+b)}:{q:`${fmtN(a)} − ${fmtN(b)}`,a:dec1(a-b)}}
  case "dbl":{if(Math.random()<.5){const a=rnd(6,60);return {q:`double de ${a}`,a:2*a}}const a=2*rnd(5,50);return {q:`moitié de ${a}`,a:a/2}}
 }
}
function viewChrono(){setClassTone("chrono");
 
 const rec=U.ch[chKey()];
 page(`${chead("chrono","Activité",`Défi calcul chrono`,`Choisis tes calculs et le temps, puis réponds le plus vite possible.`,OR2.chrono.s)}
 <div class="card"><h2>1. Quels calculs&nbsp;?</h2><div class="chips" id="ops">${OPS.map(o=>`<button class="chip${CH.ops.includes(o.k)?" on":""}" data-k="${o.k}" title="Exemple : ${o.ex}">${o.n}</button>`).join("")}</div>
 <div id="tabs" style="margin-top:14px"></div></div>
 <div class="card"><h2>2. Combien de temps&nbsp;?</h2><div class="chips" id="dur">${[60,120,180].map(s=>`<button class="chip${CH.dur===s?" on":""}" data-s="${s}">${s/60} min</button>`).join("")}</div></div>
 <div class="card" style="text-align:center"><p id="rec" class="muted">${rec?`Ton record avec ces réglages : <b>${rec}</b> bonnes réponses.`:"Pas encore de record avec ces réglages."}</p><button class="btn ora" style="font-size:20px;padding:14px 34px" onclick="chStart()">C'est parti&nbsp;!</button></div>`);
 const upd=()=>{LS.set("mm_chcfg",JSON.stringify(CH));const r=U.ch[chKey()];$("#rec").innerHTML=r?`Ton record avec ces réglages : <b>${r}</b> bonnes réponses.`:"Pas encore de record avec ces réglages.";
  const need=CH.ops.some(o=>o==="mul"||o==="div");
  $("#tabs").innerHTML=need?`<p class="muted" style="margin-bottom:6px">Quelles tables&nbsp;?</p><div class="chips">${[2,3,4,5,6,7,8,9,10].map(t=>`<button class="chip${CH.tables.includes(t)?" on":""}" data-t="${t}">${t}</button>`).join("")}</div>`:"";
  $$("#tabs .chip").forEach(b=>b.onclick=()=>{const t=+b.dataset.t;if(CH.tables.includes(t)){if(CH.tables.length>1)CH.tables=CH.tables.filter(x=>x!==t)}else CH.tables=[...CH.tables,t].sort((a,b)=>a-b);b.classList.toggle("on",CH.tables.includes(t));upd()})};
 $$("#ops .chip").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(CH.ops.includes(k)){if(CH.ops.length>1)CH.ops=CH.ops.filter(x=>x!==k)}else CH.ops.push(k);b.classList.toggle("on",CH.ops.includes(k));upd()});
 $$("#dur .chip").forEach(b=>b.onclick=()=>{CH.dur=+b.dataset.s;$$("#dur .chip").forEach(x=>x.classList.toggle("on",x===b));upd()});
 upd();
}
let CR=null;
function chStart(){const fb_=$('.fab');if(fb_)fb_.remove();
 CR={end:Date.now()+CH.dur*1000,ok:0,n:0,errs:[],cur:genCalc(),val:"",lock:false};
 $("#main").innerHTML=`<div class="card"><div class="chrono"><span class="clock" id="clk"></span><b style="font-size:20px">✔ <span id="okc">0</span></b></div>
 <div class="calc" id="cq"></div><div class="dsp" id="dsp" aria-live="polite"></div>
 <div class="pad">${[7,8,9,4,5,6,1,2,3].map(n=>`<button data-k="${n}">${n}</button>`).join("")}<button data-k="," aria-label="virgule">,</button><button data-k="0">0</button><button data-k="del" class="del" aria-label="effacer">⌫</button></div>
 <div class="pad" style="grid-template-columns:1fr;margin-top:8px"><button data-k="ok" class="go">Valider</button></div></div>`;
 $$(".pad button").forEach(b=>b.onclick=()=>chKey2(b.dataset.k));
 document.onkeydown=e=>{if(!CR)return;if(/^[0-9]$/.test(e.key))chKey2(e.key);else if(e.key===","||e.key===".")chKey2(",");else if(e.key==="Backspace")chKey2("del");else if(e.key==="Enter")chKey2("ok")};
 chShow();CR.timer=setInterval(chTick,200);chTick();
}
function chShow(){$("#cq").textContent=CR.cur.q;$("#dsp").textContent=CR.val;$("#dsp").className="dsp";$("#okc").textContent=CR.ok}
function chTick(){if(!CR)return;const left=Math.max(0,CR.end-Date.now());const s=Math.ceil(left/1000);const c=$("#clk");if(!c){clearInterval(CR.timer);CR=null;document.onkeydown=null;return}
 c.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;c.classList.toggle("warn",s<=10);if(left<=0)chEnd()}
function chKey2(k){if(!CR||CR.lock)return;
 if(k==="del"){CR.val=CR.val.slice(0,-1)}else if(k==="ok"){if(!CR.val)return;chAnswer();return}else if(k===","){if(!CR.val.includes(","))CR.val+=CR.val?",":"0,"}else if(CR.val.length<8)CR.val+=k;
 $("#dsp").textContent=CR.val}
function chAnswer(){
 const good=same(CR.val,fmtN(CR.cur.a));CR.n++;
 if(good){CR.ok++;$("#dsp").className="dsp good"}else{CR.errs.push({q:CR.cur.q,r:CR.val,a:fmtN(CR.cur.a)});$("#dsp").className="dsp bad";$("#dsp").textContent=`${CR.val} → ${fmtN(CR.cur.a)}`}
 CR.lock=true;setTimeout(()=>{if(!CR)return;CR.lock=false;let n=genCalc();while(n.q===CR.cur.q)n=genCalc();CR.cur=n;CR.val="";chShow()},good?250:1100);
}
function chEnd(){clearInterval(CR.timer);document.onkeydown=null;const r=CR;CR=null;const k=chKey(),old=U.ch[k]||0,rec=r.ok>old;if(rec){U.ch[k]=r.ok;saveU()}
 $("#main").innerHTML=`<div class="card" style="text-align:center"><h1>Temps écoulé&nbsp;!</h1><div class="score" style="color:var(--fox)">${r.ok} bonne${r.ok>1?"s":""} réponse${r.ok>1?"s":""}</div><p class="muted">sur ${r.n} calcul${r.n>1?"s":""} en ${CH.dur/60}&nbsp;min</p>
 <p style="font-weight:700;color:${rec?"var(--green)":"var(--gray)"}">${rec?(old?`🏆 Nouveau record ! (ancien : ${old})`:"🏆 Premier record enregistré !"):`Ton record reste ${old}. Tu peux le battre !`}</p>
 ${r.errs.length?`<div class="card" style="text-align:left;margin-top:12px;background:var(--redl);border-color:#f5c2bd"><b>À revoir :</b><ul class="errs">${r.errs.map(e=>`<li>${e.q} = <b>${e.a}</b> <span class="muted">(tu as écrit ${e.r})</span></li>`).join("")}</ul></div>`:""}
 <div class="row" style="justify-content:center"><button class="btn ora" onclick="chStart()">Rejouer</button><button class="btn sec" onclick="viewChrono()">Changer les réglages</button></div></div>`}

/* ================= Coloriage magique ================= */
const COL={R:["rouge","#e53935"],P:["rose","#f48fb1"],B:["bleu","#1e88e5"],C:["bleu clair","#81d4fa"],Y:["jaune","#fdd835"],O:["orange","#fb8c00"],G:["gris","#9e9e9e"],K:["noir","#263238"],V:["vert","#43a047"],M:["marron","#8d5524"],".":["blanc","#ffffff"]};
const PICS=[
 {id:"coeur",n:"Le cœur",g:["..........",".RR....RR.","RPRR..RRRR","RPRRRRRRRR","RRRRRRRRRR",".RRRRRRRR.","..RRRRRR..","...RRRR...","....RR....",".........."]},
 {id:"eclair",n:"L'éclair",g:["......OO..",".....OYO..","....OYO...","...OYYO...","..OYYYYO..","...OOYYO..","....OYO...","...OYO....","...OO.....",".........."]},
 {id:"manette",n:"La manette",g:["..........","..........",".KKKKKKKK.","KKRKKKKYKK","KRRRKKBKVK","KKRKKKKRKK","KKKKKKKKKK","KKK....KKK",".K......K.",".........."]},
 {id:"fusee",n:"La fusée",g:["....RR....","...RRRR...","...GGGG...","...GBBG...","...GBBG...","...GGGG...","..RGGGGR..",".RRGGGGRR.","...YOOY...","....YY...."]},
 {id:"phone",n:"Le smartphone",g:["..KKKKKK..","..KCCCCK..","..KCRVCK..","..KCCCCK..","..KCYBCK..","..KCCCCK..","..KCCCCK..","..KKKKKK..","..KKGGKK..","..KKKKKK.."]},
 {id:"pizza",n:"La part de pizza",g:["MMMMMMMMMM",".MYYYYYYM.",".MYRYYRYM.","..MYYYYM..","..MYRYYM..","...MYYM...","...MYRM...","....MM....","....MM....",".........."]},
 {id:"trophee",n:"Le trophée",g:["YY.YYYY.YY","Y.YYYYYY.Y","Y.YYYYYY.Y",".YYYYYYYY.","...YYYY...","....YY....","....YY....","...OOOO...","..KKKKKK..","..KKKKKK.."]},
 {id:"note",n:"La note de musique",g:[".....KKKK.",".....KKKKK",".....K..KK",".....K....",".....K....",".....K....","..KKKK....",".KKKKK....",".KKKKK....","..KKK....."]},
 {id:"ballon",n:"Le ballon de basket",g:["...OOOO...","..OOKOOO..",".OOOKOOOO.",".KKKKKKKK.","OOOOKOOOOO","OOOOKOOOOO",".KKKKKKKK.",".OOOKOOOO.","..OOKOOO..","...OOOO..."]},
 {id:"casque",n:"Le casque audio",big:1,g:["....KKKK....","..KKGGGGKK..",".KG......GK.",".K........K.","K..........K","K..........K","RRK......KRR","RRRK....KRRR","RRRK....KRRR","RRRK....KRRR","RRK......KRR","............"]},
 {id:"terre",n:"La planète Terre",big:1,g:["....BBBB....","..BBVVBBBB..",".BBVVVVBBBB.",".BVVVVBBBVB.","BBBVVBBBVVVB","BBBBBBBBVVVB","BBBBBBBVVVBB","BVVBBBBBVBBB",".BVVVBBBBBB.",".BBVVBBBBBB.","..BBBBBBBB..","....BBBB...."]},
 {id:"basket",n:"La basket",big:1,g:["............","...KKK......","..KRRRK.....","..KRRRRK....","..KRCRRRK...","..KRRCRRRKK.",".KRRRRCRRRRK",".KRRRRRRRRRK",".KKKKKKKKKKK",".GGGGGGGGGGG","............","............"]},
 {id:"emoji",n:"L'émoji à lunettes",big:1,g:["....YYYY....","..YYYYYYYY..",".YYYYYYYYYY.",".YKKKKKKKKY.","YYKKKYYKKKYY","YYKKKYYKKKYY","YYYKYYYYKYYY","YYYYYYYYYYYY","YYKYYYYYYKYY",".YYKKKKKKYY.","..YYYYYYYY..","....YYYY...."]},
 {id:"cactus",n:"Le cactus",g:["....VV....","...VVVV...","V..VVVV..V","VV.VVVV.VV",".VVVVVVVV.","...VVVV...","...VVVV...","..MMMMMM..","..MOOOOM..","...MMMM..."]}];
const CLEV=[{k:"f",n:"Facile",d:"additions et soustractions"},{k:"m",n:"Moyen",d:"tables de multiplication"},{k:"d",n:"Difficile",d:"nombres décimaux"},{k:"p",n:"Priorités",d:"calculs avec priorités et parenthèses"},{k:"x",n:"Expert",d:"fractions, pourcentages, décimaux"}];
const PROD=[12,14,15,16,18,20,21,24,27,28,30,32,35,36,40,42,45,48,54,56,63,64,72,81];
function opFor(v,lev){
 if(lev==="p"){const f=[];
  for(let b=2;b<=9;b++)for(let c=2;c<=9;c++)if(b*c<v)f.push(()=>`${v-b*c} + ${b} × ${c}`);
  for(let c=2;c<=9;c++)if(v%c===0&&v/c>=2){const s=v/c,a=rnd(1,s-1);f.push(()=>`(${a} + ${s-a}) × ${c}`)}
  for(let a=2;a<=9;a++)for(let b=2;b<=9;b++)if(a*b>v&&a*b-v<=20)f.push(()=>`${a} × ${b} − ${a*b-v}`);
  for(let c=2;c<=5;c++)if(v%c===0)f.push(()=>{const k=rnd(1,9);return `${c} × (${Math.ceil(v/c)+k} − ${Math.ceil(v/c)+k-v/c})`});
  const g=f.filter((_,i)=>true);let r;do{r=pick(g)()}while(r.includes(".")&&g.length>1);return r}
 if(lev==="x"){const f=[];
  [2,3,4,5,10].forEach(d=>{for(let n=1;n<d;n++)if(v%n===0&&gcd(n,d)===1)f.push(()=>`${n}/${d} de ${v/n*d}`)});
  [2,4,5,8].forEach(b=>{const a=v/b;if(Math.abs(a*100-Math.round(a*100))<1e-9&&a%1)f.push(()=>`${fmtN(a)} × ${b}`)});
  [10,20,25,50].forEach(p=>{const q=v*100/p;if(q%1===0&&q<=400)f.push(()=>`${p} % de ${q}`)});
  f.push(()=>`${fmtN(v/10)} × 10`);return pick(f.length>1?f.slice(0,-1):f)()}
 if(lev==="f"){if(Math.random()<.55){const a=rnd(1,v-1);return `${a} + ${v-a}`}const b=rnd(2,12);return `${v+b} − ${b}`}
 if(lev==="m"){const f=[];for(let a=2;a<=9;a++)if(v%a===0&&v/a>=2&&v/a<=9)f.push([a,v/a]);const [a,b]=pick(f);return `${a} × ${b}`}
 const V=Math.round(v*10);if(Math.random()<.55){const a=rnd(3,V-3);return `${fmtN(a/10)} + ${fmtN((V-a)/10)}`}const b=rnd(5,30);return `${fmtN((V+b)/10)} − ${fmtN(b/10)}`}
function coloMake(pic,lev){
 const keys=[...new Set(pic.g.join(""))].sort((a,b)=>a==="."?1:b==="."?-1:0);
 let pool;if(lev==="f")pool=shuffle(Array.from({length:18},(_,i)=>i+3));else if(lev==="m")pool=shuffle(PROD.slice());else if(lev==="d")pool=shuffle(Array.from({length:16},(_,i)=>i/2+1.5));else if(lev==="p")pool=shuffle(Array.from({length:37},(_,i)=>i+4));else pool=shuffle(Array.from({length:29},(_,i)=>i+2));
 const val={};keys.forEach((k,i)=>val[k]=[pool[2*i],pool[2*i+1]].sort((a,b)=>a-b));
 const N=pic.g[0].length;const cells=[];pic.g.forEach((row,y)=>[...row].forEach((k,x)=>{const v=pick(val[k]);cells.push({x,y,k,v,op:opFor(v,lev)})}));
 return {pic,lev,keys,val,cells,N}}
function opHTML(op){if(op.includes(" de "))return op.replace(" de ","<br>de ");let d=0,cut=-1;for(let i=0;i<op.length;i++){const c=op[i];if(c==="(")d++;else if(c===")")d--;else if(d===0&&"+−×÷".includes(c)&&op[i-1]===" ")cut=i}return cut<0?op:op.slice(0,cut+1)+"<br>"+op.slice(cut+2)}
function coloLegend(M){return M.keys.map(k=>`<span><i style="background:${k==="."?"#e4ddcf":COL[k][1]}"></i><b>${M.val[k].map(fmtN).join(" ou ")}</b> → ${k==="."?"blanc (gris clair à l'écran)":COL[k][0]}</span>`).join("")}
function miniPic(p){return `<div class="mini" style="grid-template-columns:repeat(${p.g[0].length},1fr)">${p.g.join("").split("").map(k=>`<i style="background:${COL[k][1]}"></i>`).join("")}</div>`}
function viewColoList(){setClassTone("colo");
 
 const lev=LS.get("mm_colev")||"f";
 page(`${chead("colo","Activité",`Coloriage magique`,`Chaque case cache un calcul. Le résultat te donne la couleur&nbsp;: un dessin apparaît&nbsp;!`,OR2.colo.s)}
 <div class="card"><h2>1. Choisis ton niveau</h2><div class="chips" id="clv">${CLEV.map(l=>`<button class="chip${l.k===lev?" on":""}" data-k="${l.k}">${l.n} <span style="font-weight:400">· ${l.d}</span></button>`).join("")}</div></div>
 <div class="card"><h2>2. Choisis un dessin</h2><p class="muted">Le dessin reste secret jusqu'à ce que tu le termines.</p><div class="pics">${PICS.map(p=>{const d=U.co[p.id];return `<button class="pic" onclick="go('#/colo/${p.id}/'+(LS.get('mm_colev')||'f'))">${d&&d.done?miniPic(p):`<div class="mini" style="display:flex;align-items:center;justify-content:center;font-size:46px;background:#f4f6f9">?</div>`}<b>${d&&d.done?p.n:"Dessin mystère "+(PICS.indexOf(p)+1)}</b>${d&&d.done?`<small>✔ Terminé</small>`:""}</button>`}).join("")}</div></div>`);
 $$("#clv .chip").forEach(b=>b.onclick=()=>{LS.set("mm_colev",b.dataset.k);$$("#clv .chip").forEach(x=>x.classList.toggle("on",x===b))});
}
let CM=null;
function viewColoPlay(id,lev){setClassTone("colo");
 const pic=PICS.find(p=>p.id===id);if(!pic)return go("#/colo");lev=["f","m","d","p","x"].includes(lev)?lev:"f";
 
 CM=coloMake(pic,lev);CM.err=0;CM.done=new Set();
 const toDo=CM.cells.filter(c=>c.k!==".").length;
 const N=pic.g[0].length,W=Math.min(52,Math.floor((Math.min(window.innerWidth,900)-84)/N));
 page(`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 style="margin:0;color:#d6457a">🎨 Dessin mystère · ${CLEV.find(l=>l.k===lev).n}</h2><b id="cpr">0 / ${toDo}</b></div>
 <p class="muted" style="margin-top:6px">Touche une case, calcule, puis choisis la bonne couleur grâce à la légende.</p>
 <div class="legend">${coloLegend(CM)}</div>
 <div class="cgr" id="cgr" style="grid-template-columns:repeat(${N},${W}px)">${CM.cells.map((c,i)=>`<button data-i="${i}" style="width:${W}px;height:${W}px;font-size:${W>=44?(["d","p","x"].includes(lev)?9:11.5):8}px" aria-label="${c.op}">${W>=40?opHTML(c.op):""}</button>`).join("")}</div>
 <div class="row" style="justify-content:center"><button class="btn sec sm" onclick="coloPrint('${pic.id}','${lev}',false)">🖨️ Imprimer ce coloriage</button><button class="btn sec sm" onclick="go('#/colo')">Choisir un autre dessin</button></div></div>`);
 $$("#cgr button").forEach(b=>b.onclick=()=>coloAsk(+b.dataset.i));
}
function coloAsk(i){
 const c=CM.cells[i];if(CM.done.has(i))return;
 const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="box" role="dialog" aria-label="Calcul"><div class="muted" style="text-align:center">Calcule :</div><div class="op">${c.op}</div><div class="cols">${CM.keys.map(k=>`<button data-k="${k}"><i style="background:${COL[k][1]}"></i><span>${k==="."?"blanc":COL[k][0]}<small>${CM.val[k].map(fmtN).join(" ou ")}</small></span></button>`).join("")}</div><div class="row" style="justify-content:center"><button class="btn sec sm" id="cx">Fermer</button></div></div>`;
 document.body.appendChild(m);
 m.onclick=e=>{if(e.target===m)m.remove()};$("#cx").onclick=()=>m.remove();
 m.querySelectorAll(".cols button").forEach(b=>b.onclick=()=>{
  if(b.dataset.k===c.k){m.remove();coloFill(i)}else{CM.err++;b.style.borderColor="var(--red)";b.style.background="var(--redl)";b.disabled=true;b.animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:250})}})
}
function coloFill(i){
 const c=CM.cells[i];CM.done.add(i);const b=$(`#cgr button[data-i="${i}"]`);b.style.background=COL[c.k][1];b.classList.add("done");if(c.k===".")b.style.background="#e4ddcf";
 const toDo=CM.cells.filter(x=>x.k!==".").length,n=[...CM.done].filter(j=>CM.cells[j].k!==".").length;$("#cpr").textContent=`${n} / ${toDo}`;
 if(n>=toDo){CM.cells.forEach((x,j)=>{if(!CM.done.has(j)){const bb=$(`#cgr button[data-i="${j}"]`);bb.classList.add("done");bb.style.background="#fff"}});
  U.co[CM.pic.id]={done:true,lev:CM.lev,err:CM.err};saveU();
  setTimeout(()=>{const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="box" style="text-align:center"><div style="font-size:54px">🎉</div><h1>Bravo&nbsp;!</h1><p>Tu as découvert <b>${CM.pic.n.toLowerCase()}</b> avec ${CM.err} erreur${CM.err>1?"s":""}.</p><div class="row" style="justify-content:center"><button class="btn" onclick="this.closest('.modal').remove()">Voir mon dessin</button><button class="btn sec" onclick="this.closest('.modal').remove();go('#/colo')">Un autre dessin</button></div></div>`;document.body.appendChild(m)},400)}
}
/* ---------- impression ---------- */
const FOOT=`<div class="foot">Fiche réalisée par Clément HENRY</div>`;
const PHEAD=()=>`<div class="phead"><span class="pfox">${FOX}</span><b>Math&amp;Malin</b></div><p class="pname">Nom et prénom&nbsp;: ..............................................................................  Date&nbsp;: ......................</p>`;
function doPrint(pages){$("#print").innerHTML=pages.map(p=>p.replace(/<p class="nm">[^<]*<\/p>/,"").replace('<div class="pp">','<div class="pp">'+PHEAD())).join("");setTimeout(()=>{try{window.print()}catch(e){}},300)}
function coloPage(M,corr){
 const t=`<table class="ptab">${M.pic.g.map((row,y)=>`<tr>${[...row].map((k,x)=>{const c=M.cells[y*M.N+x],S=M.N>10?14.5:15.5;return `<td style="width:${S}mm;height:${S}mm;font-size:${M.N>10||["p","x"].includes(M.lev)?7.2:8.5}pt;${corr?`background:${COL[k][1]};color:${k==="K"||k==="B"||k==="M"?"#fff":"#000"}`:""}">${opHTML(c.op)}</td>`}).join("")}</tr>`).join("")}</table>`;
 return `<div class="pp"><h1>Coloriage magique${corr?" – corrigé":""} · ${CLEV.find(l=>l.k===M.lev).n}</h1><p class="nm">Nom : ......................................................  Date : ....................</p><p style="font-size:11pt;margin:0 0 3mm">Calcule le résultat de chaque case, puis colorie-la avec la couleur qui correspond. Un dessin va apparaître&nbsp;!</p>${t}<div class="pleg">${M.keys.map(k=>`<span><i style="background:${COL[k][1]}"></i><b>${M.val[k].map(fmtN).join(" ou ")}</b>&nbsp;→ ${k==="."?"laisser en blanc":COL[k][0]}</span>`).join("")}</div>${FOOT}</div>`}
function coloPrint(id,lev,withCorr){const pic=PICS.find(p=>p.id===id);const M=(CM&&CM.pic.id===id&&CM.lev===lev)?CM:coloMake(pic,lev);doPrint(withCorr?[coloPage(M,false),coloPage(M,true)]:[coloPage(M,false)])}

/* ================= Programmes de construction ================= */
const GX=16,GY=12,GS=36,GP=22;
const R_=(n)=>n>1?`${n} carreaux`:`${n} carreau`;
function relTxt(ref,dx,dy){const p=[];if(dx)p.push(`${R_(Math.abs(dx))} ${dx>0?"à droite":"à gauche"}`);if(dy)p.push(`${R_(Math.abs(dy))} ${dy>0?"en dessous":"au-dessus"}`);return p.join(" et ")+` de ${ref}`}
const PT=(p,ref,dx,dy,extra)=>ref?{t:"pt",p,rel:[ref,dx,dy],txt:`Place le point ${p} à ${relTxt(ref,dx,dy)}.`}:{t:"pt",p,txt:`Place un point ${p} sur un nœud du quadrillage${extra?" "+extra:""}.`};
const SG=(a,b)=>({t:"seg",a,b,txt:`Trace le segment [${a}${b}].`});
const PX=(p,fn,txt,hint)=>({t:"ptx",p,fn,txt,hint});
const LN=(nm,test,txt,hint)=>({t:"lin",nm,test,txt,hint});
const CP=(c,p)=>({t:"cirp",c,p,txt:`Trace le cercle de centre ${c} qui passe par ${p}.`});
const D2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
const ADD=(a,dx,dy)=>[a[0]+dx,a[1]+dy];
const MIDP=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const MEDT=(a,b)=>(n,P)=>D2(n,P[a])===D2(n,P[b]);
const MIRV=(e,a)=>(P)=>[2*P[e][0]-P[a][0],P[a][1]];
const CI=(c,r)=>({t:"cir",c,r,txt:`Trace le cercle de centre ${c} et de rayon ${R_(r)}.`});
const PROGS=[
 {id:"carre",n:"Le carré",lev:"Facile",steps:[PT("A",null,0,0,"(vers la gauche)"),PT("B","A",5,0),PT("C","B",0,5),PT("D","A",0,5),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Quelle figure as-tu construite ?",o:["un carré","un rectangle non carré","un triangle"],a:0,why:"ABCD a 4 côtés de 5 carreaux et 4 angles droits : c'est un carré."}},
 {id:"rectangle",n:"Le rectangle",lev:"Facile",steps:[PT("A",null,0,0,"(en haut à gauche)"),PT("B","A",8,0),PT("C","B",0,4),PT("D","A",0,4),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Quelle figure as-tu construite ?",o:["un carré","un rectangle","un losange"],a:1,why:"4 angles droits, une longueur de 8 carreaux et une largeur de 4 : c'est un rectangle."}},
 {id:"triangle",n:"Le triangle rectangle",lev:"Facile",steps:[PT("A",null,0,0,"(en bas à gauche)"),PT("B","A",6,0),PT("C","A",0,-4),SG("A","B"),SG("A","C"),SG("B","C")],q:{q:"Le triangle ABC est…",o:["rectangle en A","équilatéral","rectangle en B"],a:0,why:"[AB] est horizontal et [AC] vertical : l'angle en A est droit."}},
 {id:"losange",n:"Le losange",lev:"Moyen",steps:[PT("O",null,0,0,"(au milieu)"),PT("A","O",0,-4),PT("C","O",0,4),PT("B","O",3,0),PT("D","O",-3,0),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Quelle figure est ABCD ?",o:["un losange","un carré","un rectangle"],a:0,why:"Ses 4 côtés ont la même longueur, mais il n'a pas d'angle droit : c'est un losange."}},
 {id:"maison",n:"La maison",lev:"Moyen",steps:[PT("A",null,0,0,"(en bas à gauche)"),PT("B","A",6,0),PT("C","B",0,-4),PT("D","A",0,-4),PT("E","D",3,-3),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A"),SG("D","E"),SG("E","C")],q:{q:"Combien de segments as-tu tracés ?",o:["5","6","7"],a:1,why:"4 segments pour le rectangle ABCD et 2 pour le toit : 6 segments."}},
 {id:"parallelo",n:"Le parallélogramme",lev:"Moyen",steps:[PT("A",null,0,0,"(en bas à gauche)"),PT("B","A",6,0),PT("C","B",2,-4),PT("D","A",2,-4),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Quelle figure est ABCD ?",o:["un parallélogramme","un rectangle","un carré"],a:0,why:"Ses côtés opposés sont parallèles et de même longueur, sans angle droit : c'est un parallélogramme."}},
 {id:"cercle-carre",n:"Le carré dans le cercle",lev:"Difficile",steps:[PT("O",null,0,0,"(au milieu)"),CI("O",4),PT("A","O",4,0),PT("B","O",0,-4),PT("C","O",-4,0),PT("D","O",0,4),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Où sont les points A, B, C et D ?",o:["sur le cercle","à l'intérieur du cercle","à l'extérieur du cercle"],a:0,why:"Ils sont tous à 4 carreaux de O, comme le rayon : ils sont sur le cercle."}},
 {id:"cible",n:"La cible",lev:"Difficile",steps:[PT("O",null,0,0,"(au milieu)"),CI("O",1),CI("O",2),CI("O",3),CI("O",5)],q:{q:"Ces 4 cercles ont…",o:["le même centre","le même rayon","le même diamètre"],a:0,why:"Ils ont tous le centre O, mais des rayons différents."}},
 {id:"mediatrice",n:"La médiatrice d'un segment",lev:"Expert (6e)",steps:[PT("A",null,0,0,"(à gauche, vers le milieu)"),PT("B","A",6,-2),SG("A","B"),PX("I",P=>MIDP(P.A,P.B),"Place le point I, milieu du segment [AB].","I est sur [AB], à la même distance de A et de B."),LN("d",MEDT("A","B"),"Trace la droite (d), médiatrice de [AB] : clique sur deux nœuds de cette droite.","La médiatrice passe par I et est perpendiculaire à [AB]. Ses points sont à égale distance de A et de B.")],q:{q:"Un point M de la droite (d) est toujours…",o:["à égale distance de A et de B","plus près de A que de B","sur le segment [AB]"],a:0,why:"Tout point de la médiatrice de [AB] est à égale distance de A et de B."}},
 {id:"circonscrit",n:"Le cercle circonscrit",lev:"Expert (6e)",steps:[PT("A",null,0,0,"(en bas à gauche)"),PT("B","A",8,0),PT("C","A",0,-6),SG("A","B"),SG("B","C"),SG("C","A"),LN("d1",MEDT("A","B"),"Trace la médiatrice de [AB] (clique sur deux de ses nœuds).","Elle est perpendiculaire à [AB] et passe par son milieu."),LN("d2",MEDT("A","C"),"Trace la médiatrice de [AC] (clique sur deux de ses nœuds).","Elle est perpendiculaire à [AC] et passe par son milieu."),PX("O",P=>[P.A[0]+4,P.A[1]-3],"Place le point O, point d'intersection des deux médiatrices.","O est le point où les deux droites se croisent."),CP("O","A")],q:{q:"Le cercle de centre O passe par…",o:["A, B et C","A seulement","A et C seulement"],a:0,why:"O est sur les médiatrices : OA = OB = OC. C'est le cercle circonscrit au triangle ABC."}},
 {id:"symetrie",n:"Le triangle symétrique",lev:"Expert (6e)",steps:[PT("E",null,0,0,"(au milieu, en haut)"),PT("F","E",0,10),LN("d",(n,P)=>n[0]===P.E[0],"Trace la droite (d) = (EF) : clique sur deux nœuds de cette droite.","Les nœuds de (EF) sont sur la même ligne verticale que E et F."),PT("A","E",-5,2),PT("B","E",-1,4),PT("C","E",-4,8),SG("A","B"),SG("B","C"),SG("C","A"),PX("A'",MIRV("E","A"),"Place A', symétrique de A par rapport à (d).","A' est de l'autre côté de (d), à la même distance de (d) que A, sur la même ligne horizontale."),PX("B'",MIRV("E","B"),"Place B', symétrique de B par rapport à (d).","Compte les carreaux entre B et (d), puis reporte-les de l'autre côté."),PX("C'",MIRV("E","C"),"Place C', symétrique de C par rapport à (d).","Compte les carreaux entre C et (d), puis reporte-les de l'autre côté."),SG("A'","B'"),SG("B'","C'"),SG("C'","A'")],q:{q:"Les triangles ABC et A'B'C'…",o:["ont les mêmes longueurs de côtés","ont des côtés plus longs","ne se superposent pas par pliage"],a:0,why:"La symétrie axiale conserve les longueurs, les angles et les aires."}},
 {id:"bissectrice",n:"La bissectrice d'un angle droit",lev:"Expert (6e)",steps:[PT("O",null,0,0,"(en bas à gauche)"),PT("A","O",8,0),PT("B","O",0,-8),SG("O","A"),SG("O","B"),LN("b",(n,P)=>n[0]-P.O[0]===P.O[1]-n[1],"Trace la bissectrice de l'angle AOB (clique sur deux de ses nœuds).","Elle partage l'angle droit en deux angles égaux : elle passe par O et coupe les carreaux en diagonale."),PX("M",P=>[P.O[0]+5,P.O[1]-5],"Place M sur la bissectrice, 5 carreaux à droite de O.","M est sur la bissectrice : 5 carreaux à droite et 5 carreaux au-dessus de O."),SG("M","A"),SG("M","B")],q:{q:"Combien mesure l'angle AOM ?",o:["45°","90°","30°"],a:0,why:"La bissectrice partage l'angle droit (90°) en deux angles de 45°."}},
 {id:"isocele",n:"Le triangle isocèle dans le cercle",lev:"Expert (6e)",steps:[PT("O",null,0,0,"(au milieu)"),CI("O",5),PX("A",P=>[P.O[0],P.O[1]-5],"Place A sur le cercle, juste au-dessus de O.","A est sur le cercle, sur la ligne verticale de O."),PX("B",P=>[P.O[0]+4,P.O[1]+3],"Place B sur le cercle, 3 carreaux en dessous de O, à droite.","Descends de 3 carreaux sous O, puis cherche le nœud à droite qui est exactement sur le cercle."),PX("C",P=>[P.O[0]-4,P.O[1]+3],"Place C, symétrique de B par rapport à la droite verticale qui passe par A et O.","C est à gauche, à la même hauteur que B et à la même distance de la verticale de O."),SG("A","B"),SG("B","C"),SG("C","A")],q:{q:"Le triangle ABC est…",o:["isocèle en A","équilatéral","rectangle en A"],a:0,why:"AB = AC par symétrie : ABC est isocèle en A."}},
 {id:"diagonales",n:"Le parallélogramme par ses diagonales",lev:"Expert (6e)",steps:[PT("O",null,0,0,"(au milieu)"),PT("A","O",-5,-2),PX("C",P=>[2*P.O[0]-P.A[0],2*P.O[1]-P.A[1]],"Place C pour que O soit le milieu de [AC].","Compte le déplacement de A jusqu'à O, puis refais-le à partir de O."),PT("B","O",1,-3),PX("D",P=>[2*P.O[0]-P.B[0],2*P.O[1]-P.B[1]],"Place D pour que O soit le milieu de [BD].","Compte le déplacement de B jusqu'à O, puis refais-le à partir de O."),SG("A","C"),SG("B","D"),SG("A","B"),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"ABCD est un parallélogramme car ses diagonales…",o:["se coupent en leur milieu","sont perpendiculaires","ont la même longueur"],a:0,why:"Un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme."}},
 {id:"rect-equerre",n:"Le rectangle penché",lev:"Expert (6e)",steps:[PT("A",null,0,0,"(à gauche, vers le milieu)"),PT("B","A",4,-2),SG("A","B"),LN("p",(n,P)=>(n[0]-P.B[0])*4+(n[1]-P.B[1])*(-2)===0,"Trace la droite perpendiculaire à (AB) qui passe par B (clique sur deux de ses nœuds).","Pour 1 carreau vers la droite, cette droite descend de 2 carreaux. Vérifie l'angle droit avec ton équerre."),PX("C",P=>[P.B[0]+2,P.B[1]+4],"Place C sur cette perpendiculaire, 4 carreaux plus bas que B.","C est sur la perpendiculaire, 4 carreaux en dessous de B (et 2 à droite)."),PX("D",P=>[P.A[0]+2,P.A[1]+4],"Place D pour que ABCD soit un rectangle.","Fais le même déplacement que de B à C, mais à partir de A."),SG("B","C"),SG("C","D"),SG("D","A")],q:{q:"Quelle figure est ABCD ?",o:["un rectangle","un losange","un trapèze quelconque"],a:0,why:"ABCD a 4 angles droits : c'est un rectangle (penché)."}}];
/* position relative des points par rapport au premier point */
function progOffsets(P){const off={};P.steps.forEach(s=>{if(s.t==="pt")off[s.p]=s.rel?ADD(off[s.rel[0]],s.rel[1],s.rel[2]):[0,0];if(s.t==="ptx")off[s.p]=s.fn(off)});
 P.steps.forEach((s,i)=>{const r=s.t==="cir"?s.r:s.t==="cirp"?Math.ceil(Math.sqrt(D2(off[s.c],off[s.p]))):0;if(r){const c=off[s.c];off["_c"+i+"a"]=[c[0]-r,c[1]-r];off["_c"+i+"b"]=[c[0]+r,c[1]+r]}});return off}
function viewProgList(){setClassTone("prog");
 
 page(`${chead("prog","Activité",`Programmes de construction`,`Suis les étapes une par une pour construire la figure sur le quadrillage.`,OR2.prog.s)}
 <div class="tl">${PROGS.map((p,i)=>`<button class="th" style="--dc:#6a3fc1;--dcl:#EFE9FB" onclick="go('#/prog/${p.id}')"><span class="num">${i+1}</span><span class="tx">${p.n}<br><small class="muted">${p.lev} · ${p.steps.length} étapes</small></span><span class="st">${U.pr[p.id]?"✔":""}</span></button>`).join("")}</div>`);
}
let PG=null;
function viewProgPlay(id){setClassTone("prog");
 const P=PROGS.find(p=>p.id===id);if(!P)return go("#/prog");
 PG={P,i:0,pos:{},segs:[],cirs:[],lins:[],tmp:null,sel:null,off:progOffsets(P)};
 const W=GX*GS+2*GP,H=GY*GS+2*GP;
 let g="";for(let x=0;x<=GX;x++)g+=`<line x1="${GP+x*GS}" y1="${GP}" x2="${GP+x*GS}" y2="${GP+GY*GS}" stroke="#d7dee8" stroke-width="1.2"/>`;for(let y=0;y<=GY;y++)g+=`<line x1="${GP}" y1="${GP+y*GS}" x2="${GP+GX*GS}" y2="${GP+y*GS}" stroke="#d7dee8" stroke-width="1.2"/>`;
 page(`<div class="card"><h2 style="color:#6a3fc1;margin-bottom:4px">📐 ${P.n}</h2><p class="muted">${P.lev} · Clique sur les nœuds du quadrillage (là où les lignes se croisent). 1 carreau = 1 case.</p>
 <div class="pwrap"><div><svg class="pgrid" id="pg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quadrillage de construction">${g}<defs><clipPath id="gclip"><rect x="${GP}" y="${GP}" width="${GX*GS}" height="${GY*GS}"/></clipPath></defs><g id="pd"></g><g id="pl"></g></svg></div>
 <div><div class="fb" id="fb" role="status" style="margin:0 0 10px"></div><div id="pq"></div><ol class="plist" id="pls">${P.steps.map(s=>`<li>${s.txt}</li>`).join("")}</ol>
 <div class="row"><button class="btn sec sm" onclick="viewProgPlay('${P.id}')">Recommencer</button><button class="btn sec sm" onclick="progPrint('${P.id}')">🖨️ Imprimer</button></div></div></div></div>`);
 $("#pg").addEventListener("click",progClick);progDraw();
}
function nodeAt(e){const sv=$("#pg"),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());
 const x=Math.round((p.x-GP)/GS),y=Math.round((p.y-GP)/GS);if(x<0||y<0||x>GX||y>GY)return null;
 const dx=p.x-(GP+x*GS),dy=p.y-(GP+y*GS);return Math.hypot(dx,dy)<=GS*.45?[x,y]:null}
const ptAt=(n)=>Object.keys(PG.pos).find(k=>PG.pos[k][0]===n[0]&&PG.pos[k][1]===n[1]);
function progMsg(cls,t){fb(cls,t)}
function progClick(e){
 if(!PG||PG.i>=PG.P.steps.length)return;const n=nodeAt(e);if(!n){progMsg("hint","Clique bien sur un nœud, là où deux lignes du quadrillage se croisent.");return}
 const s=PG.P.steps[PG.i];
 if(s.t==="pt"){
  if(ptAt(n)){progMsg("hint","Il y a déjà un point ici.");return}
  if(!s.rel){const o=PG.off;let ok=true;for(const k in o){const X=n[0]+o[k][0],Y=n[1]+o[k][1];if(X<0||Y<0||X>GX||Y>GY)ok=false}
   if(!ok){progMsg("hint",`Place ${s.p} ailleurs pour que toute la figure tienne sur le quadrillage. ${s.txt.match(/\(([^)]*)\)/)?"Regarde le conseil entre parenthèses.":""}`);return}
   PG.pos[s.p]=n;progNext();return}
  const r=PG.pos[s.rel[0]],ex=[r[0]+s.rel[1],r[1]+s.rel[2]];
  if(n[0]===ex[0]&&n[1]===ex[1]){PG.pos[s.p]=n;progNext()}else progMsg("hint",`Pas tout à fait. Pars du point ${s.rel[0]} et compte : ${relTxt(s.rel[0],s.rel[1],s.rel[2]).replace(/ de [A-Z]$/,"")}.`);return}
 if(s.t==="ptx"){if(ptAt(n)){progMsg("hint","Il y a déjà un point ici.");return}const ex=s.fn(PG.pos);if(n[0]===ex[0]&&n[1]===ex[1]){PG.pos[s.p]=n;progNext()}else progMsg("hint",`Pas tout à fait. ${s.hint}`);return}
 if(s.t==="lin"){if(!s.test(n,PG.pos)){progMsg("hint",`Ce nœud n'est pas sur la droite. ${s.hint}`);return}
  if(!PG.tmp){PG.tmp=n;progMsg("hint","Bien. Clique maintenant sur un deuxième nœud de la même droite.");progDraw();return}
  if(PG.tmp[0]===n[0]&&PG.tmp[1]===n[1]){progMsg("hint","Choisis un autre nœud de la droite.");return}
  PG.lins.push([PG.tmp,n]);PG.tmp=null;progNext();return}
 if(s.t==="cirp"){const k=ptAt(n);if(!PG.sel){if(k!==s.c){progMsg("hint",`Pique d'abord la pointe du compas sur le centre ${s.c} : clique sur ${s.c}.`);return}PG.sel=k;progMsg("hint",`Écarte le compas jusqu'au point ${s.p} : clique sur ${s.p}.`);progDraw();return}
  if(k!==s.p){progMsg("hint",`Le cercle doit passer par ${s.p} : clique sur ${s.p}.`);return}
  PG.cirs.push([s.c,Math.sqrt(D2(PG.pos[s.c],PG.pos[s.p]))]);PG.sel=null;progNext();return}
 if(s.t==="seg"){const k=ptAt(n);if(!k){progMsg("hint","Clique sur un point déjà placé pour commencer le segment.");return}
  if(!PG.sel){if(k!==s.a&&k!==s.b){progMsg("hint",`Ce segment relie les points ${s.a} et ${s.b}. Clique sur l'un d'eux.`);return}PG.sel=k;progMsg("hint",`Maintenant, clique sur le point ${k===s.a?s.b:s.a}.`);progDraw();return}
  const want=PG.sel===s.a?s.b:s.a;if(k!==want){progMsg("hint",`Clique sur le point ${want} pour finir le segment.`);return}
  PG.segs.push([s.a,s.b]);PG.sel=null;progNext();return}
 if(s.t==="cir"){const k=ptAt(n);
  if(!PG.sel){if(k!==s.c){progMsg("hint",`Pique d'abord la pointe du compas sur le centre ${s.c} : clique sur ${s.c}.`);return}PG.sel=k;progMsg("hint",`Écarte le compas : clique sur un nœud à ${R_(s.r)} de ${s.c}.`);progDraw();return}
  const c=PG.pos[s.c],d=Math.hypot(n[0]-c[0],n[1]-c[1]);if(Math.abs(d-s.r)>1e-6){progMsg("hint",`Ce nœud est à ${fmtN(d)} carreau${d>=2?"x":""} de ${s.c}. Il faut ${R_(s.r)} : compte sur une ligne du quadrillage.`);return}
  PG.cirs.push([s.c,s.r]);PG.sel=null;progNext()}
}
function progNext(){PG.i++;$("#fb").className="fb";progDraw();
 if(PG.i>=PG.P.steps.length){const q=PG.P.q;$("#pq").innerHTML=`<div class="card" style="margin:0 0 12px;border-color:#6a3fc1"><b>Bravo, la figure est construite&nbsp;!</b><p style="margin-top:6px">${q.q}</p><div class="opts">${q.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join("")}</div></div>`;
  $$("#pq .opts button").forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===q.a;b.classList.add(ok?"good":"bad");if(ok){$$("#pq .opts button").forEach(x=>x.disabled=true);U.pr[PG.P.id]=true;saveU();progMsg("ok",`<b>Exact&nbsp;!</b> ${q.why}`)}else{b.disabled=true;progMsg("hint","Observe bien ta figure : côtés, angles droits… et réessaie.")}})}}
function progDraw(){
 const P=PG.P,X=n=>GP+n[0]*GS,Y=n=>GP+n[1]*GS;let d="",l="";
 PG.cirs.forEach(([c,r])=>{const p=PG.pos[c];d+=`<circle cx="${X(p)}" cy="${Y(p)}" r="${r*GS}" fill="none" stroke="#e2701b" stroke-width="3"/>`});
 PG.lins.forEach(([p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=40/Math.hypot(dx,dy);d+=`<line clip-path="url(#gclip)" x1="${X([p[0]-dx*L,p[1]-dy*L])}" y1="${Y([p[0]-dx*L,p[1]-dy*L])}" x2="${X([p[0]+dx*L,p[1]+dy*L])}" y2="${Y([p[0]+dx*L,p[1]+dy*L])}" stroke="#2e8540" stroke-width="2.5" stroke-dasharray="10 6"/>`});
 if(PG.tmp)l+=`<circle cx="${X(PG.tmp)}" cy="${Y(PG.tmp)}" r="8" fill="none" stroke="#2e8540" stroke-width="3"/>`;
 PG.segs.forEach(([a,b])=>{d+=`<line x1="${X(PG.pos[a])}" y1="${Y(PG.pos[a])}" x2="${X(PG.pos[b])}" y2="${Y(PG.pos[b])}" stroke="#1f5fae" stroke-width="3.5" stroke-linecap="round"/>`});
 for(const k in PG.pos){const p=PG.pos[k],sel=PG.sel===k;l+=`<circle cx="${X(p)}" cy="${Y(p)}" r="${sel?9:6}" fill="${sel?"#e2701b":"#1f2a3a"}"/><text x="${X(p)+9}" y="${Y(p)-9}" font-size="20" font-weight="700" font-family="Lexend,Arial" fill="#1f2a3a" paint-order="stroke" stroke="#fff" stroke-width="5">${k}</text>`}
 $("#pd").innerHTML=d;$("#pl").innerHTML=l;
 $$("#pls li").forEach((li,i)=>li.className=i<PG.i?"ok":i===PG.i?"cur":"");
}
function progPrint(id){const P=PROGS.find(p=>p.id===id);
 let g="";for(let x=0;x<=GX;x++)g+=`<line x1="${x*10}" y1="0" x2="${x*10}" y2="${GY*10}" stroke="#999" stroke-width="0.25"/>`;for(let y=0;y<=GY;y++)g+=`<line x1="0" y1="${y*10}" x2="${GX*10}" y2="${y*10}" stroke="#999" stroke-width="0.25"/>`;
 doPrint([`<div class="pp"><h1>Programme de construction : ${P.n}</h1><p class="nm">Nom : ......................................................  Date : ....................</p><p style="font-size:11pt;margin:0 0 3mm">Matériel : crayon, règle, équerre${P.steps.some(s=>s.t==="cir"||s.t==="cirp"||s.t==="lin")?", compas":""}. Sur le quadrillage, 1 carreau = 1 cm.</p>
 <ol class="psteps"${P.steps.length>8?' style="columns:2;column-gap:8mm;font-size:10.5pt"':""}>${P.steps.map(s=>`<li>${s.txt.replace(/ \(clique sur deux de ses nœuds\)/,"").replace(/ : clique sur deux nœuds de cette droite/,"")}</li>`).join("")}</ol>
 <svg width="${GX*10}mm" height="${GY*10}mm" viewBox="-1 -1 ${GX*10+2} ${GY*10+2}" style="display:block;margin:0 auto">${g}</svg>
 <p class="pq"><b>Question :</b> ${P.q.q}</p><p style="font-size:12pt">${P.q.o.map(o=>`☐ ${o}`).join("&nbsp;&nbsp;&nbsp;&nbsp;")}</p>${FOOT}</div>`])}

/* ================= Le renard répond : aide par mots-clés ================= */
const STOP=new Set("je j tu il elle on nous vous ils elles me m te t se s le la les l un une des du de d au aux a et ou ou pour par avec sans sur sous dans en ce c cet cette ces ca ça que qu qui quoi quel quelle quels quelles est sont suis es etre ai as avoir fait faire faut pas ne n plus tres bien comment pourquoi combien comprend comprends comprendre compris sais sait savoir peux peut pouvoir veux voudrais aide aider aidez explique expliquer expliquez moi toi mon ma mes ton ta tes son sa ses leur y si alors bon".split(" "));
function nrm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").replace(/[’'`\-]/g," ").replace(/[^a-z0-9/⊥=<>,. ]+/g," ").replace(/(^|[^0-9])[,.]|[,.](?=[^0-9]|$)/g,"$1 ").replace(/\s+/g," ").trim()}
const stem=w=>w.length>3?w.replace(/(s|x)$/,""):w;
const toks=s=>nrm(s).split(" ").filter(Boolean).map(stem);
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function hasKw(T,kw){const K=toks(kw);if(!K.length)return 0;
 for(let i=0;i+K.length<=T.length;i++){let ok=true;for(let j=0;j<K.length;j++)if(T[i+j]!==K[j]){ok=false;break}if(ok)return 1}
 if(K.length===1&&K[0].length>=5){const tol=K[0].length>=8?2:1;if(T.some(t=>t.length>=5&&!STOP.has(t)&&lev(t,K[0])<=tol))return .8}
 return 0}
function kbSearch(q){const T=toks(q);
 return KB.map(e=>{if(e.need&&e.need.length&&!e.need.every(w=>hasKw(T,w)))return {e,s:0};let s=0;e.k.forEach(([w,p])=>{s+=hasKw(T,w)*p});if(e.need&&e.need.length&&s)s+=2;return {e,s}})
  .filter(x=>x.s>=2).sort((a,b)=>b.s-a.s)}
let CHAT=[],LAST=null,LASTQ="";
const CHX={"pythagore":"4-pythagore","thales":"3-thales","trigonometrie":"3-trigo","cosinus":"3-trigo","sinus":"3-trigo","tangente":"3-trigo","relatif":"5-relatifs","negatif":"5-relatifs","equation":"4-equations","puissance":"4-puissances","racine":"4-racine","developper":"4-litteral","factoriser":"4-litteral","mediane":"4-stats","quartile":"3-stats","fonction":"3-fonctions","affine":"3-fonctions","lineaire":"3-fonctions","antecedent":"3-fonctions","image":"3-fonctions","vecteur":"3-vecteurs","translation":"4-transformations","coordonnee":"5-reperage","repere":"5-reperage","priorite":"5-priorites","premier":"5-divisibilite","diviseur":"5-divisibilite","divisible":"5-divisibilite","probabilite":"5-probas","pourcentage":"6-pourcentages","mediatrice":"6-mediatrice","bissectrice":"6-mediatrice","echelle":"6-echelles","volume":"6-volumes","notation":"3-puissances","scientifique":"3-puissances","ratio":"4-ratios","vitesse":"4-ratios","litterale":"5-litteral","reduire":"5-litteral","irreductible":"3-arithmetique","boule":"3-espace","sphere":"3-espace","cylindre":"4-volumes","pyramide":"4-volumes","cone":"4-volumes","parallelogramme":"5-parallelogrammes","hauteur":"5-triangles","mediane":"4-stats","quotient":"6-fractions","arrondi":"6-arrondis","encadrer":"6-arrondis","angle":"6-angles","aire":"6-aires","fraction":"6-fractions","decimal":"6-entiers-dec","moyenne":"5-stats"};
const GEN_W=["nombre","theoreme","calcul","probleme","resoudre","entier","grand","premier","premiere","plusieur","programme","jusqu"];
function chapSearch(q){const T=toks(q),out=[];const add=id=>{if(CHAPS[id]&&!out.includes(id))out.push(id)};
 T.forEach(t=>{for(const k in CHX)if(t===k||t===k+"s"||(t.length>=6&&lev(t,k)<=1))add(CHX[k])});
 Object.values(CHAPS).forEach(c=>{const W=toks(c.title).filter(w=>w.length>=5&&!STOP.has(w)&&!GEN_W.includes(w));if(W.some(w=>T.includes(w)))add(c.id)});
 return out.slice(0,4)}
function chapChips(q){const L=chapSearch(q);return L.length?`<p class="muted" style="margin:10px 0 4px">Dans le programme complet :</p><div class="chips">${L.map(id=>`<button class="chip" data-go="#/g/${id}">${CHAPS[id].cls} · ${CHAPS[id].title}</button>`).join("")}</div>`:""}
const SUGG=["Comment calculer le périmètre d'un rectangle ?","Je ne sais pas convertir des cm en m","C'est quoi le rayon d'un cercle ?","Comment comparer 3,5 et 3,45 ?","Comment rendre la monnaie ?","À quoi sert une boucle dans Scratch ?"];
const TOPICS=["perimetre","conv-long","fraction","comparer","propor","duree","symetrie","cercle","solides","boucle","moyenne","monnaie"];
function viewAide(){setClassTone("aide");
 
 page(`${chead("aide","Une question ?","Demande au renard","Écris ta question ou ce qui te bloque. Le renard te propose le rappel de leçon qui correspond.",FOX)}
 <div class="card chat"><div id="msgs" class="msgs" aria-live="polite"></div>
 <form id="cf" class="cin" autocomplete="off"><label class="sr" for="cq">Ta question</label><input id="cq" class="txt" maxlength="200" placeholder="Ex. : je ne comprends pas le périmètre du rectangle"><button class="btn ora" type="submit">Envoyer</button></form></div>`);
 if(!CHAT.length)foxSay(`Salut${WHO?" "+esc(WHO):""} ! Je suis le renard malin 🦊. Dis-moi ce que tu ne comprends pas, avec tes mots. Par exemple :<div class="chips" style="margin-top:8px">${SUGG.map(s=>`<button class="chip" onclick="ask(this.textContent)">${s}</button>`).join("")}</div>`,true);
 else{$("#msgs").innerHTML=CHAT.join("");bindMsgs()}
 $("#cf").onsubmit=e=>{e.preventDefault();const v=$("#cq").value.trim();if(v){ask(v);$("#cq").value=""}};
 $("#cq").focus({preventScroll:true});
}
function pushMsg(html){CHAT.push(html);if(CHAT.length>60)CHAT.shift();const m=$("#msgs");if(m){m.insertAdjacentHTML("beforeend",html);bindMsgs();const last=m.lastElementChild;last&&last.scrollIntoView({block:"nearest",behavior:"smooth"});$("#cf")&&$("#cf").scrollIntoView({block:"nearest"})}}
function foxSay(html){pushMsg(`<div class="msg fox"><span class="av">${FOX}</span><div class="bub">${html}</div></div>`)}
function bindMsgs(){$$("#msgs [data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));$$("#msgs [data-kb]").forEach(b=>b.onclick=()=>answer(KB.find(e=>e.id===b.dataset.kb),null,true));
 $$("#msgs [data-fb]").forEach(b=>b.onclick=()=>feedback(b))}
function logQ(q,m){U0();U.q=U.q||[];U.q.push({d:new Date().toISOString().slice(0,10),q:q.slice(0,120),m:m||""});if(U.q.length>30)U.q=U.q.slice(-30);saveU()}
function ask(q){
 pushMsg(`<div class="msg me"><div class="bub">${esc(q)}</div></div>`);
 const T=toks(q);const R=kbSearch(q);
 if(!R.length&&T.length&&T.every(t=>KB_HI.includes(t)||STOP.has(t))){
  foxSay(T.includes("merci")?"Avec plaisir ! N'hésite pas si tu as une autre question. 🦊":"Salut ! Pose-moi ta question de maths, avec tes mots.");return}
 LASTQ=q;
 if(!R.length&&chapSearch(q).length){logQ(q,"");foxSay(`Voici les chapitres qui parlent de ta question. Ouvre la leçon, puis entraîne-toi&nbsp;!${chapChips(q)}`);return}
 if(!R.length){logQ(q,"");
  foxSay(`Je n'ai pas bien compris ta question 🤔. Essaie avec un mot de maths (périmètre, fraction, relatifs, Pythagore, équation…), ou choisis un sujet :<div class="chips" style="margin-top:8px">${TOPICS.map(id=>{const e=KB.find(x=>x.id===id);return `<button class="chip" data-kb="${id}">${e.t}</button>`}).join("")}</div><p class="muted" style="margin:8px 0 0">Si tu es toujours bloqué, pose ta question à ton professeur : il verra aussi les questions que je n'ai pas comprises.</p>`);return}
 logQ(q,R[0].e.id);LAST={q,R};answer(R[0].e,R.slice(1,3).map(x=>x.e))
}
function answer(e,others,direct){
 const th=e.th?D.themes[e.th]:null;
 let btns="";if(th)btns+=`<button class="btn sm" data-go="#/t/${e.th}">📖 Revoir la leçon</button><button class="btn sec sm" data-go="#/t/${e.th}/n1">✏️ M'entraîner</button>`;
 if(e.act)btns+=`<button class="btn sec sm" data-go="${e.act[0]}">${e.act[1]}</button>`;
 const oth=others&&others.length?`<p class="muted" style="margin:10px 0 4px">Tu cherches peut-être aussi :</p><div class="chips">${others.map(o=>`<button class="chip" data-kb="${o.id}">${o.t}</button>`).join("")}</div>`:"";
 foxSay(`${direct?"":"Je pense que ta question parle de : "}<b>${e.t}</b>${th?` <span class="muted">(thème « ${th.title} »)</span>`:""}
 <div class="rap"><div>${e.r}</div>${e.ex?`<div class="exm"><b>Exemple :</b> ${e.ex}</div>`:""}</div>
 <div class="row" style="margin-top:10px">${btns}</div>${direct?"":chapChips(LASTQ)}${oth}
 <div class="fbk">Ça t'a aidé ? <button data-fb="1" data-id="${e.id}" aria-label="Oui">👍</button><button data-fb="0" data-id="${e.id}" aria-label="Non">👎</button></div>`)}
function feedback(b){const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;box.querySelectorAll("button").forEach(x=>x.disabled=true);
 const id=b.dataset.id;U0();const q=(U.q||[]).slice().reverse().find(x=>x.m===id);if(q){q.ok=b.dataset.fb==="1"?1:0;saveU()}
 if(b.dataset.fb==="1"){b.classList.add("on");foxSay("Super ! Pour bien retenir, fais quelques exercices sur ce thème. 💪");return}
 b.classList.add("on");
 const alt=LAST&&LAST.R?LAST.R.map(x=>x.e).filter(x=>x.id!==id).slice(0,3):[];
 foxSay(`D'accord. ${alt.length?`Est-ce que c'est plutôt l'un de ces sujets ?<div class="chips" style="margin-top:8px">${alt.map(o=>`<button class="chip" data-kb="${o.id}">${o.t}</button>`).join("")}</div>`:"Essaie d'écrire ta question autrement, avec d'autres mots."}<p class="muted" style="margin:8px 0 0">Tu peux aussi demander à ton professeur : ta question lui sera transmise avec ton code bilan.</p>`)}

/* ================= Codes courts (bilan B-…, parcours P-…) =================
   Alphabet sans caractères ambigus (ni 0, O, 1, I, L) ; groupes de 4 ; dernier caractère = contrôle.
   Les index des catalogues sont stables : on ajoute toujours les nouveaux éléments à la fin. */
const C31="23456789ABCDEFGHJKMNPQRSTUVWXYZ";
function BW(){const b=[];return {w(v,n){for(let i=n-1;i>=0;i--)b.push((v>>i)&1)},bits:b}}
function BR(bits){let p=0;return {r(n){let v=0;for(let i=0;i<n;i++){if(p>=bits.length)throw 0;v=v*2+bits[p++]}return v},left:()=>bits.length-p}}
function bitsTo31(bits){let n=1n;bits.forEach(x=>n=n*2n+BigInt(x));let s="";while(n>0n){s=C31[Number(n%31n)]+s;n/=31n}const c=[...s].reduce((a,ch,i)=>a+(i+1)*(C31.indexOf(ch)+1),0)%31;return s+C31[c]}
function from31(s){const ch=s.slice(-1),body=s.slice(0,-1);if(!body||[...s].some(c=>!C31.includes(c)))return null;
 if([...body].reduce((a,c,i)=>a+(i+1)*(C31.indexOf(c)+1),0)%31!==C31.indexOf(ch))return null;
 let n=0n;for(const c of body)n=n*31n+BigInt(C31.indexOf(c));const b=[];while(n>1n){b.unshift(Number(n%2n));n/=2n}return n===1n?b:null}
const grp=(p,s)=>p+"-"+s.match(/.{1,4}/g).join("-");
/* lit un code court dans un texte (espaces, tirets, minuscules acceptés) */
function shortCodes(txt,p){return String(txt).toUpperCase().split(/[\s,;:.]+/).filter(t=>t.startsWith(p)&&new RegExp("^"+p+"-?["+C31+"-]{3,}$").test(t)).map(t=>t.slice(1).replace(/-/g,""))}
/* texte court : 6 bits par caractère, accents courants par échappement */
const TX="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ",TXE="éèàêçôù'-,:îûâëÉ";
function wTxt(W,t,L=6){const a=[...String(t)].filter(c=>TX.includes(c)||TXE.includes(c)).slice(0,2**L-1);W.w(a.length,L);a.forEach(c=>{const i=TX.indexOf(c);if(i>=0)W.w(i,6);else{W.w(63,6);W.w(TXE.indexOf(c),4)}})}
function rTxt(R,L=6){const n=R.r(L);let s="";for(let i=0;i<n;i++){const v=R.r(6);s+=v===63?TXE[R.r(4)]:TX[v]}return s}
/* ---------- parcours ---------- */
const PC_HEADS=["Nombres et calculs","Grandeurs et mesures","Géométrie","Statistiques et probabilités","Données et probabilités","Proportionnalité","Proportionnalité et fonctions","Calcul littéral et équations","Algorithmique","Pour commencer","Pour s'entraîner","Pour aller plus loin","Révisions","Défis","Activités","Pour finir"];
const chapIds=()=>Object.keys(CHAPS);
function pcShort(p){const W=BW();const bi=PC_BUILTIN.findIndex(q=>q.id===p.id);if(bi>=0){W.w(3,3);W.w(bi,3);return grp("P",bitsTo31(W.bits))}
 W.w(2,3);wTxt(W,p.n,5);const it=p.it.filter(x=>PCK[x[0]]&&(x[0]==="h"||PCK[x[0]].ok(x))).slice(0,63);W.w(it.length,6);
 it.forEach(x=>{const T=t=>{W.w(1,1);W.w(t,3)};switch(x[0]){case "g":{const i=chapIds().indexOf(x[1]);if(i<128){W.w(0,1);W.w(i,7)}else{T(7);W.w(i,9)}break}
  case "t":T(0);W.w(TIDS.indexOf(x[1]),5);break;case "colo":T(1);W.w(PICS.findIndex(q=>q.id===x[1]),5);W.w(Math.max(0,CLEV.findIndex(l=>l.k===(x[2]||"f"))),3);break;
  case "prog":T(2);W.w(PROGS.findIndex(q=>q.id===x[1]),5);break;case "chrono":T(3);break;
  case "h":{const k=PC_HEADS.indexOf(x[1]);if(k>=0){T(4);W.w(k,4)}else{T(5);wTxt(W,x[1],5)}}}});
 return grp("P",bitsTo31(W.bits))}
function pcFromShort(s){const b=from31(s);if(!b)return null;try{const R=BR(b);const v=R.r(3);if(v===3){const q=PC_BUILTIN[R.r(3)];return q?{n:q.n,d:q.d,it:q.it,builtin:q.id}:null}if(v!==2)return null;
 const n=rTxt(R,5),k=R.r(6),it=[];
 for(let i=0;i<k;i++){if(R.r(1)===0){it.push(["g",chapIds()[R.r(7)]]);continue}const t=R.r(3);
  if(t===7)it.push(["g",chapIds()[R.r(9)]]);else if(t===0)it.push(["t",TIDS[R.r(5)]]);else if(t===1){const pi=R.r(5),l=R.r(3);it.push(["colo",(PICS[pi]||{}).id,(CLEV[l]||{}).k])}
  else if(t===2)it.push(["prog",(PROGS[R.r(5)]||{}).id]);else if(t===3)it.push(["chrono",""]);else if(t===4)it.push(["h",PC_HEADS[R.r(4)]]);else if(t===5)it.push(["h",rTxt(R,5)]);else return null}
 if(R.left()>7)return null;return {n:n||"Parcours "+s.slice(0,4),d:"",it:it.filter(x=>x[1]!==undefined)}}catch(e){return null}}
/* ---------- bilan ---------- */
const D0=Date.UTC(2026,0,1);
const k8=v=>v===null||v===undefined||v<0?15:Math.max(0,Math.min(8,Math.round(v*8/100)));
const u8=k=>k===15?-1:k*12.5;
function bilanShort(){const W=BW();const pi=PSEUDOS.indexOf(String(WHO).toLowerCase());W.w(2,3);if(pi>=0){W.w(0,1);W.w(pi,4)}else{W.w(1,1);wTxt(W,WHO,5)}W.w(Math.max(0,Math.min(4095,Math.floor((Date.now()-D0)/864e5))),12);
 TIDS.forEach(id=>{const s=U.t[id];const has=s&&["n1","n2","n3"].some(k=>s[k]!==null&&s[k]!==undefined);W.w(has?1:0,1);if(has)["n1","n2","n3"].forEach(k=>W.w(k8(s[k]),4))});
 const ids=chapIds(),g=ids.map((id,i)=>[i,themeBest("g:"+id)]).filter(x=>x[1]!==null);W.w(g.length,8);g.forEach(([i,v])=>{W.w(i,8);W.w(k8(v),4)});
 W.w(Math.min(127,Object.values(U.ch).length?Math.max(...Object.values(U.ch)):0),7);
 const co=Object.keys(U.co).filter(k=>U.co[k].done).map(k=>PICS.findIndex(p=>p.id===k)).filter(i=>i>=0);W.w(co.length,5);co.forEach(i=>W.w(i,5));
 const pr=Object.keys(U.pr).map(k=>PROGS.findIndex(p=>p.id===k)).filter(i=>i>=0);W.w(pr.length,5);pr.forEach(i=>W.w(i,5));
 return grp("B",bitsTo31(W.bits))}
function bilanFromShort(s){const b=from31(s);if(!b)return null;try{const R=BR(b);const ver=R.r(3);if(ver!==1&&ver!==2)return null;const p=ver===1||R.r(1)===0?PSEUDOS[R.r(4)]:rTxt(R,5),day=R.r(12);const t={};
 TIDS.forEach((id,i)=>{if(R.r(1))t[i]=[0,0,0].map(()=>u8(R.r(4)))});const g={},ids=chapIds(),n=R.r(8);for(let i=0;i<n;i++){const id=ids[R.r(8)],v=R.r(4);if(id)g[id]=u8(v)}
 const ch=R.r(7);const co=[];let m=R.r(5);for(let i=0;i<m;i++){const q=PICS[R.r(5)];if(q)co.push(q.id)}const pr=[];m=R.r(5);for(let i=0;i<m;i++){const q=PROGS[R.r(5)];if(q)pr.push(q.id)}
 return {v:2,p,d:new Date(D0+day*864e5).toISOString().slice(0,10),t,g,ch,co,pr,q:[]}}catch(e){return null}}

/* ================= Calculatrice collège et brouillon ================= */
function toolsBar(){return `<div class="tools" role="toolbar" aria-label="Outils"><button onclick="calcOpen()" aria-label="Ouvrir la calculatrice"><span class="ico">${CALC_ICO}</span><b>Calculatrice</b></button><button onclick="draftOpen()" aria-label="Ouvrir le brouillon"><span>✏️</span><b>Brouillon</b></button></div>`}
/* ---------- calculatrice ---------- */
const CALC_ICO=`<svg aria-hidden="true" viewBox="0 0 100 100"><polygon points="20,8 80,8 84,92 16,92" fill="#f7913a"/><polygon points="20,8 50,8 50,92 16,92" fill="#ffb46b"/><polygon points="80,8 84,92 74,92 72,14" fill="#c4520f"/><polygon points="26,16 74,16 74,38 26,38" fill="#fff8ec"/><text x="70" y="33" font-family="Lexend,Arial" font-weight="700" font-size="14" text-anchor="end" fill="#1f2a3a">123</text><rect x="26" y="46" width="13" height="10" rx="2" fill="#ffffff"/><rect x="43" y="46" width="13" height="10" rx="2" fill="#ffffff"/><rect x="60" y="46" width="13" height="10" rx="2" fill="#ffe0c2"/><rect x="26" y="60" width="13" height="10" rx="2" fill="#ffffff"/><rect x="43" y="60" width="13" height="10" rx="2" fill="#ffffff"/><rect x="60" y="60" width="13" height="10" rx="2" fill="#ffe0c2"/><rect x="26" y="74" width="13" height="10" rx="2" fill="#ffffff"/><rect x="43" y="74" width="13" height="10" rx="2" fill="#ffffff"/><rect x="60" y="74" width="13" height="10" rx="2" fill="#2f4161"/></svg>`;
const CALC={t:[],ans:0,snd:false,res:"",just:false};
const CK=[["2nde","sin","cos","tan","C"],["xʸ","x²","√","(",")"],["7","8","9","÷","⌫"],["4","5","6","×","π"],["1","2","3","−","Ans"],["0",",","(−)","+","="]];
function calcOpen(){if($("#calc")){calcClose();return}draftClose();
 const d=document.createElement("div");d.id="calc";d.className="calc";d.setAttribute("role","dialog");d.setAttribute("aria-label","Calculatrice");
 d.innerHTML=`<div class="calch" title="Glisse pour déplacer"><b>⠿ <span class="ico">${CALC_ICO}</span> Calculatrice</b><button class="x" onclick="calcClose()" aria-label="Fermer la calculatrice">✕ Fermer</button></div><div class="cscr" aria-live="polite"><div id="cexp"></div><div id="cres"></div></div><div class="ckeys">${CK.flat().map(k=>`<button data-k="${k}" class="${/^[0-9,]$/.test(k)?"n":k==="="?"eq":k==="C"||k==="⌫"?"cl":"f"}">${k}</button>`).join("")}</div>`;
 document.body.appendChild(d);calcDrag(d);$$("#calc .ckeys button").forEach(b=>b.onclick=()=>calcKey(b.dataset.k));calcShow();
 document.addEventListener("keydown",calcKb)}
function calcClose(){const d=$("#calc");if(d)d.remove();document.removeEventListener("keydown",calcKb)}
function calcKb(e){if(!$("#calc")||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;const m={"*":"×","/":"÷","-":"−","+":"+",".":",",",":",","Enter":"=","=":"=","Backspace":"⌫","Escape":"C","(":"(",")":")","^":"xʸ"};
 const k=/^[0-9]$/.test(e.key)?e.key:m[e.key];if(k){e.preventDefault();calcKey(k)}}
const CFN={"sin":"sin(","cos":"cos(","tan":"tan(","sin⁻¹":"sin⁻¹(","cos⁻¹":"cos⁻¹(","tan⁻¹":"tan⁻¹(","√":"√("};
function calcKey(k){const T=CALC.t;
 if(k==="2nde"){CALC.snd=!CALC.snd;calcShow();return}
 if(k==="C"){CALC.t=[];CALC.res="";calcShow();return}
 if(k==="⌫"){T.pop();CALC.just=false;calcShow(true);return}
 if(k==="="){const r=calcEval(T);if(r===null||!isFinite(r)){CALC.res="Erreur";}else{CALC.ans=r;CALC.res=calcFmt(r)}CALC.just=true;calcShow();return}
 if(CALC.just){CALC.just=false;if(/^[0-9,]$|^π$|^\(−\)$|^[a-z√(]/.test(k)||["sin","cos","tan","√","("].includes(k))CALC.t=[];else{CALC.t=CALC.res&&CALC.res!=="Erreur"?["Ans"]:[]}}
 const T2=CALC.t;let tok=k;
 if(["sin","cos","tan"].includes(k)){tok=CFN[CALC.snd?k+"⁻¹":k];CALC.snd=false}else if(k==="√")tok=CFN["√"];else if(k==="x²")tok="²";else if(k==="xʸ")tok="^";else if(k==="(−)")tok="(−)";
 if(/^[0-9,]$/.test(tok)&&T2.length&&/^[0-9,]+$/.test(T2[T2.length-1])){if(tok===","&&T2[T2.length-1].includes(","))return;T2[T2.length-1]+=tok}else T2.push(tok==="," ?"0,":tok);
 CALC.res="";calcShow(true)}
function calcShow(live){$("#cexp").innerHTML=(CALC.t.map(t=>t==="(−)"?"−":t==="^"?"^":t).join("")||"0").replace(/\^/g,"<sup>□</sup>").replace(/<sup>□<\/sup>([0-9,]+)/g,"<sup>$1</sup>");
 let r=CALC.res;if(!r&&live&&CALC.t.length){const v=calcEval(CALC.t);r=v!==null&&isFinite(v)?"= "+calcFmt(v):""}else if(r)r="= "+r;$("#cres").textContent=r||" ";
 $$("#calc .ckeys button").forEach(b=>{const k=b.dataset.k;if(["sin","cos","tan"].includes(k))b.textContent=CALC.snd?k+"⁻¹":k;if(k==="2nde")b.classList.toggle("on",CALC.snd)})}
function calcFmt(v){if(Math.abs(v)<1e-12)v=0;const a=Math.abs(v);if(a!==0&&(a>=1e12||a<1e-6)){const e=Math.floor(Math.log10(a)),m=v/10**e;return fr(Math.round(m*1e6)/1e6,6)+" × 10^"+e}return fr(Math.round(v*1e9)/1e9,9)}
function calcEval(T){/* analyse récursive : priorités, parenthèses, multiplication implicite, degrés */
 let i=0;const toks=T.slice();let open=0;toks.forEach(t=>{if(t.endsWith("("))open++;if(t===")")open--});while(open-->0)toks.push(")");
 const peek=()=>toks[i],nx=()=>toks[i++];const R=Math.PI/180;
 const startsPrimary=t=>t!==undefined&&(/^[0-9,]+$/.test(t)||t==="π"||t==="Ans"||t.endsWith("("));
 function expr(){let v=term();while(peek()==="+"||peek()==="−"){const o=nx(),w=term();v=o==="+"?v+w:v-w}return v}
 function term(){let v=unary();for(;;){const t=peek();if(t==="×"||t==="÷"){nx();const w=unary();v=t==="×"?v*w:(w===0?NaN:v/w)}else if(startsPrimary(t))v*=unary();else return v}}
 function unary(){if(peek()==="(−)"||peek()==="−"){nx();return -unary()}return power()}
 function power(){let b=post();if(peek()==="^"){nx();const e=unary();b=Math.pow(b,e)}return b}
 function post(){let v=prim();while(peek()==="²"){nx();v=v*v}return v}
 function prim(){const t=nx();if(t===undefined)throw 0;
  if(/^[0-9,]+$/.test(t))return parseFloat(t.replace(",","."));if(t==="π")return Math.PI;if(t==="Ans")return CALC.ans;
  if(t.endsWith("(")){const v=expr();if(nx()!==")")throw 0;const f=t.slice(0,-1);
   switch(f){case "":return v;case "√":return v<0?NaN:Math.sqrt(v);case "sin":return Math.sin(v*R);case "cos":return Math.cos(v*R);case "tan":return Math.abs(Math.cos(v*R))<1e-12?NaN:Math.tan(v*R);
    case "sin⁻¹":return Math.asin(v)/R;case "cos⁻¹":return Math.acos(v)/R;case "tan⁻¹":return Math.atan(v)/R}}
  throw 0}
 try{if(!toks.length)return null;const v=expr();if(i!==toks.length)return null;return v}catch(e){return null}}
/* ---------- brouillon ---------- */
const DR={img:null,txt:"",mode:"draw",tool:"pen",col:"#1f2a3a",bg:"grid"};
function draftOpen(){if($("#draft")){draftClose();return}calcClose();
 const d=document.createElement("div");d.id="draft";d.className="draft";d.setAttribute("role","dialog");d.setAttribute("aria-label","Brouillon");
 d.innerHTML=`<div class="drh"><b>✏️ Brouillon</b><div class="chips" id="drm"><button class="chip" data-m="draw">Dessiner</button><button class="chip" data-m="text">Écrire</button></div><button class="x" onclick="draftClose()" aria-label="Fermer le brouillon">✕ Fermer</button></div>
 <div class="drt" id="drtools"><button data-t="pen" data-c="#1f2a3a" aria-label="Crayon noir"><i style="background:#1f2a3a"></i></button><button data-t="pen" data-c="#1f5fae" aria-label="Crayon bleu"><i style="background:#1f5fae"></i></button><button data-t="pen" data-c="#d92d20" aria-label="Crayon rouge"><i style="background:#d92d20"></i></button><button data-t="pen" data-c="#2e8540" aria-label="Crayon vert"><i style="background:#2e8540"></i></button><button data-t="eraser" aria-label="Gomme">🧽 Gomme</button><button data-b="1" aria-label="Changer le fond">▦ Fond</button><button data-x="1" aria-label="Tout effacer">🗑️ Effacer</button></div>
 <div class="drz"><canvas id="drc"></canvas><textarea id="drtx" placeholder="Écris ici tes calculs, tes idées…" aria-label="Brouillon écrit"></textarea></div>`;
 document.body.appendChild(d);$("#drtx").value=DR.txt;$("#drtx").oninput=e=>DR.txt=e.target.value;
 $$("#drm .chip").forEach(b=>b.onclick=()=>{DR.mode=b.dataset.m;draftMode()});
 $$("#drtools button").forEach(b=>b.onclick=()=>{if(b.dataset.x){if(DR.mode==="text"){DR.txt="";$("#drtx").value=""}else{const c=$("#drc");c.getContext("2d").clearRect(0,0,c.width,c.height);DR.img=null}return}
  if(b.dataset.b){DR.bg={grid:"lines",lines:"blank",blank:"grid"}[DR.bg];draftBg();return}DR.tool=b.dataset.t;if(b.dataset.c)DR.col=b.dataset.c;draftSel()});
 draftCanvas();draftMode();draftBg();draftSel();window.addEventListener("resize",draftResize)}
function draftClose(){const d=$("#draft");if(!d)return;const c=$("#drc");try{DR.img=c.toDataURL()}catch(e){}d.remove();window.removeEventListener("resize",draftResize)}
function draftMode(){$$("#drm .chip").forEach(b=>b.classList.toggle("on",b.dataset.m===DR.mode));$("#drc").style.display=DR.mode==="draw"?"":"none";$("#drtx").style.display=DR.mode==="text"?"":"none";
 $$("#drtools [data-t],#drtools [data-b]").forEach(b=>b.style.display=DR.mode==="draw"?"":"none");if(DR.mode==="text")$("#drtx").focus()}
function draftSel(){$$("#drtools [data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===DR.tool&&(DR.tool==="eraser"||b.dataset.c===DR.col)))}
function draftBg(){const z=$(".drz");z.dataset.bg=DR.bg}
function draftResize(){const c=$("#drc");if(!c)return;try{DR.img=c.toDataURL()}catch(e){}draftCanvas()}
function draftCanvas(){const c=$("#drc"),z=$(".drz"),r=z.getBoundingClientRect(),dpr=window.devicePixelRatio||1;c.width=Math.round(r.width*dpr);c.height=Math.round(r.height*dpr);c.style.width=r.width+"px";c.style.height=r.height+"px";
 const g=c.getContext("2d");g.scale(dpr,dpr);g.lineCap="round";g.lineJoin="round";
 if(DR.img){const im=new Image();im.onload=()=>g.drawImage(im,0,0,im.width/dpr,im.height/dpr);im.src=DR.img}
 let draw=false,last=null;const pos=e=>{const b=c.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 c.onpointerdown=e=>{draw=true;last=pos(e);c.setPointerCapture(e.pointerId);dot(last)};
 c.onpointermove=e=>{if(!draw)return;const p=pos(e);g.globalCompositeOperation=DR.tool==="eraser"?"destination-out":"source-over";g.strokeStyle=DR.col;g.lineWidth=DR.tool==="eraser"?26:3;g.beginPath();g.moveTo(...last);g.lineTo(...p);g.stroke();last=p};
 c.onpointerup=c.onpointercancel=()=>{draw=false};
 function dot(p){g.globalCompositeOperation=DR.tool==="eraser"?"destination-out":"source-over";g.fillStyle=DR.col;g.beginPath();g.arc(p[0],p[1],DR.tool==="eraser"?13:1.6,0,7);g.fill()}}
function calcDrag(d){const h=d.querySelector(".calch");let s=null;
 h.onpointerdown=e=>{if(e.target.closest("button"))return;const r=d.getBoundingClientRect();s=[e.clientX-r.left,e.clientY-r.top];h.setPointerCapture(e.pointerId)};
 h.onpointermove=e=>{if(!s)return;const x=Math.max(4,Math.min(innerWidth-d.offsetWidth-4,e.clientX-s[0])),y=Math.max(4,Math.min(innerHeight-d.offsetHeight-4,e.clientY-s[1]));Object.assign(d.style,{left:x+"px",top:y+"px",right:"auto",bottom:"auto"});CALC.pos=[x,y]};
 h.onpointerup=h.onpointercancel=()=>{s=null};
 if(CALC.pos)Object.assign(d.style,{left:CALC.pos[0]+"px",top:CALC.pos[1]+"px",right:"auto",bottom:"auto"})}

/* ================= Parcours personnalisés ================= */
/* élément : [type, id, niveau]  type : h (titre de partie), g (chapitre du programme), t (thème SEGPA), colo, prog, chrono */
const PC_BUILTIN=[
 {id:"segpa5",n:"Parcours 5e SEGPA",d:"Les 22 thèmes de l'année, repris des activités Éléa.",c:"#2f4161",o:"grenouille",it:D.domains.flatMap(d=>[["h",d.name],...d.themes.map(id=>["t",id])]),go:"#/segpa"},
 {id:"brevet",n:"Révision brevet",d:"Les notions incontournables du brevet, de la 5e à la 3e, avec les automatismes.",c:"#c4520f",o:"chapeau",it:[
  ["h","Nombres et calculs"],["g","5-priorites"],["g","4-relatifs"],["g","4-fractions"],["g","3-arithmetique"],["g","3-puissances"],["g","4-racine"],
  ["h","Calcul littéral et équations"],["g","4-fonctions"],["g","3-litteral"],["g","4-equations"],
  ["h","Proportionnalité et fonctions"],["g","4-pourcentages"],["g","3-proportion"],["g","3-fonctions"],
  ["h","Géométrie"],["g","4-pythagore"],["g","3-thales"],["g","3-trigo"],["g","3-vecteurs"],["g","6-aires"],["g","4-volumes"],["g","3-espace"],["prog","circonscrit"],
  ["h","Statistiques et probabilités"],["g","4-stats"],["g","3-stats"],["g","4-probas"],["g","3-probas"],
  ["h","Algorithmique"],["g","3-algo"],
  ["h","Pour finir"],["colo","emoji","x"],["chrono",""]]}];
const pcCode=p=>pcShort(p);
function pcDecode(c){const hid=s=>"u"+Math.abs([...s].reduce((h,ch)=>(h*31+ch.charCodeAt(0))|0,7)).toString(36);
 const fin=(o,key)=>o&&o.n&&Array.isArray(o.it)?{id:hid(key),n:String(o.n).slice(0,60),d:String(o.d||"").slice(0,200),it:o.it.filter(x=>Array.isArray(x)&&PCK[x[0]]).slice(0,127)}:null;
 const sc=shortCodes(String(c).replace(/^\s+|\s+$/g,"").replace(/\s+/g,c.includes("\n")?" ":""),"P");if(sc.length){const o=pcFromShort(sc[0]);if(o&&o.builtin)return {id:o.builtin,builtin:1};return fin(o,sc[0])}
 try{const m=String(c).match(/MMP1-[A-Za-z0-9_-]+/);if(!m)return null;return fin(JSON.parse(b64d(m[0].slice(5))),m[0])}catch(e){return null}}
function pcAll(){U0();return [...PC_BUILTIN,...(U.ps||[])]}
const pcFind=id=>pcAll().find(p=>p.id===id)||pcProf().find(p=>p.id===id);
/* ce que vaut chaque type d'élément */
const PCK={
 h:{lab:x=>x[1]},
 g:{ok:x=>!!CHAPS[x[1]],lab:x=>`${CHAPS[x[1]].cls} · ${CHAPS[x[1]].title}`,go:x=>"#/g/"+x[1],ic:x=>GDOM[CHAPS[x[1]].dom].i,col:x=>GDOM[CHAPS[x[1]].dom].c,st:x=>starsOf("g:"+x[1]),best:x=>themeBest("g:"+x[1])},
 t:{ok:x=>!!D.themes[x[1]],lab:x=>`5e SEGPA · ${D.themes[x[1]].title}`,go:x=>"#/t/"+x[1],ic:x=>DICON[D.themes[x[1]].dom],col:x=>DOMS[D.themes[x[1]].dom].color,st:x=>starsOf(x[1]),best:x=>themeBest(x[1])},
 colo:{ok:x=>PICS.some(p=>p.id===x[1]),lab:x=>`Coloriage magique · ${PICS.find(p=>p.id===x[1]).n}${x[2]?` (${CLEV.find(l=>l.k===x[2]).n})`:""}`,go:x=>`#/colo/${x[1]}/${x[2]||"f"}`,ic:()=>"🎨",col:()=>"#d6457a",st:x=>U.co[x[1]]&&U.co[x[1]].done?3:0},
 prog:{ok:x=>PROGS.some(p=>p.id===x[1]),lab:x=>`Construction · ${PROGS.find(p=>p.id===x[1]).n}`,go:x=>"#/prog/"+x[1],ic:()=>"📐",col:()=>"#6a3fc1",st:x=>U.pr[x[1]]?3:0},
 chrono:{ok:()=>true,lab:()=>"Défi calcul chrono",go:()=>"#/chrono",ic:()=>"⏱",col:()=>"#0b7a86",st:()=>Object.keys(U.ch||{}).length?3:0}};
const pcItems=p=>p.it.filter(x=>x[0]!=="h"&&PCK[x[0]]&&PCK[x[0]].ok(x));
function pcProgress(p){const L=pcItems(p);return [L.filter(x=>PCK[x[0]].st(x)>0).length,L.length]}
function pcTile(p){const [a,n]=pcProgress(p);return ptile(OR2[p.id]?p.id:"custom",esc(p.n),`${a} / ${n} étapes réussies`,p.go||"#/pc/"+p.id,0,a,n)}
function viewParcours(id){
 const p=pcFind(id);if(!p)return go("#/");setDomColor({color:p.c||"#0b7a86",light:"#EEF3F9"});
 const [a,n]=pcProgress(p);let k=0;
 const body=p.it.map(x=>{if(x[0]==="h")return `<div class="sect" style="margin-top:16px">${esc(x[1])}</div>`;const K=PCK[x[0]];if(!K||!K.ok(x))return "";k++;const s=K.st(x),b=K.best?K.best(x):null;
  return `<button class="th" onclick="go('${K.go(x)}')"><span class="num" style="background:${K.col(x)}">${k}</span><span class="tx">${K.lab(x)}${b!==null&&b!==undefined?`<br><small class="muted">Meilleur score : ${Math.round(b)}&nbsp;%</small>`:""}</span><span class="st">${"★".repeat(s)}<span class="o">${"★".repeat(3-s)}</span></span></button>`}).join("");
 const mine=(U.ps||[]).some(q=>q.id===p.id);
 page(`<div class="dhead" style="background:${p.c||"#0b7a86"}"><p style="margin:0;font-size:13px;font-weight:700;letter-spacing:.06em">PARCOURS</p><h1>${esc(p.n)}</h1><p>${esc(p.d||"")}</p><div class="bar" style="margin-top:10px;background:rgba(255,255,255,.3);height:8px;border-radius:5px;overflow:hidden"><i style="display:block;height:100%;background:#fff;width:${n?a/n*100:0}%"></i></div><p style="margin-top:6px;font-size:14px">${a} / ${n} étapes réussies</p></div>
 <div class="tl">${body}</div>${mine?`<div class="row" style="justify-content:center;margin-top:18px"><button class="btn sec sm" onclick="pcRemove('${p.id}')">Retirer ce parcours de mon accueil</button></div>`:""}`);
}
function pcRemove(id){if(!okAsk("Retirer ce parcours ? Tes scores sont gardés."))return;U.ps=(U.ps||[]).filter(p=>p.id!==id);saveU();go("#/")}
/* ajout par l'élève (code ou lien) */
function viewPcAdd(code){
 if(code){const p=pcDecode(decodeURIComponent(code));if(p){pcAddU(p);return go("#/pc/"+p.id)}}
 page(`<div class="card"><h2>Ajouter un parcours</h2><p class="muted">Tape le code donné par ton professeur (il commence par P-). Les tirets et les minuscules ne posent pas de problème.</p><input class="txt big-code" id="pcc" placeholder="P-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"><div class="row"><button class="btn" onclick="pcAddCode()">Ajouter</button><span id="pce" class="muted" style="color:var(--red)"></span></div></div>`);
}
function pcAddU(p){if(p.builtin)return;U0();U.ps=(U.ps||[]).filter(q=>q.id!==p.id);U.ps.push(p);saveU()}
function pcAddCode(){const p=pcDecode($("#pcc").value);if(!p){$("#pce").textContent="Ce code n'est pas valide. Vérifie chaque lettre et chaque chiffre (il n'y a jamais de 0, de O, de 1, de I ni de L).";return}pcAddU(p);go("#/pc/"+p.id)}
/* ---------- côté enseignant : créer et partager ---------- */
function pcProf(){try{return JSON.parse(LS.get("mm_pcs"))||[]}catch(e){return []}}
function pcProfSave(L){LS.set("mm_pcs",JSON.stringify(L))}
function pcProfCard(){const L=pcProf();
 return `<div class="card"><h2>Parcours personnalisés</h2><p class="muted">Compose un parcours avec des chapitres de n'importe quelle classe, des thèmes SEGPA et des activités. Tu obtiens un code court (P-…) à donner aux élèves : ils le tapent dans « Ajouter un parcours » sur l'accueil.</p>
 <div class="tl" style="margin:10px 0">${[...PC_BUILTIN.map(p=>[p,1]),...L.map(p=>[p,0])].map(([p,b])=>`<div class="th" style="cursor:default"><span class="num" style="background:${p.c||"#0b7a86"}">${b?"★":"✎"}</span><span class="tx">${esc(p.n)}<br><small class="muted">${pcItems(p).length} étapes${b?" · exemple":""}</small></span><span class="row" style="margin:0;gap:6px;flex-wrap:wrap;justify-content:flex-end">${b?"":`<button class="btn sec sm" onclick="go('#/pcedit/${p.id}')">Modifier</button>`}<button class="btn sec sm" onclick="pcShare('${p.id}')">Partager</button><button class="btn sec sm" onclick="pcDup('${p.id}')">Dupliquer</button>${b?"":`<button class="btn sec sm" onclick="pcDel('${p.id}')">Supprimer</button>`}</span></div>`).join("")}</div>
 <div class="row"><button class="btn" onclick="go('#/pcedit/new')">＋ Créer un parcours</button></div><div id="pcsh"></div></div>`}
function pcShare(id){const p=pcFind(id);const c=pcCode(p);const link=location.href.split("#")[0]+"#/pi/"+c;
 $("#pcsh").innerHTML=`<div class="card" style="margin-top:12px;border-color:var(--fox)"><h2>Partager « ${esc(p.n)} »</h2><p>Code à donner aux élèves :</p><div class="big-code" id="pcx">${c}</div><p class="muted" style="margin-top:4px">${c.replace(/-/g,"").length-1} caractères. Les élèves le tapent dans « Ajouter un parcours » sur l'accueil.</p><div class="row"><button class="btn ora" onclick="copyStr($('#pcx').textContent,'pcok')">Copier le code</button><span id="pcok" class="muted"></span></div>
 <p style="margin-top:10px">Ou lien direct (le parcours s'ajoute tout seul à l'ouverture) :</p><textarea class="code" id="pcl" readonly style="min-height:50px">${esc(link)}</textarea><div class="row"><button class="btn sec" onclick="copyTxt('pcl','pcok2')">Copier le lien</button><span id="pcok2" class="muted"></span></div>
 <p class="muted">Pour voir la progression de la classe dans ce parcours, colle les codes bilan plus haut, puis choisis ce parcours dans « Progression dans un parcours ».</p></div>`;$("#pcsh").scrollIntoView({behavior:"smooth"})}
function copyTxt(id,msg){const t=$("#"+id);t.select();const ok=()=>$("#"+msg).textContent="Copié ✔";try{navigator.clipboard.writeText(t.value).then(ok,()=>{document.execCommand("copy");ok()})}catch(e){document.execCommand("copy");ok()}}
function pcDup(id){const p=pcFind(id);const q={id:"p"+Date.now().toString(36),n:p.n+" (copie)",d:p.d||"",it:JSON.parse(JSON.stringify(p.it))};const L=pcProf();L.push(q);pcProfSave(L);go("#/pcedit/"+q.id)}
function pcDel(id){if(!okAsk("Supprimer ce parcours ?"))return;pcProfSave(pcProf().filter(p=>p.id!==id));viewProf()}
let PCE=null;
function viewPcEdit(id){
 const L=pcProf();PCE=id==="new"||!L.find(p=>p.id===id)?{id:"p"+Date.now().toString(36),n:"",d:"",it:[]}:JSON.parse(JSON.stringify(L.find(p=>p.id===id)));
 setDomColor({color:"#0b7a86",light:"#E3F3F5"});
 page(`<div class="dhead" style="background:#0b7a86"><h1>Créer un parcours</h1><p>Donne un nom, puis ajoute des étapes depuis le catalogue (à droite ou en dessous).</p></div>
 <div class="pced"><div class="card"><label class="muted" for="pn">Nom du parcours</label><input class="txt" id="pn" maxlength="31" value="${esc(PCE.n)}" placeholder="Ex. : Fractions CM1 à 4e" style="width:100%;margin:4px 0 10px">
 <label class="muted" for="pd">Consigne pour les élèves (facultatif, non transmise par le code)</label><input class="txt" id="pd" maxlength="200" value="${esc(PCE.d)}" style="width:100%;margin:4px 0 10px">
 <h2 style="margin-top:8px">Étapes</h2><div id="pcl2"></div><div class="row" style="align-items:center"><select id="hsel" class="txt" style="max-width:260px">${PC_HEADS.map(h=>`<option>${h}</option>`).join("")}<option value="__">Autre titre (texte libre)…</option></select><input class="txt" id="hfree" placeholder="Titre libre" style="display:none;max-width:200px" maxlength="40"><button class="btn sec sm" onclick="pcAddH()">＋ Titre de partie</button></div><p class="muted" id="pclen" style="margin-top:10px"></p>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="pcSave()">Enregistrer</button><button class="btn sec" onclick="go('#/prof')">Annuler</button><span id="pcm" class="muted"></span></div></div>
 <div class="card"><h2>Catalogue</h2><div class="chips" id="pccat">${[...CLASSES.map(c=>c.k),"SEGPA","Activités"].map((k,i)=>`<button class="chip${i?"":" on"}" data-k="${k}">${k}</button>`).join("")}</div><div id="pccl" style="margin-top:10px"></div></div></div>`);
 $$("#pccat .chip").forEach(b=>b.onclick=()=>{$$("#pccat .chip").forEach(x=>x.classList.toggle("on",x===b));pcCat(b.dataset.k)});
 $("#pn").oninput=e=>PCE.n=e.target.value;$("#pd").oninput=e=>PCE.d=e.target.value;
 $("#hsel").onchange=e=>{$("#hfree").style.display=e.target.value==="__"?"":"none"};$("#pn").addEventListener("input",pcLen);$("#pd").addEventListener("input",pcLen);
 pcCat("CM1");pcList();
}
function pcLen(){const e=$("#pclen");if(!e)return;if(!pcItems(PCE).length){e.textContent="";return}const c=pcShort({n:$("#pn").value.trim(),it:PCE.it});e.innerHTML=`Code du parcours : <b>${c}</b> (${c.replace(/-/g,"").length-1} caractères). Un nom court et des titres de partie de la liste donnent un code plus court.`}
function pcCat(k){let h="";const row=(x,lab)=>{const inn=PCE.it.some(y=>y[0]===x[0]&&y[1]===x[1]&&(y[2]||"")===(x[2]||""));return `<div class="pcr"><span>${lab}</span><button class="btn ${inn?"sec":""} sm" ${inn?"disabled":""} onclick='pcAdd(${JSON.stringify(x)})'>${inn?"Ajouté":"＋"}</button></div>`};
 if(CLASSES.some(c=>c.k===k)){const chs=Object.values(CHAPS).filter(c=>c.cls===k);Object.keys(GDOM).forEach(d=>{const L=chs.filter(c=>c.dom===d);if(!L.length)return;h+=`<div class="sect" style="margin:10px 0 4px">${GDOM[d].n}</div>`+L.map(c=>row(["g",c.id],c.title)).join("")})}
 else if(k==="SEGPA")D.domains.forEach(d=>{h+=`<div class="sect" style="margin:10px 0 4px">${d.name}</div>`+d.themes.map(id=>row(["t",id],D.themes[id].title)).join("")});
 else{h+=`<div class="sect" style="margin:10px 0 4px">Coloriages magiques</div>`+PICS.map(p=>CLEV.map(l=>row(["colo",p.id,l.k],`${p.n} · ${l.n}`)).join("")).join("");
  h+=`<div class="sect" style="margin:10px 0 4px">Programmes de construction</div>`+PROGS.map(p=>row(["prog",p.id],`${p.n} · ${p.lev}`)).join("");h+=`<div class="sect" style="margin:10px 0 4px">Calcul mental</div>`+row(["chrono",""],"Défi calcul chrono")}
 $("#pccl").innerHTML=h;$("#pccl").dataset.k=k}
function pcAdd(x){PCE.it.push(x);pcList();pcCat($("#pccl").dataset.k)}
function pcAddH(){const v=$("#hsel").value,t=v==="__"?$("#hfree").value.trim():v;if(t){PCE.it.push(["h",t.slice(0,40)]);pcList()}}
function prompt2(m){try{return prompt(m)}catch(e){return "Partie "+(PCE.it.filter(x=>x[0]==="h").length+1)}}
function pcMove(i,d){const j=i+d;if(j<0||j>=PCE.it.length)return;[PCE.it[i],PCE.it[j]]=[PCE.it[j],PCE.it[i]];pcList()}
function pcRm(i){PCE.it.splice(i,1);pcList();pcCat($("#pccl").dataset.k)}
function pcList(){setTimeout(pcLen);$("#pcl2").innerHTML=PCE.it.length?PCE.it.map((x,i)=>{const K=PCK[x[0]];const lab=x[0]==="h"?`<b>${esc(x[1])}</b>`:K&&K.ok(x)?K.lab(x):"(élément introuvable)";
 return `<div class="pcr${x[0]==="h"?" h":""}"><span>${lab}</span><span class="pcb"><button onclick="pcMove(${i},-1)" aria-label="Monter">↑</button><button onclick="pcMove(${i},1)" aria-label="Descendre">↓</button><button onclick="pcRm(${i})" aria-label="Retirer">✕</button></span></div>`}).join(""):`<p class="muted">Aucune étape pour l'instant.</p>`}
function pcSave(){PCE.n=$("#pn").value.trim();PCE.d=$("#pd").value.trim();if(!PCE.n){$("#pcm").textContent="Donne un nom au parcours.";return}if(!pcItems(PCE).length){$("#pcm").textContent="Ajoute au moins une étape.";return}
 const L=pcProf().filter(p=>p.id!==PCE.id);L.push(PCE);pcProfSave(L);go("#/prof")}
/* progression de la classe dans un parcours (espace enseignant) */
function pcClassCard(R){const P=[...PC_BUILTIN,...pcProf()];
 return `<div class="card"><h2>Progression dans un parcours</h2><div class="chips" id="pcsel">${P.map((p,i)=>`<button class="chip${i?"":" on"}" data-id="${p.id}">${esc(p.n)}</button>`).join("")}</div><div id="pctab" style="margin-top:10px"></div></div>`}
function pcClassShow(R,id){const p=[...PC_BUILTIN,...pcProf()].find(q=>q.id===id);if(!p)return;const L=pcItems(p);
 const val=(o,x)=>{if(x[0]==="g")return (o.g||{})[x[1]]??null;if(x[0]==="t"){const i=TIDS.indexOf(x[1]);return o.t[i]?best3(o.t[i]):null}if(x[0]==="colo")return o.co.includes(x[1])?100:null;if(x[0]==="prog")return o.pr.includes(x[1])?100:null;return o.ch?100:null};
 const head=`<tr><th>Élève</th><th>Réussies</th>${L.map((x,i)=>`<th title="${esc(PCK[x[0]].lab(x))}">${i+1}</th>`).join("")}</tr>`;
 const body=R.map(r=>{const v=L.map(x=>val(r.o,x));return `<tr><td><b>${esc(r.o.p)}</b></td><td class="n">${v.filter(x=>x!==null&&x>=60).length} / ${L.length}</td>${v.map(x=>`<td class="n">${pillPct(x)}</td>`).join("")}</tr>`}).join("");
 $("#pctab").innerHTML=`<div class="tscroll"><table class="bl">${head}${body}</table></div><p class="muted" style="margin-top:6px">${L.map((x,i)=>`${i+1}. ${PCK[x[0]].lab(x)}`).join(" · ")}</p><p class="muted">Coloriages, constructions et chrono : 100 % quand l'activité est terminée.</p>`}

/* ================= Bilan élève, code bilan et espace enseignant ================= */
const TIDS=D.domains.flatMap(d=>d.themes);
const TCODE=id=>{const t=D.themes[id],d=DOMS[t.dom];return d.code+(d.themes.indexOf(id)+1)};
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
function pillPct(v){if(v===null||v===undefined)return `<span class="pill x">—</span>`;const c=v>=80?"g":v>=60?"o":"r";return `<span class="pill ${c}">${Math.round(v)}&nbsp;%</span>`}
function bilanCode(){const t={};TIDS.forEach((id,i)=>{const s=U.t[id];if(s&&["n1","n2","n3"].some(k=>s[k]!==null&&s[k]!==undefined))t[i]=["n1","n2","n3"].map(k=>s[k]===null||s[k]===undefined?-1:Math.round(s[k]))});
 const g={};Object.keys(U.t).filter(k=>k.startsWith("g:")).forEach(k=>{const b=themeBest(k);if(b!==null)g[k.slice(2)]=Math.round(b)});
 const o={v:1,p:WHO,g,d:new Date().toISOString().slice(0,10),t,ch:Object.values(U.ch).length?Math.max(...Object.values(U.ch)):0,co:Object.keys(U.co).filter(k=>U.co[k].done),pr:Object.keys(U.pr),q:(U.q||[]).slice(-15).map(x=>[x.q.slice(0,70),x.m,x.ok===undefined?-1:x.ok])};
 return "MM1-"+b64e(JSON.stringify(o))}
function viewBilan(){setClassTone("bilan");
 
 const rows=D.domains.map(d=>`<tr><th colspan="4" style="background:${d.color};color:#fff;border-radius:6px">${d.name}</th></tr>`+d.themes.map(id=>{const s=U.t[id]||{};return `<tr><td>${D.themes[id].title}</td>${["n1","n2","n3"].map(k=>`<td class="n">${pillPct(s[k])}</td>`).join("")}</tr>`}).join("")).join("");
 const chs=Object.entries(U.ch);
 page(`${chead("bilan","Activité",`${WHO?`Le bilan de ${esc(WHO)}`:"Mon bilan (mode invité)"}`,`Tes meilleurs scores, enregistrés sur cet appareil.`,OR2.bilan.s)}
 <div class="card"><h2>Leçons et exercices</h2><div class="tscroll"><table class="bl"><thead><tr><th>Thème</th><th>Niv.&nbsp;1</th><th>Niv.&nbsp;2</th><th>Niv.&nbsp;3</th></tr></thead><tbody>${rows}</tbody></table></div></div>
 ${(()=>{const parts=CLASSES.map(c=>{const L=Object.values(CHAPS).filter(x=>x.cls===c.k&&themeBest("g:"+x.id)!==null);if(!L.length)return "";return `<tr><th colspan="2" style="background:#1f5fae;color:#fff;border-radius:6px">${c.n}</th></tr>`+L.map(x=>`<tr><td>${GDOM[x.dom].n} · ${x.title}</td><td class="n">${pillPct(themeBest("g:"+x.id))} ${"★".repeat(starsOf("g:"+x.id))}</td></tr>`).join("")}).join("");
  return `<div class="card"><h2>Programme complet (CM1 → 3e)</h2>${parts?`<div class="tscroll"><table class="bl"><thead><tr><th>Chapitre</th><th>Meilleur score</th></tr></thead><tbody>${parts}</tbody></table></div>`:`<p class="muted">Tu n'as pas encore travaillé de chapitre du programme complet.</p>`}</div>`})()}
 <div class="card"><h2>Activités</h2><p>⏱ Défi chrono : ${chs.length?`meilleur score <b>${Math.max(...chs.map(e=>e[1]))}</b> bonnes réponses`:"pas encore joué"}.</p>
 <p>🎨 Coloriages terminés : <b>${Object.values(U.co).filter(x=>x.done).length}</b> / ${PICS.length}.</p><p>📐 Programmes de construction réussis : <b>${Object.keys(U.pr).length}</b> / ${PROGS.length}.</p></div>
 ${WHO?`<div class="card" style="border-color:var(--fox)"><h2 style="color:var(--fox)">Mon code bilan</h2><p>Recopie ce code ou envoie-le à ton professeur (messagerie de l'ENT) quand il te le demande.</p><div class="big-code" id="code">${bilanShort()}</div>
 <div class="row"><button class="btn ora" onclick="copyCode()">Copier le code</button><span id="cpd" class="muted"></span></div><details style="margin-top:10px"><summary class="muted">Code complet (avec mes questions au renard)</summary><textarea class="code" id="codel" readonly>${bilanCode()}</textarea></details></div>`:`<div class="card" style="border-color:var(--fox)"><h2 style="color:var(--fox)">Mon code bilan</h2><p>Pour envoyer ton bilan à ton professeur, connecte-toi avec ton pseudo. Ce que tu as déjà fait en mode invité sera gardé.</p><div class="row"><button class="btn ora" onclick="go('#/login')">👤 Me connecter avec mon pseudo</button></div></div>`}
 <div class="row" style="justify-content:center"><button class="btn sec sm" onclick="go('#/login')">${WHO?"Changer de pseudo":"Me connecter"}</button></div>`);
}
function copyCode(){copyStr($("#code").textContent,"cpd")}
function copyStr(s,msg){const ok=()=>$("#"+msg).textContent="Copié ✔";const fb=()=>{const t=document.createElement("textarea");t.value=s;document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){}t.remove()};try{navigator.clipboard.writeText(s).then(ok,fb)}catch(e){fb()}}
/* ---------- espace enseignant ---------- */
function decodeCodes(txt){const out={};const add=o=>{if(o&&o.p){const k=String(o.p).toLowerCase();if(!out[k]||out[k].d<=o.d)out[k]=o}};
 (txt.match(/MM1-[A-Za-z0-9_-]+/g)||[]).forEach(c=>{try{add(JSON.parse(b64d(c.slice(4))))}catch(e){}});
 shortCodes(txt.replace(/MM1-[A-Za-z0-9_-]+/g," "),"B").forEach(c=>add(bilanFromShort(c)));
 return Object.values(out).sort((a,b)=>a.p.localeCompare(b.p))}
const best3=a=>a?Math.max(...a.filter(x=>x>=0)):null;
function profRows(list){return list.map(o=>{const bt=TIDS.map((id,i)=>o.t[i]?best3(o.t[i]):null);
 const dom=D.domains.map(d=>{const v=d.themes.map(id=>bt[TIDS.indexOf(id)]).filter(x=>x!==null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null});
 return {o,bt,dom,ok:bt.filter(x=>x!==null&&x>=60).length}})}
function viewProf(){setClassTone("prof");
 const saved=LS.get("mm_prof")||"";
 page(`${chead("prof","Enseignant",`Espace enseignant`,`Colle ici les codes bilan envoyés par les élèves (un ou plusieurs, dans n'importe quel ordre).`,FOX)}
 <div class="card"><textarea class="code" id="codes" placeholder="B-XXXX-XXXX… (un code par ligne)">${esc(saved)}</textarea><div class="row"><button class="btn" onclick="profShow()">Afficher le bilan de la classe</button><button class="btn sec sm" onclick="if(okAsk('Effacer tous les codes collés ?')){$('#codes').value='';LS.del('mm_prof');profShow()}">Tout effacer</button></div><p class="muted" style="margin-top:8px">Si un élève envoie plusieurs codes, seul le plus récent est gardé. Les codes restent enregistrés sur cet appareil.</p></div><div id="res"></div>${pcProfCard()}`,true);
 if(saved)profShow();
}
function profShow(){
 const txt=$("#codes").value;LS.set("mm_prof",txt);const R=profRows(decodeCodes(txt));
 if(!R.length){$("#res").innerHTML=`<div class="card"><p class="muted">Aucun code valide pour l'instant.</p></div>`;return}
 const head=`<tr><th>Élève</th><th>Date</th>${D.domains.map(d=>`<th>${d.code==="N"?"Nombres":d.code==="G"?"Grandeurs":d.code==="E"?"Géométrie":"Programmation"}</th>`).join("")}<th>Thèmes réussis</th><th>Chapitres du programme réussis</th><th>Chrono</th><th>Coloriages</th><th>Programmes</th></tr>`;
 const body=R.map(r=>`<tr><td><b>${esc(r.o.p)}</b></td><td class="n">${r.o.d.split("-").reverse().join("/")}</td>${r.dom.map(v=>`<td class="n">${pillPct(v)}</td>`).join("")}<td class="n">${r.ok} / ${TIDS.length}</td><td class="n">${Object.values(r.o.g||{}).filter(v=>v>=60).length} / ${Object.keys(r.o.g||{}).length} travaillés</td><td class="n">${r.o.ch||"—"}</td><td class="n">${r.o.co.length}</td><td class="n">${r.o.pr.length}</td></tr>`).join("");
 const det=`<tr><th>Élève</th>${TIDS.map(id=>`<th title="${esc(D.themes[id].title)}">${TCODE(id)}</th>`).join("")}</tr>`+R.map(r=>`<tr><td><b>${esc(r.o.p)}</b></td>${r.bt.map(v=>`<td class="n">${pillPct(v)}</td>`).join("")}</tr>`).join("");
 const leg=D.domains.map(d=>`<p class="muted" style="margin:2px 0"><b>${d.code}</b> : ${d.themes.map((id,i)=>`${d.code}${i+1} ${D.themes[id].title}`).join(" · ")}</p>`).join("");
 const qs=R.filter(r=>(r.o.q||[]).length).map(r=>`<div style="margin-bottom:10px"><b>${esc(r.o.p)}</b><ul style="margin:4px 0 0;padding-left:20px">${r.o.q.slice().reverse().map(([t,m,ok])=>{const e=KB.find(x=>x.id===m);return `<li style="font-size:15px">${esc(t)} → ${e?`<span class="pill ${ok===0?"o":"g"}">${esc(e.t)}${ok===0?" (pas aidé)":ok===1?" ✔":""}</span>`:`<span class="pill r">non comprise</span>`}</li>`}).join("")}</ul></div>`).join("");
 $("#res").innerHTML=`<div class="card"><h2>Vue d'ensemble</h2><p class="muted">Pour chaque domaine : moyenne des meilleurs scores des thèmes travaillés. Un thème est réussi à partir de 60&nbsp;%.</p><div class="tscroll"><table class="bl">${head}${body}</table></div></div>
 <div class="card"><h2>Détail par thème (meilleur score des 3 niveaux)</h2><div class="tscroll"><table class="bl">${det}</table></div>${leg}
 <div class="row"><button class="btn" onclick="profCopy()">Copier pour le tableur</button><button class="btn sec" onclick="profCSV()">Télécharger (CSV)</button><span id="pcp" class="muted"></span></div></div>
 ${(()=>{const W=R.filter(r=>Object.keys(r.o.g||{}).length);if(!W.length)return "";return `<div class="card"><h2>Programme complet : chapitres travaillés</h2><p class="muted">Meilleur score de chaque chapitre travaillé (CM1 → 3e).</p>${W.map(r=>`<div style="margin-bottom:10px"><b>${esc(r.o.p)}</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${Object.entries(r.o.g).map(([id,v])=>{const c=CHAPS[id];return c?`<span style="font-size:14px;border:1px solid var(--line,#d5dbe3);border-radius:8px;padding:3px 8px">${c.cls} · ${esc(c.title)} ${pillPct(v)}</span>`:""}).join("")}</div></div>`).join("")}</div>`})()}
 ${pcClassCard(R)}
 ${qs?`<div class="card"><h2>🦊 Questions posées au renard</h2><p class="muted">Les 15 dernières questions de chaque élève, avec le sujet trouvé. « Non comprise » et « pas aidé » signalent un blocage à reprendre en classe.</p>${qs}</div>`:""}`;
 $$("#pcsel .chip").forEach(x=>x.onclick=()=>{$$("#pcsel .chip").forEach(y=>y.classList.toggle("on",y===x));pcClassShow(R,x.dataset.id)});pcClassShow(R,PC_BUILTIN[0].id);
}
function profTable(sep){const R=profRows(decodeCodes($("#codes").value));const lines=[["Élève","Date",...TIDS.map(TCODE),"Chapitres programme réussis","Chrono","Coloriages","Programmes"].join(sep)];
 R.forEach(r=>lines.push([r.o.p,r.o.d,...r.bt.map(v=>v===null?"":String(v)),Object.values(r.o.g||{}).filter(v=>v>=60).length,r.o.ch||0,r.o.co.length,r.o.pr.length].join(sep)));return lines.join("\n")}
function profCopy(){const t=profTable("\t");try{navigator.clipboard.writeText(t).then(()=>$("#pcp").textContent="Copié ✔ : colle-le dans ton tableur.")}catch(e){$("#pcp").textContent="Copie impossible : utilise le CSV."}}
function profCSV(){const b=new Blob(["﻿"+profTable(";")],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="mathmalin_bilan_classe.csv";a.click()}
/* ---------- fiches à imprimer ---------- */
function viewPrintList(){setClassTone("chrono");
 
 page(`${chead("chrono","Imprimer",`Fiches à imprimer`,`Pour faire les activités sur papier. Chaque impression crée de nouveaux calculs.`,OR2.colo.s)}
 <div class="card"><h2>Coloriages magiques</h2><p class="muted">Niveau :</p><div class="chips" id="plv">${CLEV.map((l,i)=>`<button class="chip${i===0?" on":""}" data-k="${l.k}">${l.n}</button>`).join("")}</div>
 <div class="tl" style="margin-top:12px">${PICS.map((p,i)=>`<div class="th" style="cursor:default"><span class="num" style="background:#d6457a">${i+1}</span><span class="tx">${p.n}</span><button class="btn sm" onclick="coloPrint('${p.id}',$('#plv .on').dataset.k,false)">Fiche</button><button class="btn sec sm" onclick="coloPrint('${p.id}',$('#plv .on').dataset.k,true)">+ corrigé</button></div>`).join("")}</div></div>
 <div class="card"><h2>Programmes de construction</h2><div class="tl">${PROGS.map((p,i)=>`<div class="th" style="cursor:default"><span class="num" style="background:#6a3fc1">${i+1}</span><span class="tx">${p.n}<br><small class="muted">${p.lev}</small></span><button class="btn sm" onclick="progPrint('${p.id}')">Imprimer</button></div>`).join("")}</div></div>`);
 $$("#plv .chip").forEach(b=>b.onclick=()=>$$("#plv .chip").forEach(x=>x.classList.toggle("on",x===b)));
}
/* ---------- démarrage ---------- */
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
route();

