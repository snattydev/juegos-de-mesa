"use strict";

/**
 * Después de las doce — mazo de cartas.
 * Carga los datos en window.DESPUES_DATA para que el juego abra desde disco,
 * sin fetch ni módulos.
 *
 * Estructura por carta: [intensity, type, audience, text]
 *   intensity: previa | caliente | sin-filtro
 *   type:      verdad | reto | deseo
 *   audience:  solo (pareja) | grupo | ambos
 *
 * Reparto: 216 cartas = 72 por intensidad = 24 por tipo = 8 por audiencia
 * en cada combinación (intensidad, tipo).
 *
 * Convención de idioma: "la otra persona" en solo (sin asumir género),
 * "alguien del grupo" en grupo (sin nombres fijos), y en ambos frases que
 * funcionen en las dos situaciones sin mandar a elegir a nadie.
 */

(function () {
  var INTENSITIES = {
    previa: { label: "Previa", tagline: "Tensión y química" },
    caliente: { label: "Caliente", tagline: "Contacto y confesiones" },
    "sin-filtro": { label: "Sin filtro", tagline: "Para animarse" }
  };

  var TYPES = {
    verdad: { label: "Verdad", color: "#E0604F" },
    reto: { label: "Reto", color: "#C9A15A" },
    deseo: { label: "Deseo", color: "#C4728F" }
  };

  var AUDIENCES = {
    solo: { label: "Pareja" },
    grupo: { label: "Grupo" },
    ambos: { label: "Ambos" }
  };

  // [intensity, type, audience, text]
  var rows = [
    // ─────────────────────────────── PREVIA ───────────────────────────────
    // Verdad · solo
    ["previa", "verdad", "solo", "¿Qué fue lo primero que te llamó la atención de mí, antes de que habláramos?"],
    ["previa", "verdad", "solo", "¿En qué momento te diste cuenta de que esto te gustaba de verdad?"],
    ["previa", "verdad", "solo", "¿Qué gesto mío te desarma, aunque no lo digas en voz alta?"],
    ["previa", "verdad", "solo", "¿Qué recuerdo de los dos te saca una sonrisa sin querer?"],
    ["previa", "verdad", "solo", "¿Qué te da más nervios: mi mirada o mi forma de hablarte?"],
    ["previa", "verdad", "solo", "¿Qué parte de mi forma de ser te parece más atractiva?"],
    ["previa", "verdad", "solo", "¿Qué piropo mío te acordás todavía?"],
    ["previa", "verdad", "solo", "¿Qué plan sencillo te gustaría repetir conmigo tal cual?"],

    // Verdad · grupo
    ["previa", "verdad", "grupo", "Contale al grupo en qué te fijás primero cuando alguien te gusta."],
    ["previa", "verdad", "grupo", "Contale al grupo cuál fue tu mejor chamuyo y cómo terminó."],
    ["previa", "verdad", "grupo", "Confesale al grupo la vez que te declaraste y salió todo mal."],
    ["previa", "verdad", "grupo", "Decile al grupo qué tipo de mirada te acelera el pulso."],
    ["previa", "verdad", "grupo", "Contale al grupo el piropo más raro que te dijeron."],
    ["previa", "verdad", "grupo", "Confesá delante del grupo si te enamoraste alguna vez de una amistad."],
    ["previa", "verdad", "grupo", "Decile al grupo qué detalle de otra persona te hace dar vuelta la cabeza."],
    ["previa", "verdad", "grupo", "Contale al grupo qué secreto tenés para caer bien en una juntada."],

    // Verdad · ambos
    ["previa", "verdad", "ambos", "¿Qué te resulta más atractivo: la mirada, la voz o las manos?"],
    ["previa", "verdad", "ambos", "¿Cuándo fue la última vez que sentiste mariposas en la panza?"],
    ["previa", "verdad", "ambos", "¿Cómo sería tu primera cita ideal?"],
    ["previa", "verdad", "ambos", "¿Te gusta más provocar o que te provoquen?"],
    ["previa", "verdad", "ambos", "¿Qué aroma te trae el recuerdo de alguien que te gustó?"],
    ["previa", "verdad", "ambos", "¿Qué es para vos la química entre dos personas?"],
    ["previa", "verdad", "ambos", "¿Qué cumplido te acordás más que cualquier otro?"],
    ["previa", "verdad", "ambos", "¿Qué te da más vergüenza: que te miren fijo o que te halaguen en voz alta?"],

    // Reto · solo
    ["previa", "reto", "solo", "Mirá a la otra persona a los ojos treinta segundos y decile qué te provoca su mirada."],
    ["previa", "reto", "solo", "Contale a la otra persona lo primero que pensaste cuando la viste por primera vez."],
    ["previa", "reto", "solo", "Abrazá a la otra persona y sostené el abrazo un rato largo, sin apuro."],
    ["previa", "reto", "solo", "Decile a la otra persona qué es lo que más te gusta de su risa."],
    ["previa", "reto", "solo", "Tomale la mano a la otra persona y contale un recuerdo lindo de los dos."],
    ["previa", "reto", "solo", "Susurrale a la otra persona el cumplido que nunca te animaste a darle."],
    ["previa", "reto", "solo", "Hacé reír a la otra persona con una sola frase, sin hablar de este juego."],
    ["previa", "reto", "solo", "Dale un beso en la mejilla a la otra persona y decile por qué te gusta tenerla cerca."],

    // Reto · grupo
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y decile qué es lo que más te gusta de su forma de ser."],
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y contale el primer recuerdo que tenés de esa persona."],
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y contale en qué momento te cayó mejor."],
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y sostené su mirada hasta que uno de los dos se ría."],
    ["previa", "reto", "grupo", "Contale al grupo cuál es el piropo más ridículo que te gustaría recibir."],
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y decile qué canción le dedicarías."],
    ["previa", "reto", "grupo", "Mostrale al grupo cómo es tu cara cuando alguien te gusta de verdad."],
    ["previa", "reto", "grupo", "Elegí a alguien del grupo y contale una anécdota de chamuyo que te salió bien."],

    // Reto · ambos
    ["previa", "reto", "ambos", "Contá cuál fue el último sueño en el que alguien te gustó."],
    ["previa", "reto", "ambos", "Decí en voz alta cuál es tu mayor talento para seducir."],
    ["previa", "reto", "ambos", "Contá una anécdota de chamuyo en la que hayas quedado en evidencia."],
    ["previa", "reto", "ambos", "Describí con mímica cómo te ponés cuando alguien te gusta."],
    ["previa", "reto", "ambos", "Decile un cumplido a quien tengas cerca, mirándolo a los ojos."],
    ["previa", "reto", "ambos", "Contá qué es lo primero que mirás cuando entrás a un lugar lleno de gente."],
    ["previa", "reto", "ambos", "Confesá qué te hace sonreír solo cuando te acordás de alguien."],
    ["previa", "reto", "ambos", "Decí qué gesto tuyo creés que conquista más rápido."],

    // Deseo · solo
    ["previa", "deseo", "solo", "Pedile a la otra persona que te cuente cuándo se muere de ganas de besarte."],
    ["previa", "deseo", "solo", "Contale a la otra persona qué plan te gustaría hacer con ella este fin de semana."],
    ["previa", "deseo", "solo", "Pedile a la otra persona que te describa cómo sería su cita perfecta con vos."],
    ["previa", "deseo", "solo", "Decile a la otra persona qué canción te gustaría bailar pegados."],
    ["previa", "deseo", "solo", "Pedile a la otra persona que te cuente qué fue lo que la conquistó la primera vez."],
    ["previa", "deseo", "solo", "Contale a la otra persona qué te gustaría que haga para conquistarte de nuevo."],
    ["previa", "deseo", "solo", "Pedile a la otra persona que te cuente un secreto chiquito que nadie más sepa."],
    ["previa", "deseo", "solo", "Decile a la otra persona adónde te gustaría escaparte una noche con ella."],

    // Deseo · grupo
    ["previa", "deseo", "grupo", "Elegí a alguien del grupo y preguntale qué es lo primero que piensa cuando te ve."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te pregunte algo que nunca se animó a preguntarte."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué plan le gustaría armar con alguien que le guste."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te describa cómo se imagina una cita ideal."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué detalle le conquistó la última vez."],
    ["previa", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te diga qué le gustaría saber de vos."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué salida le gustaría que le propongan."],
    ["previa", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué secreto tuyo le gustaría conocer."],

    // Deseo · ambos
    ["previa", "deseo", "ambos", "¿Qué pregunta íntima te gustaría que te hagan esta noche?"],
    ["previa", "deseo", "ambos", "¿Qué te gustaría que te susurren ahora mismo, en voz baja?"],
    ["previa", "deseo", "ambos", "¿Qué deseo chiquito te gustaría cumplir antes de que termine la noche?"],
    ["previa", "deseo", "ambos", "¿Qué gesto te hace sentir deseado o deseada?"],
    ["previa", "deseo", "ambos", "¿Qué te gustaría que alguien note de vos sin que lo tengas que decir?"],
    ["previa", "deseo", "ambos", "¿Qué plan te gustaría que te propongan sin pensarlo dos veces?"],
    ["previa", "deseo", "ambos", "¿Qué palabra te gustaría escuchar más seguido?"],
    ["previa", "deseo", "ambos", "¿Qué te gustaría que pase en los próximos diez minutos?"],

    // ─────────────────────────────── CALIENTE ───────────────────────────────
    // Verdad · solo
    ["caliente", "verdad", "solo", "¿En qué lugar de mi cuerpo te dan ganas de empezar a besarme hoy?"],
    ["caliente", "verdad", "solo", "¿Qué caricia mía te calienta al instante aunque quieras disimular?"],
    ["caliente", "verdad", "solo", "¿En qué parte de la casa te gustaría sorprenderme cuando estemos solos?"],
    ["caliente", "verdad", "solo", "¿Cuál fue el momento en que más ganas tuviste de llevarme directo a la cama?"],
    ["caliente", "verdad", "solo", "¿Qué te imaginás haciendo conmigo ni bien termine esta partida?"],
    ["caliente", "verdad", "solo", "¿Qué parte de tu cuerpo querés que explore con más calma esta noche?"],
    ["caliente", "verdad", "solo", "¿Cuándo fue la última vez que te prendiste pensando en mí durante el día?"],
    ["caliente", "verdad", "solo", "¿Qué me harías ahora mismo si nadie pudiera interrumpirnos?"],

    // Verdad · grupo
    ["caliente", "verdad", "grupo", "Contale al grupo qué fue lo más caliente que hiciste en un lugar público."],
    ["caliente", "verdad", "grupo", "Decile al grupo dónde te encanta que te agarren y te besen de golpe."],
    ["caliente", "verdad", "grupo", "Confesale al grupo un secreto tuyo en la cama que nadie de acá sabe."],
    ["caliente", "verdad", "grupo", "Contale al grupo qué fue lo más atrevido que te pasó en una previa o fiesta."],
    ["caliente", "verdad", "grupo", "Confesá delante del grupo si alguna vez tuviste tensión sexual con alguien prohibido."],
    ["caliente", "verdad", "grupo", "Decile al grupo qué es lo primero que te prende de alguien en la cama."],
    ["caliente", "verdad", "grupo", "Contale al grupo cuál fue el mensaje o audio más caliente que mandaste."],
    ["caliente", "verdad", "grupo", "Confesale al grupo qué fantasía te daría calor contar en voz alta."],

    // Verdad · ambos
    ["caliente", "verdad", "ambos", "¿Qué te prende más: un beso lento en el cuello o un agarre firme de la cintura?"],
    ["caliente", "verdad", "ambos", "¿Qué palabra o tono de voz te eriza la piel en la intimidad?"],
    ["caliente", "verdad", "ambos", "¿Qué te gusta hacer primero apenas se apagan las luces?"],
    ["caliente", "verdad", "ambos", "¿Cuál fue la vez que tuviste a alguien tan cerca que no te aguantaste las ganas?"],
    ["caliente", "verdad", "ambos", "¿Preferís ir lento y con suspenso o arrancar directo con todo?"],
    ["caliente", "verdad", "ambos", "¿Cuál es tu zona más sensible cuando te besan sin apuro?"],
    ["caliente", "verdad", "ambos", "¿Qué detalle en la intimidad te vuelve loco o loca al segundo?"],
    ["caliente", "verdad", "ambos", "¿Qué confesión caliente te animarías a soltar hoy sin arrepentirte?"],

    // Reto · solo
    ["caliente", "reto", "solo", "Dale un beso lento en el cuello a la otra persona, con su permiso, hasta que se le erice la piel."],
    ["caliente", "reto", "solo", "Sentate sobre las piernas de la otra persona, con permiso, y quedate ahí una carta entera."],
    ["caliente", "reto", "solo", "Dale un beso de cinco segundos a la otra persona, con permiso, sin soltarle la cintura."],
    ["caliente", "reto", "solo", "Recorré con un dedo toda la espalda de la otra persona por abajo o arriba de la ropa, con permiso."],
    ["caliente", "reto", "solo", "Mordé suavemente el labio inferior de la otra persona, si te da permiso."],
    ["caliente", "reto", "solo", "Abrazá a la otra persona por detrás, acercate al cuello y decile al oído qué te calienta de ella."],
    ["caliente", "reto", "solo", "Beso en la clavícula y soplo suave en el mismo lugar, con permiso."],
    ["caliente", "reto", "solo", "Acariciale el muslo a la otra persona, con permiso, mientras sostenés la mirada diez segundos."],

    // Reto · grupo
    ["caliente", "reto", "grupo", "Contale al grupo cuál fue el mejor encuentro íntimo que tuviste sin dar nombres."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y dale un beso suave en el cuello, si te da permiso."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y sostené su mirada mientras le decís qué te enciende de esa persona."],
    ["caliente", "reto", "grupo", "Contale al grupo un truco tuyo para calentar el ambiente en cinco minutos."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y susurrale al oído algo atrevido que nadie más escuche."],
    ["caliente", "reto", "grupo", "Mostrale al grupo en tu propia mano o brazo cómo te gusta que te acaricien."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y dale un masaje lento en la nuca durante veinte segundos, con permiso."],
    ["caliente", "reto", "grupo", "Dejá que alguien del grupo te haga una pregunta caliente de Verdad, sin pasarla."],

    // Reto · ambos
    ["caliente", "reto", "ambos", "Acercate a quien tengas cerca y apoyá tu pierna pegada a la suya hasta la próxima carta."],
    ["caliente", "reto", "ambos", "Acariciale despacio la nuca a quien tengas cerca, con su permiso."],
    ["caliente", "reto", "ambos", "Decile bajito a quien tengas cerca qué harías si se quedaran solos veinte minutos."],
    ["caliente", "reto", "ambos", "Agarrá de la cintura a quien tengas cerca y atraelo un paso hacia vos, con permiso."],
    ["caliente", "reto", "ambos", "Recorré con tus dedos el antebrazo y la muñeca de quien tengas cerca, mirándolo fijo."],
    ["caliente", "reto", "ambos", "Contá una fantasía breve que te dé ganas de cumplir, sin detalles gráficos."],
    ["caliente", "reto", "ambos", "Apoyá tus labios cerca del oído de quien tengas cerca y decile algo picante."],
    ["caliente", "reto", "ambos", "Describí en voz baja dónde te gustaría recibir un beso largo ahora mismo."],

    // Deseo · solo
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te bese donde más te vuelve loco o loca, con permiso."],
    ["caliente", "deseo", "solo", "Decile a la otra persona qué prenda te gustaría sacarle primero esta noche."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te agarre de la cintura y te acerque sin decir nada."],
    ["caliente", "deseo", "solo", "Preguntale a la otra persona qué fantasía todavía no se animó a pedirte en la cama."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te bese el cuello despacio durante diez segundos."],
    ["caliente", "deseo", "solo", "Decile a la otra persona qué te gustaría que te haga apenas apaguen las luces."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te describa cómo sería una noche sin freno entre ustedes."],
    ["caliente", "deseo", "solo", "Preguntale a la otra persona dónde imagina el próximo beso largo cuando salgan de acá."],

    // Deseo · grupo
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te cuente su fantasía más atrevida."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te diga qué parte del cuerpo le encanta que le besen."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te cuente un beso que todavía recuerda con calor."],
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y preguntale qué haría si terminaran solos esta noche."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te confiese qué le prende más de otra persona presente."],
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y pedile un beso suave en el hombro o cuello, con su permiso."],
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te describa cómo empieza una buena noche en la cama."],
    ["caliente", "deseo", "grupo", "Preguntale a alguien del grupo qué reto de esta ronda se quedó con ganas de cumplir."],

    // Deseo · ambos
    ["caliente", "deseo", "ambos", "¿Qué caricia caliente te gustaría recibir en este preciso momento, con permiso?"],
    ["caliente", "deseo", "ambos", "¿Qué prenda o accesorio te gustaría ver desaparecer en los próximos minutos?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te diga qué es lo que más lo calienta de vos."],
    ["caliente", "deseo", "ambos", "¿En qué parte de tu cuerpo querés sentir unos labios antes de que termine el juego?"],
    ["caliente", "deseo", "ambos", "¿Qué te gustaría que pase esta noche si nadie mira el reloj?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te confiese qué parte tuya miró más veces hoy."],
    ["caliente", "deseo", "ambos", "¿Qué juego o propuesta picante te gustaría estrenar hoy con alguien?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te bese la mano o el cuello donde prefiera, con permiso."],

    // ─────────────────────────────── SIN FILTRO ───────────────────────────────
    // Verdad · solo
    ["sin-filtro", "verdad", "solo", "¿Cuál es la fantasía conmigo que más veces te imaginaste y nunca me contaste?"],
    ["sin-filtro", "verdad", "solo", "¿Qué te gustaría probar conmigo en la cama que todavía no nos animamos?"],
    ["sin-filtro", "verdad", "solo", "¿Dónde te gustaría que te bese o muerda suave para hacerte perder el control?"],
    ["sin-filtro", "verdad", "solo", "¿Qué te gusta que te diga al oído mientras estamos en lo mejor de la noche?"],
    ["sin-filtro", "verdad", "solo", "¿Cuál fue la vez que estuvimos más cerca de no aguantar ni llegar al cuarto?"],
    ["sin-filtro", "verdad", "solo", "¿Qué es lo más zarpado que querés hacerme esta noche si no hay límites?"],
    ["sin-filtro", "verdad", "solo", "¿Qué parte mía te obsesiona tocar cuando estamos a solas?"],
    ["sin-filtro", "verdad", "solo", "¿Cómo arrancaría nuestra noche ideal apenas cerremos la puerta?"],

    // Verdad · grupo
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo tu mayor fantasía que jamás contaste en ninguna mesa."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo lo más zarpado que hiciste con alguien sin que nadie se enterara."],
    ["sin-filtro", "verdad", "grupo", "Confesá delante del grupo si estuviste con alguien en un lugar prohibido o arriesgado."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo el momento más caliente que viviste y todavía te sube la temperatura."],
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo quién de acá te genera más tentación esta noche."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo qué fue lo más atrevido que te pidieron en la intimidad y dijiste que sí."],
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo si alguna vez te grabaste o mandaste fotos subidas de tono."],
    ["sin-filtro", "verdad", "grupo", "Decile al grupo qué límite pensabas que no ibas a cruzar nunca y ya probaste."],

    // Verdad · ambos
    ["sin-filtro", "verdad", "ambos", "¿Qué es lo más zarpado que harías si esta noche vale todo entre personas que consienten?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué frase sucia pero elegante te desarma al segundo si te la dicen bajito?"],
    ["sin-filtro", "verdad", "ambos", "¿Cuál es tu fantasía preferida cuando querés subir la apuesta en la cama?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué te gustaría animarte a probar esta noche por primera vez?"],
    ["sin-filtro", "verdad", "ambos", "¿Dónde te tienen que besar o acariciar para que pierdas totalmente el control?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué te calienta tanto que te cuesta decirlo sin ponerte colorado?"],
    ["sin-filtro", "verdad", "ambos", "¿Cuál fue el pensamiento más caliente que tuviste hoy antes de sentarte a jugar?"],
    ["sin-filtro", "verdad", "ambos", "¿Preferís mandar vos en la cama, entregarte por completo o turnarse?"],

    // Reto · solo
    ["sin-filtro", "reto", "solo", "Beso profundo de diez segundos con la otra persona, con permiso y sin soltarle la cintura."],
    ["sin-filtro", "reto", "solo", "Sacate o sacale una prenda a la otra persona, con su permiso, mirándola fijo."],
    ["sin-filtro", "reto", "solo", "Sentate sobre las piernas de la otra persona, con permiso, y besale el cuello sin apuro."],
    ["sin-filtro", "reto", "solo", "Recorré con besos suaves desde la mandíbula hasta la clavícula de la otra persona, con permiso."],
    ["sin-filtro", "reto", "solo", "Tomá la mano de la otra persona y ponela sobre la parte de tu cuerpo donde más te guste que te toque, con permiso."],
    ["sin-filtro", "reto", "solo", "Cerrá los ojos quince segundos y dejá que la otra persona te bese o acaricie donde quiera, con permiso."],
    ["sin-filtro", "reto", "solo", "Mordé suave el lóbulo de la oreja o el cuello de la otra persona, con permiso."],
    ["sin-filtro", "reto", "solo", "Pegá tu cuerpo al de la otra persona veinte segundos y decile sin filtro qué querés hacer después."],

    // Reto · grupo
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y dale un beso de cinco segundos donde ambos acuerden, con permiso."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y sacate una prenda o accesorio mirándolo fijo, con consentimiento de la mesa."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo, sentate en sus piernas diez segundos, con su permiso."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y besale debajo de la oreja o el cuello, si te da permiso."],
    ["sin-filtro", "reto", "grupo", "Mostrá sobre el brazo o cuello de alguien del grupo cómo te gusta que te besen, con su permiso."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y dejá que te dé un beso donde él o ella elija, con tu permiso."],
    ["sin-filtro", "reto", "grupo", "Contale al grupo sin rodeos cuál es tu mayor pecado de deseo y qué repetirías hoy."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y decile en voz baja exactamente qué te gustaría hacerle a solas."],

    // Reto · ambos
    ["sin-filtro", "reto", "ambos", "Dale un beso lento debajo de la oreja a quien tengas cerca, con su permiso."],
    ["sin-filtro", "reto", "ambos", "Cerrá los ojos diez segundos y dejate acariciar la nuca o la espalda por quien tengas cerca, con permiso."],
    ["sin-filtro", "reto", "ambos", "Mordé suave el hombro o la mano de quien tengas cerca, si te da permiso."],
    ["sin-filtro", "reto", "ambos", "Decile en voz bien baja a quien tengas cerca qué prenda le sacarías primero y por qué."],
    ["sin-filtro", "reto", "ambos", "Agarrá la mano de quien tengas cerca y guiala por tu cuello o cintura, con su permiso."],
    ["sin-filtro", "reto", "ambos", "Beso intenso de cinco segundos con quien tengas cerca, si ambos quieren."],
    ["sin-filtro", "reto", "ambos", "Susurrale sin filtro a quien tengas cerca cómo te gustaría terminar esta noche."],
    ["sin-filtro", "reto", "ambos", "Dejá que quien tengas cerca te haga una marca suave de labios o te bese el cuello, con permiso."],

    // Deseo · solo
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te cuente paso a paso cómo te quiere seducir hoy."],
    ["sin-filtro", "deseo", "solo", "Decile exactamente qué te gustaría que te haga esta noche, sin ahorrarte palabras."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te saque una prenda de forma lenta, con permiso."],
    ["sin-filtro", "deseo", "solo", "Preguntale a la otra persona qué es lo más salvaje que quiere probar con vos."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te bese donde más ganas tenga ahora mismo."],
    ["sin-filtro", "deseo", "solo", "Decile cuál es el deseo más zarpado que querés cumplir con ella antes de dormir."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te guíe la mano adonde quiera sentirte."],
    ["sin-filtro", "deseo", "solo", "Preguntale dónde te tocaría primero apenas apaguen las luces y queden solos."],

    // Deseo · grupo
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y preguntale cuál es su fantasía más oscura o prohibida."],
    ["sin-filtro", "deseo", "grupo", "Pedile a alguien del grupo que te dé un beso donde más le guste darlos, con permiso de ambos."],
    ["sin-filtro", "deseo", "grupo", "Preguntale a alguien del grupo qué pasaría si esta noche apagan todas las luces diez minutos."],
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te confiese quién de acá lo tienta más ahora."],
    ["sin-filtro", "deseo", "grupo", "Pedile a alguien del grupo que te diga qué sería capaz de hacer si la mesa promete silencio total."],
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te recorra el cuello con los labios cinco segundos, con permiso."],
    ["sin-filtro", "deseo", "grupo", "Preguntale a alguien del grupo qué límite cruzaría hoy con la persona indicada."],
    ["sin-filtro", "deseo", "grupo", "Pedile a alguien del grupo que te diga sin filtro qué te haría si nadie estuviera mirando."],

    // Deseo · ambos
    ["sin-filtro", "deseo", "ambos", "¿Qué deseo sin filtro querés cumplir antes de que amanezca?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te bese lento donde elija, con permiso de los dos."],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría que te susurren o te hagan ahora para hacerte perder la cabeza?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te diga lo más zarpado que haría con vos a solas."],
    ["sin-filtro", "deseo", "ambos", "¿Qué fantasía te animás a poner sobre la mesa hoy para ver quién se suma?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te desabroche o te quite algo, con tu permiso."],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría que te hagan en la cama sin que tengas que pedirlo dos veces?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te mire fijo y te diga qué parte tuya desea esta noche."]
  ];

  var counters = {};
  var cards = rows.map(function (row) {
    var key = row[0] + ":" + row[1] + ":" + row[2];
    counters[key] = (counters[key] || 0) + 1;
    return {
      id: key.replace(/:/g, "-") + "-" + counters[key],
      intensity: row[0],
      type: row[1],
      audience: row[2],
      text: row[3]
    };
  });

  // La carta final cierra la partida, así que tiene que hablarle al modo que
  // se está jugando: en pareja no se puede "elegir a alguien del grupo".
  var finalCards = {
    previa: {
      intensity: "previa",
      solo: "Acérquense y dense el beso que da comienzo a todo.",
      grupo: "Que cada uno elija a alguien del grupo y cierre la previa con un abrazo largo."
    },
    caliente: {
      intensity: "caliente",
      solo: "Beso largo en el cuello y después en la boca, sin apuro.",
      grupo: "Elegí a alguien del grupo y compartan un beso largo, con permiso, como si nadie más estuviera mirando."
    },
    "sin-filtro": {
      intensity: "sin-filtro",
      solo: "Sin apuro y sin testigos, cumplan el deseo más caliente que se prometieron esta noche.",
      grupo: "Última ronda sin filtro: cada quien elige una prenda que se saca o un beso pendiente para cumplir con permiso."
    }
  };

  window.DESPUES_DATA = {
    intensities: INTENSITIES,
    types: TYPES,
    audiences: AUDIENCES,
    cards: cards,
    finalCards: finalCards
  };
})();
