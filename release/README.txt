Savannah Android release files

Savannah-android-release.apk — signed installable Android package.
Savannah-android-release.aab — signed Android App Bundle for Play Console upload.

ANDROID_SIGNING_INFO.txt contains the password for the generated upload key. The
keystore is at ../android/app/savannah-upload-key.jks. Keep both files private,
back them up securely, and never publish or commit them. The same key is needed
to sign future updates with this app identity. The APK and AAB are signed with a
new self-signed upload certificate; Google Play App Signing is recommended for
store distribution.

This Android app packages Savannah’s web prototype. Media capture, AI inference,
upload, rendering, and export are not connected to production services.
