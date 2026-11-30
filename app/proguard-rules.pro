# Keep kotlinx.serialization classes
-keepattributes *Annotation*, InnerClasses
-dontnote kotlinx.serialization.AnnotationsKt
-keepclassmembers class kotlinx.serialization.json.** {
    *** Companion;
}
-keepclasseswithmembers class kotlinx.serialization.json.** {
    kotlinx.serialization.KSerializer serializer(...);
}
-keep,includedescriptorclasses class com.thepauseplay.app.**$$serializer { *; }
-keepclassmembers class com.thepauseplay.app.** {
    *** Companion;
}
-keepclasseswithmembers class com.thepauseplay.app.** {
    kotlinx.serialization.KSerializer serializer(...);
}
