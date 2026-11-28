# Michi Aventura · Proyecto Android (Gradle + Java 17)

El juego corre dentro de un WebView a pantalla completa, siempre en horizontal. El juego funciona sin conexión; pide INTERNET solo para los anuncios de AdMob (ver `AdsBridge.java`).
Solo pide VIBRATE para la vibración del juego. Android 8.0 o superior.

| Dato | Valor |
|---|---|
| Lenguaje | Java 17 (sin Kotlin ni librerías extra) |
| Android Gradle Plugin | 8.13.0 |
| Gradle | 8.14.3 (wrapper incluido, se descarga solo) |
| compileSdk / targetSdk / minSdk | 36 / 36 / 26 |
| Paquete (applicationId) | `com.alqenix.michiaventura` (código Java en `com.michi.aventura`) |

---

## Opción A · Compilar en la nube con GitHub (no instalas nada)
1. Crea un repositorio en GitHub y sube **el contenido de esta carpeta `android/`** como raíz del repo
   (que `gradlew`, `app/` y `.github/` queden en la raíz).
2. Entra a la pestaña **Actions** → *Compilar APK* → **Run workflow** (también corre solo con cada push).
3. Al terminar, abre la ejecución y descarga **michi-aventura-apk** (dentro viene `app-debug.apk`).
4. Pasa el APK al teléfono e instálalo (permite «instalar apps de origen desconocido»).

## Opción B · Android Studio
1. Instala Android Studio (ya trae JDK 17) y abre esta carpeta `android/`.
2. Espera la sincronización de Gradle (la primera vez descarga cosas).
3. Menú **Build → Build APK(s)**, o conecta el teléfono y pulsa ▶.

## Opción C · Línea de comandos
Necesitas **JDK 17** y el **Android SDK** (`ANDROID_HOME` apuntando a él, con plataforma 34 y build-tools 34).
```
./gradlew assembleDebug       # APK instalable  -> app/build/outputs/apk/debug/app-debug.apk
./gradlew assembleRelease     # APK release     -> app/build/outputs/apk/release/app-release.apk
./gradlew bundleRelease       # AAB para Play Store -> app/build/outputs/bundle/release/
```
En Windows usa `gradlew.bat`.

---

## Actualizar el juego dentro del APK
Cuando edites niveles/UI con el editor y guardes, se regenera `game/michi-aventura.html`. Para llevarlo al APK:
```
./sync-game.sh          # (Windows: sync-game.bat)
```
y vuelve a compilar. Eso copia el HTML a `app/src/main/assets/index.html`.
(Si esta carpeta `android/` no está junto a `game/`, pasa la ruta: `./sync-game.sh ruta/a/michi-aventura.html`.)

## Publicar en Google Play
1. Crea tu clave de firma (una sola vez; **guárdala y no la pierdas**):
   `keytool -genkey -v -keystore michi.jks -keyalg RSA -keysize 2048 -validity 10000 -alias michi`
2. Crea `keystore.properties` en esta carpeta (ya está en `.gitignore`):
   ```
   storeFile=michi.jks
   storePassword=TU_CLAVE
   keyAlias=michi
   keyPassword=TU_CLAVE
   ```
3. `./gradlew bundleRelease` → sube el `.aab` a Play Console.
4. Antes de publicar cambia `versionCode` (sube 1 en cada actualización) y `versionName` en `app/build.gradle`.
   Si quieres otro `applicationId`, cámbialo ahí y el `namespace` si renombras el paquete.

## Qué hace la app
- Pantalla completa inmersiva, notch respetado, pantalla siempre encendida mientras juegas.
- Orientación horizontal fija (`sensorLandscape`: funciona en ambos lados).
- Botón **Atrás**: en el título sale de la app; en partida pausa; en menús vuelve.
- Pausa automática al salir de la app o apagar la pantalla.
- Progreso, tienda y récord se guardan en el almacenamiento del WebView (se conservan entre sesiones).

## Archivos importantes
- `app/src/main/java/com/michi/aventura/MainActivity.java` · la actividad con el WebView.
- `app/src/main/assets/index.html` · el juego (copia de `game/michi-aventura.html`).
- `app/src/main/res/` · icono (gatito pixel art adaptable), tema y nombre de la app.
- `.github/workflows/build-apk.yml` · compilación automática en GitHub.

> Nota: este proyecto no se pudo compilar en el entorno donde fue creado (sin Android SDK ni acceso a Google Maven),
> así que la primera compilación es la prueba real. Si Gradle da algún error, pásame el mensaje y lo corrijo.
