## Purpose

Provee `tuip`, un CLI instalable globalmente vía npm que permite a cualquier aplicación React inicializar los design tokens de Tuya CA y agregar componentes individuales copiando su código fuente al repositorio del consumidor.

## Requirements

### Requirement: Instalación global vía npm
El sistema SHALL distribuirse como un paquete npm instalable de forma global (`npm install -g tuip`) o ejecutable puntualmente vía `npx tuip`.

#### Scenario: Instalación global exitosa
- **WHEN** un usuario ejecuta `npm install -g tuip`
- **THEN** el comando `tuip` queda disponible en la terminal del usuario

### Requirement: Inicialización de proyecto consumidor
El CLI SHALL proveer un comando de inicialización que configure Tailwind CSS y los design tokens de Tuya CA en una aplicación React existente.

#### Scenario: Inicialización en app sin configuración previa
- **WHEN** el usuario ejecuta el comando de inicialización dentro de una app React que no tiene Tailwind ni tokens configurados
- **THEN** el CLI agrega la configuración de Tailwind necesaria y el archivo de CSS Variables de tokens al proyecto

#### Scenario: Inicialización en app ya inicializada
- **WHEN** el usuario ejecuta el comando de inicialización en un proyecto donde ya existe configuración de tokens de Tuya CA
- **THEN** el CLI informa que el proyecto ya está inicializado y no sobrescribe archivos sin confirmación explícita

### Requirement: Listado de componentes disponibles
El CLI SHALL proveer un comando para listar los componentes disponibles en el catálogo de Tuya UI.

#### Scenario: Listar componentes
- **WHEN** el usuario ejecuta el comando de listado de componentes
- **THEN** el CLI muestra los nombres de todos los componentes disponibles para instalar

### Requirement: Agregar componentes individualmente
El CLI SHALL permitir agregar uno o más componentes específicos a la vez, copiando su código fuente al repositorio del proyecto consumidor en una ruta configurable.

#### Scenario: Agregar un componente
- **WHEN** el usuario ejecuta el comando para agregar el componente Button
- **THEN** el código fuente de Button se copia al directorio de componentes del proyecto consumidor

#### Scenario: Agregar un componente inexistente
- **WHEN** el usuario intenta agregar un componente que no existe en el catálogo
- **THEN** el CLI informa el error indicando que el componente no fue encontrado y no realiza ningún cambio en el proyecto

### Requirement: Resolución de dependencias entre componentes
El CLI SHALL copiar automáticamente cualquier componente interno del que dependa el componente solicitado.

#### Scenario: Componente con dependencia interna
- **WHEN** el usuario agrega un componente que internamente reutiliza otro componente del catálogo
- **THEN** el CLI copia también el componente del que depende, sin requerir que el usuario lo solicite por separado

### Requirement: Prevención de sobrescritura accidental
El CLI SHALL advertir al usuario antes de sobrescribir un archivo de componente ya existente en el proyecto consumidor.

#### Scenario: Componente ya existe en el proyecto
- **WHEN** el usuario intenta agregar un componente cuyo archivo ya existe en el proyecto
- **THEN** el CLI solicita confirmación antes de sobrescribir el archivo existente

### Requirement: Contención de las escrituras dentro del proyecto
El CLI SHALL escribir únicamente dentro del proyecto sobre el que se lo invoca. Todo destino de escritura SHALL resolverse por completo antes de usarse y SHALL verificarse contra la raíz de ese proyecto, incluso cuando provenga de la configuración del propio proyecto — el CLI corre en la máquina de otra persona, sobre un repositorio que esa persona pudo haber clonado, así que su configuración no es una entrada confiable. Un destino que quede fuera SHALL rechazarse informando el motivo, y el rechazo SHALL ocurrir antes de escribir cualquier archivo de la operación.

#### Scenario: Configuración que apunta fuera del proyecto
- **WHEN** la configuración del proyecto define una raíz de componentes que, una vez resuelta, queda fuera del proyecto
- **THEN** el CLI rechaza la operación indicando cuál es el destino ofensivo y no escribe ningún archivo

#### Scenario: Ningún archivo escrito a medias
- **WHEN** se agregan varios componentes en una sola invocación y uno de los destinos queda fuera del proyecto
- **THEN** no se escribe ninguno de los archivos de esa invocación, ni siquiera los de los componentes cuyos destinos eran válidos

#### Scenario: Un nombre de directorio que empieza igual que la raíz
- **WHEN** un destino resuelve a un directorio hermano cuyo nombre comienza con el nombre de la raíz del proyecto
- **THEN** el CLI lo considera fuera del proyecto, porque la verificación compara rutas resueltas y no prefijos de texto

#### Scenario: Ruta anidada legítima
- **WHEN** la configuración define una raíz de componentes anidada varios niveles dentro del proyecto
- **THEN** el CLI escribe normalmente, sin que la verificación interfiera con un uso legítimo
