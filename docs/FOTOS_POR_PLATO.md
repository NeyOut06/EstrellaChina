# Imágenes por plato de Estrella China

Se integraron 77 recreaciones generadas con la herramienta integrada de imágenes de Codex. Los archivos están en [public/images/platos](../public/images/platos), en WebP de 1200 × 800 píxeles. Cada nombre corresponde al identificador de una ficha.

Cada imagen muestra una presentación referencial. La ficha conserva sus opciones originales de porción, entrada y acompañamiento. Se retuvieron tres fotografías referenciales con atribución en el [registro público de créditos](../public/images/credits.html).

## Cobertura pendiente

De los 229 productos, 149 mantienen una ficha de categoría sin fotografía. Los platos de la casa y las variantes con preparación o tamaño ambiguos requieren confirmar ingredientes visibles, salsas y porciones. Entre ellos están Bicolor, Taypa, San Si, Kentou Kay, algunos tipos de sopa, las variantes de langostino arrebozado y ocho combos familiares. Las fotos restantes deben pasar el mismo control de correspondencia antes de integrarse.

## Prompts utilizados

Cada prompt se compone de la dirección del grupo y el texto de su plato. Los grupos que mencionan una referencia usaron la imagen guía adjuntada por el usuario para luz, encuadre, madera y vajilla. La imagen guía se utilizó como entrada de generación.

### Grupo 1

Use case: ads-marketing. One commercial landscape 3:2 food photo of Peruvian chifa food, simple dark walnut tabletop, warm natural diffused side light, three-quarter close perspective like professional restaurant photography, white ceramic to serve unless otherwise specified. Crisp textures, natural colors, softly blurred background, fully centered realistic portion. Photograph only the foods described. No text, people, logo, cutlery, extras or watermark. Subject:

- `carta-aeropuerto-pollo.webp` — Personal portion of Aeropuerto con pollo: loose wok-fried rice and golden thin Chinese wheat noodles TOSSED TOGETHER in the same mound, evenly mixed with small cooked chicken pieces and a little bean sprout and green onion. One mixed serving in white bowl, no side rice or separate dishes.
- `carta-nabo-encurtido.webp` — A small white side plate of Chinese-Peruvian pickled white turnip as pictured on the historical menu, in smooth translucent white thin slices, with no rice, greens or extras.
- `carta-plancha-res.webp` — Chifa beef a la plancha on black round cast iron sizzle platter over a dark wooden trivet, thin seared beef slices in brown savory glaze with a little pepper and onion as shown in the restaurant menu photo, no rice or other dishes.
- `carta-pollo-saltado-esparragos.webp` — Boneless chicken stir-fried with small visible cut pieces of green asparagus in a light savory sauce on white ceramic. No rice, bell pepper or other ingredients.
- `carta-taufu-verdura.webp` — A white platter of chifa-style tofu cut into savory golden-edged cubes, alongside bright identifiable wok vegetables, green broccoli florets and snow peas as shown in the vegetable section of the menu, light sauce. No meat or rice.
- `carta-tortilla-chancho-champinon.webp` — One golden Chinese-Peruvian egg omelette with clearly visible roast pork cubes with red mahogany edges and sliced button mushrooms set into egg. On white ceramic, no rice or other foods.
- `carta-tortilla-langostino-champinon.webp` — One golden Chinese-Peruvian egg omelette, visible pink peeled shrimp and sliced button mushrooms within the egg. White dinner plate, no rice or other food.
- `carta-tortilla-pato-champinon.webp` — One golden Chinese-Peruvian egg omelette with small distinctly dark-skinned roast duck slices and button mushroom slices visible in the egg. White ceramic, no rice or other dishes.
- `carta-tortilla-pollo-champinon.webp` — One flat golden Chinese-Peruvian egg omelette with small boneless chicken pieces and clearly visible sliced button mushrooms set into the egg. Served whole on white ceramic, without greens, rice or added food.
- `menu-31.webp` — Personal menu Aeropuerto con pollo on white plate: wok-fried loose rice and noodles mixed together with chicken pieces and a little scallion, with a small dish of thin golden fried wontons as one allowed starter. No separate rice or noodles, no other dishes.
- `menu-50.webp` — A single white plate of personal vegetable chaufa with well-separated stir fried rice grains and finely cut vegetables. No meat or seafood. Small side plate of thin fried wontons as the selected starter. No other foods.
- `menu-52.webp` — A personal menu tallarín con pollo, wheat noodles wok fried and tossed with clearly visible boneless chicken pieces and minimal scallions; small side plate with a few thin fried wontons as the included starter. No rice or third dish.

### Grupo 2

Use case: ads-marketing. Single horizontal 3:2 editorial food photograph for a Peruvian chifa menu. Use the supplied image ONLY as a visual style reference for close three-quarter camera perspective, warm natural side light, dark walnut table, plain white ceramic, and sharp food with soft background. Do not take food, sauce or garnishes from the reference unless explicitly described below. Photo-real natural color and texture; realistic personal or shared portion per instructions, all food centered within frame with margins for mobile cards. No text, logos, watermark, hands or menu design. Dish:

- `carta-alitas-pollo-frito.webp` — Four crisp golden fried chicken wing pieces on white ceramic, no sauce, added side, vegetables or garnish.
- `carta-chancho-solo.webp` — Chifa roast pork, reddish brown outside with lightly caramelized edges and naturally colored center, sliced on a white oval dish; no rice, greens or extra sides.
- `carta-chaufa-carne.webp` — Personal serving of Peruvian arroz chaufa with clearly visible pieces of cooked beef, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-chaufa-champinon.webp` — Personal serving of Peruvian arroz chaufa with button mushroom slices, well separated dry wok-fried grains, scallion, plain white ceramic, no meat or added vegetables.
- `carta-chaufa-chancho.webp` — Personal serving of Peruvian arroz chaufa with cubes of Cantonese roast pork with reddish edges, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-chaufa-langostino.webp` — Personal serving of Peruvian arroz chaufa with visible pink cooked peeled shrimp, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-chaufa-pato.webp` — Personal serving of Peruvian arroz chaufa with small roast duck pieces with mahogany skin, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-chaufa-pollo.webp` — Personal serving of Peruvian arroz chaufa with small cooked chicken pieces, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-chaufa-pollo-champinon.webp` — Personal serving of Peruvian arroz chaufa with small cooked chicken cubes and button mushroom slices, well separated dry wok-fried grains, scattered egg and scallion, plain white ceramic, no other protein or vegetables.
- `carta-costilla-chancho.webp` — Peruvian chifa roast pork ribs, visible bone and lacquered mahogany caramelized exterior, individually portioned on a white platter, no sides.
- `carta-enrollado-primavera.webp` — Four intact golden fried spring rolls with crisp thin wrappers and no exposed filling, white plate, no other food.
- `carta-pato-solo.webp` — Cantonese roast duck, boneless sliced pieces with glistening deep mahogany skin, white ceramic plate, no rice, vegetables or other dishes.
- `carta-pescado-vapor.webp` — Boneless white fish steamed Cantonese style, intact tender white fillet with natural flake and a little translucent steaming liquid, simple white ceramic, no assumed species, garnish or extra side.
- `carta-pollo-vapor.webp` — Boneless steamed Cantonese chicken, pale tender slices neatly arranged with clear cooking juices on plain white ceramic, without rice, peppers or invented vegetables.
- `carta-siu-may.webp` — Six Cantonese steamed siu mai in thin pale yellow open-top wrappers, closely arranged in a small bamboo steaming basket set on white ceramic. Do not call out or expose distinct guessed filling ingredients.

### Grupo 3

Use case: ads-marketing. Asset: a single horizontal 3:2 photoreal professional menu photograph for a real Peruvian chifa. Dark elegant walnut tabletop, plain white ceramic plate, warm natural diffused side light, at a 45-degree angle with sharp food and softly blurred wood behind, natural colors, realistic restaurant portions. Center the dish with 10% safe margins on all sides, frame all food fully. No people, props, menu text, watermark, logos, borders or unrelated foods. Subject:

- `carta-arroz-blanco.webp` — A serving of plain white steamed rice, softly molded from a small bowl, individual white grains, served on a simple white ceramic side plate. Only the plain white rice, with no scallion, protein, egg, sauce, herbs or side dishes.
- `carta-combinado-chi-jau-kay.webp` — Combinado of Pollo Chi Jau Kay and chaufa con pollo, one white ceramic plate holding two recognizable portions side by side. Crisp sliced chicken pieces under savory dark brown sauce, distinct mound of dry and loose separated stir-fried rice grains with small cooked chicken pieces, modest flecks of egg and scallion. No red sauce, pineapple, bell pepper or third side. Use a restaurant-sized, realistic individual serving.
- `carta-pollo-chi-jau-kay.webp` — A la carta Pollo Chi Jau Kay, one full white serving plate of crisp Peruvian chifa chicken cut into diagonal bite-sized slices, lightly spooned dark savory brown sauce, crisp edges still visible. Main dish only. No rice, pineapple, bell peppers, red sauce, sweet-and-sour glaze, invented garnish or other sides.
- `carta-wantan-frito.webp` — Wantán frito of a traditional Peruvian chifa, thin crisp golden irregular folded flour wrappers with airy blistered surfaces, a sensible small shared portion on a white round plate. No cut-open filling, sauces, chopsticks, garnish or other food.
- `menu-02.webp` — Personal menu Pollo chijaukay with its portion of chaufa, based on the restaurant's description. On one white plate show portioned crisp golden chicken breast cutlets with a lightly spooned DARK savory brown sauce with clear crisp edges, next to a small firm upside-down-container mound of Peruvian stir-fried chaufa rice, visibly loose dry separated grains with modest flecks of egg and scallion; no meat chunks in the side rice. No pineapple, bell peppers, red sauce, sweet-and-sour glaze, or invented side dishes. Show this specific serving option without an entrance dish.

### Grupo 4

Use case: ads-marketing. Single landscape 3:2 hyperreal natural gastronomic commercial photograph for a Peruvian chifa; style reference only for warm diffused daylight, dark wood, close three-quarter angle, white ceramics and softly blurred background. Fully show requested food with breathing room. Restaurant portion, sharp natural texture and color. Do not copy reference ingredients. No logos, people, watermark, lettering or extra dishes. Photograph

- `carta-chancho-ajonjoli.webp` — a white ceramic plate of sliced chifa roasted pork with caramelized reddish edges and lightly sprinkled visible toasted sesame in sweet glaze. Main only, no rice, greens or sides.
- `carta-chancho-pina.webp` — a white ceramic plate of Cantonese roast pork slices and unmistakable chunky pineapple pieces in a glossy warm sweet-sour sauce. No rice or other dishes.
- `carta-chancho-tamarindo.webp` — a white ceramic plate of sliced roast pork with distinctive reddish skin and translucent amber-brown tamarind glaze. Main only, no pineapple, rice or sides.
- `carta-langostino-pina.webp` — a white ceramic plate of pink peeled cooked shrimp with distinct yellow pineapple chunks in a natural light amber sweet-sour glaze. No rice or other proteins.
- `carta-pato-ajonjoli.webp` — a white ceramic plate of neatly sliced boneless roast duck with lustrous lacquered skin and scattering of clearly visible toasted sesame in sweet glaze. No rice or extra dishes.
- `carta-pato-champinon.webp` — a white ceramic plate of Cantonese boneless roast duck slices with mahogany skin, mixed with clearly visible button mushroom slices in a light savory glossy sauce. No sides.
- `carta-pato-pina.webp` — a white ceramic plate of sliced boneless roast duck with dark glossy skin, pineapple pieces and a light sweet-sour glaze. No rice or other sides.
- `carta-pollo-durazno.webp` — a white ceramic plate of Peruvian chifa chicken with distinctly sliced golden peach wedges and light amber glaze. No rice, pineapple, other fruits or garnishes.
- `carta-pollo-tamarindo.webp` — a white ceramic plate of boneless chicken pieces under a thin reddish dark tamarind glaze, no other food or sauce bowls.
- `carta-pollo-ti-pa-kay.webp` — a full à la carte portion of Ti Pa Kay, crisp boneless battered pieces of chicken coated in glossy orange-red sweet/sour sauce, white plate, no rice, fruit or other food.

### Grupo 5

Use case: ads-marketing. Generate a professional single landscape photo, 3:2. Real Peruvian Cantonese restaurant plating on a warm dark walnut table, no props; white ceramics, camera slightly above at three-quarters angle, gentle warm natural side light and soft background, sharp realistic food textures. Show only the specified serving, fully centered with margins. No people, text, graphic elements, logos, sides or sauces unless stated. Subject:

- `carta-chicharron-pescado.webp` — White ceramic plate filled just with several crisp golden bite-size fried chunks of boneless white fish, lightly battered chifa style. Only fried fish; no rice, garnish, sauces, cutlery, greens or sides.
- `carta-chicharron-pollo.webp` — White ceramic serving plate filled just with a generous portion of several crispy fried boneless chicken chunks, chifa style, rough and crisp golden brown. Only chicken, no rice, garnish, fries, vegetables or sides.
- `carta-pato-pekines-mitad.webp` — Just a half roasted Peking duck, rich mahogany glossy crisp skin, cut into portions and partly arranged back together on a white serving dish. Half-duck only. No rice, garnish, wrap, sauces, props or side dishes.
- `carta-tortilla-langostino.webp` — Single golden Peruvian chifa omelette made with egg and peeled pink shrimp visible IN the omelette. Omelette alone on white plate. No rice, fried rice, side dishes, garnish, vegetables, bowls, chopsticks or sauce.
- `menu-25.webp` — One white plate containing ONE uniform tossed mound of shrimp fried rice. All shrimp are thoroughly mixed within the same dry well-separated wok-fried rice, with some scallion and egg. Shrimp cooked pink, peeled. Alongside on a separate small side plate, three or four golden fried wantons (one visitor starter choice). No second rice mound, no separate shrimp pile, no extras.
- `menu-27.webp` — White plate containing ONE uniform portion of wok-fried rice with bite-size pieces of sliced roasted duck mixed THROUGHOUT the rice, cooked duck skin mahogany brown. Clearly loose separate grains, little scallion or egg. On separate small side plate, a few thin golden fried wantons. No separate mound or heap of roast duck, no extra food.

### Grupo 6

Use case: ads-marketing. One landscape 3:2 commercial food photograph of Peruvian Cantonese restaurant cooking. White plate centered with safe margins, dark walnut table, warm soft daylight, soft background, close 45-degree camera, appealing but natural. No food other than specified and no people, cutlery, text, logos, watermarks. Photograph

- `carta-combinado-costilla.webp` — one plate of two separate portions. Glazed pork ribs with mahogany crust and visible bones, and a molded mound of chicken fried rice with small chicken pieces, dry separate grains, a little egg and scallion. No red pieces of vegetable in the rice and no peppers or carrots.
- `carta-combinado-tallarin-pollo.webp` — one plate of two separate portions. Wok-tossed golden tallarin noodles with small cooked chicken pieces, and a mound of chicken fried rice with small chicken pieces, clearly loose dry separate grains, a little egg and green scallion. No red or orange vegetables, bell pepper or other food.
- `carta-combinado-tipakay.webp` — one plate of two separate portions. Golden crispy boneless chicken pieces coated in sweet-sour orange-red sauce, and a single mound of chicken fried rice with small chicken pieces, separated grains, a little egg and green scallion. No red pieces in rice and no pineapple, carrots, peppers, or other produce.
- `carta-langostino-tamarindo.webp` — one white plate of peeled pink shrimp wok-tossed in a thin dark reddish brown tamarind glaze. Only the shrimp and glaze, no onion, peppers, vegetables, rice or other food.
- `carta-pollo-almendras.webp` — a full white serving plate of wok-sautéed beige boneless chicken pieces with whole and slivered toasted almonds and a clear light savory glaze. Only chicken and almonds, no peppers, green or red vegetables, rice or side dishes.
- `carta-pollo-pina.webp` — a full à la carte serving of boneless golden chicken with clearly visible yellow pineapple chunks and light amber sweet-and-sour glaze. Only chicken, pineapple and glaze. No peppers, onions, vegetables, rice or sides.
- `menu-35.webp` — one white plate with crisp bite-sized Peruvian chifa boneless fried chicken chunks and a small molded scoop of fried rice. Rice has no protein chunks, individual dry grains and a few scattered egg and green scallion pieces. No red or orange vegetables, carrots, sauces or sides.

### Grupo 7

Use case: ads-marketing. Professional single landscape 3:2 food photo for Peruvian chifa commercial menu. Dark walnut table, white ceramic, three-quarter close perspective, warmly diffused natural light from the left, softly blurred wood background, crisp natural food textures, not oversaturated, realistic portion, centered and fully in frame. No text, logos, hands, other dishes, other food ingredients or decorative garnish. Subject:

- `carta-langostino-almendras.webp` — One white serving plate of wok-sautéed peeled shrimp and visible whole toasted almonds in a light translucent savory glaze. No bell pepper, rice, vegetables or side dish.
- `carta-tallarin-chancho.webp` — One oval white plate of stir-fried wheat noodles with visible cubes of reddish Cantonese roast pork arranged within and throughout the noodles. No bell peppers, red vegetables, rice or other meat.
- `carta-tallarin-langostino.webp` — One oval white plate of wok-fried wheat noodles topped and mixed with several visible whole peeled shrimp. No bell peppers, red vegetables, rice, or other meat.
- `carta-tallarin-pato.webp` — One oval white plate of stir-fried wheat noodles with visible thin pieces of charred roast duck with mahogany skin throughout. No bell peppers, red vegetables, rice or other meat.
- `carta-tallarin-pollo.webp` — One oval white plate of wheat noodles stir-fried Peruvian chifa style, glazed brown with visible bite-size pale cooked chicken, a few scallion slivers. No bell peppers, red vegetables, rice or other proteins.
- `carta-tallarin-res.webp` — One oval white plate of wok-fried wheat noodles tossed with clearly visible small pieces of cooked beef. No bell peppers, red vegetables, rice or other meat.
- `familia-3-b.webp` — Four distinct dishes on separate white plates, family banquet for 3: golden wok wheat noodles tossed with small pieces of chicken, chicken stir-fried in smooth dusky reddish tamarind glaze without fruit or vegetables, a white platter of chicken fried rice, and small stack of thin fried wantons. Every dish visible. Only those 4 dishes, no fifth plate, soup, cutlery or cups.

### Grupo 8

Use case: ads-marketing. Single landscape 3:2 commercial food photograph, realistic Peruvian chifa food. Use reference for warm natural soft light, close 3/4 perspective, white ceramic and dark wood only, never borrow recipe. keep identifiable foods and all plates in frame, realistic serving sizes, colors natural. No text, graphics, watermarks or hands. Serve

- `carta-langostino-champinon.webp` — a white oval plate of wok-sautéed pink shelled shrimp and sliced button mushrooms in a very light savory glaze. Main only; no rice or other food.
- `carta-plancha-pollo.webp` — sizzling Peruvian chifa chicken a la plancha, lightly browned boneless chicken pieces in a savory glossy sauce on a dark cast-iron serving dish, on walnut table. Main alone without side.
- `carta-tortilla-chancho.webp` — a plain golden chifa-style egg omelette with cubes of reddish-edged Cantonese roast pork visible through the golden egg, served on white ceramic, no rice, cheese or extra sides.
- `carta-tortilla-pato.webp` — a plain golden chifa-style egg omelette with recognizable mahogany-edged roast duck bites visible through egg, served whole on white ceramic, no rice, cheese or extra sides.
- `carta-tortilla-pollo.webp` — a plain golden chifa-style egg omelette with small visible pieces of boneless chicken, served whole on white ceramic, no rice, no greens, cheese or extra sides.
- `familia-3-a.webp` — a Chinese Peruvian banquet for three on dark wood, framed a bit wider or from higher 45-degree view so there are exactly four distinct white serving plates fully visible: sliced crisp Chijaukay chicken with dark brown savory sauce, roast pork chunks with pineapple lightly glazed sweet-and-sour, chicken chaufa with distinct loose grains, and a small plate of thin fried wantons. No bowls of soup or other foods.

### Grupo 9

Use case: ads-marketing. One horizontal 3:2 photoreal commercial food photograph of a restaurant serving for a Peruvian chifa. Match the attached style reference for warm natural light, close three-quarter perspective, soft-background dark wood, and simple white ceramic. Use the attachment's composition and lighting as style only, not its dish or color of sauce. Realistic proportions and plating, selected food fully in frame, subtle natural tones, texturally sharp, no logo, text, watermark, hands, or extra ingredients. For a side of chaufa, show a small compact unmolded portion of clearly separate fried grains with some scallion and no chicken pieces. The requested serving is

- `menu-03.webp` — one personal menu Pollo con piña with portion of chaufa. Distinct pieces of chicken and chunks of pineapple under a light golden sweet and sour glaze, served next to the small molded rice portion; no other inclusions in frame.
- `menu-05.webp` — one personal menu Pollo tipakay with portion of chaufa. Golden crisp battered chicken pieces lightly glazed in red orange sweet and sour sauce and a side of molded chaufa, with no diced pineapple, pimientos, other fruit or unrelated food.
- `menu-12.webp` — one personal menu Alitas fritas with a portion of chaufa. Crisply fried golden chicken wings beside molded chaufa on one white plate. No extra sides.
- `menu-15.webp` — one personal menu Costilla asada with a portion of chaufa. Several real roast pork ribs with mahogany lacquered edge beside the molded rice. No other meat, no extra sides.
- `menu-34.webp` — one personal menu Tortilla con pollo. A simple chifa-style golden egg omelette with small chicken pieces, served on a white plate with a small mound of chaufa. No cheese, herbs or unrelated sides.
- `menu-37.webp` — one personal menu Langostinos con verduras. Pink cooked peeled prawns with recognizable mixed wok vegetables in a light glossy sauce, alongside a small molded serving of chaufa. No other meat.
- `menu-38.webp` — one personal menu Pescado frito. A golden tender fried white fish fillet with a small molded mound of chaufa, white ceramic. No other ingredients, boiled potatoes or greens.
- `menu-49.webp` — one personal menu Chaufa con pollo. Separate dry wok-fried rice grains, a modest amount of small cooked chicken pieces, some egg and scallion, a modest portion on a white plate with a small side white dish of thin golden fried wantons representing one starter choice. No other protein or food.
- `menu-51.webp` — one personal menu Chaufa con chancho. Separate dry wok-fried rice grains with visible reddish-edged roast pork cubes and modest flecks of egg and scallion on white plate, small side dish of thin fried wantons representing one starter choice. No other meat or food.
