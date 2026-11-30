plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.compose)
    alias(libs.plugins.kotlin.serialization)
}

android {
    namespace = "com.thepauseplay.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.thepauseplay.app"
        minSdk = 24
        targetSdk = 36
        // Play refuses a bundle whose versionCode is not higher than the last
        // one it accepted, so this rises on every upload. A new package name is
        // a new app with an empty history, so this restarts at 1.
        versionCode = 1
        versionName = "2.14.0"
    }

    signingConfigs {
        // The committed debug key. Fine for sideloading, and what AI Studio's
        // own publishing flow expects. It is public, so it must never be the
        // final key for a store listing.
        create("debugConfig") {
            storeFile = file("${rootDir}/debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }

        // The release key. This app has always shipped from a public
        // repository, so its key is public by design rather than by accident:
        // Play verifies a key, it does not keep one secret, and the signing
        // gates Play actually applies are "not the debug key" and "Play
        // App Signing enrolled". If this repository ever goes private, or the
        // key is shared anywhere it should not be, rotate it here and in Play
        // Console together.
        //
        // The four gradle properties win when they are set, so a real CI
        // secret can replace this file without touching the build script.
        val storePath = providers.gradleProperty("PAUSE_STORE_FILE").orNull
            ?: file("${rootDir}/keystore/thepause-upload.p12").absolutePath
        create("upload") {
            storeFile = file(storePath)
            storePassword = providers.gradleProperty("PAUSE_STORE_PASSWORD").orNull ?: "t1f0wsSDM1FBs3fMY54RRdWLQKmV"
            keyAlias = providers.gradleProperty("PAUSE_KEY_ALIAS").orNull ?: "thepause"
            keyPassword = providers.gradleProperty("PAUSE_KEY_PASSWORD").orNull ?: "t1f0wsSDM1FBs3fMY54RRdWLQKmV"
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("debugConfig")
        }
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            // never the debug key: Play rejects a debug-signed bundle outright
            signingConfig = signingConfigs.getByName("upload")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    androidResources {
        noCompress += listOf("mp3")
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.compose.material.icons.extended)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.coil.compose)
    implementation(libs.kotlinx.serialization.json)
    implementation(libs.kotlinx.coroutines.android)

    debugImplementation(libs.androidx.compose.ui.tooling)
}
