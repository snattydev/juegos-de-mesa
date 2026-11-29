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
    ["caliente", "verdad", "solo", "¿Cuál fue el momento en que más ganas tuviste de acercarte a mí?"],
    ["caliente", "verdad", "solo", "¿Qué caricia mía te cuesta más disimular que te gusta?"],
    ["caliente", "verdad", "solo", "¿Dónde te gustaría que te bese cuando termine la partida?"],
    ["caliente", "verdad", "solo", "¿Qué te pasa por la cabeza cuando me quedo en silencio mirándote?"],
    ["caliente", "verdad", "solo", "¿Qué confesión te guardaste y te gustaría soltar ahora?"],
    ["caliente", "verdad", "solo", "¿Qué es lo que más te atrae de mi forma de acercarme?"],
    ["caliente", "verdad", "solo", "¿Cuándo fue la última vez que pensaste en mí y te distrajiste?"],
    ["caliente", "verdad", "solo", "¿Qué te gustaría que te diga bajito al oído que nunca te dije?"],

    // Verdad · grupo
    ["caliente", "verdad", "grupo", "Contale al grupo cuál es la cosa más atrevida que le dijiste a alguien en la cara."],
    ["caliente", "verdad", "grupo", "Decile al grupo dónde te encantaría que te sorprenda un beso."],
    ["caliente", "verdad", "grupo", "Confesale al grupo qué te da pudor contar delante de todos."],
    ["caliente", "verdad", "grupo", "Contale al grupo qué hiciste para llamar la atención de alguien."],
    ["caliente", "verdad", "grupo", "Confesá delante del grupo si te gustó alguien que no correspondía."],
    ["caliente", "verdad", "grupo", "Decile al grupo qué detalle de una persona te desarma al instante."],
    ["caliente", "verdad", "grupo", "Contale al grupo cuál fue el mensaje más atrevido que mandaste."],
    ["caliente", "verdad", "grupo", "Confesale al grupo qué secreto de tu vida romántica nunca contaste en una mesa así."],

    // Verdad · ambos
    ["caliente", "verdad", "ambos", "¿Qué te parece más intenso: el beso o el segundo antes?"],
    ["caliente", "verdad", "ambos", "¿Qué palabra te eriza la piel si te la dicen bajito?"],
    ["caliente", "verdad", "ambos", "¿Qué es lo primero que te dan ganas de hacer cuando apagan la luz?"],
    ["caliente", "verdad", "ambos", "¿Cuándo estuviste tan cerca de alguien que te faltó el aire?"],
    ["caliente", "verdad", "ambos", "¿Te gusta más ir despacio o que vayan al grano?"],
    ["caliente", "verdad", "ambos", "¿Qué parte de tu cuerpo se te eriza más fácil?"],
    ["caliente", "verdad", "ambos", "¿Qué te resulta irresistible en alguien que te atrae?"],
    ["caliente", "verdad", "ambos", "¿Qué confesión te gustaría hacer esta noche sin arrepentirte?"],

    // Reto · solo
    ["caliente", "reto", "solo", "Dale un beso lento en la mejilla a la otra persona y quedate cerca un segundo más."],
    ["caliente", "reto", "solo", "Tomá la mano de la otra persona y acariciale la palma con el pulgar."],
    ["caliente", "reto", "solo", "Apoyá tu frente contra la de la otra persona y respiren juntos tres veces."],
    ["caliente", "reto", "solo", "Abrazá a la otra persona por la espalda y decile qué te gusta de tenerla así."],
    ["caliente", "reto", "solo", "Dale un beso suave en el cuello a la otra persona, si te da permiso."],
    ["caliente", "reto", "solo", "Sentate más cerca de la otra persona y decile al oído lo que te provoca."],
    ["caliente", "reto", "solo", "Sostené la mirada de la otra persona y decile en voz baja qué te gustaría que pase después."],
    ["caliente", "reto", "solo", "Acariciale el hombro a la otra persona y contale cómo te sentís ahora."],

    // Reto · grupo
    ["caliente", "reto", "grupo", "Contale al grupo cuál fue el beso que más te sorprendió en tu vida."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y dale un abrazo de diez segundos, sin apuro."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y sostené su mirada mientras le contás qué te atrae de esa persona."],
    ["caliente", "reto", "grupo", "Contale al grupo qué te conquista en los primeros cinco minutos con alguien."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y decile, bajito, qué te gustaría que pase entre ustedes."],
    ["caliente", "reto", "grupo", "Mostrale al grupo cómo se te nota en la cara que alguien te está gustando."],
    ["caliente", "reto", "grupo", "Elegí a alguien del grupo y dale un beso en la mano, como en las películas."],
    ["caliente", "reto", "grupo", "Confesale al grupo un deseo romántico que nunca dijiste en voz alta."],

    // Reto · ambos
    ["caliente", "reto", "ambos", "Entrelazá tus dedos con los de quien tengas cerca y quedate así hasta la próxima carta."],
    ["caliente", "reto", "ambos", "Apoyá tu hombro contra el de quien tengas cerca y quedate así una carta entera."],
    ["caliente", "reto", "ambos", "Decile bajito a quien tengas cerca qué fue lo que más te gustó de la noche."],
    ["caliente", "reto", "ambos", "Decile a quien tengas cerca qué es lo que más te atrae de su forma de ser, sin pensar demasiado."],
    ["caliente", "reto", "ambos", "Acariciá el brazo de quien tengas cerca y contale qué te da ternura de esa persona."],
    ["caliente", "reto", "ambos", "Contá qué mirada de esta noche te quedó dando vueltas."],
    ["caliente", "reto", "ambos", "Apoyá tu cabeza en el hombro de quien tengas cerca y contale qué te relaja de esa persona."],
    ["caliente", "reto", "ambos", "Describí en voz baja el beso que te gustaría dar esta noche."],

    // Deseo · solo
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te bese donde más le gusta que la besen."],
    ["caliente", "deseo", "solo", "Decile a la otra persona qué te gustaría que haga cuando estén solos."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te diga qué le provoca de vos."],
    ["caliente", "deseo", "solo", "Preguntale a la otra persona qué deseo todavía no se animó a pedirte."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te abrace y no te suelte hasta la próxima carta."],
    ["caliente", "deseo", "solo", "Decile a la otra persona qué plan te gustaría que improvisen esta noche."],
    ["caliente", "deseo", "solo", "Pedile a la otra persona que te cuente qué haría para que la noche salga redonda."],
    ["caliente", "deseo", "solo", "Preguntale a la otra persona en qué lugar de la casa imagina el próximo beso largo."],

    // Deseo · grupo
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te cuente qué beso le gustaría dar sin apuro."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué caricia le gustaría recibir y de quién."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te describa una cita que le gustaría tener."],
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y preguntale qué haría si la noche se estira."],
    ["caliente", "deseo", "grupo", "Pedile a alguien del grupo que te cuente qué momento romántico le gustaría vivir."],
    ["caliente", "deseo", "grupo", "Preguntale a alguien del grupo dónde le gustaría que lo besen."],
    ["caliente", "deseo", "grupo", "Elegí a alguien del grupo y pedile que te diga qué piensa de vos en una sola palabra."],
    ["caliente", "deseo", "grupo", "Preguntale a alguien del grupo qué invitación aceptaría sin pensarlo."],

    // Deseo · ambos
    ["caliente", "deseo", "ambos", "¿Qué te gustaría que te hagan en este momento, con tu permiso?"],
    ["caliente", "deseo", "ambos", "¿Qué pregunta atrevida te gustaría que te hagan?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te cuente qué es lo primero que le gustó de vos."],
    ["caliente", "deseo", "ambos", "¿Qué caricia te gustaría recibir ahora mismo?"],
    ["caliente", "deseo", "ambos", "¿Qué te gustaría que pase antes de que termine la noche?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te cuente un deseo que tiene con vos."],
    ["caliente", "deseo", "ambos", "¿Qué te gustaría pedir sin quedarte con las ganas?"],
    ["caliente", "deseo", "ambos", "Pedile a quien tengas cerca que te diga qué es lo que más le gusta de tu forma de mirar."],

    // ─────────────────────────────── SIN FILTRO ───────────────────────────────
    // Verdad · solo
    ["sin-filtro", "verdad", "solo", "¿Cuál es la confesión más atrevida que tenés para darme esta noche?"],
    ["sin-filtro", "verdad", "solo", "¿Qué fue lo más atrevido que pensaste hacer conmigo y no hiciste?"],
    ["sin-filtro", "verdad", "solo", "¿Dónde te gustaría que te sorprenda un beso cuando menos lo esperes?"],
    ["sin-filtro", "verdad", "solo", "¿Qué te gustaría que te diga mientras estamos cerca?"],
    ["sin-filtro", "verdad", "solo", "¿Cuál fue la última vez que te costó concentrarte pensando en mí?"],
    ["sin-filtro", "verdad", "solo", "¿Qué deseo te da pudor decirme en voz alta?"],
    ["sin-filtro", "verdad", "solo", "¿Qué parte de mi forma de seducir te enloquece más?"],
    ["sin-filtro", "verdad", "solo", "¿Cómo te imaginás la próxima vez que nos quedemos solos?"],

    // Verdad · grupo
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo el deseo que nunca te animaste a contar."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo qué es lo más audaz que hiciste en una cita."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo qué situación te hizo perder la cabeza por alguien."],
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo qué recuerdo todavía te sonroja."],
    ["sin-filtro", "verdad", "grupo", "Decile al grupo cuál es tu límite más claro y cómo lo defendés."],
    ["sin-filtro", "verdad", "grupo", "Contale al grupo lo más lindo que alguien te dijo en la intimidad."],
    ["sin-filtro", "verdad", "grupo", "Confesale al grupo si mandaste un mensaje y te arrepentiste al instante."],
    ["sin-filtro", "verdad", "grupo", "Decile al grupo qué te gustaría que alguien te confiese esta noche."],

    // Verdad · ambos
    ["sin-filtro", "verdad", "ambos", "¿Qué es lo más atrevido que te gustaría hacer esta noche?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué frase te desarma si te la dicen con la voz baja?"],
    ["sin-filtro", "verdad", "ambos", "¿Cuál es el deseo que te cuesta más admitir?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué te haría perder la cabeza en una cita?"],
    ["sin-filtro", "verdad", "ambos", "¿Dónde te gustaría que te bese alguien que te importa?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué secreto tuyo cambiaría la noche si lo contás?"],
    ["sin-filtro", "verdad", "ambos", "¿Cuál fue el pensamiento más atrevido que tuviste hoy?"],
    ["sin-filtro", "verdad", "ambos", "¿Qué te gustaría que alguien descubra de vos sin que se lo cuentes?"],

    // Reto · solo
    ["sin-filtro", "reto", "solo", "Dale a la otra persona el beso más lento que puedas y no te apures."],
    ["sin-filtro", "reto", "solo", "Abrazá a la otra persona y decile bajito el deseo que te guardaste toda la noche."],
    ["sin-filtro", "reto", "solo", "Tomá la cara de la otra persona con las dos manos y decile lo que sentís ahora."],
    ["sin-filtro", "reto", "solo", "Recorré con la punta de los dedos el brazo de la otra persona y contale qué te provoca."],
    ["sin-filtro", "reto", "solo", "Acariciale la nuca a la otra persona y decile qué es lo que más te tienta de ella."],
    ["sin-filtro", "reto", "solo", "Dale un beso en el hombro a la otra persona, con permiso, y quedate cerca."],
    ["sin-filtro", "reto", "solo", "Mirá a la otra persona y confesale en voz baja lo que te costó decir hasta ahora."],
    ["sin-filtro", "reto", "solo", "Poné la mano de la otra persona sobre tu pecho y dejá que sienta cómo late."],

    // Reto · grupo
    ["sin-filtro", "reto", "grupo", "Contale al grupo el deseo que te da pudor decir en voz alta."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y dale un abrazo que dure hasta que se corte la risa."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y decile al oído lo que te provoca de esa persona."],
    ["sin-filtro", "reto", "grupo", "Contale al grupo la vez que estuviste más cerca de animarte y no te animaste."],
    ["sin-filtro", "reto", "grupo", "Dejá que el grupo te haga la pregunta que más te incomoda y contestala."],
    ["sin-filtro", "reto", "grupo", "Elegí a alguien del grupo y decile, mirándolo fijo, qué te dan ganas de hacer con esa persona."],
    ["sin-filtro", "reto", "grupo", "Mostrale al grupo con las manos, sin hablar, cómo te gustaría que te abracen."],
    ["sin-filtro", "reto", "grupo", "Confesale al grupo una verdad que nunca dijiste frente a tanta gente."],

    // Reto · ambos
    ["sin-filtro", "reto", "ambos", "Decile bajito a quien tengas cerca el deseo que no te animaste a contar."],
    ["sin-filtro", "reto", "ambos", "Tomá la mano de quien tengas cerca y contale qué te gustaría que pase esta noche."],
    ["sin-filtro", "reto", "ambos", "Mirá a quien tengas cerca a los ojos y decile una verdad que te cuesta admitir."],
    ["sin-filtro", "reto", "ambos", "Pedile a quien esté cerca que te diga al oído qué piensa de vos."],
    ["sin-filtro", "reto", "ambos", "Apoyá tu mano sobre el hombro de quien tengas cerca y decile qué te provoca su cercanía."],
    ["sin-filtro", "reto", "ambos", "Contá en voz alta qué es lo que más te tienta de la noche."],
    ["sin-filtro", "reto", "ambos", "Decile a quien tengas cerca qué pensaste cuando llegó esta noche."],
    ["sin-filtro", "reto", "ambos", "Confesá qué te gustaría que pase si la noche se estira."],

    // Deseo · solo
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te cuente el deseo más íntimo que tiene con vos."],
    ["sin-filtro", "deseo", "solo", "Decile exactamente qué te gustaría que pase esta noche, sin vueltas."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te describa, paso a paso, cómo te seduciría."],
    ["sin-filtro", "deseo", "solo", "Preguntale a la otra persona qué es lo más atrevido que haría con vos."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te diga qué le gustaría que hagamos después de la última carta."],
    ["sin-filtro", "deseo", "solo", "Contale a la otra persona cuál es tu deseo pendiente con ella."],
    ["sin-filtro", "deseo", "solo", "Pedile a la otra persona que te cuente cómo sería la noche perfecta, sin omitir nada."],
    ["sin-filtro", "deseo", "solo", "Preguntale a la otra persona dónde te besaría primero si estuvieran solos."],

    // Deseo · grupo
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y preguntale cuál es el deseo que más le cuesta contar."],
    ["sin-filtro", "deseo", "grupo", "Pedile a alguien del grupo que te cuente la invitación que nunca se animó a hacer."],
    ["sin-filtro", "deseo", "grupo", "Preguntale a alguien del grupo qué haría si esta noche se da todo."],
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y pedile que confiese su mayor tentación de la noche."],
    ["sin-filtro", "deseo", "grupo", "Preguntale a alguien del grupo qué es lo más atrevido que haría delante de todos."],
    ["sin-filtro", "deseo", "grupo", "Pedile a alguien del grupo que te describa el beso que le gustaría dar esta noche."],
    ["sin-filtro", "deseo", "grupo", "Elegí a alguien del grupo y preguntale cuál es su límite y qué lo haría cambiar."],
    ["sin-filtro", "deseo", "grupo", "Preguntale a alguien del grupo qué plan te propondría si nadie se enterara."],

    // Deseo · ambos
    ["sin-filtro", "deseo", "ambos", "¿Qué deseo te gustaría cumplir antes de que amanezca?"],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría que te digan para dejarte sin defensas?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te confiese qué piensa cuando te mira."],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría probar esta noche que nunca probaste?"],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría que te hagan sin que tengas que pedirlo?"],
    ["sin-filtro", "deseo", "ambos", "Pedile a quien tengas cerca que te diga qué desea de vos en voz alta."],
    ["sin-filtro", "deseo", "ambos", "¿Qué te gustaría que quede pendiente para la próxima?"],
    ["sin-filtro", "deseo", "ambos", "¿Qué te animarías a pedir si nadie te juzgara?"]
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
      solo: "Beso largo, sin apuro, como si nadie más estuviera mirando.",
      grupo: "Elegí a alguien del grupo y compartan un beso largo, sin apuro, como si nadie más estuviera mirando."
    },
    "sin-filtro": {
      intensity: "sin-filtro",
      solo: "Sin apuro y sin testigos, cumplan el deseo que más se repitieron esta noche.",
      grupo: "Cierren la noche diciendo en voz alta el deseo que se lleva cada uno y, si se animan, lo cumplen con permiso."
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
