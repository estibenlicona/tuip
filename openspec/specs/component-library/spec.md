## Purpose

Provee el catálogo de componentes React de UI de Tuya UI (Button, Input, Card, Badge, Select, Combobox), construidos sobre los design tokens de marca, listos para ser copiados a proyectos consumidores mediante el CLI.

## Requirements

### Requirement: Catálogo inicial de componentes
El sistema SHALL proveer al menos los siguientes componentes React: Button, Input, Card, Badge, Select, Combobox, Checkbox, RadioGroup, Switch, Table, Pagination, Chip, SegmentedControl, TableToolbar, Tabs, Alert, Avatar, AvatarGroup, Progress, SegmentedBar, Breadcrumb, DateField, DateRangeField, EmptyState, Skeleton, Toast, Tooltip, Menu, Modal, Drawer, ActivityTimeline, Stepper, NotificationMenu, FileInput, FileUploader, Navbar, Sidebar, Accordion y Popover.

#### Scenario: Componente disponible en el catálogo
- **WHEN** se consulta la lista de componentes disponibles en el sistema de diseño
- **THEN** Button, Input, Card, Badge, Select, Combobox, Checkbox, RadioGroup, Switch, Table, Pagination, Chip, SegmentedControl, TableToolbar, Tabs, Alert, Avatar, AvatarGroup, Progress, SegmentedBar, Breadcrumb, DateField, DateRangeField, EmptyState, Skeleton, Toast, Tooltip, Menu, Modal, Drawer, ActivityTimeline, Stepper, NotificationMenu, FileInput, FileUploader, Navbar, Sidebar, Accordion y Popover aparecen como componentes instalables

### Requirement: Componentes basados en design tokens
Cada componente SHALL usar exclusivamente los design tokens de Tuya CA (vía clases de Tailwind o CSS Variables) para color, tipografía, espaciado, radio y sombra — sin valores de estilo embebidos que no provengan de un token.

#### Scenario: Cambio de token de marca se refleja en el componente
- **WHEN** un token de color usado por Button cambia de valor
- **THEN** el Button renderizado refleja el nuevo color sin modificar el código del componente

### Requirement: Variantes y estados de componente
Cada componente SHALL soportar al menos una variante visual (ej. primario/secundario) y SHALL usar los tokens semánticos de estado de interacción (`hover`, `pressed`, `disabled`, `focus`) del sistema de diseño para sus estados, en vez de valores de color definidos de forma independiente por componente.

#### Scenario: Estado deshabilitado de Button
- **WHEN** el componente Button recibe la propiedad de deshabilitado
- **THEN** el componente se renderiza con estilo deshabilitado y no dispara eventos de click

#### Scenario: Estado hover usa tokens de interacción
- **WHEN** un usuario pasa el cursor sobre un Button de variante primaria
- **THEN** el color de fondo cambia al token de estado `hover` correspondiente al rol `brand`, no a un valor de color propio del componente

### Requirement: Accesibilidad básica
Cada componente SHALL cumplir con prácticas básicas de accesibilidad: roles ARIA correctos, navegación por teclado y foco visible.

#### Scenario: Navegación por teclado en Input
- **WHEN** un usuario navega el formulario usando la tecla Tab
- **THEN** el componente Input recibe el foco visualmente indicado y es operable desde el teclado

### Requirement: Props públicas documentadas
Cada componente SHALL declarar sus props públicas mediante tipos explícitos, y cada prop propia del componente SHALL llevar una descripción legible por herramientas de generación de documentación, de modo que la documentación de API pueda derivarse del código sin escritura manual.

#### Scenario: Descripción disponible para la documentación
- **WHEN** una herramienta lee las definiciones de tipos de un componente para generar su documentación de API
- **THEN** obtiene, por cada prop propia del componente, su nombre, su tipo, si es requerida y su descripción

#### Scenario: Componente nuevo agregado al catálogo
- **WHEN** se agrega un componente nuevo al catálogo
- **THEN** sus props públicas quedan declaradas con tipos explícitos y descritas, igual que las de los componentes ya existentes

### Requirement: Opciones del componente Button
El componente Button SHALL ofrecer variantes de énfasis (acción primaria, secundaria, sutil, destructiva y de tipo enlace), al menos tres tamaños, la posibilidad de acompañar la etiqueta con un ícono antes o después, y un estado de carga que impida activar la acción mientras está en curso.

#### Scenario: Variante destructiva
- **WHEN** se usa la variante destructiva de Button
- **THEN** el botón se presenta con los colores del rol `danger` del sistema de diseño, incluidos sus estados de interacción

#### Scenario: Tamaños
- **WHEN** se usa Button en un tamaño distinto del predeterminado
- **THEN** cambian su altura, su espaciado interno y su tamaño de texto de forma proporcionada, sin alterar sus colores ni su variante

#### Scenario: Botón con ícono
- **WHEN** se pasa un ícono junto a la etiqueta del botón
- **THEN** el ícono se renderiza alineado con el texto, con separación consistente, y se oculta a las tecnologías de asistencia por ser decorativo

#### Scenario: Botón en estado de carga
- **WHEN** el botón está en estado de carga
- **THEN** muestra un indicador de progreso, no dispara eventos de click, y su estado se comunica a las tecnologías de asistencia

#### Scenario: Botón sin etiqueta visible
- **WHEN** un botón contiene únicamente un ícono, sin texto visible
- **THEN** requiere un nombre accesible explícito para que su acción pueda anunciarse

### Requirement: Componentes distribuidos como paquete publicado
El sistema SHALL distribuir el catálogo completo de componentes como parte de `@tuya-ui/components`, un paquete npm compilado y versionado que el proyecto consumidor instala como dependencia de runtime. Un componente SHALL poder declarar dependencias de runtime de terceros más allá de React, siempre que se distribuyan como paquetes de npm que el consumidor instala, y no como código que el paquete genera u oculta.

#### Scenario: Instalar el paquete trae el componente listo para usar
- **WHEN** un consumidor instala `@tuya-ui/components` e importa el componente Card
- **THEN** obtiene el componente compilado y tipado, sin que su código fuente se copie ni se agregue como archivo al repositorio del consumidor

#### Scenario: Actualizar el paquete actualiza el componente
- **WHEN** se publica una corrección de un componente y el consumidor actualiza la versión instalada de `@tuya-ui/components`
- **THEN** el componente actualizado se refleja en la aplicación del consumidor sin que el consumidor tenga que editar ningún archivo propio

#### Scenario: Un componente con dependencia de terceros
- **WHEN** `@tuya-ui/components` incluye un componente cuyo código importa una librería headless de terceros
- **THEN** esa librería se declara como dependencia del paquete y se instala automáticamente junto con `@tuya-ui/components`, sin que el consumidor deba instalarla ni conocerla por separado

#### Scenario: El código sigue siendo consultable como referencia
- **WHEN** un consumidor quiere entender cómo está implementado un componente
- **THEN** puede consultar su código fuente en el sitio de documentación, aunque ese código ya no se copie a su propio repositorio

### Requirement: Opciones del componente Badge
El componente Badge SHALL representar el estado de un elemento con forma cuadrada (no de píldora, para distinguirse de un control clicable como Chip), SHALL mostrar un punto de color junto al texto en toda variante, y SHALL admitir al menos las variantes semánticas `success`, `info`, `warning`, `danger`, `neutral` y `discovery`. Badge no SHALL usar el rol de color `brand` en ninguna de sus variantes.

#### Scenario: Forma cuadrada distinta de un control
- **WHEN** se renderiza un Badge junto a un Chip
- **THEN** el Badge se distingue del Chip por su forma (esquinas cuadradas en vez de píldora)

#### Scenario: Punto de color obligatorio
- **WHEN** se renderiza un Badge de cualquier variante
- **THEN** muestra un punto de color junto al texto, sin poder omitirlo

#### Scenario: Variante sin color de marca
- **WHEN** se consultan las variantes disponibles de Badge
- **THEN** ninguna usa el rol de color `brand`, de modo que un badge nunca se confunde con la acción primaria de la vista

#### Scenario: Estado no distinguible solo por color
- **WHEN** una persona con dificultad para distinguir colores encuentra un Badge
- **THEN** puede identificar el estado por el texto, no solo por el color del punto o del fondo

### Requirement: Estructura del componente Table
El componente Table SHALL presentar datos tabulares mediante elementos HTML nativos de tabla (`table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`), expuestos como el conjunto compuesto `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead` y `TableCell`.

#### Scenario: Semántica de tabla accesible a tecnologías de asistencia
- **WHEN** una tecnología de asistencia recorre una tabla construida con estos componentes
- **THEN** anuncia la estructura de filas y columnas usando la semántica nativa de tabla, sin roles ARIA agregados a mano

#### Scenario: Composición de las partes de la tabla
- **WHEN** se arma una tabla con `TableHeader`, `TableBody` y, opcionalmente, `TableFooter` dentro de `Table`
- **THEN** cada parte se renderiza con el elemento HTML de tabla que le corresponde, preservando el orden de cabecera, cuerpo y pie

### Requirement: Convención de alineación y datos ausentes en Table
La documentación de Table SHALL indicar que el texto se alinea a la izquierda, las columnas numéricas se alinean a la derecha con cifras tabulares, y un dato ausente se representa con el carácter "—" en vez de dejar la celda vacía.

#### Scenario: Consultar la convención de alineación
- **WHEN** alguien arma una tabla con una columna de valores numéricos
- **THEN** la documentación de Table indica que esa columna debe alinearse a la derecha con cifras tabulares, a diferencia de las columnas de texto

### Requirement: Densidad de Table
Table SHALL aceptar una densidad opcional, `comfortable` o `compact`, que ajusta el alto de fila y el padding de celda de forma uniforme en toda la tabla, con `comfortable` como valor por defecto.

#### Scenario: Cambiar a densidad compacta
- **WHEN** Table recibe `density="compact"`
- **THEN** todas sus filas y celdas reducen su padding vertical de manera uniforme, sin afectar el contenido de las celdas

#### Scenario: Densidad por defecto
- **WHEN** Table no recibe una densidad explícita
- **THEN** se comporta exactamente igual que antes de este requisito, con el espaciado `comfortable` que ya tenía

### Requirement: Cabeceras ordenables de Table
TableHead SHALL soportar un indicador de dirección de orden y SHALL volverse interactiva y anunciar su estado de orden a tecnologías de asistencia cuando el consumidor le pasa un manejador de orden, delegando en el consumidor el ordenamiento real de los datos.

#### Scenario: Activar el orden desde la cabecera
- **WHEN** una TableHead recibe un manejador de orden y un usuario la activa con mouse o teclado
- **THEN** TableHead invoca el manejador, sin reordenar los datos por sí misma

#### Scenario: Anunciar la dirección de orden
- **WHEN** una TableHead tiene una dirección de orden activa
- **THEN** expone esa dirección mediante el atributo de tabla estándar para orden, de modo que una tecnología de asistencia la anuncie

### Requirement: Opciones del componente Select
El componente Select SHALL presentar una lista cerrada de opciones en un desplegable con semántica de listbox, navegable por teclado, y SHALL mostrar un estado de carga dentro del propio desplegable cuando sus opciones provienen de una fuente asíncrona, en vez de presentarse vacío mientras se resuelven.

#### Scenario: Elegir una opción por teclado
- **WHEN** un usuario abre el Select con el teclado y usa las flechas para recorrer las opciones
- **THEN** cada opción se resalta al recorrerla y Enter la confirma sin usar el mouse

#### Scenario: Opciones que llegan del backend
- **WHEN** un Select abre su desplegable mientras sus opciones todavía se están resolviendo
- **THEN** el desplegable muestra un estado de carga en vez de aparecer vacío o sin abrir

#### Scenario: Cerrar sin elegir
- **WHEN** un usuario abre el Select y presiona Escape
- **THEN** el desplegable se cierra sin cambiar la opción seleccionada, y el foco vuelve al control

### Requirement: Opciones del componente Combobox
El componente Combobox SHALL filtrar sus opciones a medida que el usuario escribe, SHALL permitir confirmar una opción de la lista filtrada por teclado, y SHALL admitir selección múltiple con las opciones elegidas visibles como elementos removibles dentro del propio campo.

#### Scenario: Filtrar mientras se escribe
- **WHEN** un usuario escribe en el Combobox
- **THEN** la lista de opciones se reduce a las que coinciden con el texto escrito, sin exigir una coincidencia exacta

#### Scenario: Selección múltiple visible en el campo
- **WHEN** un usuario elige más de una opción en un Combobox de selección múltiple
- **THEN** cada opción elegida aparece como un elemento dentro del campo, removible sin reabrir la lista

#### Scenario: Sin resultados
- **WHEN** el texto escrito no coincide con ninguna opción
- **THEN** el Combobox lo indica explícitamente en vez de mostrar una lista vacía sin explicación

### Requirement: Umbral entre radios, Select y Combobox
La documentación SHALL orientar sobre cuál de los tres patrones de selección de opción única corresponde según el volumen de opciones: un grupo de radios para hasta seis, Select para entre siete y veinte, y Combobox para más de veinte.

#### Scenario: Consultar qué patrón corresponde
- **WHEN** alguien construye un formulario y necesita elegir entre radios, Select y Combobox para un campo con un número conocido de opciones
- **THEN** la documentación del componente le indica el umbral y por qué

### Requirement: Opciones del componente Checkbox
El componente Checkbox SHALL soportar los estados marcado, desmarcado e indeterminado, y SHALL comunicar el estado indeterminado a las tecnologías de asistencia además de representarlo visualmente.

#### Scenario: Alternar con teclado
- **WHEN** un usuario mueve el foco a un Checkbox y presiona Espacio
- **THEN** el estado alterna entre marcado y desmarcado, y el cambio se anuncia a las tecnologías de asistencia

#### Scenario: Estado indeterminado
- **WHEN** un Checkbox representa una selección parcial de un grupo (ni todos ni ninguno marcados)
- **THEN** se muestra en estado indeterminado, distinto visualmente de marcado y de desmarcado, y ese estado se expone a las tecnologías de asistencia

### Requirement: Opciones del componente RadioGroup
El componente RadioGroup SHALL presentar un conjunto de opciones mutuamente excluyentes, de las cuales como máximo una SHALL estar seleccionada, con navegación por teclado entre las opciones del grupo.

#### Scenario: Elegir una opción por teclado
- **WHEN** un usuario mueve el foco al grupo y usa las flechas
- **THEN** el foco y la selección se mueven juntos entre las opciones del grupo, sin necesitar Tab entre cada una

#### Scenario: Selección excluyente
- **WHEN** un usuario elige una opción del grupo que ya tenía otra seleccionada
- **THEN** la opción anterior se deselecciona automáticamente, de modo que nunca hay más de una elegida a la vez

### Requirement: Opciones del componente Switch
El componente Switch SHALL aplicar su cambio de estado de inmediato, sin requerir una acción de confirmación posterior, y SHALL exponerse a las tecnologías de asistencia con el rol de interruptor y no el de casilla de verificación. El track encendido SHALL usar el color de marca de fondo; el track apagado SHALL usar un gris neutro, sin ningún tinte de marca. El thumb SHALL ser blanco (`neutral-0`) en ambos estados. Un Switch deshabilitado SHALL verse igual esté marcado o no, con el mismo tratamiento visual de deshabilitado que el resto de los controles del catálogo, sin el color de marca del track encendido.

#### Scenario: El cambio se aplica al instante
- **WHEN** un usuario activa un Switch
- **THEN** el efecto de ese cambio ocurre de inmediato, sin esperar una acción de guardado

#### Scenario: Rol distinto del de Checkbox
- **WHEN** una tecnología de asistencia encuentra un Switch
- **THEN** lo anuncia con un rol de interruptor, distinguible del rol que usa Checkbox

#### Scenario: Color del track encendido
- **WHEN** un Switch está encendido
- **THEN** su track usa el color de marca de fondo

#### Scenario: Track apagado sin tinte de marca
- **WHEN** un Switch está apagado
- **THEN** su track usa un gris neutro, sin ningún tinte del color de marca

#### Scenario: Thumb blanco en ambos estados
- **WHEN** un Switch cambia entre encendido y apagado
- **THEN** su thumb permanece blanco (`neutral-0`) en los dos estados

#### Scenario: Deshabilitado no se confunde con habilitado
- **WHEN** un Switch marcado se deshabilita
- **THEN** su track y su thumb toman el tratamiento visual de deshabilitado, sin el color de marca que tendría el mismo Switch marcado y habilitado

### Requirement: Distinción de uso entre Checkbox y Switch
La documentación SHALL orientar sobre cuándo corresponde Switch y cuándo Checkbox, según si el cambio se aplica de inmediato o requiere una acción de guardado posterior.

#### Scenario: Consultar cuál corresponde
- **WHEN** alguien construye un formulario y duda entre Checkbox y Switch para un campo booleano
- **THEN** la documentación de cualquiera de los dos componentes le indica el criterio: si el cambio necesita un paso de guardado, es Checkbox; si aplica solo, es Switch

### Requirement: Opciones del componente Pagination
El componente Pagination SHALL presentar navegación entre páginas mediante controles anterior/siguiente y una lista de números de página, con puntos suspensivos cuando el total de páginas no cabe completo, y SHALL delegar en el consumidor la página actual y el cambio de página — no SHALL mantener estado propio ni texto de resumen de resultados.

#### Scenario: Cambiar de página
- **WHEN** un usuario hace clic en un número de página distinto del actual, o en el control de anterior/siguiente
- **THEN** Pagination notifica la página elegida al consumidor, sin cambiar su propia visualización hasta que el consumidor le pase la nueva página actual

#### Scenario: Rango largo de páginas
- **WHEN** el total de páginas es mayor al que cabe mostrado completo
- **THEN** Pagination muestra puntos suspensivos en lugar de la lista completa, conservando siempre visibles la primera, la última y la página actual

#### Scenario: Límites de navegación
- **WHEN** la página actual es la primera o la última
- **THEN** el control de anterior o de siguiente correspondiente se deshabilita

### Requirement: Opciones del componente Chip
El componente Chip SHALL mostrar una etiqueta de texto con un control para removerla, y SHALL notificar al consumidor cuando ese control se activa, sin removerse a sí mismo.

#### Scenario: Remover un chip
- **WHEN** un usuario activa el control de cierre de un Chip, con mouse o teclado
- **THEN** Chip notifica la remoción al consumidor, que decide si deja de renderizarlo

### Requirement: Opciones del componente Alert
El componente Alert SHALL comunicar un mensaje dentro del flujo de la página, con una de cuatro severidades (`danger`, `warning`, `success`, `info`), SHALL mostrar un ícono correspondiente a la severidad que no dependa solo del color para distinguirse, y SHALL admitir un título opcional y una acción opcional.

#### Scenario: Ícono obligatorio por severidad
- **WHEN** se renderiza un Alert de cualquier severidad
- **THEN** muestra el ícono correspondiente a esa severidad, distinto para cada una de las cuatro

#### Scenario: Alert con acción
- **WHEN** un Alert recibe una acción
- **THEN** la acción se muestra dentro del propio Alert, sin necesitar que el usuario busque la respuesta en otro lugar de la pantalla

#### Scenario: Distinguible sin color
- **WHEN** una persona con dificultad para distinguir colores encuentra un Alert
- **THEN** puede identificar su severidad por el ícono y el texto, no solo por el color de fondo o del borde

### Requirement: Opciones del componente SegmentedControl
El componente SegmentedControl SHALL presentar un conjunto de opciones mutuamente excluyentes como botones contiguos, de las cuales exactamente una SHALL estar seleccionada en todo momento, navegable por teclado. Una opción SHALL poder representarse solo por un icono en vez de texto visible; en ese caso SHALL exponer un nombre accesible que describa la opción, ya que el icono no SHALL ser el único portador de esa información para tecnologías de asistencia.

#### Scenario: Cambiar de opción
- **WHEN** un usuario hace clic en una opción distinta de la seleccionada
- **THEN** SegmentedControl notifica la opción elegida al consumidor

#### Scenario: Navegación por teclado
- **WHEN** una opción de SegmentedControl tiene el foco y el usuario usa las flechas
- **THEN** el foco se mueve a la opción adyacente dentro del grupo, sin necesitar Tab entre cada una

#### Scenario: Opción representada solo por icono
- **WHEN** una opción de SegmentedControl se define solo con un icono, sin texto visible
- **THEN** el icono se renderiza en lugar del texto, y la opción expone un nombre accesible que una tecnología de asistencia puede anunciar

#### Scenario: Estado seleccionado no depende solo del icono
- **WHEN** un usuario recorre visualmente un SegmentedControl cuyas opciones son iconos
- **THEN** distingue cuál está seleccionada por el mismo tratamiento visual de fondo que usan las opciones de texto, no por un cambio en el propio icono

### Requirement: Opciones del componente TableToolbar
El componente TableToolbar SHALL proveer un contenedor de layout con espaciado y borde consistentes, pensado para alojar controles de búsqueda, filtro y densidad inmediatamente arriba de una Table, sin imponer qué controles contiene.

#### Scenario: Envolver controles de búsqueda y filtro
- **WHEN** se coloca un campo de búsqueda, un filtro y un SegmentedControl de densidad dentro de TableToolbar
- **THEN** los tres quedan alineados en una fila con espaciado consistente, y el filtro se separa del resto con un margen automático cuando corresponde

### Requirement: Opciones del componente Tabs
El componente Tabs SHALL presentar un conjunto de secciones navegables mutuamente excluyentes, de las cuales exactamente una SHALL estar activa en todo momento, con navegación por teclado entre las pestañas y su contenido asociado expuesto solo cuando está activa.

#### Scenario: Cambiar de pestaña por teclado
- **WHEN** un usuario mueve el foco a la lista de pestañas y usa las flechas
- **THEN** el foco se mueve entre las pestañas del grupo, y la pestaña activa y su contenido cambian junto con el foco

#### Scenario: Contenido asociado a la pestaña activa
- **WHEN** una pestaña está activa
- **THEN** solo su contenido asociado es visible y accesible a tecnologías de asistencia; el contenido de las demás pestañas no se anuncia

#### Scenario: Contador junto a la etiqueta
- **WHEN** una pestaña recibe un contador
- **THEN** se muestra junto a la etiqueta, distinguible tipográficamente del texto de la etiqueta

### Requirement: Opciones del componente Avatar
El componente Avatar SHALL representar una persona con sus iniciales sobre un color neutro fijo, SHALL admitir al menos tres tamaños, y no SHALL derivar el color de fondo del nombre o de ningún otro dato variable.

#### Scenario: Color siempre neutro
- **WHEN** se renderizan varios Avatar con nombres distintos
- **THEN** todos comparten el mismo fondo neutro, sin variar por nombre ni por ningún dato de la persona

### Requirement: Opciones del componente AvatarGroup
El componente AvatarGroup SHALL superponer un conjunto de Avatar con un borde que los separe visualmente, y SHALL mostrar un indicador con la cantidad restante cuando el número de miembros exceda el máximo visible configurado, en vez de superponer todos los avatares sin límite.

#### Scenario: Exceder el máximo visible
- **WHEN** AvatarGroup recibe más miembros que su máximo configurado
- **THEN** muestra ese máximo de avatares superpuestos y un indicador final con la cantidad de miembros restantes

### Requirement: Opciones del componente Progress
El componente Progress SHALL representar un valor de avance entre 0 y 100 como una barra horizontal, y SHALL saturar su color a la severidad `danger` en vez de desbordar visualmente la barra cuando el valor supera 100.

#### Scenario: Valor dentro de rango
- **WHEN** Progress recibe un valor entre 0 y 100
- **THEN** la porción rellena de la barra es proporcional a ese valor

#### Scenario: Valor sobre el límite
- **WHEN** Progress recibe un valor mayor a 100
- **THEN** la barra se muestra completamente llena con el color de severidad `danger`, sin desbordar su contenedor

### Requirement: Opciones del componente SegmentedBar
El componente SegmentedBar SHALL representar una distribución como una barra dividida en segmentos proporcionales a su valor, cada uno con un color propio y consistente en toda la aplicación.

#### Scenario: Suma de segmentos
- **WHEN** SegmentedBar recibe una lista de segmentos con sus valores
- **THEN** el ancho de cada segmento es proporcional a su valor respecto a la suma total de los segmentos

### Requirement: Opciones del componente Breadcrumb
El componente Breadcrumb SHALL mostrar la ruta de navegación de la página actual, SHALL colapsar los niveles intermedios en un indicador no interactivo cuando la ruta supera tres niveles, conservando siempre visibles el primero y el último, y el último nivel no SHALL ser un enlace.

#### Scenario: Ruta corta
- **WHEN** Breadcrumb recibe tres niveles o menos
- **THEN** muestra todos los niveles, cada uno enlazado salvo el último

#### Scenario: Ruta larga
- **WHEN** Breadcrumb recibe más de tres niveles
- **THEN** colapsa los niveles intermedios en un indicador no interactivo, conservando visibles el primero y el último

#### Scenario: Último nivel no es un enlace
- **WHEN** se renderiza el último nivel de un Breadcrumb
- **THEN** se muestra como texto, no como un enlace, porque representa la página actual

### Requirement: Opciones del componente DateField
El componente DateField SHALL capturar una fecha única como texto en formato ISO (`YYYY-MM-DD`) sin ambigüedad entre día y mes, SHALL ofrecer un calendario desplegable como ayuda opcional para elegir la fecha, y SHALL permitir escribir la fecha a mano en todo momento sin depender de abrir el calendario.

#### Scenario: Escribir la fecha a mano
- **WHEN** un usuario escribe una fecha válida en formato ISO directamente en el campo, sin abrir el calendario
- **THEN** DateField acepta el valor sin requerir que se haya usado el calendario

#### Scenario: Elegir la fecha desde el calendario
- **WHEN** un usuario abre el calendario desplegable y selecciona un día
- **THEN** el campo de texto se actualiza con la fecha elegida en formato ISO y el calendario se cierra

#### Scenario: Fecha fuera de límite visible pero deshabilitada
- **WHEN** DateField recibe una fecha mínima o máxima y el calendario muestra un mes con días fuera de ese límite
- **THEN** esos días se muestran deshabilitados en vez de ocultarse, para que el límite quede visible

### Requirement: Opciones del componente DateRangeField
El componente DateRangeField SHALL capturar dos fechas (inicio y fin) como texto en formato ISO, SHALL ofrecer el mismo calendario desplegable que DateField como ayuda opcional para elegir ambos extremos del rango, y SHALL presentar el rango en modo lectura con un formato abreviado localizado en vez del formato ISO usado en captura.

#### Scenario: Formato abreviado en lectura
- **WHEN** DateRangeField muestra un rango ya elegido fuera de edición
- **THEN** lo presenta con un formato abreviado localizado (por ejemplo «28 jul – 8 ago») en vez del formato ISO de captura

#### Scenario: Elegir un rango desde el calendario
- **WHEN** un usuario abre el calendario y selecciona un día de inicio y luego un día de fin posterior
- **THEN** DateRangeField actualiza ambos campos de texto con las fechas elegidas en formato ISO

#### Scenario: Escribir ambos extremos a mano
- **WHEN** un usuario escribe directamente las fechas de inicio y fin en formato ISO, sin abrir el calendario
- **THEN** DateRangeField acepta ambos valores sin requerir el calendario

### Requirement: Opciones del componente EmptyState
El componente EmptyState SHALL presentar, centrados, un icono, un título y opcionalmente una descripción y una acción, y no SHALL imponer un contenedor propio con borde — se apoya en la superficie donde el consumidor lo coloque. EmptyState no SHALL determinar por sí mismo si corresponde invitar a crear, invitar a limpiar filtros, o indicar a quién pedir permiso: esa decisión de contenido queda del lado del consumidor, según cuál de las tres situaciones se esté representando.

#### Scenario: Estado sin datos con acción de creación
- **WHEN** un consumidor usa EmptyState para una lista que todavía no tiene ningún elemento
- **THEN** puede pasar una acción que invite a crear el primero

#### Scenario: Estado sin resultados
- **WHEN** un consumidor usa EmptyState después de que un filtro o una búsqueda no arroja resultados
- **THEN** el título y la descripción pueden orientar a limpiar el filtro, sin que el componente imponga ese texto

#### Scenario: Sin contenedor propio
- **WHEN** se renderiza EmptyState dentro de un Card o dentro del cuerpo de una Table
- **THEN** EmptyState no agrega un borde ni un fondo propios que compitan con el contenedor que lo aloja

### Requirement: Opciones del componente Skeleton
El componente Skeleton SHALL representar un bloque de carga con animación de pulso, sin una forma fija impuesta — el consumidor SHALL poder dimensionarlo y redondearlo para imitar la forma del contenido real que reemplaza, en vez de mostrar siempre un rectángulo genérico.

#### Scenario: Imitar una línea de texto
- **WHEN** un consumidor usa Skeleton para anticipar una línea de texto
- **THEN** puede darle un ancho y una altura que se asemejen a esa línea, en vez de un bloque de proporciones fijas

#### Scenario: Imitar un avatar circular
- **WHEN** un consumidor usa Skeleton para anticipar un avatar
- **THEN** puede darle forma circular, en vez de quedar limitado a la forma que trae por defecto

#### Scenario: Guía de uso sobre cuándo mostrarlo
- **WHEN** alguien consulta la documentación de Skeleton para decidir cuándo mostrarlo
- **THEN** encuentra la orientación de no mostrarlo antes de 300ms de espera, y de reemplazarlo por un mensaje explícito con opción de cancelar pasados 10 segundos

### Requirement: Opciones del componente Toast
El componente Toast SHALL dispararse mediante un hook, no mediante un componente presentacional montado directamente en el árbol de cada pantalla, y SHALL mostrar como máximo un toast a la vez, anclado en una posición fija de la ventana. Toast SHALL desaparecer automáticamente luego de una duración por defecto, y esa duración por defecto SHALL extenderse cuando el toast incluye una acción, en vez de mantenerse igual independientemente del contenido.

#### Scenario: Disparar un toast desde cualquier componente
- **WHEN** un componente necesita confirmar una acción del usuario
- **THEN** puede disparar un toast mediante el hook, sin tener que montar manualmente el elemento visual en su propio árbol

#### Scenario: Un solo toast a la vez
- **WHEN** se dispara un segundo toast mientras el primero todavía es visible
- **THEN** el segundo espera su turno en vez de mostrarse superpuesto o al lado del primero

#### Scenario: Duración por defecto
- **WHEN** se dispara un toast sin una acción y sin especificar duración
- **THEN** desaparece automáticamente a los 5 segundos

#### Scenario: Duración extendida con acción
- **WHEN** se dispara un toast que incluye una acción (por ejemplo, deshacer) y sin especificar duración
- **THEN** desaparece automáticamente a los 10 segundos en vez de a los 5

### Requirement: Opciones del componente Tooltip
El componente Tooltip SHALL mostrar una frase corta con un ancho máximo acotado, tras un retraso de aparición y sin retraso al desaparecer, y no SHALL contener acciones ni información imprescindible para completar una tarea — quien navega por teclado o en un dispositivo táctil no siempre lo activa.

#### Scenario: Aparece con retraso
- **WHEN** un usuario posiciona el puntero o el foco sobre el elemento que activa un Tooltip
- **THEN** el Tooltip aparece luego de un retraso, no de inmediato

#### Scenario: Desaparece sin retraso
- **WHEN** el puntero o el foco deja el elemento que activa un Tooltip visible
- **THEN** el Tooltip desaparece de inmediato, sin el mismo retraso que tuvo al aparecer

#### Scenario: Sin información imprescindible
- **WHEN** se diseña el contenido de un Tooltip
- **THEN** ese contenido no SHALL ser necesario para completar la tarea, porque una persona que no lo ve igual debe poder continuar

### Requirement: Opciones del componente Menu
El componente Menu SHALL presentar una lista de ítems accionables anclada a su disparador, navegable con las flechas del teclado, y SHALL cerrarse con la tecla Escape. Un ítem de Menu SHALL poder marcarse como destructivo, y en ese caso SHALL distinguirse visualmente de los ítems no destructivos por su color, no solo por su posición.

#### Scenario: Navegación por teclado
- **WHEN** un usuario abre un Menu y usa las flechas
- **THEN** el foco recorre los ítems en orden, sin necesitar Tab entre cada uno

#### Scenario: Cerrar con Escape
- **WHEN** un usuario presiona Escape con un Menu abierto
- **THEN** el Menu se cierra y el foco vuelve al disparador

#### Scenario: Extremos del menú
- **WHEN** un usuario con el foco dentro de un Menu abierto presiona Home o End
- **THEN** el foco salta al primer o al último ítem respectivamente

#### Scenario: Ítem destructivo distinguible
- **WHEN** un Menu incluye un ítem marcado como destructivo
- **THEN** ese ítem se distingue de los demás por su color, no solo por estar en una posición particular de la lista

### Requirement: Comportamiento compartido de Modal y Drawer
Modal y Drawer SHALL atrapar el foco de teclado dentro de su propio contenido mientras están abiertos, SHALL cerrarse con la tecla Escape, y SHALL devolver el foco al elemento que los abrió al cerrarse. Un Modal no SHALL abrir otro Modal.

#### Scenario: Foco atrapado
- **WHEN** un Modal o un Drawer está abierto y el usuario navega con Tab
- **THEN** el foco recorre solo los elementos dentro del Modal o Drawer, sin salir hacia el resto de la página

#### Scenario: Cerrar con Escape
- **WHEN** un usuario presiona Escape con un Modal o un Drawer abierto
- **THEN** se cierra

#### Scenario: El foco vuelve al disparador
- **WHEN** un Modal o un Drawer se cierra, por cualquier medio
- **THEN** el foco vuelve al elemento que lo abrió

#### Scenario: Sin anidamiento de modales
- **WHEN** se diseña un flujo que abre un Modal
- **THEN** ese Modal no SHALL abrir otro Modal encima — una confirmación adicional se resuelve dentro del mismo Modal, no apilando uno nuevo

### Requirement: Opciones del componente Modal
El componente Modal SHALL centrarse sobre la página con un fondo que oscurece el contenido detrás, SHALL usarse para decisiones que bloquean el flujo hasta que el usuario responde, y SHALL requerir un título accesible.

#### Scenario: Uso para decidir, no para consultar
- **WHEN** se elige entre Modal y Drawer para mostrar contenido
- **THEN** Modal es la opción cuando el usuario debe responder algo antes de continuar, no cuando solo necesita consultar información manteniendo el contexto detrás visible

#### Scenario: Título accesible obligatorio
- **WHEN** se arma un Modal con `ModalHeader`
- **THEN** el título queda expuesto a tecnología de asistencia sin que el consumidor tenga que declararlo aparte

### Requirement: Opciones del componente Drawer
El componente Drawer SHALL deslizarse desde el borde de la página sin oscurecer completamente el contenido de forma que impida orientarse, y SHALL usarse para consultar el detalle de un elemento sin perder de vista la lista o tabla de la que proviene.

#### Scenario: Uso para consultar, no para decidir
- **WHEN** se elige entre Modal y Drawer para mostrar contenido
- **THEN** Drawer es la opción cuando el usuario necesita ver el detalle de algo sin abandonar el contexto de la tabla o lista detrás

#### Scenario: Cierre sin perder la posición de la tabla
- **WHEN** un Drawer se cierra
- **THEN** la tabla o lista que quedaba detrás sigue en el mismo estado de scroll y selección que tenía antes de abrirlo, porque nunca dejó de estar montada

### Requirement: Opciones del componente ActivityTimeline
El componente ActivityTimeline SHALL presentar una secuencia de entradas ordenada, y cada entrada SHALL nombrar al actor antes que la acción, distinguiendo tipográficamente al actor del resto del texto. Cada entrada SHALL admitir una marca de tiempo y, opcionalmente, una línea de detalle secundaria. El color asociado a una entrada SHALL ser un refuerzo visual y no SHALL ser la única forma de distinguir su naturaleza.

#### Scenario: El actor se distingue del resto del texto
- **WHEN** se renderiza una entrada de ActivityTimeline
- **THEN** el actor aparece antes que la acción y se distingue tipográficamente de ella

#### Scenario: Detalle secundario opcional
- **WHEN** una entrada no tiene línea de detalle
- **THEN** ActivityTimeline la muestra igual, sin dejar un espacio vacío en el lugar del detalle

#### Scenario: El color no es la única fuente
- **WHEN** una persona que no distingue el color de una entrada la consulta
- **THEN** puede identificar qué ocurrió por el texto de la acción, sin depender del color del punto

#### Scenario: Sin superficie propia
- **WHEN** se coloca un ActivityTimeline dentro de otro componente que ya provee un fondo y un borde
- **THEN** ActivityTimeline no agrega una segunda superficie encima de la del componente que lo contiene

### Requirement: Opciones del componente Stepper
El componente Stepper SHALL presentar una secuencia horizontal de pasos, y cada paso SHALL declarar explícitamente su estado entre completado, en curso o pendiente. Un paso completado SHALL distinguirse visualmente por un medio distinto de su sola posición en la secuencia, y a lo sumo un paso SHALL representar el paso en curso.

#### Scenario: Un paso completado se distingue sin depender de la posición
- **WHEN** se renderiza un paso con estado completado
- **THEN** se distingue de un paso pendiente por su color y por un ícono de confirmación, no solo por estar antes en la secuencia

#### Scenario: El paso en curso es identificable de un vistazo
- **WHEN** se renderiza un paso con estado en curso
- **THEN** su color lo distingue tanto de los pasos completados como de los pendientes

#### Scenario: Stepper no infiere el estado de sus pasos
- **WHEN** se compone un Stepper con varios StepperStep
- **THEN** el estado de cada paso es el que su propio consumidor le asignó explícitamente, sin que Stepper lo recalcule a partir de la posición del paso en la secuencia

#### Scenario: Guía de uso según la cantidad de pasos
- **WHEN** se elige usar Stepper para un flujo
- **THEN** la documentación indica que por debajo de tres pasos alcanza un formulario simple y que por encima de cinco conviene guardar el progreso, porque a partir de ahí la persona pierde el hilo del flujo

### Requirement: Opciones del componente NotificationMenu
El componente NotificationMenu SHALL anclarse a un disparador y presentar una lista de notificaciones navegable con las flechas del teclado, y SHALL cerrarse con la tecla Escape devolviendo el foco al disparador. Cada notificación SHALL declarar su estado leído o no leído, y ese estado SHALL distinguirse tanto por el fondo como por el peso del texto. El contenido de una notificación SHALL corresponder a un evento sobre el que la persona puede actuar.

#### Scenario: Navegación por teclado entre notificaciones
- **WHEN** un usuario abre un NotificationMenu y usa las flechas
- **THEN** el foco recorre las notificaciones en orden, sin necesitar Tab entre cada una

#### Scenario: Cerrar con Escape
- **WHEN** un usuario presiona Escape con un NotificationMenu abierto
- **THEN** el NotificationMenu se cierra y el foco vuelve al disparador

#### Scenario: Una notificación no leída se distingue por dos señales
- **WHEN** se renderiza una notificación no leída junto a una leída
- **THEN** ambas se distinguen entre sí tanto por el color de fondo como por el peso de su texto, no por una sola señal

#### Scenario: Guía de contenido accionable
- **WHEN** se diseña qué notificaciones mostrar en NotificationMenu
- **THEN** la documentación indica que solo corresponden ahí los eventos sobre los que la persona puede actuar, y que un evento meramente informativo pertenece a un historial en otro lugar, no a este panel

### Requirement: Selección de archivo por arrastre o por teclado
FileInput y FileUploader SHALL permitir elegir un archivo tanto arrastrándolo sobre la zona designada como mediante un control operable por teclado, y el resultado de elegir un archivo SHALL ser el mismo sin importar cuál de los dos medios se haya usado.

#### Scenario: Elegir un archivo arrastrándolo
- **WHEN** un usuario suelta un archivo sobre la zona de FileInput o FileUploader
- **THEN** el archivo queda seleccionado, igual que si se hubiera elegido por el diálogo del sistema

#### Scenario: Elegir un archivo sin arrastrar nada
- **WHEN** un usuario que navega por teclado activa el control con Enter o Espacio
- **THEN** se abre el selector de archivos del sistema operativo, sin que el arrastre sea la única vía para adjuntar algo

#### Scenario: Mismo resultado por cualquiera de los dos medios
- **WHEN** se compara un archivo elegido por arrastre con el mismo archivo elegido por el selector del sistema
- **THEN** el estado resultante de FileInput o FileUploader es indistinguible entre ambos casos

### Requirement: Opciones del componente FileInput
El componente FileInput SHALL aceptar un único archivo a la vez, SHALL mostrar el nombre y el tamaño del archivo elegido una vez seleccionado, y SHALL permitir quitarlo sin tener que elegir otro en su reemplazo. Si se sueltan varios archivos sobre FileInput, SHALL conservar únicamente el primero.

#### Scenario: Mostrar el archivo elegido
- **WHEN** se selecciona un archivo en FileInput
- **THEN** su nombre y su tamaño quedan visibles, reemplazando la invitación a elegir uno

#### Scenario: Quitar el archivo elegido
- **WHEN** un usuario quita el archivo ya elegido
- **THEN** FileInput vuelve a mostrar la invitación a elegir uno, sin exigir que se elija otro de inmediato

#### Scenario: Soltar varios archivos en un campo de uno solo
- **WHEN** un usuario suelta más de un archivo sobre FileInput
- **THEN** FileInput conserva solo el primero y descarta el resto, sin mostrar un error por ello

### Requirement: Opciones del componente FileUploader
El componente FileUploader SHALL aceptar varios archivos a la vez, presentando cada uno en su propia fila con nombre, tamaño y estado. El estado de cada archivo SHALL ser controlado por quien usa el componente, y no SHALL simularse dentro del componente. Un archivo en estado de error SHALL mostrar el motivo junto a su fila.

#### Scenario: Cada archivo con su propio estado
- **WHEN** FileUploader recibe varios archivos con estados distintos entre sí
- **THEN** cada fila refleja el estado que le corresponde a su propio archivo, no un estado compartido por todos

#### Scenario: Progreso de una subida en curso
- **WHEN** un archivo está en estado de subida con un progreso definido
- **THEN** su fila muestra una barra de progreso con ese valor

#### Scenario: Un archivo con error
- **WHEN** un archivo queda en estado de error
- **THEN** su fila muestra el motivo del error, sin que eso afecte el estado de las demás filas

#### Scenario: Quitar un archivo de la lista
- **WHEN** un usuario quita un archivo de la lista, sin importar su estado
- **THEN** solo esa fila desaparece, y el resto de la lista permanece sin cambios

### Requirement: Zonas fijas del componente Navbar
El componente Navbar SHALL presentar tres zonas en un orden fijo — marca de producto a la izquierda, búsqueda al centro, utilidades y sesión a la derecha — y ese reparto SHALL ser el mismo en cualquier producto que lo use.

#### Scenario: Las tres zonas aparecen en el mismo orden
- **WHEN** se renderiza un Navbar con marca, búsqueda y sesión configuradas
- **THEN** la marca de producto aparece a la izquierda, la búsqueda al centro y las utilidades, notificaciones y cuenta a la derecha, en ese orden

#### Scenario: Sin manejador de búsqueda, no hay caja de búsqueda
- **WHEN** Navbar se usa sin la función de búsqueda
- **THEN** la zona central no muestra una caja de búsqueda no funcional

#### Scenario: Sin apps para cambiar, la marca no abre nada
- **WHEN** Navbar recibe una lista vacía de apps
- **THEN** la marca de producto no se comporta como un control que abre un panel

### Requirement: Coordinación de paneles de Navbar
De los paneles de selector de apps, notificaciones y cuenta, a lo sumo uno SHALL estar abierto a la vez: activar el disparador de un panel distinto mientras otro está abierto SHALL cerrar ese otro. Escape SHALL cerrar el panel abierto devolviendo el foco a su disparador.

#### Scenario: Activar otro disparador cierra el panel abierto
- **WHEN** el panel de notificaciones está abierto y la persona activa el disparador del selector de apps
- **THEN** el panel de notificaciones se cierra, sin quedar nunca dos paneles visibles a la vez

#### Scenario: Escape cierra el panel abierto y devuelve el foco
- **WHEN** hay un panel de Navbar abierto y la persona presiona Escape
- **THEN** el panel se cierra y el foco vuelve al botón que lo abrió

### Requirement: Notificaciones en Navbar
El botón de notificaciones de Navbar SHALL mostrar un indicador cuando exista al menos una notificación no leída, sin exhibir un conteo numérico en la propia barra, y ese indicador no SHALL ser la única señal de que hay notificaciones pendientes.

#### Scenario: Indicador de no leídas sin conteo en la barra
- **WHEN** Navbar recibe notificaciones con al menos una marcada como no leída
- **THEN** el botón de notificaciones muestra un indicador visual, sin mostrar la cantidad de notificaciones como número junto al ícono

#### Scenario: El indicador no es la única señal
- **WHEN** una persona que no distingue el color del indicador abre el panel de notificaciones
- **THEN** puede identificar qué notificaciones no leyó por un medio distinto del color, dentro del propio panel

### Requirement: Selector de apps en Navbar
El panel de selector de apps SHALL listar las apps a las que la persona puede cambiar, y SHALL señalar cuál de ellas es la app actual.

#### Scenario: La app actual se distingue de las demás
- **WHEN** se abre el selector de apps y una de ellas es la app actual
- **THEN** esa app se distingue del resto por una etiqueta, no solo por su posición en la lista

### Requirement: Comportamiento responsive de Navbar
Navbar SHALL adaptar su contenido al ancho disponible sin perder ninguna de sus tres zonas: por debajo de 1120px la búsqueda SHALL colapsar a un ícono y por debajo de 960px SHALL adoptar una variante compacta con altura reducida y un botón de menú para la navegación lateral de la app que lo use.

#### Scenario: La búsqueda colapsa antes que el resto
- **WHEN** el ancho disponible baja de 1120px
- **THEN** la búsqueda se reduce a un ícono, mientras que la marca, las notificaciones y la cuenta siguen visibles

#### Scenario: Variante compacta bajo 960px
- **WHEN** el ancho disponible baja de 960px
- **THEN** Navbar reduce su altura y muestra un botón de menú para la navegación lateral, sin dejar de mostrar la marca, las notificaciones y la cuenta

#### Scenario: Sin manejador de menú, no hay botón de menú
- **WHEN** Navbar entra en su variante compacta sin una función de alternar menú configurada
- **THEN** no se muestra un botón de menú sin acción

### Requirement: Accesibilidad de Navbar
Navbar SHALL exponerse como el banner del documento y SHALL incluir, como primer elemento alcanzable por teclado, un enlace para saltar al contenido principal que solo sea visible al recibir foco. Ninguno de sus paneles SHALL atrapar el foco.

#### Scenario: El enlace para saltar al contenido es el primer tabbable
- **WHEN** una persona que navega por teclado presiona Tab por primera vez en una página con Navbar
- **THEN** el foco llega a un enlace para saltar al contenido, invisible hasta ese momento

#### Scenario: Los paneles no atrapan el foco
- **WHEN** un panel de Navbar está abierto y la persona presiona Tab repetidamente
- **THEN** el foco sale del panel y lo cierra, sin quedar retenido dentro

### Requirement: Guía de uso de Navbar
La documentación de Navbar SHALL indicar que la variante de color es constante dentro de un mismo producto, que como máximo un enlace de utilidad acompaña a "Ayuda", y que la navegación de secciones y las acciones primarias no pertenecen a la barra.

#### Scenario: La variante no cambia dentro de un producto
- **WHEN** se elige una variante de color para Navbar
- **THEN** la documentación indica que esa variante es constante para todas las pantallas del producto, no algo que cambie por sección o por entorno

#### Scenario: Qué no pertenece a la barra
- **WHEN** se decide qué agregar a Navbar
- **THEN** la documentación indica que la navegación de secciones y los botones de acción primaria pertenecen a otros componentes, no a Navbar

### Requirement: Vocabulario del estado de madurez
El campo de madurez de un componente SHALL expresarse en inglés con los valores `stable` y `beta`, siguiendo la nomenclatura de canal de publicación estándar del ecosistema — la misma distinción que un dist-tag de npm o que usan Radix y MUI —, en vez de una traducción propia del sistema.

#### Scenario: El valor se reconoce sin traducir
- **WHEN** alguien familiarizado con el ecosistema de componentes de código abierto lee el estado de madurez de un componente
- **THEN** reconoce el valor (`stable` o `beta`) sin necesitar traducirlo primero

### Requirement: Ítem activo del Sidebar
El ítem activo de Sidebar SHALL distinguirse de los demás por al menos tres señales simultáneas — un riel de color a su izquierda, un fondo distinto y un peso de texto mayor — y ninguna de esas señales SHALL depender únicamente del color.

#### Scenario: Tres señales a la vez
- **WHEN** se renderiza un ítem activo junto a ítems inactivos
- **THEN** el ítem activo muestra riel, fondo y peso de texto distintos a los inactivos, no solo un color diferente

#### Scenario: El estado no depende del color
- **WHEN** una persona que no distingue el color del riel navega el Sidebar
- **THEN** puede identificar el ítem activo por su fondo y su peso de texto, sin depender del riel

### Requirement: Contador de trabajo pendiente en Sidebar
Un ítem de Sidebar SHALL mostrar un contador solo cuando representa trabajo pendiente de esa persona, nunca un total ni una cifra informativa, y SHALL omitirse por completo — no mostrar cero — cuando no hay nada pendiente. Un contador mayor a 99 SHALL mostrarse como "99+".

#### Scenario: Sin trabajo pendiente, sin contador
- **WHEN** un ítem no tiene trabajo pendiente asociado
- **THEN** no muestra ningún contador, ni siquiera en cero

#### Scenario: El contador se satura en 99+
- **WHEN** el trabajo pendiente de un ítem supera 99
- **THEN** el contador muestra "99+" en vez de seguir creciendo

### Requirement: Persistencia del estado de colapso en Sidebar
Cuando el colapso de Sidebar no está controlado desde afuera, el componente SHALL recordar la última elección de la persona y aplicarla de nuevo en visitas posteriores. Cuando el colapso sí está controlado desde afuera, Sidebar no SHALL leer ni escribir esa persistencia.

#### Scenario: La elección persiste sin modo controlado
- **WHEN** una persona colapsa Sidebar sin que la app controle ese estado, y vuelve a cargar la página más tarde
- **THEN** Sidebar aparece colapsado desde el primer render

#### Scenario: El modo controlado no persiste por su cuenta
- **WHEN** una app controla el colapso de Sidebar desde afuera
- **THEN** Sidebar no guarda ni recupera esa elección por sí mismo — la app es la única fuente de verdad

### Requirement: Colapso automático de Sidebar por ancho
Sidebar SHALL colapsarse automáticamente cuando el ancho disponible baja de 1120px, salvo que su colapso esté controlado desde afuera.

#### Scenario: Colapso automático al angostarse
- **WHEN** el ancho disponible baja de 1120px y Sidebar no está en modo controlado
- **THEN** Sidebar se colapsa a su ancho mínimo

#### Scenario: El modo controlado no se ve forzado
- **WHEN** el ancho disponible baja de 1120px y una app controla el colapso de Sidebar desde afuera
- **THEN** Sidebar no cambia su estado por su cuenta — respeta el valor controlado

### Requirement: Accesibilidad de Sidebar
Sidebar SHALL exponerse como una región de navegación con una etiqueta accesible, SHALL marcar el ítem activo como la página actual, y SHALL mantener el nombre de cada ítem disponible para tecnología de asistencia incluso cuando el texto no es visible.

#### Scenario: El ítem activo se anuncia como la página actual
- **WHEN** una persona usando un lector de pantalla llega al ítem activo
- **THEN** lo anuncia como la página actual, no solo como un ítem más de la lista

#### Scenario: El nombre del ítem viaja aunque el texto esté oculto
- **WHEN** Sidebar está colapsado y solo muestra íconos
- **THEN** cada ítem sigue teniendo su nombre disponible para tecnología de asistencia

#### Scenario: El contador es parte del nombre accesible
- **WHEN** un ítem tiene un contador de trabajo pendiente
- **THEN** ese número forma parte del nombre accesible del ítem, no solo de su apariencia visual

### Requirement: Guía de uso de Sidebar
La documentación de Sidebar SHALL indicar que admite un solo nivel de profundidad sin subsecciones anidadas, que no aloja botones de acción, y que un ítem al que la persona no tiene acceso se omite en vez de mostrarse deshabilitado.

#### Scenario: Un solo nivel
- **WHEN** se decide cómo organizar la navegación de una app en Sidebar
- **THEN** la documentación indica que las subsecciones pertenecen a las pestañas del encabezado de página, no a un segundo nivel dentro de Sidebar

#### Scenario: Sin acceso, sin ítem
- **WHEN** una persona no tiene permiso para entrar a una sección
- **THEN** la documentación indica que esa sección no aparece en su Sidebar, en vez de aparecer deshabilitada

### Requirement: Opciones del componente Accordion
El componente Accordion SHALL presentar una lista de ítems con un encabezado interactivo cada uno, que al activarse expande o colapsa el contenido asociado a ese ítem, navegable con las flechas arriba y abajo del teclado entre los encabezados. Accordion SHALL soportar un modo `single`, en el que a lo sumo un ítem permanece expandido a la vez, y un modo `multiple`, en el que varios ítems SHALL poder permanecer expandidos en simultáneo; `single` SHALL ser el modo por defecto.

#### Scenario: Expandir un ítem
- **WHEN** un usuario activa el encabezado de un ítem colapsado, con mouse o teclado
- **THEN** el contenido asociado a ese ítem se vuelve visible y accesible a tecnologías de asistencia

#### Scenario: Modo single cierra el ítem previamente abierto
- **WHEN** Accordion está en modo `single` y un usuario expande un ítem distinto del que ya estaba expandido
- **THEN** el ítem previamente expandido se colapsa, de modo que nunca hay más de uno abierto a la vez

#### Scenario: Modo multiple permite varios ítems abiertos
- **WHEN** Accordion está en modo `multiple` y un usuario expande un ítem sin haber colapsado los demás
- **THEN** los ítems expandidos previamente permanecen abiertos junto con el nuevo

#### Scenario: Navegación por teclado entre encabezados
- **WHEN** un usuario mueve el foco a un encabezado de Accordion y usa las flechas arriba o abajo
- **THEN** el foco se mueve al encabezado adyacente, sin necesitar Tab entre cada uno

#### Scenario: Estado expandido anunciado a tecnología de asistencia
- **WHEN** una tecnología de asistencia encuentra un encabezado de Accordion
- **THEN** anuncia si el ítem está expandido o colapsado y a qué región de contenido controla

#### Scenario: Encabezado deshabilitado
- **WHEN** un ítem de Accordion se marca como deshabilitado
- **THEN** su encabezado no responde a la activación por mouse ni teclado y se distingue visualmente con el mismo tratamiento de deshabilitado que el resto de los controles del catálogo

### Requirement: Opciones del componente Popover
El componente Popover SHALL anclar una superficie de contenido arbitrario a su disparador, abierta y cerrada por el propio disparador, y SHALL cerrarse con la tecla Escape o al hacer clic fuera de su contenido, devolviendo el foco al disparador. La superficie SHALL usar el ancho mínimo de 280px definido para popovers en el sistema de diseño, ampliable hasta 360px según el contenido.

#### Scenario: Abrir desde el disparador
- **WHEN** un usuario activa el disparador de un Popover cerrado, con mouse o teclado
- **THEN** la superficie de contenido se vuelve visible, anclada al disparador

#### Scenario: Cerrar con Escape
- **WHEN** un usuario presiona Escape con un Popover abierto
- **THEN** el Popover se cierra y el foco vuelve al disparador

#### Scenario: Cerrar al hacer clic afuera
- **WHEN** un usuario hace clic fuera de la superficie de un Popover abierto
- **THEN** el Popover se cierra

#### Scenario: Ancho mínimo de la superficie
- **WHEN** se renderiza el contenido de un Popover sin un ancho propio especificado
- **THEN** la superficie ocupa el ancho mínimo de 280px definido para popovers en el sistema de diseño

#### Scenario: Contenido arbitrario
- **WHEN** un consumidor coloca un formulario de filtros dentro de un Popover
- **THEN** el Popover lo renderiza sin imponer una estructura de datos propia, igual que Modal y Drawer con su contenido
