# Keep kotlinx.serialization classes
-keepattributes *Annotation*, InnerClasses
-dontnote kotlinx.serialization.AnnotationsKt
-keepclassmembers class kotlinx.serialization.json.** {
    *** Companion;
}
-keepclasseswithmembers class kotlinx.serialization.json.** {
    kotlinx.serialization.KSerializer serializer(...);
}
-keep,includedescriptorclasses class com.thepause.app.**$$serializer { *; }
-keepclassmembers class com.thepause.app.** {
    *** Companion;
}
-keepclasseswithmembers class com.thepause.app.** {
    kotlinx.serialization.KSerializer serializer(...);
}
